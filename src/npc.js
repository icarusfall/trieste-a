// People of Trieste: daily rounds, hats lost to the wind, and the meetings at which rumours change hands.
import * as THREE from 'three';
import { Rig, DEFS, extraDef, Streamer } from './chars.js';
import { groundY, POI } from './city.js';
import { PAL } from './render.js';
import { clamp, damp, dampAng, mulberry32 } from './util.js';
import { NPC_LANG, NAMES } from './gossip.js';

// Rounds: [x, z, wait seconds, mode]
const ROUTES = {
  tonin: [[126, -96, 5], [60, -47, 3], [14, 42, 2], [22, 90, 5], [14, 42, 1], [8, -58, 4], [-40, 12, 5], [-66, 14, 3], [-100, -60, 3], [-48, -104, 4], [-8, -120, 3], [86, -96, 3]],
  police: [[-70, 12, 12], [-40, -20, 7], [2, -47, 7], [12, -62, 9], [-16, -105, 7], [-48, -104, 7], [-99, -40, 7]],
  marija: [[42, 96, 9], [21, 89.5, 7], [14, 42, 4], [-34, 9, 10], [-30, -36.5, 7], [-46, -103, 10], [-8, -118, 7], [60, -96, 7], [106, -96, 5], [108, -47, 5], [14, -47, 4]],
  svevo: [[26, -60, 22, 'smoke'], [2, -47, 5], [-28, -37, 11, 'smoke'], [26, -60, 18, 'smoke'], [108, -96, 6], [124, -97.5, 16, 'smoke']],
  docker: [[-38, -105.5, 45], [-62, -103.5, 12], [-38, -105.5, 40], [-99, -84, 9]],
  zanetti: [[16.5, 89.4, 130, 'booth'], [12, 42, 1], [-30, -37.5, 22], [12, 42, 1]],
  isabel: [[44.5, 109, 12], [37, 112, 7], [51, 111, 7], [44.5, 100, 6]],
};
const STREET = [[-60, 20], [-30, -25], [-80, -20], [-100, 50], [-100, -90], [-48, -70], [-48, -134], [-80, -105], [-16, -120], [4, -47], [40, -47], [90, -47], [130, -47], [150, -96], [76, -96], [108, -70], [66, -20], [14, 20], [40, 42], [90, 42], [33, 75], [57, 89], [-48, 70], [-30, 70], [20, -62], [50, -62], [-70, -36], [-20, 30]];

let bubbleTex;
function bubble(kind) {
  bubbleTex = bubbleTex || {}; if (bubbleTex[kind]) return bubbleTex[kind];
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d');
  x.fillStyle = PAL.cream; x.strokeStyle = PAL.ink; x.lineWidth = 8; x.beginPath(); x.roundRect(8, 8, 240, 84, 36); x.fill(); x.stroke();
  x.beginPath(); x.moveTo(100, 90); x.lineTo(118, 122); x.lineTo(140, 90); x.fill(); x.stroke(); x.fillRect(96, 78, 50, 12);
  x.fillStyle = kind === '!' ? PAL.vermilion : PAL.ink; x.font = '54px Federo, serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText({ pss: 'pss pss…', '!': '!!', hat: 'il capel!', q: '?' }[kind] || kind, 128, 52);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return (bubbleTex[kind] = t);
}

