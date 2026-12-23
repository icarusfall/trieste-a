// Autopilot for the automated playthrough (tests/playthrough.mjs, or ?bot=A / ?bot=B in the address bar).
// It plays through the same input layer as a person: it steers, braces, presses the talk key and picks
// dialogue options by their text. It does not set flags, move the player or skip anything.
import { input } from './input.js';
import { POI } from './city.js';

const ALWAYS = ['Give it back.', 'Show him the pawn ticket.', '“Schülerin', '“Schreibmaschine!', 'Press a key', 'Curtsey'];
const P = (s, n = 1) => ({ s, n });
const ROUTES = {
  // A — the patient way: earn the ticket, earn the money, plant one lie and let the town bring the price down
  A: [
    ['new'], ['talk', 'joyce', [P('Tajp'), P('Pawned where'), P('And money')]], ['wait', (G) => G.S.flags.briefed],
    ['talk', 'docker', [P('It suits you'), P('I will tell her'), P('Is there paid work')]], ['crate'],
    ['talk', 'marija', [P('From Macedonia'), P('Give her Jože')]], ['talk', 'docker', []],
    ['talk', 'svevo', [P('typewriter is in pawn'), P('Take the cigarette', 1), P('German word', 2)], (G) => G.S.flags.book >= 1 && G.S.flags.cigs >= 1 && G.S.flags.german >= 2], ['talk', 'joyce', [P('English lesson', 1)], (G) => G.S.flags.book >= 2], ['talk', 'svevo', [P('He has read it twice')], (G) => G.S.flags.book === 3],
    ['talk', 'tonin', [P('Sell him the truth')]], ['sign', 'typewriter'],
    ['talk', 'zanetti', [P('Show him the pawn ticket'), P('Pay the four'), P('Tell him the machine is cursed')], (G) => G.S.flags.priceTold && G.S.flags.zTried],
    ['talk', 'marija', [P('Tell her the Irishman')], (G) => G.gossip.stage('marija', 'curse') >= 1], ['afford'],
    ['talk', 'zanetti', [P('Pay the ', 9), P('«Per scriver!»')], (G) => G.S.flags.paid || G.S.flags.machine === 'typewriter'], ['wait', (G) => G.S.carry === 'typewriter'], ['carryTo', 'joyce'], ['talk', 'joyce', []], ['end'],
  ],
  // B — the quick way: a dead lady, the wrong machine, and a promise kept
  B: [
    ['new'], ['talk', 'joyce', [P('Where is it'), P('Say nothing'), P('One lesson')]], ['wait', (G) => G.S.flags.briefed],
    ['sign', 'hats'], ['talk', 'zanetti', [P('Ask for Professor Joyce'), P('Tell him the machine is cursed')], (G) => G.S.flags.zTried], ['sign', 'arch'],
    ['talk', 'isabel', [P('are you dead'), P('Tell her what the sign'), P('Ask her to frighten'), P('Promise her')]],
    ['goto', POI.pawn.x + 0.5, POI.pawn.z + 3.2], ['wait', (G) => G.S.carry, [P('«Per cuser!»')]], ['carryTo', 'joyce'], ['talk', 'joyce', []],
    ['talk', 'zanetti', []], ['wait', (G) => G.S.carry === 'typewriter'], ['carryTo', 'joyce'], ['talk', 'joyce', [P('Give her the chapter')]], ['end'],
  ],
};

