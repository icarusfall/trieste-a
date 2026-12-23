// Time from opening the link to being in control, on an emulated 50 Mbps / 40 ms connection with an empty cache.
// Usage: node tests/load.mjs      (needs: node tools/serve.mjs 8123)
import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: false, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--force_high_performance_gpu', '--window-position=-2400,-1400', '--disable-features=CalculateNativeWinOcclusion', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding'] });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } }); const cdp = await page.context().newCDPSession(page);
await cdp.send('Network.enable'); await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 40, downloadThroughput: 50e6 / 8, uploadThroughput: 10e6 / 8 });
let bytes = 0; cdp.on('Network.loadingFinished', (e) => { bytes += e.encodedDataLength; });
const t0 = Date.now(); await page.goto('http://localhost:8123/'); await page.waitForFunction(() => window.TT && window.TT.ready); const title = Date.now() - t0, b1 = bytes;
await page.locator('#menu').getByText('New game', { exact: true }).click(); for (let i = 0; i < 20 && await page.evaluate(() => window.TT.G.mode !== 'play'); i++) { await page.keyboard.press('e'); await page.waitForTimeout(150); }
console.log(`title screen usable after ${title} ms (${(b1 / 1048576).toFixed(2)} MB); walking after ${Date.now() - t0} ms, prologue cards skipped; renderer ${await page.evaluate(() => window.TT.renderer)}`); await browser.close();
