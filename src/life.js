// The town going about its business: strollers, tram, goods train, pigeons, dogs, and a number of people having
// trouble with the wind. None of it is needed by the story and none of it is saved. Everything answers to the
// same gust the player feels.
import * as THREE from 'three';
import { mat, flutter, board, PAL } from './render.js';
import * as TX from './textures.js';
import { Part, cm } from './chars.js';
import { walk, still, flatten, mesh } from './puppet.js';
import { groundY, BOUNDS } from './city.js';
import { RAIL_X, TRAM_Z, CABS } from './dress.js';
import { clamp, damp, dampAng, lerp, mulberry32, TAU } from './util.js';

const P = () => new Part();
const PLACES = [[-60, 20], [-30, -25], [-80, -20], [-48, -70], [-48, -134], [-80, -106], [-16, -120], [4, -48.6], [40, -48.6], [90, -48.6], [130, -48.6], [150, -96], [76, -96], [108, -70], [66, -20], [14, 20], [40, 42], [90, 42], [33, 75], [57, 89], [-48, 70], [-30, 70], [20, -62], [50, -62], [-70, -36], [-20, 30], [100, 64.5], [70, 88.5], [95, 88.5], [20, 118.5], [80, 118.5], [109, 75], [109, 100], [45, 98], [10.5, 54], [-17, 90], [-17, 58], [66, -80], [14, -20], [-98, -20], [-102, 20], [-130, 0], [-72, -134], [-30, -106], [108, 20], [66, 20], [-85, 10], [-50, -8], [-60, -14], [100, -97], [-4, -70]];
const CROWD = ['gentTop', 'ladyPlum', 'market', 'gentBowler', 'bosniak', 'ladyTeal', 'worker', 'nun', 'porter', 'gentStout', 'maid', 'sailor', 'granny', 'ladyWhite', 'baker', 'gentGreen', 'boy', 'officer', 'fishwife', 'ladyOchre', 'gentBoater', 'girl', 'priest'];
const FAR = 88;
/** Things people shout. The language system garbles them for Neda like anything else she overhears. */
const SHOUTS = {
  umbrella: ['A man under an umbrella', 'tr', '[Torno subito]{back in a moment}!'], dog: ['A lady with a lead', 'it', '[Fido]{Fido}! [Vieni giù]{come down}!'], post: ['A man on a lamp-post', 'tr', '[Mi son de qua]{I am from here}. [Xe normal]{this is normal}.'],
  swim: ['A head in the harbour', 'tr', '[No xe fredo]{it is not cold}! [Xe estivo]{it is summery}!'], tram: ['The tram conductor', 'tr', '[Indrio]{backwards}! [Se torna indrio]{we are going backwards}!'], flag: ['A man with a green flag', 'de', '[Achtung]{look out}! [Der Zug]{the train}! [Irgendwann]{at some point}!'],
  school: ['A nun with a rope', 'sl', '[Kdo manjka]{who is missing}? [Spet Janez]{Janez again}!'], glass: ['Two men with a window', 'tr', '[Pian]{slowly}! [Pian]{slowly}! …[Bon]{well}.'], photo: ['A photographer', 'it', '[Fermi]{keep still}! [Anche lei, padre]{you too, Father}!'],
};

export class Life {
  constructor(G) {
    this.G = G; this.root = new THREE.Group(); G.R.scene.add(this.root); this.acts = []; this.r = mulberry32(1911); this.boxes = []; this.shoutT = 14; this.gullT = 6; this.t = 0;
    this.dummy = new THREE.Object3D(); this.v = new THREE.Vector3();
    this.swinging(); this.balconies(); this.tram(); this.train(); this.birds(); this.smoke(); this.leaves();
    this.piazza(); this.riva(); this.canal(); this.corso(); this.acquedotto(); this.oldTown(); this.cafe(); this.crowd(); this.stage(0, true);
  }
  add(o) { this.root.add(o); return o; }
  /** An act: something at x,z which is only run and drawn when the player is near. */
  act(x, z, objs, fn, range = FAR) { for (const o of objs) this.add(o); const a = { x, z, objs, fn, range, on: true }; this.acts.push(a); return a; }
  /** A person who stays put. With hats and a strong gust, a second pose: one hand on the hat. */
  person(kind, x, z, yaw, o = {}) {
    const hold = o.hold !== false && !o.y; const key = kind + (o.key || '') + (o.mode || '');
    const pick = (k, extra) => { this.geos = this.geos || new Map(); const id = key + k; if ((o.key || (!o.pose && !o.props)) && this.geos.has(id)) return this.geos.get(id); const g = still(kind, { ...o, ...extra }); this.geos.set(id, g); return g; };
    const calm = pick('c', {}), grip = hold ? pick('h', { pose: (r) => { if (o.pose) o.pose(r); r.armR.rotation.set(-2.75, 0, -0.5); r.foreR.rotation.x = -0.9; r.torso.rotation.x += 0.12; } }) : calm;
    const m = mesh(calm), y = o.y ?? groundY(x, z), ph = this.r() * 6; m.position.set(x, y, z); m.rotation.y = yaw;
    this.act(x, z, [m], (t, dt, w) => {
      const g = w > 0.62 ? grip : calm; if (m.geometry !== g) m.geometry = g;
      m.rotation.z = Math.sin(t * 1.3 + ph) * 0.018 + (o.beat ? Math.sin(t * o.beat + ph) * 0.05 : 0); m.rotation.y = yaw + Math.sin(t * 0.5 + ph) * (o.turn ?? 0.1); if (!o.y) m.position.y = y + (o.beat ? Math.abs(Math.sin(t * o.beat)) * 0.05 : 0);
    });
    return m;
  }
  shout(id, x, z, range = 24) {
    const G = this.G, p = G.player; if (this.shoutT > 0 || G.mode !== 'play' || Math.hypot(p.x - x, p.z - z) > range) return; this.shoutT = 26 + this.r() * 14;
    const [who, lang, text] = SHOUTS[id]; G.ui.ambient(who, G.lex.render(lang, text, G.blowProb() * 0.6).html, 5.5, 'over');
  }
  sfx(name, x, z, vol = 1, range = 40) { const p = this.G.player, d = Math.hypot(p.x - x, p.z - z); if (this.G.mode === 'play' && d < range && !this.G.inCafe()) this.G.audio.sfx(name, vol * (1 - d / range)); }
  /** A thin rod or string between two points. */
  link(color, th = 0.02) { const m = new THREE.Mesh(new THREE.BoxGeometry(th, th, 1), mat(color)); m.userData.set = (a, b) => { m.position.set((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); m.scale.z = Math.max(0.01, Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z)); m.lookAt(b.x, b.y, b.z); }; return m; }

  // ------------------------------------------------------------------ strollers
  crowd() {
    this.walkers = []; for (let i = 0; i < 40; i++) { const kind = CROWD[i % CROWD.length], w = walk(kind), m = this.add(mesh(w.idle)); this.walkers.push({ m, w, x: 0, z: 0, yaw: this.r() * 6, ph: this.r(), path: null, pi: 0, wait: 0, fresh: true, v: 0.85 + this.r() * 0.35, stuck: 0 }); }
  }
  focus() { return this.G.mode === 'title' ? { x: -62, z: 0 } : this.G.player; }
  drop(k, first) { // put a stroller down at a place out of sight but not out of reach
    const f = this.focus(), C = this.G.R.camera; let best = null;
    for (let i = 0; i < 14; i++) { const p = PLACES[Math.floor(this.r() * PLACES.length)], d = Math.hypot(p[0] - f.x, p[1] - f.z); if (d > (i < 9 ? 52 : 78) || (!first && d < 16)) continue; this.v.set(p[0], 1.5, p[1]).project(C); const seen = this.v.z < 1 && Math.abs(this.v.x) < 1.1; if (first || !seen || d > 58) { best = p; break; } }
    if (!best) { k.wait = 1 + this.r() * 2; k.m.visible = false; return; }
    const q = { x: best[0] + (this.r() - 0.5) * 8, z: best[1] + (this.r() - 0.5) * 4 }; this.G.city.resolve(q, 0.6); if (this.G.city.isWater(q.x, q.z)) { q.x = best[0]; q.z = best[1]; } k.x = q.x; k.z = q.z; k.fresh = false; k.path = null; k.wait = first ? this.r() * 2 : 0; k.y = groundY(k.x, k.z);
  }
  strollers(dt) {
    const G = this.G, f = this.focus(), wd = G.wind.dir, P0 = G.player; let paths = 0;
    for (const k of this.walkers) {
      const d = Math.hypot(k.x - f.x, k.z - f.z);
      if (k.fresh || d > 96) { if (k.wait > 0 && k.fresh) { k.wait -= dt; continue; } k.fresh = true; this.drop(k); if (k.fresh) continue; }
      const m = G.wind.at(k.x, k.z); let v = 0;
      if (k.wait > 0) k.wait -= dt;
      else if (!k.path) { if (paths++ > 0) continue; let p; for (let i = 0; i < 8; i++) { p = PLACES[Math.floor(this.r() * PLACES.length)]; const a = Math.hypot(p[0] - k.x, p[1] - k.z); if (a > 14 && a < 70) break; } k.path = G.city.path(k.x, k.z, p[0] + (this.r() - 0.5) * 5, p[1] + (this.r() - 0.5) * 3); k.pi = 0; }
      else if (k.pi >= k.path.length) { k.path = null; k.wait = this.r() < 0.5 ? 1 + this.r() * 5 : 0; }
      else {
        const q = k.path[k.pi], dx = q.x - k.x, dz = q.z - k.z, l = Math.hypot(dx, dz) || 1, ux = dx / l, uz = dz / l; if (l < 0.8) k.pi++;
        const tail = (ux * wd.x + uz * wd.z) * m; v = k.w.speed * k.v * clamp(1 + tail * (tail > 0 ? 0.9 : 0.5), 0.35, 1.9); const bx = k.x, bz = k.z;
        k.x += ux * v * dt; k.z += uz * v * dt; if (m > 0.6) { k.x += wd.x * (m - 0.6) * dt; k.z += wd.z * (m - 0.6) * dt; }
        const s = { x: k.x, z: k.z }; G.city.resolve(s, 0.3); this.outOfVehicles(s, 0.35); k.x = s.x; k.z = s.z; k.yaw = dampAng(k.yaw, Math.atan2(ux, uz), 6, dt);
        if (Math.hypot(k.x - bx, k.z - bz) < v * dt * 0.3) { k.stuck += dt; if (k.stuck > 1.5) { k.path = null; k.stuck = 0; } } else k.stuck = 0;
      }
      for (const o of this.walkers) { const ax = k.x - o.x, az = k.z - o.z, dd = ax * ax + az * az; if (o !== k && dd < 0.72 && dd > 1e-4) { const l = Math.sqrt(dd), f2 = (0.85 - l) * 2.2 * dt; k.x += (ax / l) * f2; k.z += (az / l) * f2; } }
      const pd = Math.hypot(P0.x - k.x, P0.z - k.z); if (pd < 0.75 && pd > 0.01 && G.mode !== 'title') { k.x -= ((P0.x - k.x) / pd) * (0.75 - pd); k.z -= ((P0.z - k.z) / pd) * (0.75 - pd); }
      k.y = damp(k.y, groundY(k.x, k.z), 14, dt); this.pose(k.m, k, v, m, dt); k.m.visible = d < FAR;
    }
  }
  /** Flip-book walk, and a lean into the wind. */
  pose(m, k, v, w, dt) {
    const W = k.w; if (v > 0.1) { k.ph = (k.ph + (v * dt) / W.len) % 1; const g = W.frames[Math.floor(k.ph * W.frames.length)]; if (m.geometry !== g) m.geometry = g; } else if (m.geometry !== W.idle) m.geometry = W.idle;
    const wd = this.G.wind.dir, c = Math.cos(k.yaw), s = Math.sin(k.yaw), L = w > 0.35 ? (w - 0.35) * 0.42 : 0; m.position.set(k.x, k.y ?? 0, k.z); m.rotation.set(-(wd.x * s + wd.z * c) * L, k.yaw, (wd.x * c - wd.z * s) * L, 'YXZ');
  }
  /** Push a point out of the tram and the train. Returns true if it was inside one. */
  outOfVehicles(p, r) {
    let hit = false; for (const b of this.boxes) { if (p.x < b.x0 - r || p.x > b.x1 + r || p.z < b.z0 - r || p.z > b.z1 + r) continue; hit = true; const l = p.x - b.x0 + r, q = b.x1 + r - p.x, t = p.z - b.z0 + r, u = b.z1 + r - p.z, m = Math.min(l, q, t, u); if (m === l) p.x = b.x0 - r; else if (m === q) p.x = b.x1 + r; else if (m === t) p.z = b.z0 - r; else p.z = b.z1 + r; }
    return hit;
  }