export class NPC {
  constructor(id, def, G, named) {
    this.id = id; this.def = def; this.G = G; this.named = named; this.rig = new Rig(def, id); G.R.scene.add(this.rig.root);
    this.x = 0; this.z = 0; this.y = 0; this.yaw = 0; this.speed = 0; this.state = 'wait'; this.wait = 1; this.ri = 0; this.path = null; this.pi = 0; this.mode = 'idle';
    this.route = ROUTES[id] || null; this.stuck = 0; this.hatCool = 20 + Math.random() * 40; this.chase = null; this.name = NAMES[id] || 'a citizen';
    this.lang = NPC_LANG[id]; this.talkLock = false; this.bubbleT = 0; this.scriptTarget = null; this.inBooth = false; this.ghost = !!def.ghost; this.visible = true;
    if (named || def.hat) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: bubble('pss'), depthTest: false, fog: false })); sp.scale.set(1.7, 0.85, 1); sp.visible = false; sp.layers.set(1); sp.renderOrder = 20; G.R.scene.add(sp); this.bubble = sp; }
    if (id === 'police') this.cape = new Streamer(G.R.scene, '#27384f', 6, 0.19, 0.6, { gravity: 2.4, taper: -0.3 });
    if (id === 'isabel') this.veil = new Streamer(G.R.scene, '#2a2438', 8, 0.16, 0.34, { gravity: 0.4, opacity: 0.6 });
  }
  place(x, z, yaw = 0) { this.x = x; this.z = z; this.yaw = yaw; this.y = groundY(x, z); this.sync(); }
  sync() { const r = this.rig.root; r.position.set(this.x, this.y + (this.lift || 0), this.z); r.rotation.y = this.yaw; }
  say(kind, t = 2.5) { if (!this.bubble) return; this.bubble.material.map = bubble(kind); this.bubble.visible = true; this.bubbleT = t; }
  goto(x, z, then) { this.path = this.G.city.path(this.x, this.z, x, z); this.pi = 0; this.state = 'walk'; this.then = then || null; }
  nextStop() { if (!this.route) return; this.ri = (this.ri + 1) % this.route.length; const s = this.route[this.ri]; this.goto(s[0], s[1]); }
  setVisible(v) { this.visible = v; this.rig.root.visible = v; if (this.veil) this.veil.mesh.visible = v; if (this.cape) this.cape.mesh.visible = v; }

  update(dt, wind) {
    const G = this.G, city = G.city; const m = this.ghost ? 0 : wind.at(this.x, this.z);
    let mode = this.mode, speed = 0;
    if (this.bubbleT > 0) { this.bubbleT -= dt; if (this.bubbleT <= 0) this.bubble.visible = false; }
    if (this.state === 'talk' || this.state === 'frozen') { /* hold */ }
    else if (this.state === 'gossip') { this.wait -= dt; mode = 'gossip'; this.rig.talk = 0.2; if (this.wait <= 0) { this.state = this.prev || 'wait'; this.wait = this.prevWait || 1; } }
    else if (this.state === 'chase') {
      const L = this.chase; this.wait -= dt;
      if (!L || !L.alive) { this.state = 'shake'; this.wait = 2.2; this.chase = null; }
      else if (this.wait <= 0) { this.state = 'shake'; this.wait = 2.2; this.chase = null; }
      else { speed = this.moveToward(L.x, L.z, dt, this.def.speed * 2.3, m); mode = 'chase'; if (Math.hypot(L.x - this.x, L.z - this.z) < 0.9 && L.age > 1) { wind.remove(L); this.rig.setHat(L.mesh); this.hatOut = false; this.state = this.prev || 'wait'; this.hatCool = 50; } }
    }
    else if (this.state === 'hunt') { const P = G.player; this.huntT -= dt; if (this.huntT <= 0 || !this.path) { this.path = city.path(this.x, this.z, P.x, P.z); this.pi = 0; this.huntT = 0.7; } mode = 'chase'; if (this.pi < this.path.length) speed = this.follow(dt, 3.9, m * 0.6); }
    else if (this.state === 'shake') { this.wait -= dt; mode = 'shake'; if (this.wait <= 0) { this.state = 'walk'; if (!this.path) this.nextStop(); } }
    else if (this.state === 'cower') { this.wait -= dt; mode = 'cower'; if (this.wait <= 0) this.state = 'walk'; }
    else if (this.state === 'script') { // walking somewhere on orders from the story
      if (this.path && this.pi < this.path.length) { speed = this.follow(dt, this.scriptSpeed || this.def.speed, m); } else { this.state = 'frozen'; const f = this.then; this.then = null; if (f) f(); }
    }
    else if (this.state === 'wait') {
      this.wait -= dt; const s = this.route && this.route[this.ri]; mode = (s && s[3] && s[3] !== 'booth') ? s[3] : this.mode;
      if (this.wait <= 0 && this.route) { if (this.inBooth) this.leaveBooth(); this.nextStop(); }
    }
    else if (this.state === 'walk') {
      if (!this.path || this.pi >= this.path.length) { const s = this.route && this.route[this.ri]; this.state = 'wait'; this.wait = s ? s[2] : 3; if (s && s[3] === 'booth') this.enterBooth(); if (!this.route) { const p = STREET[Math.floor(G.rng() * STREET.length)]; this.goto(p[0] + (G.rng() - 0.5) * 6, p[1] + (G.rng() - 0.5) * 6); this.wait = 0; } }
      else speed = this.follow(dt, this.def.speed, m);
    }
    this.speed = damp(this.speed, speed, 10, dt);
    this.y = damp(this.y, groundY(this.x, this.z), 14, dt);
    if (this.inBooth) { mode = 'idle'; }
    this.sync();
    // wind into local frame
    const c = Math.cos(-this.yaw), s = Math.sin(-this.yaw), wx = wind.dir.x * m, wz = wind.dir.z * m;
    const wl = { x: wx * c + wz * s, z: -wx * s + wz * c };
    const far = Math.hypot(this.x - G.player.x, this.z - G.player.z) > 95;
    this.rig.root.visible = this.visible && !far;
    if (!far) this.rig.update(dt, { speed: this.speed, mode, windLocal: wl, windS: m });
    if (this.bubble && this.bubble.visible) this.bubble.position.set(this.x, this.y + this.rig.h + 0.75, this.z);
    if (this.cape && !far) { const a = new THREE.Vector3(0, this.def.torsoLen * 0.95, -0.18); this.rig.torso.localToWorld(a); this.cape.update(dt, a, { x: wx * 0.8 - Math.sin(this.yaw) * (0.25 + this.speed * 0.4), z: wz * 0.8 - Math.cos(this.yaw) * (0.25 + this.speed * 0.4) }); }
    if (this.veil && this.visible) { const a = new THREE.Vector3(0, this.def.headR * 1.9, -0.12); this.rig.head.localToWorld(a); this.veil.update(dt, a, { x: -wind.dir.x * 0.5, z: -wind.dir.z * 0.5 }); }
    // hats
    this.hatCool -= dt;
    if (this.rig.hat && this.canLoseHat && wind.phase === 'peak' && m > 0.78 && this.hatCool <= 0 && this.state !== 'talk' && G.rng() < dt * 0.35) this.loseHat(wind);
  }
  moveToward(tx, tz, dt, sp, m) {
    const dx = tx - this.x, dz = tz - this.z, d = Math.hypot(dx, dz) || 1; const ux = dx / d, uz = dz / d;
    const G = this.G, w = G.wind; const head = -(ux * w.dir.x + uz * w.dir.z) * m; // >0 walking into the wind
    const immune = this.id === 'docker' || this.ghost; const v = sp * (immune ? 1 : clamp(1 - head * 0.45, 0.45, 1.3));
    this.x += ux * v * dt; this.z += uz * v * dt;
    if (!immune && m > 0.55) { this.x += w.dir.x * (m - 0.55) * 1.2 * dt; this.z += w.dir.z * (m - 0.55) * 1.2 * dt; }
    if (!this.ghost) { const p = { x: this.x, z: this.z }; G.city.resolve(p, this.def.radius); this.x = p.x; this.z = p.z; }
    // keep off the player's toes
    const pd = Math.hypot(G.player.x - this.x, G.player.z - this.z); if (pd < 0.8 && pd > 0.01 && !this.ghost) { this.x -= ((G.player.x - this.x) / pd) * (0.8 - pd); this.z -= ((G.player.z - this.z) / pd) * (0.8 - pd); }
    this.yaw = dampAng(this.yaw, Math.atan2(ux, uz), this.id === 'police' ? 30 : 7, dt);
    return v;
  }
  follow(dt, sp, m) {
    const wp = this.path[this.pi]; const d = Math.hypot(wp.x - this.x, wp.z - this.z);
    if (d < 0.7) { this.pi++; this.stuck = 0; return sp; }
    const bx = this.x, bz = this.z; const v = this.moveToward(wp.x, wp.z, dt, sp, m);
    if (Math.hypot(this.x - bx, this.z - bz) < v * dt * 0.3) { this.stuck += dt; if (this.stuck > 2.5) { this.x = wp.x; this.z = wp.z; this.stuck = 0; } } else this.stuck = Math.max(0, this.stuck - dt);
    return v;
  }
  enterBooth() { const p = this.G.city.pawnPos; this.inBooth = true; this.x = p.x; this.z = p.z + 0.5; this.y = p.y; this.lift = 0.42; this.yaw = 0; this.G.setShutter(false); }
  leaveBooth() { this.inBooth = false; this.lift = 0; this.x = 16.5; this.z = 89.4; this.G.setShutter(true); }
  loseHat(wind) {
    const G = this.G; if (wind.loose.filter((l) => l.kind === 'hat').length >= 3) return;
    const hat = this.rig.takeHat(); if (!hat) return; const p = new THREE.Vector3(); this.rig.hatSlot.getWorldPosition(p);
    const L = wind.spawn('hat', hat, p.x, p.y, p.z, { owner: this, vx: wind.dir.x * 5, vy: 3.5, vz: wind.dir.z * 5, nograb: 0.6 });
    this.hatOut = true; this.hatCool = 60; this.say('hat', 2.2);
    if (this.state !== 'talk' && this.state !== 'script' && this.state !== 'frozen') { this.prev = 'walk'; this.state = 'chase'; this.chase = L; this.wait = this.def.build === 'lady' || this.def.build === 'priest' ? 4.5 : 8; }
    G.audio?.sfx('whoosh'); G.onHatLost?.(this, L);
  }
  face(x, z) { this.yaw = Math.atan2(x - this.x, z - this.z); }
}

