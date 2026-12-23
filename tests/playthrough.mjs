// Automated playthrough on the real GPU: the in-game autopilot plays a route to its ending.
// Usage: node tests/playthrough.mjs A|B [speed=8] [shotEverySec=20] [maxMinutes=25]
// Needs the static server: node tools/serve.mjs 8123
import { chromium } from 'playwright';
import fs from 'node:fs';
const [route = 'A', speed = '8', every = '20', maxMin = '25'] = process.argv.slice(2);
fs.mkdirSync('shots', { recursive: true });
const browser = await chromium.launch({ headless: false, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--force_high_performance_gpu', '--window-position=-2400,-1400', '--disable-features=CalculateNativeWinOcclusion', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling','--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const errors = [];
page.on('console', (m) => { const t = m.text(); if (m.type() === 'error' && !/favicon|404/.test(t)) { errors.push(t); console.log('[error]', t.slice(0, 400)); } });
page.on('pageerror', (e) => { errors.push(e.message); console.log('[pageerror]', e.message.slice(0, 600), (e.stack || '').split('\n').slice(0, 4).join(' | ')); });
await page.goto(`http://localhost:8123/?bot=${route}&speed=${speed}`);
await page.evaluate(() => localStorage.clear());
await page.reload();
await page.waitForFunction(() => window.TT && window.TT.ready, null, { timeout: 30000 });
console.log('renderer:', await page.evaluate(() => window.TT.renderer));
const t0 = Date.now(); let seen = 0, shot = 0, endShots = 0, lastShot = 0, result = null;
while (Date.now() - t0 < +maxMin * 60000) {
  await page.waitForTimeout(1000);
  const st = await page.evaluate(() => { const T = window.TT, G = T.G; return { log: T.log, done: !!T.botDone, fail: T.botFail || null, ending: T.ending || null, ended: !!T.ended, mode: G.mode, t: Math.round(G.S.t), pos: [Math.round(G.player.x), Math.round(G.player.z)], money: G.S.money, pages: G.S.pages, fps: Math.round(T.fps), back: G.S.flags.back || 0, lieBack: !!G.S.flags.lieBack, falls: G.S.flags.falls || 0, pg: G.mode === 'page' ? [Math.round(G.page.p.x), Math.round(G.page.p.y), Math.round(G.page.check), G.page.falls, G.page.phase, G.page.endX | 0] : '' }; });
  for (; seen < st.log.length; seen++) console.log(st.log[seen]);
  if ((Date.now() - lastShot) / 1000 >= +every) { lastShot = Date.now(); await page.screenshot({ path: `shots/play${route}_${String(shot++).padStart(2, '0')}.png` }); console.log(`  … t=${st.t}s mode=${st.mode} pos=${st.pos} money=${st.money} pages=${st.pages} fps=${st.fps} ${st.pg}`); }
  if (st.ending && !result) { result = st; console.log(`ENDING ${st.ending} reached: ` + JSON.stringify(await page.evaluate(() => window.TT.endStats))); }
  if (st.mode === 'ending' && endShots < 8) await page.screenshot({ path: `shots/play${route}_end${endShots++}.png` });
  if (st.fail) { console.log('BOT FAILED:', st.fail); await page.screenshot({ path: `shots/play${route}_fail.png` }); break; }
  if (st.done) break;
}
console.log(result ? `RESULT route ${route}: ending ${result.ending}; errors: ${errors.length}` : `RESULT route ${route}: NO ENDING; errors: ${errors.length}`);
await browser.close();
process.exit(result && result.ending === route && !errors.length ? 0 : 1);
