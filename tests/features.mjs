// Save and load, remapped keys and subtitles, tested through the real menus and the real keyboard.
// Usage: node tests/features.mjs      (needs: node tools/serve.mjs 8123)
import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: false, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--force_high_performance_gpu', '--window-position=-2400,-1400', '--disable-features=CalculateNativeWinOcclusion', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } }); page.setDefaultTimeout(8000);
const errors = []; page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
let bad = 0; const ok = (name, v, extra = '') => { if (!v) bad++; console.log((v ? 'PASS ' : 'FAIL ') + name + (extra !== '' ? '  ' + JSON.stringify(extra) : '')); };
const ev = (f, a) => page.evaluate(f, a), wait = (ms) => page.waitForTimeout(ms), click = (t) => page.locator('#menu').getByText(t, { exact: true }).first().click();
const ready = () => page.waitForFunction(() => window.TT && window.TT.ready, null, { timeout: 30000 });
const skip = async (key) => { for (let i = 0; i < 12 && await ev(() => window.TT.G.mode !== 'play'); i++) { await page.keyboard.press(key); await wait(350); } };
await page.goto('http://localhost:8123/'); await ready();
// remap: walk forward I, talk Q
await click('Options');
for (const [a, k] of [['forward', 'i'], ['interact', 'q']]) { await page.locator(`[data-key="${a}"]`).click(); await page.keyboard.press(k); await wait(100); }
ok('options show the new key', (await page.locator('[data-key="forward"]').textContent()) === 'I');
await page.reload(); await ready(); ok('keys survive a reload', await ev(() => JSON.parse(localStorage.getItem('tt_keys_v1')).interact === 'KeyQ'));
await click('New game'); await skip('q'); ok('new game starts with the remapped talk key', await ev(() => window.TT.G.mode === 'play'));
await ev(() => { const G = window.TT.G; G.player.x = 60; G.player.z = -47; G.cam.yaw = 1.57; }); const at = () => ev(() => [window.TT.G.player.x, window.TT.G.player.z]);
let a = await at(); await page.keyboard.down('w'); await wait(500); await page.keyboard.up('w'); let b = await at(); const oldD = Math.hypot(b[0] - a[0], b[1] - a[1]);
await page.keyboard.down('i'); await wait(700); await page.keyboard.up('i'); const c = await at(); const newD = Math.hypot(c[0] - b[0], c[1] - b[1]); ok('I walks, W no longer does', newD > 1 && oldD < newD / 2, { W: +oldD.toFixed(2), I: +newD.toFixed(2) });
// a state worth saving, saved through the menu, spoiled, then loaded after a full page reload
await ev(() => { const G = window.TT.G; G.S.money = 17; G.S.flags.ticket = true; G.addItem('ticket'); G.lex.learn('it:quaranta'); G.gossip.seed('marija', 'curse', 2, 'you', 5, 'the Corso'); G.giveMachine('typewriter'); G.player.x = 20; G.player.z = 92; });
const state = () => ev(() => { const G = window.TT.G; return { money: G.S.money, ticket: !!G.S.flags.ticket, items: G.S.items.length, word: G.lex.knows('it:quaranta'), rumour: G.gossip.stage('marija', 'curse'), carry: G.S.carry, pages: G.S.pages, act: G.S.act, near: Math.hypot(G.player.x - 20, G.player.z - 92) < 3 }; });
await page.keyboard.press('Escape'); await wait(200); const before = await state(); await click('Save'); await page.locator('[data-s="2"]').click(); await wait(200);
await page.reload(); await ready(); await click('Load'); await page.locator('[data-s="2"]').click(); await wait(400); const after = await state();
ok('slot 2 restores the game after a reload', JSON.stringify(before) === JSON.stringify(after), after);
// subtitles: an overheard line shows when on and not when off
const heard = () => ev(async () => { const G = window.TT.G; document.querySelectorAll('.sub, #ambient > *, #subs > *').forEach((e) => e.remove()); const n = document.body.innerText.length; G.ui.ambient('Tonin', 'SUBTITLE-PROBE'); await new Promise((r) => setTimeout(r, 150)); return document.body.innerText.includes('SUBTITLE-PROBE'); });
ok('subtitles on: overheard speech is written', await heard()); await wait(100);
await page.keyboard.press('Escape'); await wait(200); await click('Options'); await page.locator('[data-k="subtitles"]').click(); await click('Back'); await click('Back to the wind');
await ev(() => { for (const e of [...document.querySelectorAll('*')].reverse()) if (e.children.length === 0 && e.textContent.includes('SUBTITLE-PROBE')) e.remove(); }); ok('subtitles off: it is not', !(await heard()));
ok('no console errors', errors.length === 0, errors.slice(0, 3));
await browser.close(); console.log(bad ? `${bad} FAILED` : 'ALL PASSED'); process.exit(bad ? 1 : 0);
