// The wayfinder: hidden until asked, right target at every stage of the story, a walkable trail, and it puts itself away.
// Also: word traps, newspapers that teach, strangers without names, and saves made before any of this existed.
// Usage: node tests/way.mjs     Output: shots/way_*.png
import { chromium } from 'playwright';
const b = await chromium.launch({ headless: false, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--force_high_performance_gpu', '--window-position=-2400,-1400', '--disable-features=CalculateNativeWinOcclusion', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.setDefaultTimeout(5000); let fails = 0; p.on('pageerror', (e) => { fails++; console.log('[pageerror]', e.message); });
const ok = (n, c, x = '') => { console.log((c ? 'ok   ' : 'FAIL ') + n + (x ? '  ' + x : '')); if (!c) fails++; };
await p.goto('http://localhost:8123/'); await p.waitForFunction(() => window.TT?.ready);
const play = () => p.evaluate(async () => { const G = TT.G; G.newGame(); for (let i = 0; i < 40 && G.mode !== 'play'; i++) { G.ui.cardNext?.(); await new Promise((q) => setTimeout(q, 60)); } G.S.flags.policeMet = true; });
await play(); await p.waitForTimeout(600);
const shown = () => p.evaluate(() => ({ way: document.getElementById('way').classList.contains('show'), n: TT.G.way.m.count, on: TT.G.way.on, txt: document.querySelector('#way .w-t').innerText }));
let s = await shown(); ok('nothing is shown out of the box', !s.way && !s.n);
await p.keyboard.press('KeyH'); await p.waitForTimeout(500); s = await shown(); ok('one key brings it up', s.way && s.n > 0, s.txt.replace(/\n/g, ' | ')); await p.screenshot({ path: 'shots/way_0.png' });
await p.keyboard.press('KeyH'); await p.waitForTimeout(120); s = await shown(); ok('the same key puts it away', !s.way && !s.n);
await p.click('#obj-w'); await p.waitForTimeout(200); ok('so does clicking the card', (await shown()).way); await p.click('#obj-w');
const B = { intro: true, briefed: true, policeMet: true };
const stages = [
  ['find the docker', B, {}, 'docker', [60, -96]], ['message to Marija', { ...B, dockerMet: true, msg: 'carry' }, {}, 'marija', [-40, -103]], ['back to Jože', { ...B, dockerMet: true, msg: 'done' }, {}, 'docker', [40, 66]],
  ['ticket in hand', { ...B, dockerMet: true, msg: 'done', ticket: true }, {}, 'pawn', [-30, -30]], ['thinks it is four crowns', { ...B, ticket: true, zMet: true, priceTold: true }, { money: 4 }, 'pawn', [60, -47]],
  ['short of money', { ...B, ticket: true, zMet: true, priceTold: true }, { money: 3 }, 'svevo', [16, 92]], ['carrying the novel', { ...B, ticket: true, zMet: true, priceTold: true, book: 1 }, { money: 3 }, 'joyce', [10, -60]],
  ['oranges on the quay', { ...B, ticket: true, zMet: true, priceTold: true, book: 3, crate: 1 }, { money: 3, props: { crate: { x: -30, z: -104, ground: true } } }, 'prop_crate', [-20, -60]], ['carrying oranges', { ...B, ticket: true, zMet: true, priceTold: true, book: 3, crate: 1 }, { money: 3, carry: 'crate' }, 'stalls', [-32, -104]],
  ['machine dropped', { ...B, machine: 'typewriter', paid: true }, { props: { typewriter: { x: 60, z: -47, ground: true } } }, 'prop_typewriter', [10, 66]], ['machine in arms', { ...B, machine: 'typewriter', paid: true }, { carry: 'typewriter' }, 'joyce', [16, 92]],
  ['wrong machine dropped', { ...B, machine: 'sewing' }, { props: { sewing: { x: 30, z: -47, ground: true } } }, 'prop_sewing', [10, 66]], ['wrong machine delivered', { ...B, machine: 'sewing', sewingDelivered: true }, {}, 'pawn', [100, -96]], ['Lady Burton engaged', { ...B, zMet: true, deal: 'chapter' }, {}, 'pawn', [44, 110]],
];
let worst = 0;
for (const [i, [name, F, S, want, at]] of stages.entries()) {
  const r = await p.evaluate(async ([F, S, at]) => {
    const G = TT.G; G.way.off(); G.S.flags = { ...F, fallHint: true }; G.S.money = S.money ?? 3; G.S.carry = S.carry || null; G.S.props = S.props || {}; G.syncProps(); G.wind.phase = 'calm'; G.wind.timer = 20; const q = { x: at[0], z: at[1] }; G.city.resolve(q, 0.4); G.player.x = q.x; G.player.z = q.z; G.player.fall = 0;
    G.way.toggle(); const T = G.way.target; const f = G.way.pts[1] || T; G.cam.yaw = Math.atan2(-(f.x - q.x), -(f.z - q.z)); G.cam.manual = 5; const t0 = performance.now(); G.way.route(G.player, T); const ms = performance.now() - t0;
    let blocked = 0; for (const w of G.way.pts) { const k = { x: w.x, z: w.z }; if (G.city.resolve(k, 0.1, true)) blocked++; } const e = G.way.pts.at(-1) || q;
    return { id: T?.id, name: T?.name, look: T?.look, ms, blocked, n: G.way.pts.length, gap: T ? Math.hypot(e.x - T.x, e.z - T.z) : 99 };
  }, [F, S, at]);
  worst = Math.max(worst, r.ms); ok(name, r.id === want && r.gap < 6 && r.blocked === 0, `→ ${r.name} (${r.look}); trail ${r.n} sheets, ${r.blocked} inside walls, ends ${r.gap.toFixed(1)} m off`);
  if ([0, 1, 4, 9].includes(i)) { await p.waitForTimeout(700); await p.screenshot({ path: `shots/way_${i + 1}.png` }); }
}
s = await p.evaluate(() => { const g = TT.G.way.m.geometry, P = g.attributes.position, U = g.attributes.uv; let top = 0, bot = 0; for (let i = 0; i < 4; i++) if (U.getY(i) > 0.5) top += P.getZ(i); else bot += P.getZ(i); return top > bot; }); ok('arrows point forwards', s);
ok('route finding is quick', worst < 12, worst.toFixed(1) + ' ms at worst');
// arrives and tidies up
s = await p.evaluate(async () => { const G = TT.G; G.S.flags = { intro: true, briefed: true, policeMet: true }; G.S.carry = null; G.syncProps(); G.way.off(); G.player.x = -30; G.player.z = -104; G.way.toggle(); const a = G.way.on; const d = G.npc('docker'); G.player.x = d.x + 1.5; G.player.z = d.z + 1; await new Promise((q) => setTimeout(q, 200)); return { a, b: G.way.on, prompt: document.getElementById('prompt').innerText }; });
ok('puts itself away on arrival', s.a && !s.b); ok('strangers have no names yet', /mountain in a cap/.test(s.prompt), s.prompt);
// word traps
const say = (node, id) => p.evaluate(async ([node, id]) => { const G = TT.G; if (G.dialogue.active) G.dialogue.end(); G.next = null; G.mode = 'play'; G.S.flags.isabelMet = true; G.talk(G.npc(id), node); for (let i = 0; i < 60 && G.dialogue.active; i++) { G.dialogue.cool = 0; const v = G.dialogue.view; if (v?.kind === 'choice') { const g = v.opts.findIndex((o) => o.c?.guess); if (g >= 0) return { label: v.opts[g].label, k: v.opts[g].c.guess, g }; } if (v?.kind === 'choice') { G.dialogue.choose(v.opts.filter((o) => !o.ask).length - 1); continue; } G.dialogue.advance(); } return null; }, [node, id]);
const fall = (g) => p.evaluate(async ([i, k]) => { const G = TT.G; G.dialogue.cool = 0; G.dialogue.choose(i); let after = null; for (let n = 0; n < 40 && G.dialogue.active; n++) { G.dialogue.cool = 0; const v = G.dialogue.view; if (v?.kind === 'choice') { after = v.opts.some((o) => o.c?.guess === k); break; } G.dialogue.advance(); } return { knows: G.lex.knows(k), again: !!after }; }, [g.g, g.k]);
for (const [node, id] of [['joyce_intro', 'joyce'], ['docker_first', 'docker'], ['police_stop', 'police'], ['isabel_deal', 'isabel'], ['joyce_idle', 'joyce']]) {
  const g = await say(node, id); if (!g) { ok('trap in ' + node, false); continue; } if (node === 'police_stop') await p.waitForTimeout(150).then(() => p.screenshot({ path: 'shots/way_trap.png' })); const r = await fall(g); ok('trap in ' + node, r.knows && !r.again, g.label);
}
s = await p.evaluate(() => { const G = TT.G; if (G.dialogue.active) G.dialogue.end(); G.mode = 'play'; const n = [...G.lex.words.values()].filter((w) => w.k).length; G.looseEvent('catch', { kind: 'news' }); G.looseEvent('catch', { kind: 'news' }); return [...G.lex.words.values()].filter((w) => w.k).length - n; }); ok('each newspaper teaches a word', s === 2);
await p.evaluate(() => { const G = TT.G; G.prevMode = 'play'; G.mode = 'menu'; G.ui.journal('words'); }); await p.waitForTimeout(200); await p.screenshot({ path: 'shots/way_words.png' }); await p.evaluate(() => TT.G.resume());
s = await p.evaluate(() => { const G = TT.G, d = G.snapshot(); for (const k in d.lex) d.lex[k] = d.lex[k].slice(0, 6); localStorage.setItem('tt_save_v1_3', JSON.stringify(d)); const r = G.load(3); localStorage.removeItem('tt_save_v1_3'); return r && G.mode === 'play' && G.lex.words.size > 5; }); ok('a round-2 save still loads', s);
console.log(fails ? fails + ' FAILED' : 'WAYFINDER AND WORDS: ALL PASSED'); await b.close(); process.exit(fails ? 1 : 0);
