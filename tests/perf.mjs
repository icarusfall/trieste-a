// Frame-rate measurement on the real GPU at 1920x1080 (headed Chromium, ANGLE/D3D11 — not SwiftShader).
// Usage: node tests/perf.mjs [uncapped] [way]     (needs: node tools/serve.mjs 8123)
// Prints the WebGL renderer string with every figure. With "uncapped", vsync is off to show the headroom.
import { chromium } from 'playwright';
const uncapped = process.argv.includes('uncapped'), way = process.argv.includes('way'); // way: with the wayfinder's trail out
const args = ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--force_high_performance_gpu', '--window-position=-2400,-1400', '--window-size=1940,1180', '--disable-features=CalculateNativeWinOcclusion', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--autoplay-policy=no-user-gesture-required'];
if (uncapped) args.push('--disable-frame-rate-limit', '--disable-gpu-vsync');
const browser = await chromium.launch({ headless: false, args });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
const t0 = Date.now();
await page.goto('http://localhost:8123/');
await page.waitForFunction(() => window.TT && window.TT.ready, null, { timeout: 30000 });
const loadMs = Date.now() - t0;
const info = await page.evaluate(() => ({ r: window.TT.renderer, w: window.TT.G.R.r.domElement.width, h: window.TT.G.R.r.domElement.height }));
console.log(`renderer: ${info.r}`); console.log(`canvas: ${info.w}x${info.h}; page ready ${loadMs} ms after navigation (local server); mode: ${uncapped ? 'vsync off' : 'vsync on'}`);
const sample = (sec) => page.evaluate((sec) => new Promise((res) => { const ts = []; const f = (t) => { ts.push(t); if (t - ts[0] < sec * 1000) requestAnimationFrame(f); else { const d = []; for (let i = 1; i < ts.length; i++) d.push(ts[i] - ts[i - 1]); d.sort((a, b) => a - b); res({ fps: (d.length / (ts[ts.length - 1] - ts[0])) * 1000, p50: d[d.length >> 1], p99: d[Math.floor(d.length * 0.99)], worst: d[d.length - 1] }); } }; requestAnimationFrame(f); }), sec);
const report = (name, r) => console.log(`${name.padEnd(34)} ${r.fps.toFixed(1).padStart(6)} fps   median ${r.p50.toFixed(1)} ms   99th ${r.p99.toFixed(1)} ms   worst ${r.worst.toFixed(1)} ms   [${info.r.replace(/^ANGLE \(|\)$/g, '').split(',')[1].trim()}]`);
// attribute long frames: how much of each was our own script?
await page.evaluate(() => { const G = window.TT.G; window.LONG = []; for (const k of ['step', 'render']) { const f = G[k].bind(G); G[k] = (...a) => { const t = performance.now(); const r = f(...a); const d = performance.now() - t; if (d > 25) window.LONG.push(`${k} ${d.toFixed(0)} ms at ${G.player.x.toFixed(0)},${G.player.z.toFixed(0)} mode ${G.mode}`); return r; }; } });
report('title screen', await sample(3));
// into the game (test hook: skip the prologue cards, then stand the player at each spot)
await page.evaluate(async () => { const G = window.TT.G; G.newGame(); for (let i = 0; i < 40 && G.mode !== 'play'; i++) { if (G.ui.cardNext) G.ui.cardNext(); await new Promise((r) => setTimeout(r, 120)); } });
const spots = [['Caffè San Marco (interior)', 124, -104, 2.6], ['Corso, looking west', 60, -47, -1.57], ['Piazza Grande, full gust', -50, 0, -1.57], ['Riva and Molo', -102, 4, 1.2], ['Ponte Rosso market', -50, -122, 0.5], ['Old Town, pawnshop alley', 20, 92, 2.4]];
for (const [name, x, z, yaw] of spots) {
  await page.evaluate(([x, z, yaw, gust, way]) => { const G = window.TT.G; G.player.x = x; G.player.z = z; G.player.yaw = yaw; G.cam.yaw = yaw; if (gust) { G.setAct(3); G.wind.blast(6); } if (way && !G.way.on) G.way.toggle(); }, [x, z, yaw, /gust/.test(name), way]);
  await page.waitForTimeout(1000); report(name, await sample(4));
}
await page.evaluate(() => { const G = window.TT.G; G.mode = 'page'; G.page.auto = true; G.page.start(); });
await page.waitForTimeout(2500); report('the typed page (style shift)', await sample(3));
console.log('script time over 25 ms:', JSON.stringify(await page.evaluate(() => window.LONG)));
await browser.close();
