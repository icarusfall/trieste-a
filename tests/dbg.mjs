// Debug helper: node tests/dbg.mjs "query" waitMs "js expression" [shot.png]
import { chromium } from 'playwright';
const [query = '', wait = '2000', expr = '1', shot] = process.argv.slice(2);
const browser = await chromium.launch({ headless: false, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--force_high_performance_gpu', '--window-position=-2400,-1400', '--disable-features=CalculateNativeWinOcclusion', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('[' + m.type() + ']', m.text().slice(0, 300)); });
page.on('pageerror', (e) => console.log('[pageerror]', e.message.slice(0, 400), (e.stack || '').split('\n').slice(0, 5).join(' | ')));
await page.goto('http://localhost:8123/?' + query);
await page.waitForFunction(() => window.TT && window.TT.ready, null, { timeout: 30000 }).catch(() => console.log('not ready'));
await page.waitForTimeout(+wait);
try { console.log(JSON.stringify(await page.evaluate(expr), null, 1)); } catch (e) { console.log('eval error', e.message); }
if (shot) await page.screenshot({ path: shot });
await browser.close();
