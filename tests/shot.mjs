// Screenshot helper on the real GPU. Usage: node tests/shot.mjs out.png "query-string" [waitMs] [w] [h]
import { chromium } from 'playwright';
const [out, query = '', wait = '2500', w = '1600', h = '900'] = process.argv.slice(2);
const browser = await chromium.launch({ headless: false, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--force_high_performance_gpu', '--window-position=-2400,-1400', '--disable-features=CalculateNativeWinOcclusion', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding'] });
const page = await browser.newPage({ viewport: { width: +w, height: +h } });
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('[' + m.type() + ']', m.text().slice(0, 300)); });
page.on('pageerror', (e) => console.log('[pageerror]', e.message.slice(0, 400)));
await page.goto('http://localhost:8123/?' + query);
await page.waitForFunction(() => window.TT && window.TT.ready, null, { timeout: 30000 }).catch(() => console.log('not ready'));
await page.waitForTimeout(+wait);
console.log('renderer:', await page.evaluate(() => window.TT?.renderer));
await page.screenshot({ path: out });
await browser.close();