export class Bot {
  constructor(G, route) { this.G = G; this.plan = ROUTES[route] || ROUTES.A; this.i = 0; this.t = 0; this.gt = 0; this.path = null; this.used = {}; this.prefs = []; this.press = 0; this.stuckT = 0; this.sx = 0; this.sz = 0; this.jit = 0; this.done = false; this.fail = null; G.page.auto = true; this.log('route ' + route); }
  log(s) { const T = window.TT; const G = this.G; const line = `[${Math.round(G.S.t)}s] ${s}`; T.log.push(line); console.log('BOT ' + line); }
  next() { this.log('done: ' + JSON.stringify(this.plan[this.i].slice(0, 2))); this.i++; this.gt = 0; this.path = null; this.used = {}; this.started = false; if (this.i >= this.plan.length) { this.done = true; window.TT.botDone = true; } }
  update(dt) {
    const G = this.G, v = input.virtual; v.move = null; v.hold.clear(); this.t += dt; this.press -= dt; if (this.done || this.fail) return;
    const step = this.plan[this.i], kind = step[0]; this.gt += dt;
    if (this.gt > 900) { this.fail = JSON.stringify(step.slice(0, 2)); window.TT.botFail = this.fail; this.log('FAILED at ' + this.fail + ' mode ' + G.mode); return; }
    if (G.ui.cardNext) { if (this.press <= 0) { v.press.add('interact'); this.press = G.mode === 'ending' ? 1.3 * (G.timeScale || 1) : 0.5; } return; }
    if (G.mode === 'title') { if (kind === 'new' && !this.started) { this.started = true; G.newGame(); } else if (window.TT.ended) { this.log('the end'); this.done = true; window.TT.botDone = true; } return; }
    if (kind === 'new') { if (G.mode === 'play') this.next(); return; }
    if (G.mode === 'page' || G.mode === 'ending' || G.mode === 'cards') return;
    if (G.mode === 'talk') { this.converse(step); return; }
    if (G.mode !== 'play') return;
    const p = G.player, S = G.S;
    if (kind === 'wait') { if (step[1](G)) this.next(); return; }
    if (kind === 'end') return;
    if (kind === 'talk') {
      const n = G.npc(step[1]);
      if (this.started && !G.dialogue.active) { if (!step[3] || step[3](G)) { this.next(); return; } this.started = false; this.press = 1.2; } // conversation over; again if it did not do the job
      // a typewriter left on the paving comes first
      if (this.fetch()) return;
      const tx = n.inBooth ? POI.pawn.x : n.x, tz = n.inBooth ? POI.pawn.z + 1.6 : n.z;
      if (G.people.nearest(p.x, p.z) === n && Math.hypot(tx - p.x, tz - p.z) < 2.4) { if (this.press <= 0 && p.fall <= 0) { v.press.add('interact'); this.press = 0.6; } }
      else this.nav(tx, tz, dt, 1.6);
      return;
    }
    if (kind === 'goto') { if (Math.hypot(step[1] - p.x, step[2] - p.z) < 1.5) this.next(); else this.nav(step[1], step[2], dt); return; }
    if (kind === 'sign') { const s = G.city.signs.find((q) => q.id === step[1]); if (S.flags['sign_' + step[1]] || !s) { this.next(); return; } if (Math.hypot(s.x - p.x, s.z - p.z) < 4.5 && !G.people.nearest(p.x, p.z)) { if (this.press <= 0) { v.press.add('interact'); this.press = 0.6; } } else this.nav(s.x, s.z, dt, 2.5); return; }
    if (kind === 'crate') {
      if (S.flags.crate === 2 || (S.flags.crate === 0 && this.started)) { this.next(); return; } this.started = true;
      if (S.carry === 'crate') { this.nav(-60, -129.6, dt); return; }
      const L = G.props.crate.L; if (!L) { this.next(); return; } if (Math.hypot(L.x - p.x, L.z - p.z) < 1.4) { if (this.press <= 0) { v.press.add('carry'); this.press = 0.6; } } else this.nav(L.x, L.z, dt, 1.0); return;
    }
    if (kind === 'afford') { // loiter by the pawnshop while the town does the work
      if (!this.started) { this.started = true; this.log('waiting for the rumour; price ' + G.price() + ', purse ' + S.money); }
      if (G.price() <= S.money) { this.log('price is now ' + G.price() + ' (fear ' + G.gossip.fear() + ')'); this.next(); return; }
      if (Math.hypot(24 - p.x, 93 - p.z) > 2) this.nav(24, 93, dt); return;
    }
    if (kind === 'carryTo') { if (this.fetch()) return; if (!S.carry) return; const n = G.npc(step[1]); if (Math.hypot(n.x - p.x, n.z - p.z) < 2.6) this.next(); else this.nav(n.x + 0.6, n.z + 1.6, dt, 1.2); }
  }
  /** If a machine of ours is lying on the ground, go and pick it up. Loose pages nearby are worth a detour too. */
  fetch() {
    const G = this.G, p = G.player, S = G.S, v = input.virtual; if (S.carry) return false;
    for (const k of ['typewriter', 'sewing']) { const L = G.props[k].L; if (!L || (k === 'sewing' && S.flags.sewingDelivered)) continue; if (Math.hypot(L.x - p.x, L.z - p.z) < 1.4) { if (this.press <= 0 && p.fall <= 0) { v.press.add('carry'); this.press = 0.5; } } else this.nav(L.x, L.z, 1 / 60, 1.0); return true; }
    return false;
  }
  nav(tx, tz, dt, stop = 0.6) {
    const G = this.G, p = G.player, v = input.virtual;
    if (p.fall > 0) return; if (G.needBrace()) { v.hold.add('brace'); return; }
    // a loose page of the chapter close by: run it down
    const pg = G.wind.loose.find((L) => L.chapter && !L.wet && Math.hypot(L.x - p.x, L.z - p.z) < 14 && L.y < 2.2); if (pg && G.S.pages < 7) { tx = pg.x; tz = pg.z; stop = 0; this.path = null; }
    this.rp = (this.rp || 0) - dt;
    if (!this.path || this.rp <= 0 || Math.hypot(this.ptx - tx, this.ptz - tz) > 2.5) { this.path = pg ? [{ x: tx, z: tz }] : G.city.path(p.x, p.z, tx, tz); this.pi = 0; this.rp = 2.5; this.ptx = tx; this.ptz = tz; }
    while (this.pi < this.path.length - 1 && Math.hypot(this.path[this.pi].x - p.x, this.path[this.pi].z - p.z) < 0.9) this.pi++;
    const w = this.path[Math.min(this.pi, this.path.length - 1)]; let dx = w.x - p.x, dz = w.z - p.z; const d = Math.hypot(dx, dz);
    if (this.pi >= this.path.length - 1 && d < stop) return; if (d < 0.05) return; dx /= d; dz /= d;
    // unstick
    this.stuckT += dt; if (this.stuckT > 1.5) { const moved = Math.hypot(p.x - this.sx, p.z - this.sz); this.sx = p.x; this.sz = p.z; this.stuckT = 0; if (moved < 0.35) { this.jit = 0.7; this.jd = Math.random() < 0.5 ? 1 : -1; this.path = null; } }
    if (this.jit > 0) { this.jit -= dt; const jx = -dz * this.jd, jz = dx * this.jd; dx = dx * 0.3 + jx; dz = dz * 0.3 + jz; }
    v.move = { x: dx, z: dz }; if (!G.S.carry) v.hold.add('run');
  }
  converse(step) {
    const G = this.G, view = G.dialogue.view, v = input.virtual; if (step[0] === 'talk' && G.dialogue.ctx.npc?.id === step[1]) this.started = true; if (!view || this.press > 0 || G.dialogue.cool > 0) return; this.press = 0.12;
    if (view.kind !== 'choice') { v.press.add('interact'); return; }
    const prefs = [...(step[0] === 'talk' || step[0] === 'wait' ? (step[2] || []) : []), ...this.prefs, ...ALWAYS.map((s) => P(s, 3))]; let pick = -1;
    for (const pr of prefs) { const k = view.opts.findIndex((o) => !o.ask && o.label.includes(pr.s)); if (k >= 0 && (this.used[pr.s] || 0) < pr.n) { this.used[pr.s] = (this.used[pr.s] || 0) + 1; pick = k; break; } }
    if (pick < 0) pick = view.opts.findIndex((o) => !o.ask && /^(Go\b|No\. Not that)/.test(o.label));
    if (pick < 0) { const c = view.opts.map((o, i) => i).filter((i) => !view.opts[i].ask); pick = c[c.length - 1] ?? 0; }
    this.log('says: ' + view.opts[pick].label); input.rawPressed.add('Digit' + (pick + 1));
  }
}