export class People {
  constructor(G) {
    this.G = G; this.list = []; this.by = {}; this.pair = {}; this.rng = mulberry32(99);
    const mk = (id, def, named) => { const n = new NPC(id, def, G, named); this.list.push(n); if (named) this.by[id] = n; return n; };
    for (const id of ['joyce', 'svevo', 'isabel', 'zanetti', 'police', 'docker', 'marija', 'tonin']) mk(id, DEFS[id], true);
    for (let i = 0; i < 14; i++) { const n = mk('x' + i, extraDef(i), false); const p = STREET[(i * 5) % STREET.length]; n.place(p[0] + (i % 3), p[1] + (i % 2) * 2); n.state = 'walk'; n.canLoseHat = true; n.tip = { plume: 3, top: 2, bowler: 2, kepi: 2, saturno: 1, sailor: 1, boater: 2 }[n.def.hat] || 1; }
    this.reset();
  }
  reset() {
    const b = this.by;
    for (const id in ROUTES) { const n = b[id], s = ROUTES[id][0]; n.ri = 0; n.place(s[0], s[1]); n.state = 'wait'; n.wait = id === 'zanetti' ? s[2] : 2 + this.rng() * 6; n.path = null; n.inBooth = false; n.lift = 0; }
    b.zanetti.enterBooth(); b.svevo.canLoseHat = true; b.svevo.tip = 2;
    b.joyce.place(127.86, -111.74, 0); b.joyce.state = 'frozen'; b.joyce.mode = 'sit';
    b.tonin.place(118, -96, 1.5); b.docker.mode = 'idle'; b.isabel.mode = 'idle';
  }
  named() { return this.list.filter((n) => n.named && !n.ghost); }
  witnesses() { return this.named().map((n) => ({ id: n.id, x: n.x, z: n.z })); }
  update(dt, wind) {
    const G = this.G; for (const n of this.list) n.update(dt, wind);
    // chance meetings: gossip changes hands
    const N = this.named();
    for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) {
      const a = N[i], b = N[j]; const k = a.id + b.id; if ((this.pair[k] || 0) > G.S.t) continue;
      const busy = (n) => !(n.state === 'walk' || n.state === 'wait' || (n.id === 'joyce' && n.state === 'frozen' && !G.dialogue.active && !G.S.flags.ending));
      if (busy(a) || busy(b)) continue;
      const d = Math.hypot(a.x - b.x, a.z - b.z); if (d > (a.id === 'joyce' || b.id === 'joyce' || a.inBooth || b.inBooth ? 6.5 : 4.6)) continue;
      this.pair[k] = G.S.t + 70;
      const said = G.gossip.exchange(a.id, b.id, wind.at(a.x, a.z), G.S.t, G.placeName(a.x, a.z));
      for (const n of [a, b]) { if (n.id === 'joyce' || n.inBooth) { n.rig.talk = 3; continue; } n.prev = n.state; n.prevWait = n.wait; n.state = 'gossip'; n.wait = 4.2; }
      if (!a.inBooth && a.id !== 'joyce') a.face(b.x, b.z); if (!b.inBooth && b.id !== 'joyce') b.face(a.x, a.z);
      if (said.length) { a.say('pss', 4); b.say('pss', 4); G.onGossip(a, b, said); }
    }
  }
  /** Nearest person the player could talk to. */
  nearest(x, z, maxD = 2.7) {
    let best = null, bd = maxD;
    for (const n of this.list) { if (!n.visible) continue; if (!n.named && !(n.hatOut && this.G.hatsHeld.some((h) => h.owner === n))) continue; const d = Math.hypot(n.x - x, n.z - z) - (n.inBooth ? 1.0 : 0); if (d < bd) { bd = d; best = n; } }
    return best;
  }
  save() { const o = {}; for (const n of this.list) o[n.id] = [n.x, n.z, n.yaw, n.ri, n.state === 'chase' || n.state === 'talk' || n.state === 'gossip' || n.state === 'shake' ? 'walk' : n.state, n.wait, n.inBooth ? 1 : 0, n.rig.hat ? 1 : 0, n.visible ? 1 : 0, n.mode]; return { o, pair: this.pair }; }
  load(s) {
    this.pair = s.pair || {};
    for (const n of this.list) { const d = s.o[n.id]; if (!d) continue; n.x = d[0]; n.z = d[1]; n.yaw = d[2]; n.ri = d[3]; n.state = d[4]; n.wait = d[5]; n.path = null; n.inBooth = !!d[6]; n.lift = n.inBooth ? 0.42 : 0; n.y = groundY(n.x, n.z); n.mode = d[9] || 'idle'; n.setVisible(!!d[8]);
      if (!d[7] && n.rig.hat) { n.rig.takeHat(); n.hatOut = false; } if (n.state === 'script') n.state = 'frozen'; if (n.state === 'walk' && n.route) { const st = n.route[n.ri]; n.goto(st[0], st[1]); } n.sync(); }
  }
}