  // ------------------------------------------------------------------ signs, balconies
  swinging() {
    const G = {
      boot: () => P().box(PAL.brown, 0.3, 0.6, 0.16, -0.08, -0.45, 0).box(PAL.brown, 0.56, 0.24, 0.16, 0.06, -0.82, 0).box(PAL.gold, 0.32, 0.08, 0.18, -0.08, -0.18, 0), hat: () => P().cyl(PAL.ink, 0.46, 0.46, 0.07, 0, -0.72, 0, 16).cyl(PAL.ink, 0.27, 0.3, 0.46, 0, -0.46, 0, 16).cyl(PAL.gold, 0.285, 0.285, 0.1, 0, -0.62, 0, 16),
      umbrella: () => P().cone(PAL.green, 0.55, 0.4, 0, -0.35, 0, 0, 0, 10).cyl(PAL.ink, 0.025, 0.025, 0.95, 0, -0.65, 0, 6).torus(PAL.ink, 0.09, 0.025, 0.09, -1.12, 0, Math.PI, 0, Math.PI), specs: () => P().torus(PAL.gold, 0.26, 0.045, -0.32, -0.55, 0).torus(PAL.gold, 0.26, 0.045, 0.32, -0.55, 0).box(PAL.gold, 0.14, 0.06, 0.06, 0, -0.5, 0).cyl('#cfe8e8', 0.24, 0.24, 0.02, -0.32, -0.55, 0, 14, Math.PI / 2).cyl('#cfe8e8', 0.24, 0.24, 0.02, 0.32, -0.55, 0, 14, Math.PI / 2),
      key: () => P().torus(PAL.gold, 0.17, 0.05, 0, -0.3, 0).box(PAL.gold, 0.08, 0.72, 0.08, 0, -0.82, 0).box(PAL.gold, 0.26, 0.09, 0.08, 0.13, -1.08, 0).box(PAL.gold, 0.2, 0.09, 0.08, 0.1, -0.92, 0), pipe: () => P().cyl(PAL.brown, 0.2, 0.24, 0.42, -0.26, -0.55, 0, 10).cyl(PAL.ink, 0.045, 0.04, 0.75, 0.15, -0.55, 0, 6, 0, 1.25).box(PAL.ink, 0.2, 0.05, 0.08, 0.55, -0.42, 0),
      clock: () => P().cyl(PAL.ink, 0.5, 0.5, 0.18, 0, -0.65, 0, 18, Math.PI / 2).cyl(PAL.cream, 0.42, 0.42, 0.2, 0, -0.65, 0, 18, Math.PI / 2).box(PAL.ink, 0.05, 0.3, 0.22, 0, -0.53, 0).box(PAL.ink, 0.24, 0.05, 0.22, 0.1, -0.65, 0), violin: () => P().sph(PAL.ochre, 0.27, 0, -0.95, 0, 1, 1, 0.4).sph(PAL.ochre, 0.21, 0, -0.62, 0, 1, 1, 0.45).box(PAL.ink, 0.07, 0.5, 0.08, 0, -0.32, 0.03).box(PAL.ink, 0.04, 0.24, 0.22, 0, -0.98, 0),
      tooth: () => P().sph(PAL.white, 0.32, 0, -0.45, 0, 1.05, 0.8, 0.7).cone(PAL.white, 0.13, 0.5, -0.16, -0.82, 0, Math.PI).cone(PAL.white, 0.13, 0.5, 0.16, -0.82, 0, Math.PI), scissors: () => P().torus(PAL.ink, 0.13, 0.04, -0.17, -0.25, 0).torus(PAL.ink, 0.13, 0.04, 0.17, -0.25, 0).box(PAL.grey, 0.08, 0.85, 0.05, 0.02, -0.75, 0.03, 0, 0, 0.24).box(PAL.grey, 0.08, 0.85, 0.05, -0.02, -0.75, -0.03, 0, 0, -0.24),
      glove: () => { const p = P().box(PAL.ochre, 0.36, 0.4, 0.14, 0, -0.42, 0).box(PAL.cream, 0.4, 0.14, 0.18, 0, -0.2, 0).box(PAL.ochre, 0.1, 0.28, 0.12, 0.25, -0.5, 0, 0, 0, 0.5); for (let i = 0; i < 4; i++) p.box(PAL.ochre, 0.075, 0.36, 0.12, -0.135 + i * 0.09, -0.76 - (i === 1 || i === 2 ? 0.05 : 0), 0); return p; },
      fish: () => P().sph(PAL.slate, 0.3, 0, -0.55, 0, 1.7, 0.75, 0.4).cone(PAL.slate, 0.24, 0.34, -0.62, -0.55, 0, 0, -1.57, 6).sph(PAL.cream, 0.06, 0.32, -0.5, 0.1), pretzel: () => P().torus(PAL.ochre, 0.2, 0.07, -0.2, -0.5, 0).torus(PAL.ochre, 0.2, 0.07, 0.2, -0.5, 0).torus(PAL.ochre, 0.2, 0.07, 0, -0.78, 0),
    };
    const geo = {}; for (const s of this.G.city.swing) { const g = geo[s.kind] = geo[s.kind] || flatten((() => { const h = new THREE.Group(); h.add(G[s.kind]().box(PAL.ink, 0.03, 0.2, 0.03, 0, -0.08, 0).mesh()); return h; })()); const m = mesh(g); m.position.set(s.x, s.y, s.z); m.rotation.order = 'YXZ'; m.rotation.y = s.ry; let a = 0, va = 0; const ph = this.r() * 6; const side = Math.sin(s.ry) * this.G.wind.dir.x + Math.cos(s.ry) * this.G.wind.dir.z;
      this.act(s.x, s.z, [m], (t, dt, w) => { va += (-a * 14 + -side * w * w * 13 + Math.sin(t * 5 + ph) * w * 6) * dt; va *= Math.exp(-dt * 1.4); a = clamp(a + va * dt, -1.5, 1.5); m.rotation.x = a; }, 75); }
  }
  balconies() {
    const kinds = ['granny', 'maid', 'gentStout', 'market', 'fishwife', 'priest', 'worker', 'ladyOchre']; const lean = { hold: false, pose: (r) => { r.torso.rotation.x = 0.35; r.armL.rotation.x = -0.9; r.armR.rotation.x = -0.9; r.foreL.rotation.x = -0.5; r.foreR.rotation.x = -0.5; r.head.rotation.x = 0.15; } };
    const cache = {}; this.G.city.balconies.forEach((b, i) => {
      const kind = kinds[i % kinds.length], g = cache[kind] = cache[kind] || still(kind, { ...lean, bare: true, mode: 'idle' }); const m = mesh(g); m.position.set(b.x, b.y, b.z); m.rotation.order = 'YXZ';
      const objs = [m]; let fn2 = null, yaw = b.ry; const ex = b.x + b.nx * 0.75, ez = b.z + b.nz * 0.75;
      if (i % 3 === 0) { // a basket on a string, for the shopping
        const bk = mesh(P().cyl('#b8894f', 0.17, 0.24, 0.24, 0, 0, 0, 10).torus('#b8894f', 0.2, 0.02, 0, 0.1, 0).sph(PAL.yellow, 0.1, 0.05, 0.14, 0).cyl(PAL.teal, 0.04, 0.04, 0.3, -0.08, 0.15, 0, 6).mesh().geometry), rope = this.link(PAL.ink, 0.018); objs.push(bk, rope); const ph = i * 1.7, off = 0.9;
        fn2 = (t, w) => { const k = 0.5 - 0.5 * Math.cos(clamp(((t * 0.09 + ph) % 1) * 2.4 - 0.7) * TAU), y = b.y + 0.9 - k * 3.2, wd = this.G.wind.dir, l = b.y + 1 - y; bk.position.set(ex + b.nz * off + wd.x * w * l * 0.4 + Math.sin(t * 2.2) * 0.05 * l, y + w * l * 0.12, ez - b.nx * off + wd.z * w * l * 0.4); rope.userData.set({ x: ex + b.nz * off, y: b.y + 1.05, z: ez - b.nx * off }, bk.position); };
      } else if (i % 3 === 1) { // a carpet being beaten by the wind
        const c = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.5, 4, 6), flutter(mat([PAL.ochre, PAL.teal, PAL.rose][i % 3], { nocache: true }), 0.3, 10, 1)); c.position.set(ex + b.nz * 0.75, b.y + 0.2, ez - b.nx * 0.75); c.rotation.y = b.ry; c.layers.set(1); objs.push(c);
      }
      this.act(b.x, b.z, objs, (t, dt, w) => { const p = this.G.player, d = Math.hypot(p.x - b.x, p.z - b.z); let want = b.ry + Math.sin(t * 0.3 + i) * 0.5; if (d < 16 && d > 1.5) { const a = Math.atan2(p.x - b.x, p.z - b.z), da = Math.atan2(Math.sin(a - b.ry), Math.cos(a - b.ry)); if (Math.abs(da) < 1.35) want = b.ry + da; } yaw = dampAng(yaw, want, 2, dt); m.rotation.y = yaw; if (fn2) fn2(t, w); }, 70);
    });
  }

  // ------------------------------------------------------------------ things on rails
  tram() {
    const g = P(), L = 7.4, c = PAL.cream, k = PAL.green; // built along x
    g.box(PAL.ink, 4.6, 0.36, 1.5, 0, 0.36, 0).box(k, L, 0.75, 2.1, 0, 0.98, 0).box(PAL.gold, L + 0.02, 0.06, 2.13, 0, 1.36, 0).box(c, L + 0.7, 0.16, 2.3, 0, 2.92, 0).box(c, L - 2.4, 0.22, 1.3, 0, 3.08, 0).box(PAL.ink, L + 0.72, 0.05, 2.32, 0, 2.83, 0);
    for (const s of [-1, 1]) { for (let i = 0; i <= 6; i++) g.box(c, 0.14, 1.45, 0.1, -L / 2 + 0.07 + (i * (L - 0.14)) / 6, 2.1, s * 1.0); g.box(k, 0.1, 0.9, 2.1, s * L / 2, 0.9, 0).cyl(PAL.yellow, 0.16, 0.16, 0.08, s * (L / 2 + 0.06), 1.05, 0, 12, 0, Math.PI / 2).box(PAL.ink, 0.5, 0.1, 1.8, s * (L / 2 + 0.15), 0.3, 0); for (const q of [-1.3, 1.3]) g.cyl(PAL.ink, 0.34, 0.34, 0.1, q, 0.36, s * 0.62, 12, Math.PI / 2); }
    g.box(PAL.brown, L - 1.8, 0.1, 0.5, 0, 1.45, -0.7).box(PAL.brown, L - 1.8, 0.1, 0.5, 0, 1.45, 0.7).cyl(PAL.ink, 0.03, 0.03, 2.9, -1.0, 4.35, 0, 5, 0, 0.62).box(PAL.ink, 0.7, 0.2, 0.7, 0, 3.25, 0);
    const G = new THREE.Group(); G.add(g.mesh());
    const seat = (kind, x, z, yaw) => { const m = new THREE.Mesh(still(kind, { mode: 'sit' }), cm()); m.position.set(x, 0.92, z); m.rotation.y = yaw; G.add(m); };
    seat('gentTop', -1.8, 0.68, Math.PI); seat('ladyPlum', -0.6, 0.68, Math.PI); seat('nun', 0.7, 0.68, Math.PI); seat('gentStout', 1.9, 0.68, Math.PI); seat('market', 1.2, -0.68, 0); seat('gentBowler', -1.2, -0.68, 0); // backs to the windows, knees in the aisle
    const stand = (kind, x, y, z, yaw, pose) => { const m = new THREE.Mesh(still(kind, { pose }), cm()); m.position.set(x, y, z); m.rotation.y = yaw; G.add(m); }; stand('officer', 3.15, 0.86, 0, Math.PI / 2, (r) => { r.armR.rotation.x = -0.9; r.foreR.rotation.x = -0.6; });
    const body = new THREE.Mesh(flatten(G), cm()); body.castShadow = true;
    const hang = new THREE.Mesh(still('boy', { pose: (r) => { r.armR.rotation.x = -2.6; r.armL.rotation.x = -2.6; r.torso.rotation.x = -0.25; } }), cm()); hang.position.set(-L / 2 - 0.42, 0.42, 0.1); hang.rotation.y = Math.PI / 2; hang.castShadow = true;
    const T = new THREE.Group(); T.add(body, hang);
    const sign = (lines, w, h, x, y, z, ry, bg = PAL.cream) => { const m = new THREE.Mesh(board(new THREE.PlaneGeometry(w, h), 0.05), mat('#ffffff', { map: TX.sign(lines, bg, PAL.ink) })); m.position.set(x, y, z); m.rotation.y = ry; T.add(m); };
    for (const s of [-1, 1]) { sign(['SAPONE ISTRIA', 'lava anche i peccati'], 3.4, 0.6, 0, 0.99, s * 1.07, s > 0 ? 0 : Math.PI); sign(['3 · BOSCHETTO', 'vento permettendo'], 1.7, 0.4, s * (L / 2 + 0.38), 2.55, 0, (s * Math.PI) / 2); }
    this.add(T); const S = this.tramS = { x: 40, v: 0, dir: 1, wait: 3, block: 0, mesh: T, box: { x0: 0, x1: 0, z0: TRAM_Z - 1.15, z1: TRAM_Z + 1.15 } }; this.boxes.push(S.box); const STOPS = [9, 62, 149];
    S.update = (t, dt) => {
      const W = this.G.wind, up = S.dir * -W.dir.x * W.at(S.x, TRAM_Z); // going uphill into the bora
      let want = 3.4 * S.dir; const beaten = up > 0.6; if (beaten) { want = -1.5 * S.dir; this.shout('tram', S.x, TRAM_Z, 30); }
      if (S.wait > 0) { S.wait -= dt; want = 0; if (S.wait <= 0) this.sfx('tram', S.x, TRAM_Z, 0.8); }
      const mv = Math.sign(want), nose = S.x + mv * (L / 2 + 0.6); let blocked = false; const near = (x, z) => { const a = (x - nose) * mv; if (a > -0.8 && a < 2.6 && Math.abs(z - TRAM_Z) < 1.6) blocked = true; };
      if (mv) { near(this.G.player.x, this.G.player.z); for (const n of this.G.people.list) if (n.visible) near(n.x, n.z); }
      if (blocked) { want = 0; if (S.block === 0) this.sfx('tram', S.x, TRAM_Z, 1); S.block += dt; if (S.block > 3.5) { S.block = 0; S.dir *= -1; } } else S.block = Math.max(0, S.block - dt * 0.5);
      S.v = blocked ? damp(S.v, 0, 12, dt) : damp(S.v, want, 1.1, dt); const px = S.x; S.x = clamp(S.x + S.v * dt, 8, 151);
      if (S.x <= 8 || S.x >= 151) { if (S.wait <= 0 && Math.abs(S.v) > 0.2) { S.dir = S.x <= 8 ? 1 : -1; S.wait = 6; } S.v = 0; }
      else if (!beaten) for (const q of STOPS) if ((px - q) * (S.x - q) < 0 && S.wait <= 0 && Math.sign(S.v) === S.dir) { S.wait = 4.5; S.v *= 0.3; }
      T.position.set(S.x, Math.sin(t * 9) * 0.012 * Math.abs(S.v), TRAM_Z); T.rotation.x = Math.sin(t * 2.1) * 0.008 * Math.abs(S.v); hang.rotation.z = -clamp(W.at(S.x, TRAM_Z) - 0.5) * 1.6; S.box.x0 = S.x - L / 2 - 0.3; S.box.x1 = S.x + L / 2 + 0.3;
      const p = this.focus(); T.visible = Math.hypot(p.x - S.x, p.z - TRAM_Z) < 170;
    };
  }
  train() { // the Rivabahn: goods wagons along the quay at walking pace, behind a man with a flag
    const g = P(), G = PAL.green, I = PAL.ink; // built along z, engine leading at +z
    g.box(I, 1.9, 0.3, 5.0, 0, 0.75, 9).cyl(G, 0.72, 0.72, 3.2, 0, 1.75, 9.8, 14, Math.PI / 2).cyl(I, 0.74, 0.74, 0.3, 0, 1.75, 11.45, 14, Math.PI / 2).cyl(I, 0.18, 0.3, 1.1, 0, 2.95, 10.9, 10).cyl(PAL.gold, 0.32, 0.32, 0.1, 0, 3.5, 10.9, 10).sph(PAL.gold, 0.32, 0, 2.55, 9.6).box(G, 2.1, 1.7, 1.7, 0, 1.75, 7.5).box(I, 2.4, 0.14, 2.1, 0, 3.15, 7.5).cyl(PAL.yellow, 0.16, 0.16, 0.12, 0, 2.6, 11.6, 10, Math.PI / 2);
    for (const s of [-0.95, 0.95]) { g.box(G, 0.08, 0.6, 1.7, s, 2.85, 7.5); for (const z of [7.6, 9, 10.4]) g.cyl(I, 0.5, 0.5, 0.12, s * 0.92, 0.52, z, 14, 0, Math.PI / 2).cyl(PAL.gold, 0.16, 0.16, 0.14, s * 0.93, 0.52, z, 8, 0, Math.PI / 2); g.box(PAL.grey, 0.06, 0.1, 2.9, s * 1.02, 0.52, 9).box(I, 0.1, 0.9, 0.1, s * 1.05, 0.9, 11.6).cyl(I, 0.17, 0.17, 0.1, s * 0.75, 0.85, 11.75, 10, Math.PI / 2); }
    [[1.6, '#8a5a40', 1], [-4.6, PAL.slate, 0], [-10.8, '#8a5a40', 2]].forEach(([z, c, k]) => {
      g.box(I, 1.9, 0.24, 5.4, 0, 0.8, z).box(PAL.grey, 0.12, 0.12, 0.9, 0, 0.75, z + 3.1); for (const s of [-0.88, 0.88]) for (const q of [-1.7, 1.7]) g.cyl(I, 0.42, 0.42, 0.12, s, 0.45, z + q, 12, 0, Math.PI / 2);
      if (k === 1) { g.box(c, 2.1, 1.9, 5.2, 0, 1.9, z).box(PAL.grey, 2.3, 0.18, 5.5, 0, 2.95, z).box(I, 2.14, 1.6, 0.06, 0, 1.85, z - 0.7).box(I, 2.14, 1.6, 0.06, 0, 1.85, z + 0.7); }
      else if (k === 0) { g.box(c, 2.1, 0.7, 5.2, 0, 1.25, z); for (let i = 0; i < 12; i++) g.sph(i % 3 ? '#c9b27a' : '#b8894f', 0.5, (i % 3) * 0.6 - 0.6, 1.75 + (i % 2) * 0.12, z - 2 + Math.floor(i / 3) * 1.3, 0.8, 0.6, 1.1); }
      else { for (let i = 0; i < 3; i++) g.cyl('#9a6a42', 0.85, 0.85, 1.4, 0, 1.8, z - 1.7 + i * 1.7, 14, Math.PI / 2).cyl(I, 0.87, 0.87, 0.1, 0, 1.8, z - 1.2 + i * 1.7, 14, Math.PI / 2); }
    });
    const T = this.add(new THREE.Group()), body = new THREE.Mesh(flatten(g.mesh()), cm()); body.castShadow = true; T.add(body);
    const drv = new THREE.Mesh(still('worker', { pose: (r) => { r.torso.rotation.z = -0.5; r.head.rotation.z = -0.2; r.armR.rotation.x = -1.2; } }), cm()); drv.position.set(0.65, 1.0, 7.4); T.add(drv);
    const W = walk('bosniak', 6, { key: 'flag', props: (r) => { r.handSlot.add(P().cyl(PAL.brown, 0.02, 0.02, 0.9, 0, 0.2, 0, 5).mesh()); }, pose: (r) => { r.armR.rotation.x = -1.3; r.foreR.rotation.x = -0.5; } });
    const fm = this.add(mesh(W.idle)), cloth = this.add(new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.6, 8, 3), flutter(mat(PAL.green, { nocache: true }), 0.25, 9, 0))); cloth.layers.set(1);
    const k = { x: RAIL_X, z: 0, y: 0, yaw: 0, ph: 0, w: W }, S = this.trainS = { z: -70, v: 0, box: { x0: RAIL_X - 1.2, x1: RAIL_X + 1.2, z0: 0, z1: 0 }, wait: 0, block: 0 }; this.boxes.push(S.box); S.stack = [RAIL_X, 3.7, 0]; this.trainPuff = 0;
    S.update = (t, dt) => {
      if (S.wait > 0) { S.wait -= dt; if (S.wait <= 0) S.z = -188; } const vis = S.wait <= 0;
      if (vis) { const p = this.G.player, a = p.z - S.z, bl = Math.abs(p.x - RAIL_X) < 1.7 && a > 11 && a < 18.5; if (bl) { if (S.block === 0) { this.sfx('toot', RAIL_X, S.z, 1, 70); this.shout('flag', RAIL_X, S.z + 16); } S.block += dt; } else S.block = 0; const v = bl ? 0 : 1.35; S.v = damp(S.v, v, 2, dt); S.z += S.v * dt; if (S.z > 146) S.wait = 25; }
      T.position.set(RAIL_X, 0, S.z); k.z = S.z + 16.2; const inShed = k.z > 118 || k.z < -170; const near = Math.abs(this.focus().z - S.z) < 150; T.visible = vis && near; fm.visible = cloth.visible = vis && near && !inShed;
      this.pose(fm, k, S.v, this.G.wind.at(k.x, k.z), dt); const wd = this.G.wind.dir; cloth.position.set(k.x - 0.3 + wd.x * 0.42, 1.95, k.z + 0.55 + wd.z * 0.42); cloth.rotation.y = Math.atan2(-wd.z, wd.x);
      S.box.z0 = vis ? S.z - 14 : 999; S.box.z1 = vis ? S.z + 12.2 : 999; S.stack[2] = S.z + 10.9; S.on = vis && S.z > -178 && S.z < 104;
    };
  }

  // ------------------------------------------------------------------ birds, smoke, leaves
  birds() {
    const inst = (g, n, o = {}) => { const m = new THREE.InstancedMesh(g, o.mat || cm(), n); m.frustumCulled = false; m.castShadow = !!o.shadow; this.add(m); return m; };
    const wing = (w, c, tip) => { const g = new THREE.BufferGeometry(), a = new THREE.Color(c), b = new THREE.Color(tip); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, w * 0.22, w, w * 0.5, 0, 0, 0, -w * 0.2, 0, 0, w * 0.22, 0, 0, -w * 0.2, -w, w * 0.5, 0], 3)); g.setAttribute('color', new THREE.Float32BufferAttribute([...a, ...b, ...a, ...a, ...a, ...b].map((v) => v), 3)); g.computeVertexNormals(); return g; };
    const wm = mat('#ffffff', { nocache: true, side: THREE.DoubleSide }); wm.vertexColors = true;
    const pg = flatten(P().sph('#8b93a3', 0.1, 0, 0.13, 0, 0.9, 0.85, 1.5, 8).sph('#5f7a78', 0.055, 0, 0.24, 0.12, 1, 1.2, 1, 8).box('#59606b', 0.09, 0.02, 0.14, 0, 0.13, -0.19).cone(PAL.gold, 0.014, 0.05, 0, 0.24, 0.19, 1.57).mesh());
    const n = 64; this.pig = { b: inst(pg, n), w: inst(wing(0.24, '#8b93a3', '#59606b'), n, { mat: wm }), list: [] }; const homes = [[-48, -13], [-66, -2], [-28, 12], [-9, -113], [14, -64], [-88, 6], [45, 101]];
    for (let i = 0; i < n; i++) { const h = homes[i % homes.length]; const x = h[0] + (this.r() - 0.5) * 7, z = h[1] + (this.r() - 0.5) * 6; this.pig.list.push({ hx: x, hz: z, x, z, y: 0, yaw: this.r() * 6, fly: 0, s: this.r() * 6, flock: i % homes.length }); }
    const gg = flatten(P().sph(PAL.white, 0.16, 0, 0, 0, 0.9, 0.8, 2.0, 8).sph(PAL.white, 0.1, 0, 0.06, 0.32, 1, 1, 1.1, 8).cone(PAL.yellow, 0.03, 0.14, 0, 0.05, 0.47, 1.57).box(PAL.white, 0.16, 0.02, 0.2, 0, 0.02, -0.34).mesh());
    const ng = 22; this.gul = { b: inst(gg, ng), w: inst(wing(0.85, PAL.white, '#59606b'), ng, { mat: wm }), list: [] }; for (let i = 0; i < ng; i++) this.gul.list.push({ cx: i < 15 ? -118 - this.r() * 60 : -70 + this.r() * 40, cz: i < 15 ? (this.r() - 0.5) * 150 : -119 + (this.r() - 0.5) * 8, y: 6 + this.r() * 9, r: 6 + this.r() * 14, s: this.r() * 6, sp: 0.16 + this.r() * 0.14 });
  }
  set(im, i, x, y, z, rx, ry, rz, sx = 1, sy = 1, sz = 1) { const d = this.dummy; d.position.set(x, y, z); d.rotation.set(rx, ry, rz, 'YXZ'); d.scale.set(sx, sy, sz); d.updateMatrix(); im.setMatrixAt(i, d.matrix); }
  flyBirds(t, dt) {
    const G = this.G, p = G.player, W = G.wind, wd = W.dir, up = Math.atan2(-wd.x, -wd.z); const scare = {};
    this.pig.list.forEach((b, i) => {
      const w = W.at(b.x, b.z), d = Math.hypot(p.x - b.x, p.z - b.z); if (b.fly <= 0 && G.mode !== 'title' && (d < 2.3 || (d < 6 && p.speed > 3.2 && d < 3.4))) scare[b.flock] = 1;
      if (b.fly > 0) { b.fly -= dt; const k = clamp(b.fly / 6), a = t * 1.5 + b.s, R = 5 + (i % 5); const tx = b.hx + Math.cos(a) * R * Math.min(1, k * 2), tz = b.hz + Math.sin(a) * R * Math.min(1, k * 2), ty = Math.sin(k * Math.PI) * (4 + (i % 4)); const ox = b.x, oz = b.z; b.x = damp(b.x, tx, 2.2, dt); b.z = damp(b.z, tz, 2.2, dt); b.y = damp(b.y, ty, 3, dt); b.yaw = Math.atan2(b.x - ox, b.z - oz); if (b.fly <= 0) b.y = 0; }
      else { b.y = damp(b.y, 0, 8, dt); const st = Math.sin(t * 0.7 + b.s * 3); if (w > 0.62) { b.yaw = dampAng(b.yaw, up, 6, dt); b.x += wd.x * (w - 0.5) * dt * 1.3; b.z += wd.z * (w - 0.5) * dt * 1.3; if (Math.hypot(b.x - b.hx, b.z - b.hz) > 6) b.fly = 3; } // walking backwards with dignity
        else if (st > 0.1) { b.yaw += Math.sin(t * 0.9 + b.s) * dt; b.x += Math.sin(b.yaw) * 0.35 * dt; b.z += Math.cos(b.yaw) * 0.35 * dt; if (Math.hypot(b.x - b.hx, b.z - b.hz) > 4) b.yaw = Math.atan2(b.hx - b.x, b.hz - b.z); } }
      const peck = b.fly <= 0 && w < 0.6 ? Math.max(0, Math.sin(t * 6 + b.s * 5)) * (Math.sin(t * 0.8 + b.s) > 0 ? 0.7 : 0) : 0, flap = b.fly > 0 || w > 0.75 ? Math.sin(t * 26 + b.s) : 0, y = groundY(b.x, b.z) + b.y;
      this.set(this.pig.b, i, b.x, y, b.z, peck, b.yaw, 0); this.set(this.pig.w, i, b.x, y + 0.16, b.z, 0, b.yaw, 0, b.fly > 0 || w > 0.75 ? 1 : 0.001, flap || 0.001, 1);
    });
    for (const f in scare) { this.pig.list.forEach((b) => { if (b.flock === +f && b.fly <= 0) b.fly = 5 + this.r() * 2.5; }); this.sfx('coo', p.x, p.z, 0.9); }
    this.gul.list.forEach((g, i) => { // gulls hang head to wind and let the town go by underneath
      const a = t * g.sp + g.s, w = W.strength, h = clamp(w * 1.1), x = g.cx + Math.cos(a) * g.r * (1.2 - h) + Math.sin(t * 0.5 + g.s) * 2 * h, z = g.cz + Math.sin(a) * g.r * (1.2 - h), y = g.y + Math.sin(t * 0.8 + g.s) * 1.2; const yaw = lerpAng(-a, up, h), fl = Math.sin(t * (4 + (i % 3)) + g.s); const beat = Math.sin(t * 0.35 + g.s) > 0.2 ? fl : 0.35 + fl * 0.1;
      this.set(this.gul.b, i, x, y, z, 0, yaw, Math.sin(t + g.s) * 0.2 * h); this.set(this.gul.w, i, x, y + 0.05, z, 0, yaw, Math.sin(t + g.s) * 0.2 * h, 1, beat, 1);
    });
    for (const k of [this.pig, this.gul]) { k.b.instanceMatrix.needsUpdate = true; k.w.instanceMatrix.needsUpdate = true; }
    this.gullT -= dt; if (this.gullT <= 0) { this.gullT = 9 + this.r() * 14; if (p.x < -40) this.sfx('gull', p.x - 12, p.z, 0.8); }
  }
  smoke() {
    const r = this.r; this.stacks = this.G.city.chimneys.filter((c, i) => i % 2 === 0 && c[2] < 150 && c[0] < 165).slice(0, 34); const n = this.stacks.length * 5 + 18; this.nTrain = 18;
    const g = new THREE.IcosahedronGeometry(0.62, 1), m = this.puffs = new THREE.InstancedMesh(g, mat('#e9e0cc'), n); m.frustumCulled = false; this.add(m); this.puffS = Array.from({ length: n }, () => r() * 10); this.tp = Array.from({ length: 18 }, () => ({ a: 9, x: 0, y: 0, z: 0 })); this.tpi = 0;
  }
  drawSmoke(t, dt) {
    const wd = this.G.wind.dir, w = this.G.wind.strength; let i = 0;
    for (const s of this.stacks) for (let k = 0; k < 5; k++, i++) { const a = ((t * (0.24 + 0.05 * (i % 3)) + k / 5 + this.puffS[i]) % 1), d = a * (6 + w * 7), sc = Math.sin(Math.min(1, a * 1.15) * Math.PI) * (0.7 + a * 1.1); this.set(this.puffs, i, s[0] + wd.x * d, s[1] + 0.3 + a * (2.6 - w * 1.8) + Math.sin(t * 2 + i) * 0.15, s[2] + wd.z * d, 0, i, 0, sc * (1 + w * 0.6), sc * 0.75, sc); }
    this.trainPuff -= dt; if (this.trainS.on && this.trainPuff <= 0) { this.trainPuff = 0.32; const q = this.tp[this.tpi++ % 18]; q.a = 0; [q.x, q.y, q.z] = this.trainS.stack; }
    for (const q of this.tp) { q.a += dt * 0.35; if (q.a < 1) { q.x += wd.x * (1 + w * 5) * dt; q.z += wd.z * (1 + w * 5) * dt; q.y += (1.7 - w) * dt; } const sc = q.a < 1 ? Math.sin(q.a * Math.PI) * (0.6 + q.a * 1.3) : 0.0001; this.set(this.puffs, i++, q.x, q.y, q.z, 0, i, 0, sc, sc * 0.8, sc); }
    this.puffs.instanceMatrix.needsUpdate = true;
  }
  leaves() { // dead leaves, tram tickets, unpaid bills
    const n = 130, g = new THREE.PlaneGeometry(0.13, 0.17), m = this.leafM = new THREE.InstancedMesh(g, mat('#ffffff', { nocache: true, side: THREE.DoubleSide }), n); m.frustumCulled = false; m.layers.set(1); this.add(m); const cols = [PAL.ochre, '#a8652e', PAL.brown, PAL.yellow, PAL.cream, PAL.cream].map((c) => new THREE.Color(c)); this.leaf = [];
    for (let i = 0; i < n; i++) { m.setColorAt(i, cols[i % cols.length]); this.leaf.push({ x: (this.r() - 0.5) * 44, z: (this.r() - 0.5) * 44, y: 0, vy: 0, a: this.r() * 6, s: this.r() * 6, stuck: 0 }); }
  }
  blowLeaves(t, dt) {
    const f = this.focus(), W = this.G.wind, wd = W.dir; if (this.G.mode !== 'title' && this.G.inCafe()) { this.leafM.visible = false; return; } this.leafM.visible = true;
    this.leaf.forEach((l, i) => {
      const w = W.at(l.x, l.z), sw = Math.sin(t * 1.7 + l.s) * 0.8; const mv = clamp((w - 0.22) * 1.6); l.x += (wd.x * w * 7.5 + wd.z * sw * 2) * mv * dt; l.z += (wd.z * w * 7.5 - wd.x * sw * 2) * mv * dt; l.vy += (-5 + mv * (5.4 + Math.sin(t * 3.3 + l.s * 4) * 6)) * dt; l.vy = clamp(l.vy, -2.5, 2.4); l.y = clamp(l.y + l.vy * dt, 0.02, 4); if (l.y <= 0.02) l.vy = 0; l.a += (0.3 + w * 7) * mv * dt;
      const dx = l.x - f.x, dz = l.z - f.z; if (Math.abs(dx) > 23) l.x -= Math.sign(dx) * 45; if (Math.abs(dz) > 23) l.z -= Math.sign(dz) * 45; // wrapped round the player
      const hid = this.G.city.blocked(l.x, l.z, 0, true) || this.G.city.isWater(l.x, l.z), k = hid ? 0.0001 : 1; this.set(this.leafM, i, l.x, groundY(l.x, l.z) + 0.05 + l.y, l.z, l.y > 0.05 ? l.a : -Math.PI / 2, l.a, l.y > 0.05 ? l.a * 0.7 : 0, k, k, k);
    });
    this.leafM.instanceMatrix.needsUpdate = true;
  }

  // ------------------------------------------------------------------ set pieces
  piazza() {
    const W = this.G.wind;
    // 1. the umbrella man. He is leaving, but not by choice.
    { const g = walk('gentBowler', 6, { key: 'umb', pose: (r) => { r.armR.rotation.set(-2.95, 0, -0.2); r.foreR.rotation.x = 0; }, bare: true }); const m = mesh(g.idle), um = mesh(flatten(P().cone(PAL.ink, 1.05, 0.5, 0, 0.75, 0, 0, 0, 9).cyl(PAL.brown, 0.025, 0.025, 1.25, 0, 0.25, 0, 5).cyl(PAL.gold, 0.02, 0.01, 0.16, 0, 1.06, 0, 5).mesh()));
      const k = { x: -72, z: -8, y: 0, yaw: 0, ph: 0, w: g, air: 0, tx: -52 }; this.act(-64, -8, [m, um], (t, dt, w) => {
        const up = W.phase === 'peak' && W.at(k.x, k.z) > 0.55; k.air = damp(k.air, up ? 1 : 0, up ? 1.6 : 0.8, dt); let v = 0;
        if (k.air > 0.1) { k.x += W.dir.x * k.air * 1.5 * dt; k.z += W.dir.z * k.air * 1.5 * dt; this.shout('umbrella', k.x, k.z); k.yaw = dampAng(k.yaw, Math.atan2(this.G.player.x - k.x, this.G.player.z - k.z), 2, dt); }
        else { const dx = k.tx - k.x, dz = -8 - k.z, l = Math.hypot(dx, dz); if (l < 1) k.tx = k.tx > -62 ? -78 : -52; v = 1.1; k.x += (dx / l) * v * dt; k.z += (dz / l) * v * dt; k.yaw = dampAng(k.yaw, Math.atan2(dx, dz), 4, dt); }
        k.x = clamp(k.x, -84, -46); k.y = k.air * 2.9 + Math.sin(t * 2.4) * 0.14 * k.air; this.pose(m, k, k.air > 0.1 ? 0.9 : v, 0, dt); m.rotation.z = Math.sin(t * 2.1) * 0.2 * k.air; const c = Math.cos(k.yaw), s = Math.sin(k.yaw), hh = 2.02; um.position.set(k.x + c * 0.2 - s * 0.05, k.y + hh, k.z - s * 0.2 - c * 0.05); um.rotation.set(0, 0, m.rotation.z + 0.08); void w;
      }); }
    // 2. a man on a lamp-post, reading the paper between gusts
    const clinger = (lx, lz, kind) => { const g = still(kind, { pose: (r) => { r.armL.rotation.set(-3.0, 0, 0.12); r.armR.rotation.set(-3.0, 0, -0.12); r.foreL.rotation.x = 0; r.foreR.rotation.x = 0; r.head.rotation.x = -0.5; r.legL.rotation.x = 0.25; r.shinL.rotation.x = 0.5; r.legR.rotation.x = 0.05; } }); const hy = g.userData.hand.y; g.translate(0, -hy, -g.userData.hand.z);
      const read = still(kind, { props: (r) => { const p = P().box('#e4dcc4', 0.62, 0.46, 0.015, 0, 0, 0).box(PAL.ink, 0.5, 0.05, 0.02, 0, 0.16, 0.002); const q = p.mesh(); q.position.set(0, 0.02, 0.16); q.rotation.x = -0.3; r.carrySlot.add(q); }, pose: (r) => { r.armL.rotation.set(-0.9, 0, 0.15); r.armR.rotation.set(-0.9, 0, -0.15); r.foreL.rotation.x = -0.9; r.foreR.rotation.x = -0.9; r.torso.rotation.x = -0.08; } });
      const a = mesh(g), b = mesh(read); a.rotation.order = 'YXZ'; let k = 0; const gy = groundY(lx, lz); this.act(lx, lz, [a, b], (t, dt, w) => { k = damp(k, w > 0.6 ? 1 : 0, w > 0.6 ? 5 : 2.5, dt); const fly = k > 0.12, d = W.dir; a.visible = fly; b.visible = !fly; b.position.set(lx + d.x * 0.42, gy, lz + d.z * 0.42); b.rotation.y = 0.6; a.position.set(lx + d.x * 0.12, gy + lerp(hy, 2.3, k), lz + d.z * 0.12); a.rotation.set(k * (1.42 + Math.sin(t * 9) * 0.09), Math.atan2(-d.x, -d.z), Math.sin(t * 6) * 0.08 * k); if (k > 0.8) this.shout('post', lx, lz); }); };
    clinger(-60, 36, 'gentGreen'); clinger(-90, -34, 'officer'); clinger(140, -52.6, 'gentBowler'); clinger(-100, -60, 'sailor');
    // 3. the dog is walked; in a gust it is flown
    { const w0 = walk('ladyWhite', 6, { key: 'dog' }), m = mesh(w0.idle), dog = mesh(flatten(P().sph(PAL.brown, 0.15, 0, 0.27, 0, 0.85, 0.8, 1.7).sph(PAL.brown, 0.11, 0, 0.42, 0.27).box(PAL.brown, 0.08, 0.07, 0.13, 0, 0.39, 0.38).sph(PAL.ink, 0.025, 0, 0.41, 0.46).box(PAL.darkBrown, 0.05, 0.15, 0.08, -0.1, 0.4, 0.25).box(PAL.darkBrown, 0.05, 0.15, 0.08, 0.1, 0.4, 0.25).cyl(PAL.teal, 0.1, 0.1, 0.04, 0, 0.34, 0.2, 8, 0.9).cyl(PAL.brown, 0.025, 0.02, 0.2, 0, 0.4, -0.27, 5, -0.6).cyl(PAL.brown, 0.03, 0.03, 0.2, -0.07, 0.1, 0.15, 5).cyl(PAL.brown, 0.03, 0.03, 0.2, 0.07, 0.1, 0.15, 5).cyl(PAL.brown, 0.03, 0.03, 0.2, -0.07, 0.1, -0.16, 5).cyl(PAL.brown, 0.03, 0.03, 0.2, 0.07, 0.1, -0.16, 5).mesh())), lead = this.link(PAL.ink, 0.022);
      const loop = [[-80, -27], [-50, -24], [-49, -13.5], [-80, -12]], k = { x: -80, z: -27, y: 0, yaw: 0, ph: 0, w: w0, i: 1 }, q = { x: -81, y: 0, z: -27 }; let f = 0;
      this.act(-65, -20, [m, dog, lead], (t, dt, w) => { f = damp(f, w > 0.62 ? 1 : 0, 3, dt); const v = f > 0.3 ? 0 : 1.0, g = loop[k.i]; const dx = g[0] - k.x, dz = g[1] - k.z, l = Math.hypot(dx, dz); if (l < 0.6) k.i = (k.i + 1) % 4; k.x += (dx / l) * v * dt; k.z += (dz / l) * v * dt; const d = W.dir; k.yaw = dampAng(k.yaw, f > 0.3 ? Math.atan2(d.x, d.z) : Math.atan2(dx, dz), 4, dt); this.pose(m, k, v, w * 0.5, dt);
        const s = Math.sin(k.yaw), c = Math.cos(k.yaw), hx = k.x + s * 0.35, hz = k.z + c * 0.35, hy = 0.98; const gx = k.x + s * 1.0 + c * 0.5, gz = k.z + c * 1.0 - s * 0.5; q.x = damp(q.x, lerp(gx, hx + d.x * 1.75, f), 5, dt); q.z = damp(q.z, lerp(gz, hz + d.z * 1.75, f), 5, dt); q.y = damp(q.y, f * (1.35 + Math.sin(t * 5) * 0.28), 5, dt);
        dog.position.set(q.x, q.y + (v ? Math.abs(Math.sin(t * 11)) * 0.05 : 0), q.z); dog.rotation.set(-0.25 * f, f > 0.3 ? Math.atan2(-d.x, -d.z) : k.yaw, Math.sin(t * 7) * 0.45 * f, 'YXZ'); lead.userData.set({ x: hx, y: hy, z: hz }, { x: q.x, y: q.y + 0.36, z: q.z }); if (f > 0.8) this.shout('dog', k.x, k.z); }); }
    // 4. the municipal band
    const tuba = (r) => { r.carrySlot.add(P().torus(PAL.gold, 0.2, 0.07, 0, 0.05, 0.05).cyl(PAL.gold, 0.06, 0.34, 0.75, 0.14, 0.5, 0.02, 14).cyl('#8a6f2a', 0.3, 0.3, 0.02, 0.14, 0.87, 0.02, 14).mesh()); }, hold = (r) => { r.armL.rotation.set(-0.9, 0, 0.3); r.armR.rotation.set(-0.9, 0, -0.3); r.foreL.rotation.x = -1; r.foreR.rotation.x = -1; };
    this.person('officer', -57.4, 27.4, 0.3, { key: 'tuba', props: tuba, pose: hold, beat: 5, hold: false }); this.person('officer', -55.9, 26.1, 0, { key: 'clar', props: (r) => { const c = P().cyl(PAL.ink, 0.045, 0.02, 0.5, 0, 0, 0, 7).cyl(PAL.ink, 0.07, 0.045, 0.08, 0, -0.27, 0, 7).mesh(); c.position.set(0, 0.26, 0.02); c.rotation.x = -0.9; r.carrySlot.add(c); }, pose: hold, beat: 5, hold: false }); this.person('officer', -54.5, 27.5, -0.35, { key: 'drum', props: (r) => { r.carrySlot.add(P().cyl(PAL.cream, 0.34, 0.34, 0.26, 0, 0, 0.12, 16, 0, Math.PI / 2).cyl(PAL.teal, 0.35, 0.35, 0.2, 0, 0, 0.12, 16, 0, Math.PI / 2).mesh()); }, pose: hold, beat: 5, hold: false });
    for (const [k, x, z, y] of [['girl', -56.8, 31.4, 3.1], ['gentStout', -54.4, 31.8, 3.3], ['ladyTeal', -53.4, 31.6, 3.3], ['boy', -58.2, 31.0, 2.9]]) this.person(k, x, z, y, { beat: k === 'girl' || k === 'boy' ? 5 : 0 });
    // 5. customers of the Specchi, holding the table down
    for (const [k, x, z, a] of [['gentTop', -45, -32.6, 0.3], ['ladyTeal', -45, -32.6, 2.5], ['gentStout', -40.6, -33.4, 0.3], ['ladyOchre', -24.4, -32.8, 2.5], ['officer', -24.4, -32.8, 0.3], ['gentBowler', -20.4, -31.6, 4.4]]) this.person(k, x + Math.cos(a) * 1.05, z + Math.sin(a) * 1.05, Math.atan2(-Math.cos(a), -Math.sin(a)), { mode: 'sit', turn: 0.25 });
    this.person('waiter', -34, -34.5, 0.2, { hold: false, turn: 0.6 }); this.person('granny', -58.5, -27.6, 0.35, {}); this.person('gentGreen', -56.6, -26.4, 3.6, {}); this.person('worker', -26.2, 26, 0.2, { beat: 1.5 }); this.person('girl', -25, 28.6, 3.5); this.person('boy', -26.2, 28.7, 3.0);
    for (const s of [-1, 1]) this.person('bosniak', -15.4, s * 4.2, -Math.PI / 2, { key: 'guard', turn: 0, hold: false, props: (r) => { const g = P().cyl(PAL.brown, 0.03, 0.025, 1.3, 0, 0, 0, 6).cyl(PAL.grey, 0.012, 0.004, 0.35, 0, 0.8, 0, 5).mesh(); g.position.set(0.08, 0.35, 0.03); r.handSlot.add(g); } });
    this.cabs();
  }
  horse(col = '#7a5638') { return P().sph(col, 0.42, 0, 1.28, 0, 0.85, 0.9, 1.75).sph(col, 0.36, 0, 1.38, -0.55, 0.95, 1, 1).cyl(col, 0.06, 0.09, 0.95, -0.2, 0.5, 0.55, 6).cyl(col, 0.06, 0.09, 0.95, 0.2, 0.5, 0.55, 6).cyl(col, 0.06, 0.1, 0.95, -0.2, 0.5, -0.65, 6).cyl(col, 0.06, 0.1, 0.95, 0.2, 0.5, -0.65, 6).cone(PAL.ink, 0.13, 0.8, 0, 1.05, -0.98, Math.PI + 0.2).box(PAL.ink, 0.9, 0.07, 0.1, 0, 1.55, 0.35).box(PAL.ink, 0.78, 0.4, 0.07, 0, 1.3, 0.35); }
  horseHead(col = '#7a5638') { return mesh(flatten(P().cyl(col, 0.24, 0.15, 0.8, 0, 0.28, 0.2, 8, 0.65).sph(col, 0.17, 0, 0.68, 0.52, 0.85, 0.9, 1.1).box(col, 0.2, 0.2, 0.4, 0, 0.56, 0.74, 0.35).cone(col, 0.05, 0.16, -0.09, 0.88, 0.44).cone(col, 0.05, 0.16, 0.09, 0.88, 0.44).box(PAL.ink, 0.06, 0.75, 0.16, 0, 0.42, 0.02, 0.6).sph(PAL.ink, 0.03, -0.15, 0.72, 0.6).sph(PAL.ink, 0.03, 0.15, 0.72, 0.6).cyl('#c9b27a', 0.3, 0.3, 0.03, 0, 0.88, 0.47, 12, 0.2).cyl('#c9b27a', 0.17, 0.12, 0.16, 0, 0.95, 0.48, 10, 0.2).cyl(PAL.ink, 0.175, 0.17, 0.04, 0, 0.91, 0.475, 10, 0.2).mesh())); }
  cabs() { // two fiacres; the horses wear straw hats and the drivers wear blankets
    const place = (x, z, yaw, col, load, driver) => {
      const g = this.horse(col), I = PAL.ink; for (const s of [-0.62, 0.62]) { for (const [q, rr] of [[-2.15, 0.5], [-3.9, 0.62]]) { g.torus(I, rr, 0.045, s * 1.05, rr + 0.03, q, 0, Math.PI / 2).cyl(PAL.gold, 0.08, 0.08, 0.12, s * 1.05, rr + 0.03, q, 7, 0, Math.PI / 2); for (let i = 0; i < 4; i++) g.box(PAL.gold, 0.03, rr * 1.9, 0.04, s * 1.05, rr + 0.03, q, (i * Math.PI) / 4); } g.box(PAL.brown, 0.05, 0.05, 2.6, s * 0.68, 0.95, -0.6); }
      if (load) { g.box('#9a6a42', 1.5, 0.12, 2.9, 0, 1.15, -3.1).box(PAL.brown, 0.08, 0.4, 2.9, -0.72, 1.35, -3.1).box(PAL.brown, 0.08, 0.4, 2.9, 0.72, 1.35, -3.1).box('#9a6a42', 1.3, 0.1, 0.4, 0, 1.5, -1.75); for (let i = 0; i < 6; i++) g.cyl('#b8894f', 0.36, 0.36, 0.75, (i % 2) * 0.74 - 0.37, 1.6, -4.1 + Math.floor(i / 2) * 0.82, 12).cyl(I, 0.37, 0.37, 0.05, (i % 2) * 0.74 - 0.37, 1.75, -4.1 + Math.floor(i / 2) * 0.82, 12); }
      else g.box(PAL.navy, 1.15, 0.55, 1.9, 0, 1.0, -3.4).box(PAL.brown, 1.0, 0.16, 0.6, 0, 1.32, -3.7).box(PAL.brown, 1.0, 0.6, 0.14, 0, 1.6, -4.1).box(I, 1.16, 0.09, 0.7, 0, 2.3, -3.95, -0.25).box(I, 1.16, 0.75, 0.1, 0, 1.95, -4.35, 0.22).box(I, 1.18, 0.07, 0.12, 0, 2.02, -4.42, 0.22).box(PAL.navy, 0.9, 0.7, 0.5, 0, 1.15, -2.05).box(PAL.brown, 0.95, 0.12, 0.6, 0, 1.52, -2.1).cyl(PAL.gold, 0.07, 0.09, 0.2, -0.62, 1.6, -2.1, 6).cyl(PAL.gold, 0.07, 0.09, 0.2, 0.62, 1.6, -2.1, 6);
      const b = mesh(flatten(g.mesh())), hd = this.horseHead(col), dv = mesh(still(driver, { mode: 'sit', hold: false, pose: (r) => { r.torso.rotation.x = 0.3; r.head.rotation.x = 0.55; r.armL.rotation.x = -0.6; r.armR.rotation.x = -0.6; } }));
      const c = Math.cos(yaw), s = Math.sin(yaw), W2 = (lx, lz) => [x + lx * c + lz * s, z - lx * s + lz * c]; b.position.set(x, 0, z); b.rotation.y = yaw; const h = W2(0, 0.62); hd.position.set(h[0], 1.32, h[1]); hd.rotation.order = 'YXZ'; const d = W2(0, load ? -1.85 : -2.2); dv.position.set(d[0], 1.0, d[1]); dv.rotation.y = yaw; const ph = x;
      this.act(x, z, [b, hd, dv], (t, dt, w) => { hd.rotation.set(0.15 + Math.max(0, Math.sin(t * 0.6 + ph)) * 0.55 + Math.sin(t * 1.9 + ph) * 0.04, yaw + Math.sin(t * 0.4 + ph) * 0.25, 0); dv.rotation.x = Math.sin(t * 0.9 + ph) * 0.05; dv.rotation.z = Math.sin(t * 7) * 0.03 * w; });
    };
    for (const [x, z, yaw, col, load, drv] of CABS) place(x, z, yaw, col, load, drv);
  }
  riva() {
    const W = this.G.wind;
    // stevedores passing coffee along a line, with the odd miss
    const pass = (r) => { r.armL.rotation.x = -1.4; r.armR.rotation.x = -1.4; r.foreL.rotation.x = -0.3; r.foreR.rotation.x = -0.3; }; const zs = [51.5, 54.5, 57.5]; zs.forEach((z, i) => this.person('stevedore', -101.3, z, i === 0 ? 0 : i === 2 ? Math.PI : Math.PI / 2, { key: 'pass', pose: pass, hold: false, beat: 2.6 }));
    { const s = mesh(flatten(P().sph('#c9b27a', 0.32, 0, 0, 0, 1.2, 0.7, 0.85).mesh())); this.act(-101.3, 54.5, [s], (t, dt, w) => { const k = (t * 0.55) % 2, i = Math.floor(k), a = k - i; s.position.set(-101.1 + W.dir.x * w * Math.sin(a * Math.PI) * 0.6, 1.35 + Math.sin(a * Math.PI) * 0.8, lerp(zs[i], zs[i + 1], a)); s.rotation.set(a * 5, 0, a * 2); }); }
    // cranes with something always about to arrive
    for (const z of [-78, -46, 36, 84]) { const l = mesh(flatten(P().box('#b8894f', 1.1, 0.9, 1.1, 0, -0.5, 0).box(PAL.brown, 1.14, 0.08, 1.14, 0, -0.3, 0).box(PAL.brown, 1.14, 0.08, 1.14, 0, -0.75, 0).mesh())), c = this.link(PAL.ink, 0.03); this.act(-115, z, [l, c], (t, dt, w) => { const y = 3.2 + Math.sin(t * 0.23 + z) * 1.1, L = 5.9 - y; const a = { x: -115.2 + W.dir.x * w * L * 0.35 + Math.sin(t * 1.3 + z) * 0.2 * w, y, z: z + W.dir.z * w * L * 0.35 }; l.position.set(a.x, a.y, a.z); l.rotation.set(0, Math.sin(t * 0.7 + z) * 0.8, -W.dir.x * w * -0.3); c.userData.set({ x: -115.3, y: 5.9, z }, a); }, 110); }
    // anglers on the Molo. The line goes where the wind goes.
    for (const [x, k] of [[-147, 'gentStout'], [-151, 'granny'], [-166, 'worker']]) { const rod = this.link(PAL.brown, 0.03), line = this.link(PAL.cream, 0.018), fish = mesh(flatten(P().sph(PAL.slate, 0.12, 0, 0, 0, 0.5, 0.8, 1.9).cone(PAL.slate, 0.1, 0.16, 0, 0, -0.26, 1.57).mesh())); this.person(k, x, -6.4, Math.PI, { key: 'fish', pose: (r) => { r.armR.rotation.x = -1.2; r.foreR.rotation.x = -0.3; r.armL.rotation.x = -0.9; r.foreL.rotation.x = -0.6; }, hold: false }); this.act(x, -6.4, [rod, line, fish], (t, dt, w) => { const tip = { x: x + 0.1, y: 2.5 + Math.sin(t * 2 + x) * 0.06, z: -9.0 }; rod.userData.set({ x: x - 0.2, y: 1.15, z: -6.9 }, tip); const f = clamp((w - 0.45) * 2.2); const e = { x: tip.x + W.dir.x * 3.4 * f, y: lerp(-1.2, tip.y + 0.35 + Math.sin(t * 6 + x) * 0.3, f), z: tip.z + W.dir.z * 3.4 * f }; line.userData.set(tip, e); fish.position.set(e.x, e.y - 0.12, e.z); fish.rotation.set(Math.sin(t * 9) * 0.5, t * 2, 0); fish.visible = f > 0.15; }); }
    // the winter swimmer
    { const m = mesh(flatten(P().sph(PAL.skin, 0.19, 0, 0.12, 0).sph(PAL.navy, 0.2, 0, 0.18, -0.02, 1, 0.9, 1).box(PAL.white, 0.39, 0.05, 0.4, 0, 0.18, 0).sph(PAL.ink, 0.07, 0, 0.05, 0.17, 1.8, 0.6, 0.6).sph(PAL.skin, 0.22, 0, -0.18, 0, 1.4, 0.8, 1).mesh()), false), a = mesh(flatten(P().cyl(PAL.skin, 0.055, 0.045, 0.6, 0, 0.3, 0, 7).mesh()), false); this.act(-128, -11.5, [m, a], (t) => { const x = -128 + Math.sin(t * 0.12) * 9, d = Math.cos(t * 0.12) > 0 ? 1 : -1; m.position.set(x, -1.28 + Math.sin(t * 1.6) * 0.09, -11.5); m.rotation.y = (d * Math.PI) / 2 + Math.sin(t * 0.5) * 0.3 + (Math.sin(t * 0.21) > 0.6 ? -d * 1.4 : 0); a.position.set(x + d * 0.15, -1.3, -11.25); a.rotation.z = -d * ((t * 2.2) % TAU); this.shout('swim', x, -11.5, 20); }); }
    // sails going past, close-hauled or simply going
    [[-190, 34, PAL.ochre, 1], [-215, -48, PAL.yellow, -1], [-165, 62, PAL.rose, 1], [-236, 12, PAL.cream, -1], [-160, -70, PAL.ochre, -1]].forEach(([x0, z0, c, d], i) => { const m = mesh(flatten(P().box(PAL.navy, 6.2, 0.9, 1.9, 0, 0.2, 0).cone(PAL.navy, 0.95, 1.8, 3.9, 0.25, 0, 0, -1.57, 4).box(c, 0.05 + 3.8, 5.2, 0.06, -0.2, 4.4, 0.1, 0, 0, 0.12).cone(PAL.cream, 1.2, 4.2, 2.8, 3.4, 0, 0, 0, 3).cyl(PAL.brown, 0.09, 0.07, 7.4, 0.4, 4.2, 0, 6).sph(PAL.ink, 0.25, -2.1, 1.1, 0).mesh()), false); this.act(x0, z0, [m], (t, dt, w) => { const s = 60, u = ((t * (1.1 + i * 0.15) + i * 29) % (s * 2)) - s; m.position.set(x0 + Math.sin(t * 0.1 + i) * 3, -1.25 + Math.sin(t * 1.1 + i) * 0.16, z0 + d * u); m.rotation.order = 'YXZ'; m.rotation.set(-(0.1 + w * 0.34) * d * -1, (-d * Math.PI) / 2, Math.sin(t * 1.4 + i) * 0.06); }, 240); });
    this.person('officer', -97.4, 6.5, -1.9, {}); this.person('ladyPlum', -98.4, 8.0, 2.6, {}); this.person('fishwife', -100.4, -79, -1.4, { beat: 1.2 }); this.cat(-98.6, 1.55, 69.9, 2); this.cat(-110, 0.46, -20, 0); this.cat(-140, 0.95, 3, 3);
  }
  canal() {
    for (const [k, x, z, y] of [['fishwife', -73, -101.2, Math.PI], ['fishwife', -79.5, -101.1, Math.PI], ['girl', -86.4, -101.2, Math.PI], ['market', -73, -133.4, 0], ['worker', -79, -133.4, 0], ['granny', -66, -133.2, 0], ['gentStout', -60, -133.2, 0], ['worker', -38, -133.2, 0], ['fishwife', -31, -133.3, 0], ['granny', -25, -133.3, 0]]) this.person(k, x, z, y, { key: 'sell', bare: true, beat: 1.4, pose: (r) => { r.armR.rotation.x = -1.5; r.foreR.rotation.x = -0.5; r.armL.rotation.x = -0.4; } });
    for (const [k, x, z, y] of [['maid', -72.2, -104.6, 0.1], ['nun', -78.6, -104.8, 0.2], ['officer', -85.4, -104.8, 0.3], ['ladyOchre', -73.8, -129.9, 3.0], ['gentTop', -60.8, -129.7, 3.3], ['maid', -37.2, -129.7, 3.1], ['ladyPlum', -30.4, -129.7, 2.9], ['boy', -66.3, -129.8, 3.1]]) this.person(k, x, z, y > 2 ? y : Math.PI - y - Math.PI, { turn: 0.3 });
    // a goat, with opinions about hats
    { const g = mesh(flatten(P().sph(PAL.cream, 0.27, 0, 0.62, 0, 0.8, 0.85, 1.6).cyl(PAL.cream, 0.035, 0.045, 0.45, -0.12, 0.23, 0.26, 5).cyl(PAL.cream, 0.035, 0.045, 0.45, 0.12, 0.23, 0.26, 5).cyl(PAL.cream, 0.035, 0.045, 0.45, -0.12, 0.23, -0.28, 5).cyl(PAL.cream, 0.035, 0.045, 0.45, 0.12, 0.23, -0.28, 5).cone(PAL.cream, 0.05, 0.16, 0, 0.86, -0.43, -0.6).mesh())), h = mesh(flatten(P().cyl(PAL.cream, 0.11, 0.08, 0.34, 0, 0.12, 0.05, 7, 0.6).sph(PAL.cream, 0.12, 0, 0.3, 0.2, 0.8, 0.85, 1.4).cone(PAL.grey, 0.03, 0.24, -0.06, 0.5, 0.1, -0.5).cone(PAL.grey, 0.03, 0.24, 0.06, 0.5, 0.1, -0.5).cone(PAL.grey, 0.04, 0.14, 0, 0.16, 0.28, Math.PI).sph(PAL.ink, 0.02, -0.09, 0.34, 0.24).sph(PAL.ink, 0.02, 0.09, 0.34, 0.24).cyl('#f1d68c', 0.26, 0.26, 0.025, 0, 0.21, 0.42, 12, 0.5).cyl('#f1d68c', 0.15, 0.15, 0.11, 0, 0.26, 0.44, 12, 0.5).cyl(PAL.navy, 0.155, 0.155, 0.04, 0, 0.235, 0.43, 12, 0.5).mesh())); const x = -87.5, z = -133.5; this.act(x, z, [g, h], (t) => { g.position.set(x, 0, z); g.rotation.y = 0.7; h.position.set(x + Math.sin(0.7) * 0.36, 0.7, z + Math.cos(0.7) * 0.36); h.rotation.set(Math.sin(t * 9) * 0.07, 0.7 + Math.sin(t * 0.4) * 0.3, Math.sin(t * 4.5) * 0.1, 'YXZ'); }); }
    // hens at large
    const hen = flatten(P().sph('#b9723a', 0.13, 0, 0.2, 0, 0.9, 0.95, 1.3).sph('#b9723a', 0.06, 0, 0.38, 0.13).cone('#7a4a2a', 0.09, 0.2, 0, 0.31, -0.17, -0.7).cone(PAL.yellow, 0.02, 0.06, 0, 0.37, 0.21, 1.57).box(PAL.terracotta, 0.02, 0.07, 0.08, 0, 0.45, 0.13).cyl(PAL.yellow, 0.012, 0.012, 0.12, -0.05, 0.06, 0, 4).cyl(PAL.yellow, 0.012, 0.012, 0.12, 0.05, 0.06, 0, 4).mesh());
    for (const [cx, cz, n] of [[-55.5, -134.6, 4], [24, 118.3, 3], [73, 64.5, 3]]) for (let i = 0; i < n; i++) { const m = mesh(hen), k = { x: cx + i, z: cz, yaw: i * 2, s: i * 2.3 }; this.act(cx, cz, [m], (t, dt, w) => { const p = this.G.player, d = Math.hypot(p.x - k.x, p.z - k.z), run = d < 3.5; const home = Math.atan2(cx - k.x, cz - k.z), dh = Math.hypot(cx - k.x, cz - k.z); let v = Math.sin(t * 0.9 + k.s) > 0.2 ? 0.5 : 0; if (run) { k.yaw = dampAng(k.yaw, Math.atan2(k.x - p.x, k.z - p.z), 9, dt); v = 2.6; } else if (dh > 2.2) k.yaw = dampAng(k.yaw, home, 3, dt); else k.yaw += Math.sin(t * 1.3 + k.s) * dt * 1.5; const q = { x: k.x + Math.sin(k.yaw) * v * dt + this.G.wind.dir.x * clamp(w - 0.5) * 1.6 * dt, z: k.z + Math.cos(k.yaw) * v * dt }; this.G.city.resolve(q, 0.2); k.x = q.x; k.z = q.z; m.position.set(k.x, groundY(k.x, k.z) + (run ? Math.abs(Math.sin(t * 18)) * 0.12 : 0), k.z); m.rotation.set(v ? 0 : Math.max(0, Math.sin(t * 7 + k.s)) * 0.6, k.yaw, run ? Math.sin(t * 18) * 0.25 : 0, 'YXZ'); }, 60); }
    // a rowing boat on the canal: one rows, one points
    { const g = new THREE.Group(); g.add(P().box(PAL.navy, 3.6, 0.5, 1.2, 0, 0.12, 0).box(PAL.navy, 0.85, 0.499, 0.85, 1.8, 0.12, 0, 0, Math.PI / 4).box(PAL.cream, 3.7, 0.08, 1.3, 0, 0.38, 0).box(PAL.cream, 0.92, 0.079, 0.92, 1.84, 0.38, 0, 0, Math.PI / 4).box('#9a6a42', 0.3, 0.06, 1.1, -0.5, 0.42, 0).sph('#e8872e', 0.24, 1.4, 0.55, 0.2).sph('#e8872e', 0.24, 1.1, 0.55, -0.25).sph('#e8872e', 0.22, 1.3, 0.8, -0.05).mesh()); const a = new THREE.Mesh(still('worker', { mode: 'sit', pose: (r) => { r.armL.rotation.x = -1.3; r.armR.rotation.x = -1.3; } }), cm()); a.position.set(-0.6, 0.0, 0); a.rotation.y = -Math.PI / 2; const b = new THREE.Mesh(still('gentBoater', { pose: (r) => { r.armR.rotation.x = -1.55; r.foreR.rotation.x = 0; } }), cm()); b.position.set(0.5, 0.35, 0); b.rotation.y = Math.PI / 2; g.add(a, b); const m = mesh(flatten(g)), o = mesh(flatten(P().cyl('#9a6a42', 0.03, 0.03, 4.4, 0, 0, 0, 5, Math.PI / 2).box('#9a6a42', 0.16, 0.05, 0.5, 0, 0, 2.2).box('#9a6a42', 0.16, 0.05, 0.5, 0, 0, -2.2).mesh())); this.act(-74, -119.3, [m, o], (t) => { const u = Math.sin(t * 0.07), d = Math.cos(t * 0.07) > 0 ? 1 : -1, x = -74 + u * 14, y = -1.2 + Math.sin(t * 1.3) * 0.05; m.position.set(x, y, -119.3); m.rotation.set(Math.sin(t * 1.1) * 0.04, d > 0 ? 0 : Math.PI, 0); o.position.set(x + Math.sin(t * 2) * 0.35, y + 0.55, -119.3); o.rotation.set(0, Math.cos(t * 2) * 0.3, 0); }); }
    // the wedding on the steps of Sant'Antonio. The veil is in most of the photographs.
    this.person('gentTop', -1.95, -129.8, -Math.PI / 2, { key: 'groom', y: 0.75 }); this.person('ladyWhite', -1.95, -128.9, -Math.PI / 2, { key: 'bride', y: 0.75, hat: null, def: { bottom: PAL.white, hair: PAL.brown } });
    { const v = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.7, 36, 4), flutter(mat(PAL.white, { nocache: true }), 0.17, 8, 0)); v.layers.set(1); this.act(-1.95, -128.9, [v], (t, dt, w) => { const d = this.G.wind.dir, l = 0.35 + clamp(w * 1.3) * 0.75; v.scale.x = l; v.position.set(-1.95 + d.x * 1.8 * l, 2.72 - (1 - clamp(w * 1.4)) * 0.75, -128.9 + d.z * 1.8 * l); v.rotation.set(0, Math.atan2(-d.z, d.x), -(1 - clamp(w * 1.4)) * 0.5); }); }
    for (const [k, z, y] of [['priest', -131, 0.75], ['granny', -127.8, 0.75], ['gentStout', -127, 0.75], ['ladyPlum', -132, 0.75]]) this.person(k, -1.95, z, -Math.PI / 2, { y, key: 'wed' }); this.person('girl', -3.2, -128, -Math.PI / 2); this.person('boy', -3.2, -130.6, -Math.PI / 2);
    this.person('gentGreen', -9.5, -129, Math.PI / 2, { key: 'photo', hold: false, pose: (r) => { r.torso.rotation.x = 0.6; r.armR.rotation.x = -1.7; r.armL.rotation.x = -1.3; } }); { const f = mesh(flatten(P().sph(PAL.white, 0.5, 0, 0, 0, 1.4, 0.8, 1).mesh()), false); let on = 0, cd = 5; this.act(-8.6, -129.8, [f], (t, dt) => { cd -= dt; if (cd < 0) { cd = 9; on = 0.5; this.shout('photo', -8.6, -129); } on = Math.max(0, on - dt); f.visible = on > 0; f.position.set(-8.4, 2.1 + (0.5 - on) * 1.2, -130); f.scale.setScalar(0.4 + (0.5 - on) * 2); }); }
  }
  corso() {
    // sandwich man, shoeshine, chestnut man, three brokers and a falling market
    const board = (r) => { for (const s of [0.24, -0.24]) r.torso.add(P().box(PAL.cream, 0.62, 0.95, 0.04, 0, 0.02, s).box(PAL.ink, 0.66, 0.05, 0.05, 0, 0.5, s).box(PAL.teal, 0.5, 0.16, 0.05, 0, 0.3, s * 1.03).box(PAL.ink, 0.42, 0.06, 0.05, 0, 0.08, s * 1.03).box(PAL.ink, 0.46, 0.06, 0.05, 0, -0.06, s * 1.03).box(PAL.ink, 0.36, 0.06, 0.05, 0, -0.2, s * 1.03).mesh()); };
    this.route('sandwich', [[0, -65], [30, -66.6], [54, -65], [55, -54.6], [24, -53.6], [2, -54.5]], { key: 'board', props: board });
    this.person('gentStout', 48, -56.6, 0, { mode: 'sit', y: 0.5, turn: 0.05 }); this.person('boy', 48, -55.4, Math.PI, { key: 'shine', hold: false, beat: 6, pose: (r) => { r.torso.rotation.x = 0.7; r.armL.rotation.x = -1; r.armR.rotation.x = -1; } }); this.person('worker', 52.8, -59, 0.2, { beat: 1.5 }); this.person('nun', 54, -56.6, 3.4);
    for (const [k, a] of [['gentTop', 0.4], ['gentStout', 2.5], ['gentBowler', 4.6]]) this.person(k, 37 + Math.cos(a) * 0.95, -64 + Math.sin(a) * 0.95, Math.atan2(-Math.cos(a), -Math.sin(a)), { key: 'broker' + k, beat: 2.2, pose: (r) => { r.armR.rotation.x = k === 'gentTop' ? -2.5 : -1.3; r.foreR.rotation.x = -0.5; r.armL.rotation.x = k === 'gentStout' ? -2.4 : -0.5; r.foreL.rotation.x = -0.8; } });
    // the bill-sticker, who has been stuck
    { const x = 60.6, z = -43.3; this.person('worker', x, z, Math.PI + 0.35, { key: 'bill', hold: false, props: (r) => { r.handSlot.add(P().cyl(PAL.brown, 0.02, 0.02, 0.9, 0, -0.1, 0, 5).box(PAL.cream, 0.26, 0.14, 0.05, 0, 0.36, 0).mesh()); }, pose: (r) => { r.armR.rotation.x = -2.2; } }); const p = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.35, 5, 7), flutter(mat('#ffffff', { map: TX.poster('circo'), nocache: true }), 0.12, 11, 1)); p.layers.set(1); this.act(x, z, [p], (t, dt, w) => { p.position.set(x - 0.32, 1.05, z + 0.36 + 0.02); p.rotation.set(-0.12, -0.75, Math.sin(t * 3) * 0.1 * (1 + w)); }); }
    // two men and a window
    { const g = walk('builder', 6, { key: 'pane', mode: 'carry' }), a = mesh(g.idle), b = mesh(g.idle), pane = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.35, 0.04), mat('#bfe3e0', { transparent: true, opacity: 0.45 })), fr = mesh(flatten(P().box('#9a6a42', 2.0, 0.07, 0.08, 0, 0.7, 0).box('#9a6a42', 2.0, 0.07, 0.08, 0, -0.7, 0).box('#9a6a42', 0.07, 1.4, 0.08, -0.98, 0, 0).box('#9a6a42', 0.07, 1.4, 0.08, 0.98, 0, 0).box('#9a6a42', 0.05, 1.4, 0.06, 0, 0, 0).mesh())); const ka = { x: 0, z: 0, y: 0, yaw: 0, ph: 0, w: g }, kb = { x: 0, z: 0, y: 0, yaw: 0, ph: 0.5, w: g }, S = { z: -60, d: 1, off: 0 };
      this.act(108, -72, [a, b, pane, fr], (t, dt, w) => { const drift = w > 0.55, v = drift ? 0.5 : 1.0; S.z += S.d * v * dt; if (S.z > -57 && S.d > 0) S.d = -1; if (S.z < -87 && S.d < 0) S.d = 1; S.off = damp(S.off, drift ? -2.2 : 0, 0.8, dt); if (drift) this.shout('glass', 108, S.z); const cx = 109.4 + S.off, yaw = S.d > 0 ? 0 : Math.PI, tw = drift ? Math.sin(t * 2) * 0.35 : 0; for (const [m, k, s] of [[a, ka, 1.35], [b, kb, -1.35]]) { k.x = cx + Math.sin(tw) * s; k.z = S.z + Math.cos(tw) * s; k.yaw = dampAng(k.yaw, yaw, 6, dt); this.pose(m, k, v, w, dt); } for (const m of [pane, fr]) { m.position.set(cx, 1.35, S.z); m.rotation.y = Math.PI / 2 + tw; } }); }
    this.person('ladyTeal', 35, -44, 0.4); this.person('maid', 93.2, -50.2, Math.PI); this.person('gentTop', 87.6, -50.4, 3.0); this.person('granny', 63.6, -43.7, Math.PI + 0.4, {}); this.person('officer', 147, -50.2, 0.6);
  }
  route(kind, pts, o = {}) { // somebody who only ever walks one loop
    const w = walk(kind, 6, o), m = mesh(w.idle), k = { x: pts[0][0], z: pts[0][1], y: 0, yaw: 0, ph: 0, w, i: 1 }; const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cz = pts.reduce((a, p) => a + p[1], 0) / pts.length;
    return this.act(cx, cz, [m], (t, dt, w2) => { const g = pts[k.i], dx = g[0] - k.x, dz = g[1] - k.z, l = Math.hypot(dx, dz) || 1; if (l < 0.5) k.i = (k.i + 1) % pts.length; const v = w.speed * clamp(1 - w2 * 0.35, 0.4, 1), s = { x: k.x + (dx / l) * v * dt, z: k.z + (dz / l) * v * dt }; const p = this.G.player, pd = Math.hypot(p.x - s.x, p.z - s.z); if (pd < 0.8) { s.x -= ((p.x - s.x) / pd) * (0.8 - pd); s.z -= ((p.z - s.z) / pd) * (0.8 - pd); } k.x = s.x; k.z = s.z; k.y = groundY(k.x, k.z); k.yaw = dampAng(k.yaw, Math.atan2(dx, dz), 5, dt); this.pose(m, k, v, w2, dt); });
  }
  acquedotto() {
    // the convent school goes for its walk, roped together. In a gust the smaller end leaves the ground.
    const N = 8, kinds = ['girl', 'boy', 'girl', 'girl', 'boy', 'girl', 'boy', 'boy'], nun = walk('nun', 6, { key: 'lead', pose: (r) => { r.armR.rotation.x = -2.4; r.foreR.rotation.x = 0; } }), ks = kinds.map((k) => walk(k)), ms = [mesh(nun.idle), ...ks.map((w) => mesh(w.idle))], ropes = Array.from({ length: N }, () => this.link('#c9b27a', 0.035));
    const X0 = 56, X1 = 154, st = [nun, ...ks].map((w, i) => ({ x: 0, z: -95.4, y: 0, yaw: Math.PI / 2, ph: i * 0.27, w, lift: 0 })); const S = { x: 136, d: -1 };
    this.act(108, -95, [...ms, ...ropes], (t, dt, w0) => { const W = this.G.wind, w = W.at(S.x, -95.4), v = w > 0.6 ? 0.25 : 0.95; S.x += S.d * v * dt; if (S.x < X0) S.d = 1; if (S.x > X1) S.d = -1; void w0; const f = clamp((w - 0.42) * 2.6); if (f > 0.7) this.shout('school', S.x, -95.4);
      st.forEach((k, i) => { const tx = S.x - S.d * i * 1.05, jog = 0.7 * Math.exp(-((tx - 108) ** 2) / 12); k.x = i ? damp(k.x, clamp(tx, X0 - 12, X1 + 8) + W.dir.x * f * i * 0.12, k.x ? 4 : 1e3, dt) : S.x; k.z = damp(k.z, -95.3 + jog * 1.0 + W.dir.z * f * i * 0.32, 4, dt); k.lift = damp(k.lift, i > 2 ? f * (i - 2) * 0.42 * (1 + Math.sin(t * 3 + i) * 0.15) : 0, 3, dt); k.y = k.lift; k.yaw = dampAng(k.yaw, (S.d * Math.PI) / 2, 5, dt); this.pose(ms[i], k, k.lift > 0.15 ? 2.2 : v, w, dt); if (k.lift > 0.1) ms[i].rotation.z += Math.sin(t * 4 + i) * 0.35; if (i) { const q = st[i - 1]; ropes[i - 1].userData.set({ x: q.x, y: q.y + (i === 1 ? 0.9 : 0.72), z: q.z }, { x: k.x, y: k.y + 0.72, z: k.z }); } }); }, 110);
    // organ-grinder and monkey
    { const x = 139.5, z = -97.7; this.person('gentGreen', x + 0.75, z, -0.4, { key: 'organ', hold: false, beat: 4, pose: (r) => { r.armR.rotation.x = -0.9; r.foreR.rotation.x = -0.8; } }); const o = mesh(flatten(P().box(PAL.brown, 0.9, 0.75, 0.55, 0, 1.0, 0).box(PAL.gold, 0.94, 0.05, 0.59, 0, 1.38, 0).box(PAL.teal, 0.66, 0.42, 0.03, 0, 1.02, 0.29).cyl(PAL.cream, 0.05, 0.05, 0.34, -0.2, 1.02, 0.31, 6).cyl(PAL.cream, 0.05, 0.05, 0.4, -0.07, 1.02, 0.31, 6).cyl(PAL.cream, 0.05, 0.05, 0.4, 0.07, 1.02, 0.31, 6).cyl(PAL.cream, 0.05, 0.05, 0.34, 0.2, 1.02, 0.31, 6).cyl(PAL.ink, 0.03, 0.03, 0.62, 0, 0.32, 0, 5).torus(PAL.ink, 0.28, 0.035, -0.5, 0.3, 0, 0, Math.PI / 2).torus(PAL.ink, 0.28, 0.035, 0.5, 0.3, 0, 0, Math.PI / 2).mesh())), mk = mesh(flatten(P().sph('#6a4630', 0.13, 0, 0.16, 0, 0.9, 1.2, 0.9).sph('#6a4630', 0.105, 0, 0.38, 0.02).sph(PAL.skinDark, 0.07, 0, 0.36, 0.07).sph('#6a4630', 0.045, -0.11, 0.4, 0).sph('#6a4630', 0.045, 0.11, 0.4, 0).sph(PAL.ink, 0.013, -0.03, 0.385, 0.133).sph(PAL.ink, 0.013, 0.03, 0.385, 0.133).box(PAL.teal, 0.24, 0.16, 0.2, 0, 0.2, 0).cyl('#8c3a34', 0.06, 0.05, 0.09, 0, 0.51, 0.01, 8).cyl('#6a4630', 0.02, 0.02, 0.34, 0.14, 0.3, 0.05, 5, 0, -0.9).torus('#6a4630', 0.12, 0.02, 0, 0.16, -0.18, 0, Math.PI / 2, 4).mesh())); this.act(x, z, [o, mk], (t, dt, w) => { o.position.set(x, 0, z); mk.position.set(x - 0.15, 1.4 + Math.abs(Math.sin(t * 4)) * 0.12, z); mk.rotation.set(0, Math.sin(t * 1.7) * 0.8, Math.sin(t * 4) * 0.15 - w * 0.2); }); }
    this.person('ladyWhite', 137.6, -95.7, 2.5); this.person('boy', 138.8, -95.4, 3.0, { beat: 4 }); this.person('gentTop', 70.35, -96.6, Math.PI / 2, { mode: 'sit', turn: 0.02 }); this.person('nun', 86.35, -98.1, Math.PI / 2, { mode: 'sit', turn: 0.02 }); this.person('sailor', 86.35, -97.1, Math.PI / 2, { mode: 'sit', turn: 0.05 }); this.person('ladyPlum', 146.35, -96.9, Math.PI / 2, { mode: 'sit', turn: 0.05 });
    // builders: one asleep, one about to be
    { const m = mesh(still('builder', { mode: 'idle', hold: false })); m.rotation.set(-Math.PI / 2, 0, Math.PI / 2, 'YXZ'); this.act(119, -98.4, [m], (t) => { m.position.set(120.1, 5.8 + Math.sin(t * 1.1) * 0.02, -98.3); }); this.person('builder', 118.6, -97.55, 0, { mode: 'sit', y: 2.92, turn: 0.2 }); this.person('builder', 119.7, -97.55, 0.1, { mode: 'sit', y: 2.92, turn: 0.3, key: 'eat', pose: (r) => { r.armR.rotation.x = -1.2; r.foreR.rotation.x = -1.7; } }); }
  }
  cat(x, y, z, n = 0) { const c = [PAL.ink, '#c98a3a', PAL.grey, PAL.white][n % 4]; const m = mesh(flatten(P().sph(c, 0.14, 0, 0.15, -0.05, 0.85, 1.05, 1.1).sph(c, 0.1, 0, 0.27, 0.05, 0.85, 1.3, 0.8).sph(c, 0.095, 0, 0.42, 0.09, 1.05, 0.9, 0.95).cone(c, 0.035, 0.08, -0.055, 0.52, 0.08).cone(c, 0.035, 0.08, 0.055, 0.52, 0.08).sph(PAL.yellow, 0.017, -0.038, 0.43, 0.177).sph(PAL.yellow, 0.017, 0.038, 0.43, 0.177).cyl(c, 0.03, 0.025, 0.2, -0.04, 0.1, 0.1, 5).cyl(c, 0.03, 0.025, 0.2, 0.04, 0.1, 0.1, 5).torus(c, 0.15, 0.025, 0.02, 0.05, -0.05, Math.PI / 2, 0, 3.4).mesh())); let yaw = n * 1.3, cd = 0; m.position.set(x, y, z); this.act(x, z, [m], (t, dt, w) => { const p = this.G.player, d = Math.hypot(p.x - x, p.z - z); yaw = dampAng(yaw, d < 9 ? Math.atan2(p.x - x, p.z - z) : n * 1.3 + Math.sin(t * 0.2 + n) * 0.6, 3, dt); m.rotation.y = yaw; m.scale.y = damp(m.scale.y, w > 0.6 ? 0.72 : 1, 6, dt); cd -= dt; if (d < 2.4 && cd <= 0) { cd = 20; this.sfx('meow', x, z, 1); } }, 50); return m; }
  oldTown() {
    const wall = (x, z, h = 0) => [x, groundY(x, z) + h, z]; [[6, 62.5, 0], [31, 62.6, 0], [84, 62.4, 0], [27, 86.4, 0], [46, 86.4, 0], [103, 86.4, 0], [36, 90.6, 0], [90, 90.6, 0], [55.5, 94, 0], [2, 66.5, 0], [68, 66.6, 0], [34, 98.3, 0.0], [77.4, 114, 0], [20, 120.6, 0]].forEach(([x, z, h], i) => this.cat(...wall(x, z, h), i));
    // the osmiza bench
    this.person('gentStout', 65.7, 86.5, 0, { mode: 'sit', turn: 0.1, y: groundY(65.7, 86.5) + 0.02, key: 'wine', pose: (r) => { r.armR.rotation.x = -1.2; r.foreR.rotation.x = -1.3; } }); this.person('worker', 66.6, 86.5, 0.25, { mode: 'sit', y: groundY(66.6, 86.5) + 0.02 }); this.person('priest', 67.5, 86.5, -0.3, { mode: 'sit', y: groundY(67.5, 86.5) + 0.02 });
    this.person('worker', 39.4, 62.75, 0.2, { mode: 'sit', key: 'cobble', hold: false, beat: 5, y: groundY(39.4, 62.75), pose: (r) => { r.armR.rotation.x = -1.6; r.foreR.rotation.x = -1.0; r.torso.rotation.x = 0.35; } });
    for (const [k, x, z, y] of [['fishwife', 30.5, 98.2, 1.2], ['granny', 32.8, 101, 3.4]]) this.person(k, x, z, y, { key: 'wash', hold: false, beat: 3, bare: true, pose: (r) => { r.torso.rotation.x = 0.75; r.armL.rotation.x = -1.2; r.armR.rotation.x = -1.2; } }); this.person('market', 36.6, 98.3, -2.2); this.person('granny', 34, 99.2, 0.8);
    this.person('granny', 86.5, 88.9, -0.6, { key: 'sell', bare: true, beat: 1.2, pose: (r) => { r.armR.rotation.x = -1.4; r.foreR.rotation.x = -0.6; } }); this.person('maid', 84.6, 88.6, 0.5); this.person('gentBowler', 4.2, 62.65, 0, { mode: 'sit', turn: 0.1, y: groundY(4.2, 62.65) + 0.01 }); this.person('gentStout', 5.6, 62.65, -0.4, { mode: 'sit', turn: 0.1, y: groundY(5.6, 62.65) + 0.01 }); this.person('fishwife', 99.6, 64.6, 0.3, { beat: 1.6 }); this.person('market', 101, 65, -1.4); this.person('boy', 58.4, 94.2, -0.9); this.person('girl', 25, 87, 0.3);
    // hoop, and the boy it belongs to
    { const w = walk('boy', 6), m = mesh(w.idle), h = mesh(flatten(P().torus('#9a6a42', 0.42, 0.03, 0, 0, 0, 0, Math.PI / 2).mesh())), k = { x: 60, z: 89.4, y: 0, yaw: 0, ph: 0, w }, S = { x: 60, d: 1 }; this.act(80, 89, [m, h], (t, dt, w2) => { const v = 2.3; S.x += S.d * v * dt; if (S.x > 103) S.d = -1; if (S.x < 57) S.d = 1; const lead = S.d > 0 ? 0.9 : 1.6 + w2 * 3; h.position.set(clamp(S.x + S.d * lead, 55, 105), groundY(S.x, 89.4) + 0.45, 89.4 + Math.sin(t * 2) * 0.2); h.rotation.set(t * 5 * S.d, Math.PI / 2, Math.sin(t * 3) * 0.12, 'YXZ'); k.x = S.x; k.z = 89.4; k.y = groundY(S.x, 89.4); k.yaw = dampAng(k.yaw, (S.d * Math.PI) / 2, 6, dt); this.pose(m, k, v, 0, dt); }); }
    // ring o' roses under the arch square's bunting
    { const ks = ['girl', 'boy', 'girl', 'girl', 'boy'], ws = ks.map((k) => walk(k, 6, { key: 'ring', pose: (r) => { r.armL.rotation.set(-0.5, 0, -1.1); r.armR.rotation.set(-0.5, 0, 1.1); } })), ms = ws.map((w) => mesh(w.idle)), st = ws.map((w, i) => ({ x: 0, z: 0, y: 0, yaw: 0, ph: i * 0.2, w })); const cx = 50.5, cz = 97; this.act(cx, cz, ms, (t, dt, w2) => st.forEach((k, i) => { const a = t * 0.8 + (i * TAU) / 5; k.x = cx + Math.cos(a) * 1.15; k.z = cz + Math.sin(a) * 1.15; k.y = groundY(k.x, k.z) + Math.abs(Math.sin(t * 4 + i)) * 0.08; k.yaw = -a; this.pose(ms[i], k, 0.9, w2, dt); })); }
    this.person('ladyOchre', 24.5, 65.6, 0.3); this.person('maid', 25.5, 66, -2.4); this.person('sailor', 79, 89.8, 2.0); this.person('gentGreen', 109, 88, 3); this.person('nun', 12, 118.5, 1.2);
  }
  cafe() { // the only customers so far are the people building it
    const y = 0.05, at = (tx, tz, a, kind, o) => this.person(kind, tx + Math.cos(a) * 1.22, tz + Math.sin(a) * 1.22, Math.atan2(-Math.cos(a), -Math.sin(a)), { mode: 'sit', y, hold: false, turn: 0.12, ...o });
    const cards = (r) => { const p = P(); for (let i = 0; i < 4; i++) p.box(i % 2 ? PAL.white : PAL.cream, 0.08, 0.13, 0.006, (i - 1.5) * 0.045, 0, i * 0.004, 0, 0, (1.5 - i) * 0.18); const m = p.mesh(); m.position.set(0, 0.14, 0.12); r.carrySlot.add(m); r.armL.rotation.x = -0.9; }, hold = (r) => { r.armL.rotation.x = -0.9; r.armR.rotation.x = -0.9; r.foreL.rotation.x = -0.9; r.foreR.rotation.x = -0.9; };
    at(123, -115, 0.4, 'builder', { key: 'cards', props: cards, pose: hold }); at(123, -115, 2.6, 'worker', { key: 'cards', props: cards, pose: hold }); at(123, -115, 4.6, 'gentStout', { key: 'cards', props: cards, pose: hold, hat: null });
    at(136.5, -108.5, 2.6, 'gentTop', { key: 'news', props: (r) => { const m = P().box('#e4dcc4', 0.85, 0.6, 0.015).box(PAL.ink, 0.7, 0.06, 0.02, 0, 0.21, 0.002).box(PAL.ink, 0.3, 0.3, 0.02, -0.2, -0.04, 0.002).mesh(); m.position.set(0, 0.2, 0.2); m.rotation.x = -0.2; r.carrySlot.add(m); }, pose: hold }); at(119, -118.5, 0.4, 'granny', {}); at(119, -118.5, 2.6, 'priest', {});
    this.person('waiter', 138.6, -119, 0, { y, hold: false, turn: 0.3 }); this.person('builder', 117.9, -112.2, -Math.PI / 2, { y, key: 'paint', hold: false, beat: 2.5, props: (r) => { r.handSlot.add(P().cyl(PAL.brown, 0.015, 0.015, 0.5, 0, 0, 0, 5).box(PAL.teal, 0.1, 0.14, 0.05, 0, 0.3, 0).mesh()); }, pose: (r) => { r.armR.rotation.x = -2.1; } });
    { const q = P(); for (const [x, z] of [[123, -115]]) for (let i = 0; i < 5; i++) q.box(PAL.white, 0.09, 0.006, 0.13, x - 0.2 + i * 0.1, 1.0, z + ((i * 7) % 3) * 0.12 - 0.12, 0, i, 0); q.cyl(PAL.teal, 0.05, 0.05, 0.26, 123.25, 1.12, -115.2, 7).cyl(PAL.white, 0.05, 0.06, 0.08, 136.3, 1.03, -108.3, 7).cyl(PAL.white, 0.05, 0.06, 0.08, 119.2, 1.03, -118.4, 7).cyl(PAL.gold, 0.1, 0.12, 0.3, 137.4, 1.44, -117, 10).cyl(PAL.white, 0.05, 0.06, 0.08, 138.4, 1.33, -116.8, 7).cyl(PAL.white, 0.05, 0.06, 0.08, 138.6, 1.33, -117, 7); this.act(129, -111, [mesh(flatten(q.mesh()))], null); }
  }

  // ------------------------------------------------------------------ every step
  /** Decide what is near enough to matter (a few times a second is plenty). */
  stage(dt, force) { this.stT = (this.stT ?? 0) - dt; if (this.stT > 0 && !force) return; this.stT = 0.2; const f = this.focus(), inside = this.G.mode !== 'title' && this.G.inCafe(); for (const a of this.acts) { const d = Math.hypot(a.x - f.x, a.z - f.z), on = d < (inside ? Math.min(a.range, 46) : a.range); if (on !== a.on || force) { a.on = on; for (const o of a.objs) o.visible = on; } } }
  update(dt) {
    const G = this.G, t = (this.t += dt); this.shoutT -= dt; this.stage(dt);
    this.tramS.update(t, dt); this.trainS.update(t, dt); this.strollers(dt);
    const p = G.player; if (G.mode === 'play' && this.outOfVehicles(p, 0.36)) G.city.resolve(p, 0.34); for (const n of G.people.list) if (!n.ghost && n.state !== 'talk') this.outOfVehicles(n, 0.36);
    for (const a of this.acts) if (a.on && a.fn) a.fn(t, dt, G.wind.at(clamp(a.x, BOUNDS.x0, BOUNDS.x1), clamp(a.z, BOUNDS.z0, BOUNDS.z1)));
    this.flyBirds(t, dt); this.drawSmoke(t, dt); this.blowLeaves(t, dt);
  }
}
function lerpAng(a, b, k) { return a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k; }
