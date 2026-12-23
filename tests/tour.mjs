// A look round, for the eye rather than for pass/fail: real keyboard input for the UI screens, then the
// camera is stood in a list of places and a screenshot taken at each. Output: shots/tour_*.png
// Usage: node tests/tour.mjs [ui|places|all] [width=1280] [height=720]      (needs: node tools/serve.mjs 8123)
import { chromium } from 'playwright';
import fs from 'node:fs';
const [part = 'all', w = '1280', h = '720'] = process.argv.slice(2); // part: ui | places | all (ui and places can run at the same time)
fs.mkdirSync('shots', { recursive: true });
const browser = await chromium.launch({ headless: false, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--force_high_performance_gpu', '--window-position=-2400,-1400', '--disable-features=CalculateNativeWinOcclusion', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: +w, height: +h } });
page.on('console', (m) => { if (m.type() === 'error') console.log('[error]', m.text().slice(0, 300)); });
page.on('pageerror', (e) => console.log('[pageerror]', e.message.slice(0, 400)));
await page.goto('http://localhost:8123/'); await page.evaluate(() => localStorage.clear()); await page.reload();
await page.waitForFunction(() => window.TT && window.TT.ready, null, { timeout: 30000 });
let n = 0; const shot = async (name) => { const f = `shots/tour_${part}_${String(n++).padStart(2, '0')}_${name}.png`; await page.screenshot({ path: f }); console.log(f); };
const wait = (ms) => page.waitForTimeout(ms);
await wait(2500); await shot('title');
await page.getByText('Options').click(); await wait(400); await shot('options'); await page.keyboard.press('Escape'); await wait(300);
if (await page.getByText('Back').count()) await page.getByText('Back').first().click();
await wait(300); await page.getByText('New game').click(); await wait(1200); await shot('prologue');
for (let i = 0; i < 12; i++) { if (await page.evaluate(() => window.TT.G.mode === 'play')) break; await page.keyboard.press('e'); await wait(500); }
await wait(1500); await shot('cafe_start');
if (part !== 'places') {
// walk to Joyce with the keyboard and talk to him
await page.evaluate(() => { const G = window.TT.G; const j = G.npc('joyce'); G.player.x = j.x - 0.3; G.player.z = j.z + 1.7; G.cam.yaw = 0.5; });
await wait(400); await page.keyboard.press('e'); await wait(1600); await shot('dialogue_1');
for (let i = 0; i < 3; i++) { await page.keyboard.press('e'); await wait(1300); } await shot('dialogue_2');
for (let i = 0; i < 12; i++) { if (await page.evaluate(() => window.TT.G.dialogue.view?.kind === 'choice')) break; await page.keyboard.press('e'); await wait(900); }
await shot('dialogue_choice');
await page.keyboard.press('Escape'); await wait(500); await shot('pause'); await page.keyboard.press('Escape'); await wait(400);
// through the briefing to the page
for (let i = 0; i < 60; i++) { const st = await page.evaluate(() => ({ m: window.TT.G.mode, c: window.TT.G.dialogue.view?.kind })); if (st.m === 'page') break; await page.keyboard.press(st.c === 'choice' ? '1' : 'e'); await wait(700); }
await wait(700); await shot('page_transition'); await wait(2500); await shot('page_start');
await page.evaluate(() => { window.TT.G.page.auto = true; }); await wait(7000); await shot('page_mid'); await wait(9000); await shot('page_knot');
for (let i = 0; i < 90; i++) { if (await page.evaluate(() => window.TT.G.mode !== 'page')) break; await wait(1000); }
await wait(600); await shot('page_back');
for (let i = 0; i < 40; i++) { const st = await page.evaluate(() => ({ m: window.TT.G.mode, c: window.TT.G.dialogue.view?.kind })); if (st.m === 'play') break; await page.keyboard.press(st.c === 'choice' ? '1' : 'e'); await wait(600); }
await page.keyboard.press('Tab'); await wait(600); await shot('journal'); await page.keyboard.press('Tab'); await wait(300); await page.keyboard.press('Escape'); await wait(300);
if (await page.evaluate(() => window.TT.G.mode !== 'play')) await page.evaluate(() => window.TT.G.resume());
}
if (part === 'ui') { await browser.close(); process.exit(0); }
await page.evaluate(() => { window.TT.G.S.flags.policeMet = true; }); // keep Wachmann Pichler out of the photographs
const spots = [['cafe_out', 128, -94, 3.14], ['acquedotto', 146, -95, 1.4], ['acquedotto_w', 128, -96, 1.57], ['corso', 70, -47, -1.57], ['corso_east', 20, -47, 1.57], ['piazza', -30, 6, -1.4], ['piazza_fountain', -52, -12, 0.8], ['riva', -100, -10, 0.3], ['molo', -128, 0, -1.57], ['canal', -40, -118, -1.2], ['market', -58, -127, 2.2], ['oldtown_up', 30, 62, 3.0], ['pawnshop', 17, 90.5, 0], ['arch', 40, 108, -0.9], ['oldtown_alley', 52, 80, 1.6], ['cafe_hall', 129, -104, 0.1], ['specchi', -34, -29, 2.9], ['band', -56, 34, 0.1], ['wedding', -9, -124, -0.6], ['fish', -78, -107, 2.9], ['osmiza', 66, 89.6, 0.2], ['cranes', -103, 40, 0.5], ['borsa', 30, -58, 0.4], ['corso_mid', 90, -48, 1.57]];
for (const [name, x, z, yaw] of spots) { await page.evaluate(([x, z, yaw]) => { const G = window.TT.G; G.player.x = x; G.player.z = z; G.player.yaw = yaw; G.cam.yaw = yaw; G.cam.pitch = 0.22; }, [x, z, yaw]); await wait(1100); await shot(name); }
// the cast, each from the front
for (const id of ['joyce', 'svevo', 'isabel', 'zanetti', 'police', 'docker', 'marija', 'tonin']) {
  await page.evaluate((id) => { const G = window.TT.G, c = G.npc(id); const a = c.yaw ?? 0; G.player.x = c.x + Math.cos(a) * 1.3; G.player.z = c.z - Math.sin(a) * 1.3; G.player.yaw = a; G.cam.yaw = a; G.cam.pitch = 0.1; G.cam.dist = 3.2; }, id);
  await wait(700); await shot('cast_' + id);
}
// a full gust on the piazza, carrying the machine
await page.evaluate(() => { const G = window.TT.G; G.player.x = -40; G.player.z = 0; G.cam.yaw = 1.2; G.giveMachine('typewriter'); G.setAct(3); G.wind.blast(6); });
await wait(2600); await shot('gust_carry'); await wait(1500); await shot('gust_carry2');
await browser.close();
