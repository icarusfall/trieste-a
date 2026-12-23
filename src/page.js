// The change of style. When Professor Joyce tells "exactly what happened", the world collapses into ink on
// paper and his account is typed out as it is told: the lines of type are the ground, his memory is the level,
// and a small ink Joyce runs along his own sentences with the typewriter in his arms. Where he is unsure
// the sentence forks; take the wrong word and he strikes it out and starts the line again. The bora blows
// here too, because he remembers it. No loading: the same frame simply turns into a page.
import { input } from './input.js';
import { clamp, smooth } from './util.js';

const INK = '#1b1512', PAPER = '#efe3c6', RED = '#b3261c', PENCIL = '#6f7f96';
const FS = 46, BASE = 640, RISE = 150;
// the account. {gap:n} letters the wind has taken; {knot:[lower, upper]}; {down:n} a new line lower down the page
const SCRIPT = [
  { t: 'Yesterday, at about the hour of vespers, I carried my typewriter' }, { gap: 4 }, { t: 'into the Old Town, with a thirst upon me.' }, { gap: 3 },
  { t: 'I pawned it at the sign of' },
  { knot: [{ t: 'a tavern', no: 'No. The tavern came after. And before.' }, { t: 'three brass balls', ok: 1 }] },
  { t: 'by a Roman arch, for six-and-thirty crowns.' }, { gap: 4 }, { gust: 1 },
  { t: 'The ticket I put, for safety,' },
  { knot: [{ t: 'in the band of my hat', ok: 1 }, { t: 'in my pocket', no: 'My pockets were pawned in 1909.' }] },
  { t: 'and the hat I put upon my head.' }, { gap: 5 },
  { t: 'Then on the Red Bridge the bora' }, { gust: 2 }, { gap: 3 }, { t: 'took the hat, ticket and all,' }, { hat: 1 }, { gap: 4 },
  { t: 'and it was caught by a' }, { mountain: 1 }, { t: 'in a cap.' }, { gap: 2 }, { t: 'That is exactly what happened. Exactly.' }, { end: 1 },
];
const NOTES = { typewriter: 'машина за пишување!', hat: 'шапка', bora: 'ветер', Bridge: 'мост', crowns: 'круни', thirst: '???', arch: 'арка', ticket: 'билет', pawned: '«impegnata»', balls: 'три топки' };

export class Page {
  constructor(G) { this.G = G; this.cv = document.getElementById('page'); this.x = this.cv.getContext('2d'); this.phase = 'off'; this.cover = false; this.auto = false; addEventListener('resize', () => this.resize()); this.resize(); }
  resize() { const c = this.cv, d = Math.min(devicePixelRatio || 1, 1.5); c.width = Math.round(innerWidth * d); c.height = Math.round(innerHeight * d); c.style.width = innerWidth + 'px'; c.style.height = innerHeight + 'px'; this.k = c.height / 1080; this.W = c.width / this.k; }
  build() {
    const x = this.x; x.font = `${FS}px "Special Elite", monospace`; const cw = x.measureText('n').width; this.cw = cw;
    const P = this.plats = [], T = this.texts = [], ev = this.events = []; let cx = 260, id = 0; this.notes = [];
    const put = (t, y, o = {}) => { const w = x.measureText(t).width; const pl = { x0: cx - 6, x1: cx + w + 6, y: y - 34, solid: true, ...o }; const tx = { t, x: cx, y, w, i0: id, pl, ...o }; id += t.length; P.push(pl); T.push(tx); pl.tx = tx; let wx = cx; for (const word of t.split(' ')) { const k = word.replace(/[^A-Za-z]/g, ''); if (NOTES[k]) this.notes.push({ x: wx, y: y - 52, t: NOTES[k], r: ((k.length * 37) % 9 - 4) * 0.012 }); wx += x.measureText(word + ' ').width; } return tx; };
    for (const s of SCRIPT) {
      if (s.t) { put(s.t, BASE); cx = P[P.length - 1].x1 + cw * 0.6; }
      else if (s.gap) { ev.push({ k: 'gap', x: cx, w: s.gap * cw }); cx += s.gap * cw; }
      else if (s.knot) { const x0 = cx + cw; cx = x0; const a = put(s.knot[0].t, BASE, { opt: s.knot[0], knot: ev.length }); cx = x0 + cw * 1.5; const b = put(s.knot[1].t, BASE - RISE, { opt: s.knot[1], knot: ev.length }); const x1 = Math.max(a.x + a.w, b.x + b.w); ev.push({ k: 'knot', x: x0, x1, a, b, done: false }); cx = x1 + cw * 1.6; }
      else if (s.gust) ev.push({ k: 'gust', x: cx - 200, n: s.gust });
      else if (s.hat) ev.push({ k: 'hat', x: cx - 120 });
      else if (s.mountain) { const w = cw * 9; P.push({ x0: cx, x1: cx + w, y: BASE - 34, solid: true }); this.mount = { x: cx, w }; cx += w + cw; }
      else if (s.end) { this.endX = cx - 160; }
    }
    // adjoining pieces of the same line are one piece of ground: only the wind's gaps are gaps
    const row = P.filter((q) => !q.opt || q.opt === undefined).slice(); for (const q of P) { let best = null; for (const n of P) if (n !== q && Math.abs(n.y - q.y) < 5 && n.x0 >= q.x1 - 2 && n.x0 - q.x1 < 44 && (!best || n.x0 < best.x0)) best = n; if (best) q.x1 = best.x0 + 1; }
    this.total = id;
  }
  start() {
    const G = this.G; this.resize(); this.build(); this.phase = 'in'; this.t = 0; this.cover = false; this.cv.style.display = 'block'; this.cv.style.opacity = 0;
    this.p = { x: 300, y: BASE - 34, vx: 0, vy: 0, ground: true, ph: 0, face: 1, duck: false, hat: true }; this.cam = 0; this.reveal = 26; this.gust = 0; this.gustCd = 7; this.msg = null; this.check = 300; this.hat = null; this.falls = 0; this.endT = 0; this.streaks = []; this.clk = 0; this.blown = [];
    G.ui.showHud(false); G.ui.prompt(''); G.audio.sfx('ding');
  }
  finish() { this.phase = 'out'; this.t = 0; this.cover = false; }
  update(dt) {
    const G = this.G, U = G.R.post.uniforms;
    if (this.phase === 'in') { this.t += dt; const k = clamp(this.t / 1.5); U.uInk.value = k; this.cv.style.opacity = smooth(0.45, 1, k); if (k >= 1) { this.phase = 'play'; this.cover = true; } this.draw(dt); return; }
    if (this.phase === 'out') { this.t += dt; const k = clamp(this.t / 1.3); U.uInk.value = 1 - k; this.cv.style.opacity = 1 - smooth(0, 0.6, k); this.draw(dt); if (k >= 1) { this.phase = 'off'; this.cv.style.display = 'none'; U.uInk.value = 0; G.ui.showHud(true); G.pageDone(); } return; }
    if (this.phase !== 'play') return;
    const p = this.p, cw = this.cw; this.t += dt;
    // typing runs ahead of the runner
    const want = this.texts.filter((t) => t.x < p.x + 1150).reduce((a, t) => Math.max(a, t.i0 + t.t.length), 0); if (this.reveal < want) { this.reveal = Math.min(want, this.reveal + dt * 34); this.clk -= dt; if (this.clk <= 0) { this.clk = 0.07; G.audio.sfx('clack', 0.3); } }
    if (this.msg) { this.msg.t -= dt; if (this.msg.t <= 0) { const m = this.msg; this.msg = null; if (m.then) m.then(); } this.draw(dt); return; }
    // controls (or the autopilot)
    let mv = (input.held('right') ? 1 : 0) - (input.held('left') ? 1 : 0), jump = input.hit('forward') || input.hit('brace') || input.rawPressed.has('ArrowUp'), duck = input.held('back');
    if (input.held('camRight')) mv = 1; if (input.held('camLeft')) mv = -1;
    if (this.auto) [mv, jump, duck] = this.pilot();
    // the bora, as remembered
    this.gustCd -= dt; if (this.gustCd <= 0 && this.gust <= 0) { this.gust = 2.3; this.gustCd = 6.5 + Math.random() * 3; G.audio.sfx('whoosh'); }
    for (const e of this.events) if (e.k === 'gust' && !e.done && p.x > e.x) { e.done = true; this.gust = 2.6; this.gustCd = 7; G.audio.sfx('whoosh'); }
    const blowing = this.gust > 0 && this.gust < 1.9; if (this.gust > 0) this.gust -= dt;
    p.duck = duck && p.ground;
    let vx = p.duck ? 0 : mv * 340; if (blowing && !p.duck) vx -= p.ground ? 430 : 560;
    if (mv) p.face = mv; if (jump && p.ground && !p.duck) { p.vy = -900; p.ground = false; G.audio.sfx('tick'); }
    p.vy += 2400 * dt; const py = p.y; p.x += vx * dt; p.y += p.vy * dt; p.x = Math.max(200, p.x); p.ground = false;
    for (const pl of this.plats) if (pl.solid && p.x > pl.x0 && p.x < pl.x1 && py <= pl.y + 10 && p.y >= pl.y && p.vy >= 0) { p.y = pl.y; p.vy = 0; p.ground = true; p.on = pl; }
    if (p.ground && Math.abs(vx) > 10) p.ph += dt * 13; p.vx = vx;
    if (p.ground && p.on && !p.on.opt && p.on.x0 + 60 > this.check && p.x > p.on.x0 + 30 && p.x < p.on.x0 + 90) this.check = p.on.x0 + 60;
    // fell between the lines
    if (p.y > 1250) { this.falls++; G.audio.sfx('bad'); if (this.falls >= 3) { for (const e of this.events) if (e.k === 'gap' && e.x > this.check - 100 && !e.fill) { e.fill = true; this.plats.push({ x0: e.x - 8, x1: e.x + e.w + 8, y: BASE - 34, solid: true, patch: e }); this.falls = 0; break; } } this.say('— where was I? —', 1.0, () => this.respawn()); }
    // forks in the account
    for (const e of this.events) if (e.k === 'knot' && !e.done && p.ground && p.on && p.on.knot !== undefined && (p.on === e.a.pl || p.on === e.b.pl) && p.x > p.on.x0 + (p.on.x1 - p.on.x0) * 0.45) {
      const tx = p.on.tx, other = tx === e.a ? e.b : e.a;
      if (tx.opt.ok) { e.done = true; other.struck = 1; other.pl.solid = other === e.a; G.audio.sfx('good'); this.check = tx.x + 20; this.checkY = tx.pl.y; }
      else { tx.struck = 1; G.audio.sfx('bad'); this.say(tx.opt.no, 2.6, () => { tx.pl.solid = false; tx.dead = true; this.respawn(e.x - 120); G.audio.sfx('ding'); }); }
    }
    // the hat goes
    for (const e of this.events) if (e.k === 'hat' && !e.done && p.x > e.x) { e.done = true; p.hat = false; this.hat = { x: p.x, y: p.y - 150, vx: 520, vy: -420, r: 0 }; this.gust = 2.4; G.audio.sfx('whoosh'); }
    if (this.hat && !this.hat.caught) { const h = this.hat, m = this.mount; h.vy += 500 * dt; h.x += h.vx * dt; h.y += h.vy * dt; h.r += dt * 9; const tx = m.x + m.w * 0.5, ty = BASE - 250; if (h.x > tx - 500) { h.x += (tx - h.x) * dt * 2.2; h.y += (ty - h.y) * dt * 2.6; h.vx *= 0.96; h.vy *= 0.9; if (Math.hypot(h.x - tx, h.y - ty) < 14) { h.caught = true; h.x = tx; h.y = ty; h.r = -0.2; G.audio.sfx('thud'); } } }
    if (p.x > this.endX) { this.endT += dt; if (this.endT > 1.6) this.finish(); }
    this.draw(dt);
  }
  say(t, dur, then) { this.msg = { text: t, t: dur, d: dur, then }; }
  respawn(x) { const p = this.p; p.x = x ?? this.check; p.y = (x ? BASE - 34 : this.checkY ?? BASE - 34) - 4; if (x) this.checkY = null; p.vy = 0; p.vx = 0; }
  /** Autopilot for the automated playthrough: it plays the page with the same physics as a person would. */
  pilot() {
    const p = this.p; if (this.gust > 0 && p.ground) return [0, false, true];
    let jump = false; const on = p.on;
    if (p.ground && on) {
      const nextGap = !this.plats.some((q) => q.solid && q !== on && Math.abs(q.y - on.y) < 5 && q.x0 <= on.x1 + 14 && q.x1 > on.x1 + 14);
      if (nextGap && p.x > on.x1 - 26) { if (this.gustCd < 1.2) return [0, false, false]; jump = true; }
      for (const e of this.events) if (e.k === 'knot' && !e.done) { const up = e.b.opt.ok ? !e.b.dead : e.a.dead; if (up && on.y > BASE - 60 && p.x > e.x - 12 && p.x < e.x + 60) jump = true; }
    }
    return [1, jump, false];
  }
  draw(dt) {
    const x = this.x, k = this.k, p = this.p, W = this.W; x.setTransform(k, 0, 0, k, 0, 0);
    x.fillStyle = PAPER; x.fillRect(0, 0, W, 1080);
    this.cam += (clamp(p.x - W * 0.36, 0, 1e6) - this.cam) * Math.min(1, dt * 5); const cx = this.cam;
    // paper: margin rule, fibres, the roller shadow
    x.strokeStyle = 'rgba(179,38,28,0.35)'; x.lineWidth = 2; x.beginPath(); x.moveTo(150 - cx * 0.0, 0); x.lineTo(150, 1080); x.stroke();
    x.fillStyle = 'rgba(27,21,18,0.05)'; for (let i = 0; i < 70; i++) { const fx = ((i * 733 - cx * 0.2) % (W + 200) + W + 200) % (W + 200) - 100, fy = (i * 397) % 1080; x.fillRect(fx, fy, 30 + (i % 5) * 14, 1.2); }
    x.fillStyle = 'rgba(27,21,18,0.07)'; x.fillRect(0, 0, W, 60); x.fillRect(0, 1020, W, 60);
    x.font = '30px "Special Elite", monospace'; x.fillStyle = 'rgba(27,21,18,0.55)'; x.textBaseline = 'alphabetic'; x.fillText('J. A. J. — Trieste — Feb. 1912 — as told to N.', 190, 120);
    x.save(); x.translate(-cx, 0);
    // type
    x.font = `${FS}px "Special Elite", monospace`;
    for (const t of this.texts) {
      if (t.x - cx > W + 100 || t.x + t.w - cx < -100) continue; const n = Math.floor(this.reveal) - t.i0; if (n <= 0) continue; const s = t.t.slice(0, n);
      x.fillStyle = t.dead ? 'rgba(27,21,18,0.3)' : t.opt ? RED : INK; x.fillText(s, t.x, t.y);
      if (t.struck) { t.struck = Math.min(t.t.length + 1, t.struck + dt * 30); x.fillStyle = INK; x.fillText('x'.repeat(Math.min(t.t.length, Math.floor(t.struck))), t.x, t.y); }
    }
    // patched gaps, blown letters
    for (const pl of this.plats) if (pl.patch) { x.fillStyle = 'rgba(27,21,18,0.55)'; x.fillText('-'.repeat(Math.round(pl.patch.w / this.cw)), pl.patch.x, BASE); }
    for (const e of this.events) if (e.k === 'gap' && !e.fill && e.x - cx < W && e.x - cx > -300) { x.fillStyle = 'rgba(27,21,18,0.28)'; for (let i = 0; i < Math.round(e.w / this.cw); i++) { const a = this.t * 2 + i * 1.7 + e.x; x.save(); x.translate(e.x + i * this.cw - 26 - Math.sin(a) * 14, BASE + 70 + Math.sin(a * 1.3) * 26 + i * 16); x.rotate(Math.sin(a) * 0.8); x.fillText('aeiou'[i % 5], 0, 0); x.restore(); } }
    for (const e of this.events) if (e.k === 'knot' && !e.done && e.x - cx < W) { x.strokeStyle = RED; x.lineWidth = 3; x.beginPath(); x.moveTo(e.x - 6, BASE - RISE - 30); x.quadraticCurveTo(e.x - 30, BASE - RISE / 2 - 20, e.x - 6, BASE - 6); x.stroke(); x.font = 'italic 26px Alegreya, serif'; x.fillStyle = RED; x.fillText('…or was it?', e.x - 40, BASE - RISE - 60); x.font = `${FS}px "Special Elite", monospace`; }
    // Neda's pencil in the margins of his English
    x.font = 'italic 27px Alegreya, serif'; x.fillStyle = PENCIL; for (const n of this.notes) { if (n.x - cx > W || n.x - cx < -200) continue; const idx = this.texts.find((t) => n.x >= t.x && n.x <= t.x + t.w); if (idx && Math.floor(this.reveal) - idx.i0 < (n.x - idx.x) / this.cw + 6) continue; x.save(); x.translate(n.x, n.y - (idx && idx.opt ? 0 : 0)); x.rotate(n.r); x.fillText(n.t, 0, 0); x.restore(); }
    // the mountain
    if (this.mount && this.mount.x - cx < W + 200 && this.reveal >= this.total - 60) this.drawMountain(x);
    if (this.hat) this.drawHat(x, this.hat.x, this.hat.y, this.hat.r);
    this.drawJoyce(x);
    x.restore();
    // wind
    if (this.gust > 0) { const warn = this.gust >= 1.9; x.strokeStyle = warn ? 'rgba(179,38,28,0.5)' : 'rgba(27,21,18,0.55)'; x.lineWidth = 3; for (let i = 0; i < 16; i++) { const yy = 180 + ((i * 137) % 760), ph = (this.t * (warn ? 0.6 : 2.2) + i * 0.37) % 1, xx = W * (1.1 - ph * 1.3); x.beginPath(); x.moveTo(xx, yy); x.lineTo(xx + (warn ? 60 : 240), yy + Math.sin(i) * 6); x.stroke(); } if (warn) { x.font = 'italic 34px Alegreya, serif'; x.fillStyle = RED; x.fillText('the bora —', W - 330, 200); } }
    if (this.msg) { const a = clamp((this.msg.d - this.msg.t) * 3); x.font = 'italic 40px Alegreya, serif'; x.fillStyle = `rgba(179,38,28,${a})`; const tw = x.measureText(this.msg.text).width; x.fillText(this.msg.text, clamp(p.x - cx - tw / 2, 170, W - tw - 40), p.y - 330 < 150 ? 180 : Math.min(BASE - 330, p.y - 250)); }
    // how to
    x.font = '26px "Special Elite", monospace'; x.fillStyle = 'rgba(27,21,18,0.6)';
    x.fillText(`${input.label('left')} ${input.label('right')}  run      ${input.label('forward')} / ${input.label('brace')}  jump      ${input.label('back')}  hold on to the line when it blows`, 190, 1000);
  }
  drawHat(x, hx, hy, r) { x.save(); x.translate(hx, hy); x.rotate(r); x.fillStyle = PAPER; x.strokeStyle = INK; x.lineWidth = 4; x.beginPath(); x.rect(-17, -20, 34, 18); x.fill(); x.stroke(); x.beginPath(); x.moveTo(-30, -2); x.lineTo(30, -2); x.stroke(); x.fillStyle = RED; x.fillRect(-17, -9, 34, 6); x.fillStyle = PAPER; x.fillRect(4, -15, 12, 8); x.strokeRect(4, -15, 12, 8); x.restore(); }
  drawMountain(x) {
    const m = this.mount, cx = m.x + m.w / 2, by = BASE - 34; x.fillStyle = INK; x.strokeStyle = INK; x.lineWidth = 6;
    x.beginPath(); x.moveTo(m.x + 10, by); x.lineTo(m.x + 40, by - 150); x.quadraticCurveTo(cx, by - 215, m.x + m.w - 40, by - 150); x.lineTo(m.x + m.w - 10, by); x.closePath(); x.fill();
    x.beginPath(); x.arc(cx, by - 196, 30, 0, 7); x.fillStyle = PAPER; x.fill(); x.stroke(); x.fillStyle = INK; x.fillRect(cx - 34, by - 222, 68, 12); x.fillRect(cx - 34, by - 214, 84, 6);
    x.fillStyle = PAPER; x.font = '30px "Special Elite", monospace'; x.fillText('MOUNTAIN', cx - 74, by - 60);
    // an arm, raised, casual
    if (this.hat) { x.lineWidth = 16; x.beginPath(); x.moveTo(cx + 60, by - 150); x.lineTo(cx + 26, by - 232); x.stroke(); }
  }
  drawJoyce(x) {
    const p = this.p, s = Math.sin(p.ph), c = Math.cos(p.ph), air = !p.ground, d = p.duck; x.save(); x.translate(p.x, p.y); x.scale(p.face, 1);
    if (this.gust > 0 && this.gust < 1.9 && !d) x.rotate(-0.22); x.strokeStyle = INK; x.fillStyle = INK; x.lineWidth = 6; x.lineCap = 'round';
    const hip = d ? -38 : -62, sh = d ? -70 : -118, L = (a, b, e, f) => { x.beginPath(); x.moveTo(a, b); x.lineTo(e, f); x.stroke(); };
    // legs: all knees
    const k1 = air ? 22 : s * 24, k2 = air ? -18 : -s * 24; L(0, hip, k1 + 8, hip / 2); L(k1 + 8, hip / 2, k1 - 4, 0); L(0, hip, k2 + 8, hip / 2); L(k2 + 8, hip / 2, k2 - 4, 0);
    L(0, hip, d ? 14 : 5, sh); // spine
    const hx = d ? 20 : 8, hy = sh - 24; x.beginPath(); x.arc(hx, hy, 17, 0, 7); x.fillStyle = PAPER; x.fill(); x.stroke();
    x.lineWidth = 3; x.beginPath(); x.arc(hx + 4, hy - 2, 6, 0, 7); x.stroke(); x.beginPath(); x.arc(hx + 15, hy - 2, 5, 0, 7); x.stroke(); L(hx + 2, hy + 9, hx + 14, hy + 9); // glasses, moustache
    if (p.hat) this.drawHat(x, hx, hy - 14, -0.08);
    // the typewriter, hugged
    x.lineWidth = 6; x.strokeStyle = INK; L(5, sh + 8, 30, sh + 36 + c * 3); x.fillStyle = INK; x.fillRect(22, sh + 22 + c * 3, 44, 30); x.fillStyle = PAPER; x.fillRect(30, sh + 6 + c * 3, 26, 18); x.strokeStyle = INK; x.lineWidth = 2; x.strokeRect(30, sh + 6 + c * 3, 26, 18);
    x.restore();
  }
}
