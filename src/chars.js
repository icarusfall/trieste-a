// Characters: built from poster shapes in code, animated procedurally. Each has a silhouette you can read
// across the piazza and a gait nobody else has.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mat, PAL } from './render.js';
import { clamp, lerp, damp, TAU } from './util.js';

let charMat, ghostMat;
export function cm() { if (!charMat) { charMat = mat('#ffffff', { nocache: true }); charMat.vertexColors = true; } return charMat; }
function gm() { if (!ghostMat) { ghostMat = mat('#ffffff', { nocache: true, transparent: true, opacity: 0.8, emissive: '#7fd0c8', emissiveIntensity: 0.35 }); ghostMat.vertexColors = true; } return ghostMat; }

/** Accumulates coloured primitives and bakes them into one mesh per bone. */
export class Part {
  constructor() { this.g = []; }
  add(geo, color) {
    const g = geo; const c = new THREE.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
    g.setAttribute('color', new THREE.BufferAttribute(a, 3)); if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    this.g.push(g); return this;
  }
  sph(c, r, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, seg = 12) { const g = new THREE.SphereGeometry(r, seg, Math.max(6, seg - 4)); g.scale(sx, sy, sz); g.translate(x, y, z); return this.add(g, c); }
  box(c, w, h, d, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { const g = new THREE.BoxGeometry(w, h, d); if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); if (rz) g.rotateZ(rz); g.translate(x, y, z); return this.add(g, c); }
  cyl(c, r0, r1, h, x = 0, y = 0, z = 0, seg = 10, rx = 0, rz = 0) { const g = new THREE.CylinderGeometry(r1, r0, h, seg); if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); g.translate(x, y, z); return this.add(g, c); }
  cone(c, r, h, x = 0, y = 0, z = 0, rx = 0, rz = 0, seg = 8) { const g = new THREE.ConeGeometry(r, h, seg); if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); g.translate(x, y, z); return this.add(g, c); }
  /** limb hanging down from the pivot */
  limb(c, r0, r1, len) { const g = new THREE.CylinderGeometry(r0, r1, len, 8); g.translate(0, -len / 2, 0); this.add(g, c); const s = new THREE.SphereGeometry(r0, 8, 6); return this.add(s, c); }
  lathe(c, pts, seg = 14, sx = 1, sz = 1, y = 0) { if (pts[0][1] > pts[pts.length - 1][1]) pts = pts.slice().reverse(); /* profiles run upward, or the cloth is inside out */ const g = new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(p[0], p[1])), seg); g.scale(sx, 1, sz); g.translate(0, y, 0); return this.add(g, c); }
  torus(c, r, t, x, y, z, rx = 0, ry = 0, arc = TAU) { const g = new THREE.TorusGeometry(r, t, 5, 12, arc); if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); g.translate(x, y, z); return this.add(g, c); }
  mesh(material) { const m = new THREE.Mesh(mergeGeometries(this.g, false), material || cm()); m.castShadow = true; return m; }
}

// ---- hats: separate objects, because the bora wants them ----------------------------------------------------
export function makeHat(kind, col = PAL.ink, band = PAL.vermilion) {
  const p = new Part();
  if (kind === 'boater') { p.cyl(PAL.paleYellow, 0.3, 0.3, 0.03, 0, 0.015, 0, 16).cyl(PAL.paleYellow, 0.17, 0.17, 0.12, 0, 0.09, 0, 14).cyl(band, 0.175, 0.175, 0.05, 0, 0.055, 0, 14); }
  else if (kind === 'bowler') { p.sph(col, 0.19, 0, 0.04, 0, 1, 0.95, 1.05).cyl(col, 0.27, 0.27, 0.03, 0, 0.03, 0, 14).cyl(band, 0.195, 0.195, 0.035, 0, 0.06, 0, 14); }
  else if (kind === 'top') { p.cyl(col, 0.17, 0.19, 0.34, 0, 0.19, 0, 14).cyl(col, 0.28, 0.28, 0.03, 0, 0.02, 0, 14).cyl(band, 0.175, 0.178, 0.05, 0, 0.065, 0, 14); }
  else if (kind === 'cap') { p.sph(col, 0.21, 0, 0.03, 0, 1.1, 0.5, 1.15).box(col, 0.24, 0.025, 0.16, 0, 0.0, 0.2); }
  else if (kind === 'bigcap') { p.sph(col, 0.27, 0, 0.04, 0.02, 1.15, 0.55, 1.25).box(PAL.ink, 0.3, 0.03, 0.2, 0, -0.02, 0.27).sph(band, 0.035, 0, 0.19, 0.02); }
  else if (kind === 'helmet') { // spiked police helmet
    p.sph(PAL.ink, 0.2, 0, 0.02, 0, 1, 1.05, 1.08).box(PAL.ink, 0.28, 0.025, 0.14, 0, -0.02, 0.2).box(PAL.ink, 0.3, 0.025, 0.12, 0, -0.03, -0.2)
      .cone(PAL.gold, 0.045, 0.2, 0, 0.32, 0).cyl(PAL.gold, 0.07, 0.05, 0.03, 0, 0.225, 0, 8).sph(PAL.gold, 0.07, 0, 0.07, 0.2, 1, 1.1, 0.3);
  } else if (kind === 'plume') { // the vast lady's hat of 1912
    p.cyl(col, 0.48, 0.48, 0.03, 0, 0.02, 0, 18).sph(col, 0.18, 0, 0.06, 0, 1, 0.7, 1).cyl(band, 0.19, 0.19, 0.05, 0, 0.06, 0, 12);
    for (let i = 0; i < 3; i++) p.sph(i === 1 ? PAL.cream : band, 0.1, -0.12 + i * 0.07, 0.2 + i * 0.05, -0.18 - i * 0.02, 0.7, 2.2, 0.7);
  } else if (kind === 'saturno') { p.cyl(PAL.ink, 0.4, 0.4, 0.025, 0, 0.02, 0, 18).sph(PAL.ink, 0.17, 0, 0.04, 0, 1, 0.75, 1); }
  else if (kind === 'kepi') { p.cyl(col, 0.16, 0.18, 0.16, 0, 0.09, 0, 12).box(PAL.ink, 0.22, 0.02, 0.12, 0, 0.01, 0.2).cyl(PAL.gold, 0.185, 0.185, 0.03, 0, 0.03, 0, 12); }
  else if (kind === 'sailor') { p.cyl(PAL.white, 0.2, 0.24, 0.06, 0, 0.08, 0, 14).cyl(PAL.navy, 0.2, 0.2, 0.06, 0, 0.03, 0, 14); }
  else if (kind === 'fez') { p.cyl('#8c3a34', 0.17, 0.13, 0.2, 0, 0.1, 0, 12).cyl(PAL.ink, 0.012, 0.012, 0.14, 0.1, 0.17, 0, 5, 0, 0.5); }
  else if (kind === 'scarf') { p.sph(col, 0.222, 0, -0.1, -0.07, 1.04, 1.02, 1).cone(col, 0.1, 0.22, 0, -0.3, -0.2, -2.6); }
  else if (kind === 'nun') { p.sph(PAL.white, 0.215, 0, -0.115, -0.045, 1.04, 1.05, 1).sph(PAL.ink, 0.235, 0, -0.08, -0.085, 1.06, 1.05, 1).lathe(PAL.white, [[0.24, -0.42], [0.14, -0.3]], 12); for (const sd of [-1, 1]) p.box(PAL.white, 0.3, 0.05, 0.4, sd * 0.13, 0.155, -0.03, 0, 0, sd * 0.2).box(PAL.white, 0.2, 0.05, 0.36, sd * 0.34, 0.135, -0.03, 0, 0, sd * -0.6); }
  const m = p.mesh(); m.userData.hatKind = kind; return m;
}

// ---- character definitions ----------------------------------------------------------------------------------
export const D = (o) => Object.assign({
  h: 1, legLen: 0.86, legR: 0.075, torsoLen: 0.56, shoulder: 0.2, armLen: 0.62, armR: 0.055, headR: 0.2, hipW: 0.1,
  skin: PAL.skin, top: PAL.navy, bottom: PAL.ink, shoes: PAL.ink, hair: PAL.darkBrown,
  stride: 0.72, bounce: 0.035, sway: 0.04, arm: 0.6, knee: 0.9, legSwing: 0.55, lean: 0.04, speed: 1.5, radius: 0.34,
}, o);

export const DEFS = {
  neda: D({ h: 0.94, top: '#7a6a58', bottom: PAL.vermilion, shoes: PAL.brown, hair: PAL.ink, skin: '#e3ad86', headR: 0.21, stride: 0.66, bounce: 0.05, arm: 0.75, speed: 3.6, build: 'neda', hat: null }),
  joyce: D({ h: 1.12, legLen: 0.98, legR: 0.055, torsoLen: 0.56, shoulder: 0.17, armLen: 0.7, armR: 0.042, headR: 0.17, top: PAL.ink, bottom: '#59606b', shoes: PAL.white, hair: PAL.darkBrown, stride: 0.95, bounce: 0.08, sway: 0.09, arm: 0.9, knee: 1.5, legSwing: 0.85, speed: 1.7, build: 'joyce', hat: null }),
  svevo: D({ h: 0.9, legLen: 0.66, legR: 0.085, torsoLen: 0.62, shoulder: 0.25, armLen: 0.52, headR: 0.22, top: '#4a4038', bottom: '#3a3430', hair: PAL.grey, stride: 0.34, bounce: 0.02, sway: 0.07, arm: 0.12, knee: 0.5, legSwing: 0.38, speed: 1.25, build: 'svevo', hat: 'bowler', radius: 0.42 }),
  isabel: D({ h: 1.08, top: PAL.black, bottom: PAL.black, skin: '#d7e6df', headR: 0.19, stride: 1, bounce: 0, sway: 0.02, arm: 0.05, speed: 1.3, build: 'isabel', hat: null, ghost: true, radius: 0.5 }),
  zanetti: D({ h: 0.78, legLen: 0.56, legR: 0.07, torsoLen: 0.5, shoulder: 0.2, armLen: 0.56, headR: 0.25, top: '#5d6b4a', bottom: '#3d3530', hair: PAL.white, skin: '#e2b08e', stride: 0.26, bounce: 0.015, sway: 0.1, arm: 0.1, knee: 0.6, legSwing: 0.5, speed: 1.5, build: 'zanetti', hat: null }),
  police: D({ h: 1.16, legLen: 0.96, legR: 0.085, torsoLen: 0.62, shoulder: 0.27, armLen: 0.66, armR: 0.065, headR: 0.19, top: '#2f4a3c', bottom: '#2c3a4a', hair: PAL.brown, stride: 0.9, bounce: 0.01, sway: 0.0, arm: 0.05, knee: 0.05, legSwing: 0.95, speed: 1.45, build: 'police', hat: 'helmet', radius: 0.42 }),
  docker: D({ h: 1.22, legLen: 0.8, legR: 0.1, torsoLen: 0.7, shoulder: 0.4, armLen: 0.78, armR: 0.09, headR: 0.17, top: '#3f5d78', bottom: '#5a4a3a', hair: PAL.ink, skin: '#d59a70', stride: 0.7, bounce: 0.05, sway: 0.13, arm: 0.35, knee: 0.7, legSwing: 0.45, speed: 1.1, build: 'docker', hat: 'boater', radius: 0.5 }),
  marija: D({ h: 0.98, top: PAL.white, bottom: '#2d4a6a', hair: PAL.brown, headR: 0.2, stride: 0.5, bounce: 0.0, sway: 0.11, arm: 0.0, speed: 1.35, build: 'marija', hat: null, radius: 0.45 }),
  tonin: D({ h: 0.7, legLen: 0.72, legR: 0.06, torsoLen: 0.48, shoulder: 0.17, armLen: 0.56, headR: 0.24, top: '#8a6a3a', bottom: '#4a4a52', hair: PAL.ochre, stride: 0.6, bounce: 0.14, sway: 0.1, arm: 1.2, knee: 1.3, legSwing: 0.9, speed: 2.9, build: 'tonin', hat: 'bigcap' }),
};
const EXTRA_KINDS = [
  { build: 'gent', hat: 'top', top: PAL.ink, bottom: '#4a4a52' }, { build: 'gent', hat: 'bowler', top: '#5a4a3a', bottom: '#3a3430' }, { build: 'lady', hat: 'plume', top: '#7a3f5a', bottom: '#7a3f5a' },
  { build: 'lady', hat: 'plume', top: PAL.teal, bottom: PAL.teal }, { build: 'gent', hat: 'sailor', top: PAL.white, bottom: PAL.navy }, { build: 'gent', hat: 'kepi', top: '#7f9fb5', bottom: '#7f9fb5' },
  { build: 'priest', hat: 'saturno', top: PAL.ink, bottom: PAL.ink }, { build: 'lady', hat: 'plume', top: PAL.ochre, bottom: '#5a4a3a' }, { build: 'gent', hat: 'boater', top: PAL.cream, bottom: PAL.grey },
];
export function extraDef(i) { const k = EXTRA_KINDS[i % EXTRA_KINDS.length]; return D({ ...k, h: 0.92 + ((i * 37) % 10) * 0.012, speed: 1.2 + ((i * 13) % 7) * 0.06, stride: 0.6 + ((i * 7) % 5) * 0.04, extra: true, hatCol: [PAL.ink, PAL.brown, PAL.violet, PAL.green][i % 4], hatBand: [PAL.vermilion, PAL.gold, PAL.cream][i % 3] }); }

export class Rig {
  constructor(def, id) {
    this.def = def; this.id = id; const d = def, s = d.h;
    this.root = new THREE.Group(); this.root.scale.setScalar(s);
    const thigh = d.legLen / 2, shin = d.legLen / 2, hipY = d.legLen + 0.05;
    this.hipY = hipY; this.h = (hipY + d.torsoLen + d.headR * 2) * s;
    const M = d.ghost ? gm() : cm();
    const body = this.body = new THREE.Group(); body.position.y = hipY; this.root.add(body);
    const torso = this.torso = new THREE.Group(); body.add(torso);
    const head = this.head = new THREE.Group(); head.position.y = d.torsoLen + 0.03; torso.add(head);
    const mk = (parent, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
    this.armL = mk(torso, -d.shoulder - d.armR * 0.6, d.torsoLen * 0.9, 0); this.armR = mk(torso, d.shoulder + d.armR * 0.6, d.torsoLen * 0.9, 0);
    this.foreL = mk(this.armL, 0, -d.armLen / 2, 0); this.foreR = mk(this.armR, 0, -d.armLen / 2, 0);
    this.legL = mk(body, -d.hipW, 0, 0); this.legR = mk(body, d.hipW, 0, 0);
    this.shinL = mk(this.legL, 0, -thigh, 0); this.shinR = mk(this.legR, 0, -thigh, 0);
    this.hatSlot = mk(head, 0, d.headR * 1.72, 0); this.carrySlot = mk(torso, 0, d.torsoLen * 0.42, 0.34);
    this.handSlot = mk(this.foreR, 0, -d.armLen / 2 - 0.04, 0.02);
    // limbs
    const sleeves = d.sleeve || d.top, trousers = d.bottom;
    for (const side of ['L', 'R']) {
      this['arm' + side].add(new Part().limb(sleeves, d.armR * 1.25, d.armR * 1.05, d.armLen / 2).mesh(M));
      this['fore' + side].add(new Part().limb(sleeves, d.armR * 1.05, d.armR * 0.9, d.armLen / 2 - 0.03).sph(d.gloves || d.skin, d.armR * 1.5, 0, -d.armLen / 2, 0).mesh(M));
      if (!d.ghost) {
        if (d.build === 'neda') { const ft = new Part().limb(PAL.ink, d.legR * 0.8, d.legR * 0.7, 0.17).sph(d.shoes, d.legR * 1.25, 0, -0.17, 0.07, 1, 0.7, 2.0).mesh(M); ft.position.y = 0.18 - shin; this['shin' + side].add(ft); continue; } // the skirt hides the rest
        this['leg' + side].add(new Part().limb(trousers, d.legR * 1.25, d.legR, thigh).mesh(M));
        this['shin' + side].add(new Part().limb(d.socks || trousers, d.legR, d.legR * 0.8, shin - 0.04).sph(d.shoes, d.legR * 1.25, 0, -shin + 0.01, 0.07, 1, 0.7, 2.0).mesh(M));
      }
    }
    this.buildBody(M); this.buildHead(M);
    if (d.hat) this.setHat(makeHat(d.hat, d.hatCol || PAL.ink, d.hatBand || PAL.vermilion));
    // animation state
    this.phase = Math.random() * 6; this.speed = 0; this.mode = 'idle'; this.t = Math.random() * 10; this.talk = 0; this.lean = { x: 0, z: 0 }; this.blend = {}; this.yaw = 0; this.wob = 0;
    this.mouthBase = this.mouth ? this.mouth.scale.y : 1;
  }
  setHat(mesh) { if (this.hat) this.hatSlot.remove(this.hat); this.hat = mesh; if (mesh) { mesh.position.set(0, 0, 0); mesh.rotation.set(0, 0, 0); this.hatSlot.add(mesh); } }
  takeHat() { const h = this.hat; if (h) { this.hatSlot.remove(h); this.hat = null; } return h; }

  buildBody(M) {
    const d = this.def, p = new Part(), hp = new Part(), T = d.torsoLen, S = d.shoulder, b = d.build;
    if (b === 'neda') {
      // man's jacket several sizes too big over a red skirt with an embroidered hem and a striped apron
      p.lathe(d.top, [[0.17, -0.02], [0.24, 0.02], [0.22, T * 0.5], [0.26, T * 0.86], [0.12, T + 0.02], [0, T + 0.02]], 12, 1, 0.78);
      p.box(PAL.cream, 0.1, 0.3, 0.05, 0, T * 0.62, 0.17).sph(PAL.ink, 0.022, 0.09, T * 0.5, 0.2).sph(PAL.ink, 0.022, 0.09, T * 0.3, 0.2);
      hp.lathe(d.bottom, [[0.2, 0.06], [0.27, -0.18], [0.36, -0.62], [0.4, -0.76], [0, -0.76]], 14, 1, 0.9);
      hp.lathe(PAL.cream, [[0.385, -0.66], [0.405, -0.7], [0.405, -0.74]], 14, 1, 0.9).lathe(PAL.ink, [[0.39, -0.69], [0.41, -0.705]], 14, 1, 0.9);
      hp.box(PAL.cream, 0.26, 0.5, 0.02, 0, -0.34, 0.265, -0.2); for (let i = 0; i < 4; i++) hp.box(i % 2 ? PAL.ink : PAL.vermilion, 0.26, 0.035, 0.025, 0, -0.2 - i * 0.1, 0.24 + i * 0.022, -0.2);
    } else if (b === 'joyce') {
      p.lathe(d.top, [[0.12, -0.3], [0.15, -0.02], [0.13, T * 0.45], [0.19, T * 0.88], [0.08, T + 0.02], [0, T + 0.02]], 10, 1, 0.7);
      p.box(PAL.white, 0.09, 0.22, 0.04, 0, T * 0.72, 0.105).box(PAL.vermilion, 0.16, 0.06, 0.04, 0, T * 0.93, 0.12).sph(PAL.vermilion, 0.03, 0, T * 0.93, 0.14);
      hp.sph(d.bottom, 0.14, 0, 0, 0, 1, 0.8, 0.8);
    } else if (b === 'svevo') {
      p.sph(d.top, 0.36, 0, T * 0.42, 0.03, 1, 0.98, 0.95).lathe(d.top, [[0.3, -0.34], [0.36, 0], [0.3, T * 0.8], [0.14, T + 0.03], [0, T + 0.03]], 12, 1, 0.92);
      p.lathe('#7a5a3a', [[0.17, T * 0.86], [0.22, T * 0.96], [0.15, T + 0.06]], 12, 1, 0.95); // fur collar
      p.sph(PAL.gold, 0.025, 0.02, T * 0.6, 0.345).sph(PAL.gold, 0.025, 0.02, T * 0.38, 0.37).sph(PAL.gold, 0.025, 0.02, T * 0.16, 0.36);
      hp.sph(d.bottom, 0.2, 0, -0.02, 0, 1.2, 0.7, 1);
    } else if (b === 'isabel') {
      // widow's weeds: a black bell that never touches the ground
      p.lathe(d.top, [[0.12, 0], [0.2, T * 0.3], [0.26, T * 0.8], [0.1, T + 0.02], [0, T + 0.02]], 12, 1, 0.8);
      p.sph(d.top, 0.17, -0.27, T * 0.8, 0, 1, 1.2, 1).sph(d.top, 0.17, 0.27, T * 0.8, 0, 1, 1.2, 1); // leg-of-mutton sleeves
      p.sph(PAL.cream, 0.05, 0, T * 0.92, 0.17, 1.4, 1, 0.6);
      hp.lathe(d.bottom, [[0.13, 0.05], [0.3, -0.2], [0.52, -0.62], [0.62, -0.84], [0.56, -0.9], [0, -0.82]], 16, 1, 1);
      hp.lathe('#3b3550', [[0.61, -0.8], [0.64, -0.86]], 16);
    } else if (b === 'zanetti') {
      p.lathe(d.top, [[0.2, -0.1], [0.25, 0.1], [0.22, T * 0.7], [0.12, T], [0, T]], 10, 1, 0.9);
      p.box(PAL.white, 0.12, 0.22, 0.04, 0, T * 0.7, 0.18).sph(PAL.gold, 0.02, 0.06, T * 0.3, 0.235).sph(PAL.gold, 0.02, 0.06, T * 0.5, 0.225);
      p.torus(PAL.gold, 0.06, 0.012, 0.13, T * 0.36, 0.2, 0, 0, Math.PI); // watch chain
      hp.sph(d.bottom, 0.2, 0, 0, 0, 1.1, 0.7, 0.9);
    } else if (b === 'police') {
      p.lathe(d.top, [[0.22, -0.22], [0.25, 0], [0.24, T * 0.4], [0.33, T * 0.85], [0.14, T + 0.03], [0, T + 0.03]], 12, 1, 0.82);
      for (let i = 0; i < 5; i++) p.sph(PAL.gold, 0.026, 0, T * (0.12 + i * 0.17), 0.21 + i * 0.012);
      p.box(PAL.ink, 0.54, 0.07, 0.42, 0, 0.0, 0).box(PAL.gold, 0.08, 0.09, 0.04, 0, 0, 0.21);
      p.lathe(PAL.vermilion, [[0.15, T * 0.96], [0.16, T + 0.07]], 10, 1, 0.9).box(PAL.gold, 0.14, 0.05, 0.12, -S - 0.04, T * 0.96, 0).box(PAL.gold, 0.14, 0.05, 0.12, S + 0.04, T * 0.96, 0);
      hp.sph(d.bottom, 0.2, 0, 0, 0, 1.2, 0.7, 0.9);
      hp.box(PAL.ink, 0.04, 0.9, 0.05, -0.3, -0.35, -0.05, 0.25).box(PAL.gold, 0.07, 0.12, 0.08, -0.3, 0.06, 0.06); // sabre
    } else if (b === 'docker') {
      p.lathe(d.top, [[0.2, -0.06], [0.24, 0.05], [0.3, T * 0.5], [0.5, T * 0.9], [0.16, T + 0.02], [0, T + 0.02]], 12, 1, 0.66);
      for (let i = 0; i < 5; i++) p.lathe(PAL.cream, [[0.26 + i * 0.045, T * (0.2 + i * 0.14)], [0.275 + i * 0.045, T * (0.25 + i * 0.14)]], 12, 1, 0.67);
      p.sph('#c9b48a', 0.3, 0.36, T + 0.12, -0.08, 1.3, 0.8, 0.9); // sack on the shoulder
      hp.sph(d.bottom, 0.22, 0, 0, 0, 1.15, 0.7, 0.9);
    } else if (b === 'marija') {
      p.lathe(d.top, [[0.17, 0], [0.2, T * 0.4], [0.24, T * 0.82], [0.1, T + 0.02], [0, T + 0.02]], 12, 1, 0.8);
      p.lathe(PAL.ink, [[0.19, 0.02], [0.215, T * 0.42], [0.2, T * 0.56]], 12, 1.02, 0.82); // laced bodice
      p.sph(d.top, 0.14, -0.25, T * 0.78, 0, 1, 1.1, 1).sph(d.top, 0.14, 0.25, T * 0.78, 0, 1, 1.1, 1);
      p.sph(PAL.vermilion, 0.04, 0, T * 0.9, 0.2);
      hp.lathe(d.bottom, [[0.2, 0.06], [0.36, -0.2], [0.48, -0.66], [0.5, -0.76], [0, -0.76]], 16);
      hp.box(PAL.white, 0.34, 0.6, 0.02, 0, -0.38, 0.38, -0.25).lathe(PAL.vermilion, [[0.49, -0.66], [0.505, -0.7]], 16);
    } else if (b === 'tonin') {
      p.lathe(d.top, [[0.15, -0.08], [0.18, 0.1], [0.19, T * 0.8], [0.09, T], [0, T]], 10, 1, 0.8);
      p.box('#c9b48a', 0.3, 0.3, 0.14, 0.2, 0.02, 0.06).box(PAL.cream, 0.26, 0.06, 0.12, 0.2, 0.19, 0.06).box(PAL.brown, 0.05, T * 1.15, 0.03, 0.02, T * 0.5, 0.16, 0, 0, 0.6);
      hp.sph(d.bottom, 0.17, 0, 0, 0, 1.1, 0.7, 0.9);
    } else if (b === 'lady') {
      p.lathe(d.top, [[0.14, 0], [0.17, T * 0.4], [0.22, T * 0.82], [0.1, T + 0.02], [0, T + 0.02]], 10, 1, 0.8);
      p.sph(PAL.cream, 0.15, 0, T * 0.3, 0.2, 1.2, 0.8, 0.8); // muff
      hp.lathe(d.bottom, [[0.17, 0.05], [0.24, -0.25], [0.2, -0.7], [0.24, -0.8], [0, -0.8]], 12); // the hobble skirt
    } else if (b === 'woman') { // a working skirt and an apron
      p.lathe(d.top, [[0.17, 0], [0.2, T * 0.4], [d.shoulder + 0.03, T * 0.82], [0.1, T + 0.02], [0, T + 0.02]], 10, 1, 0.82);
      hp.lathe(d.bottom, [[0.2, 0.06], [0.32, -0.22], [0.42, -0.66], [0.44, -0.8], [0, -0.8]], 14).box(d.apron || PAL.cream, 0.3, 0.58, 0.02, 0, -0.38, 0.375, -0.29);
    } else if (b === 'kidgirl') {
      p.lathe(d.top, [[0.15, -0.02], [0.18, T * 0.5], [0.19, T * 0.82], [0.09, T], [0, T]], 10, 1, 0.8).box(PAL.teal, 0.2, 0.05, 0.03, 0, T * 0.84, 0.15);
      hp.lathe(d.bottom, [[0.16, 0.05], [0.28, -0.2], [0.34, -0.42], [0, -0.42]], 12);
    } else if (b === 'priest' || b === 'nun') {
      p.lathe(d.top, [[0.2, 0], [0.22, T * 0.5], [0.24, T * 0.84], [0.1, T + 0.02], [0, T + 0.02]], 10, 1, 0.8).box(PAL.white, 0.1, 0.04, 0.03, 0, T * 0.98, 0.1);
      hp.lathe(d.bottom, [[0.2, 0.05], [0.26, -0.3], [0.34, -0.8], [0, -0.8]], 12);
    } else { // gent
      const bg = d.legR > 0.09 ? 0.05 : 0; // room for a stevedore's legs
      p.lathe(d.top, [[0.2 + bg, -0.3], [0.21 + bg, 0], [0.2 + bg * 0.8, T * 0.45], [0.25, T * 0.86], [0.1, T + 0.02], [0, T + 0.02]], 10, 1, 0.75 + bg);
      if (d.stout) p.sph(d.top, 0.3, 0, T * 0.35, 0.06, 1, 1, 1).torus(PAL.gold, 0.08, 0.012, 0.06, T * 0.42, 0.34, 0, 0, Math.PI);
      p.box(PAL.white, 0.08, 0.16, 0.04, 0, T * 0.8, 0.13);
      hp.sph(d.bottom, 0.17, 0, 0, 0, 1.1, 0.7, 0.9);
    }
    const M2 = d.ghost ? gm() : cm();
    this.torsoMesh = p.mesh(M2); this.torso.add(this.torsoMesh);
    this.hipMesh = hp.mesh(M2); this.body.add(this.hipMesh);
  }

  buildHead(M) {
    const d = this.def, p = new Part(), r = d.headR, b = d.build, sk = d.skin, E = PAL.ink;
    const eyes = (y = r * 1.05, dx = r * 0.36, s = 0.028) => { p.sph(E, s, -dx, y, r * 0.88).sph(E, s, dx, y, r * 0.88); };
    let mouthY = r * 0.62, mouthZ = r * 0.86;
    p.cyl(sk, r * 0.3, r * 0.3, 0.1, 0, 0, 0, 8);
    if (b === 'neda') {
      p.sph(sk, r, 0, r, 0, 0.95, 1.02, 0.95); eyes(r * 1.04, r * 0.4, 0.023); p.sph(sk, 0.022, 0, r * 0.8, r * 0.95); mouthY = r * 0.44; mouthZ = r * 0.8;
      p.sph(PAL.ink, r * 1.04, 0, r * 1.08, -0.03, 1, 0.98, 1); // hair
      p.sph(PAL.ochre, r * 1.1, 0, r * 1.2, -0.085, 1.02, 0.82, 0.98).cone(PAL.ochre, 0.1, 0.2, 0, r * 0.45, -r * 1.0, -2.4); // kerchief, worn back off the forehead
    } else if (b === 'joyce') {
      p.sph(sk, r, 0, r * 1.05, 0, 0.82, 1.18, 0.9).sph(sk, r * 0.5, 0, r * 0.28, r * 0.32, 0.8, 1, 1.1); // long head, jutting chin
      eyes(r * 1.12, r * 0.34, 0.02); p.cone(sk, 0.035, 0.12, 0, r * 0.92, r * 0.92, 1.9);
      p.torus(E, 0.055, 0.009, -r * 0.34, r * 1.12, r * 0.84).torus(E, 0.055, 0.009, r * 0.34, r * 1.12, r * 0.84).box(E, 0.06, 0.01, 0.01, 0, r * 1.14, r * 0.86);
      p.box(d.hair, 0.13, 0.025, 0.03, 0, r * 0.7, r * 0.84);
      p.sph(d.hair, r * 1.0, 0, r * 1.7, -0.05, 0.92, 0.62, 1.02); mouthY = r * 0.55;
    } else if (b === 'svevo') {
      p.sph(sk, r, 0, r, 0, 1, 1.0, 0.96); eyes(r * 1.1, r * 0.34, 0.024); p.sph(sk, 0.06, 0, r * 0.9, r * 0.98);
      p.sph(E, 0.1, -0.07, r * 0.68, r * 0.84, 1.2, 0.5, 0.5).sph(E, 0.1, 0.07, r * 0.68, r * 0.84, 1.2, 0.5, 0.5); // the moustache
      p.box(E, 0.1, 0.02, 0.02, -r * 0.36, r * 1.25, r * 0.86, 0, 0, 0.3).box(E, 0.1, 0.02, 0.02, r * 0.36, r * 1.25, r * 0.86, 0, 0, -0.3); // worried brows
      p.sph(d.hair, r * 0.98, 0, r * 0.98, -0.05, 1.02, 0.7, 0.9); mouthY = r * 0.5;
      p.cyl(PAL.white, 0.012, 0.012, 0.11, r * 0.3, r * 0.5, r * 0.98, 6, 1.4); // the last cigarette
    } else if (b === 'isabel') {
      p.sph(sk, r, 0, r, 0, 0.9, 1.08, 0.92); p.sph(E, 0.036, -r * 0.36, r * 1.05, r * 0.82, 1, 1.4, 1).sph(E, 0.036, r * 0.36, r * 1.05, r * 0.82, 1, 1.4, 1);
      p.cone(sk, 0.03, 0.09, 0, r * 0.88, r * 0.9, 1.8);
      p.sph(PAL.black, r * 1.14, 0, r * 1.12, -0.05, 1, 0.95, 1.05).cyl(PAL.black, r * 1.3, r * 1.25, 0.03, 0, r * 1.25, 0.02, 14, 0.5); // bonnet
      p.lathe('#2a2438', [[r * 1.1, r * 1.5], [r * 1.25, r * 0.6], [r * 1.5, -r * 1.2]], 12, 1, 1); // veil
    } else if (b === 'zanetti') {
      p.sph(sk, r, 0, r, 0, 1.1, 0.95, 1); eyes(r * 0.98, r * 0.4, 0.022); p.sph('#d9907a', 0.075, 0, r * 0.8, r * 1.0, 1, 1.2, 1);
      p.cyl(PAL.ink, 0.06, 0.07, 0.09, r * 0.4, r * 0.98, r * 0.98, 8, Math.PI / 2).cyl('#cfe8e8', 0.055, 0.055, 0.01, r * 0.4, r * 0.98, r * 1.2, 8, Math.PI / 2); // loupe
      p.cyl(PAL.green, r * 1.02, r * 1.02, 0.025, 0, r * 1.32, 0, 12).box(PAL.green, r * 1.6, 0.02, r * 0.8, 0, r * 1.3, r * 1.1, 0.25); // eyeshade
      p.sph(d.hair, 0.1, -r * 0.95, r * 0.95, -0.02, 0.6, 1, 1).sph(d.hair, 0.1, r * 0.95, r * 0.95, -0.02, 0.6, 1, 1); mouthY = r * 0.45;
    } else if (b === 'police') {
      p.sph(sk, r, 0, r, 0, 1, 1.05, 0.96).sph(sk, r * 0.6, 0, r * 0.35, r * 0.1, 1.3, 0.8, 1); eyes(r * 1.12, r * 0.36, 0.022); p.sph('#d9907a', 0.05, 0, r * 0.92, r * 0.96);
      // the imperial moustache: two upswept horns
      for (const sd of [-1, 1]) { p.sph(d.hair, 0.09, sd * 0.09, r * 0.68, r * 0.86, 1.4, 0.55, 0.6).cone(d.hair, 0.04, 0.2, sd * 0.23, r * 0.84, r * 0.74, 0, -sd * 0.5); }
      p.box(E, 0.11, 0.028, 0.02, -r * 0.36, r * 1.28, r * 0.86, 0, 0, -0.35).box(E, 0.11, 0.028, 0.02, r * 0.36, r * 1.28, r * 0.86, 0, 0, 0.35); mouthY = r * 0.46;
    } else if (b === 'docker') {
      p.sph(sk, r, 0, r, 0, 1, 1, 1).sph(sk, r * 0.9, 0, r * 0.4, 0.02, 1.25, 0.8, 1); eyes(r * 1.1, r * 0.4, 0.022); p.sph(sk, 0.055, 0, r * 0.9, r * 0.98);
      p.sph(E, r * 0.8, 0, r * 0.45, r * 0.3, 1.2, 0.5, 0.7); // stubble jaw
      p.sph(d.hair, r * 1.0, 0, r * 1.12, -0.03, 1, 0.8, 1); mouthY = r * 0.5;
    } else if (b === 'marija') {
      p.sph(sk, r, 0, r, 0, 1, 1, 0.95); eyes(r * 1.02, r * 0.38, 0.028); p.sph(sk, 0.04, 0, r * 0.84, r * 0.95);
      p.sph('#d98b7a', 0.05, -r * 0.6, r * 0.75, r * 0.66).sph('#d98b7a', 0.05, r * 0.6, r * 0.75, r * 0.66);
      p.sph(PAL.white, r * 1.1, 0, r * 1.12, -0.04, 1.03, 0.9, 1.03).cone(PAL.white, 0.12, 0.26, 0, r * 0.5, -r * 0.9, -2.5);
      // the bread basket rides on a cloth ring, never spills
      p.torus(PAL.cream, 0.13, 0.04, 0, r * 2.02, 0, Math.PI / 2).cyl('#b8894f', 0.34, 0.42, 0.16, 0, r * 2.16, 0, 14);
      for (let i = 0; i < 6; i++) p.sph(i % 2 ? '#d9a55a' : '#c98a3a', 0.12, Math.cos(i * 1.05) * 0.22, r * 2.3, Math.sin(i * 1.05) * 0.22, 1.3, 0.7, 0.9);
      p.sph('#d9a55a', 0.13, 0, r * 2.38, 0, 1.4, 0.7, 0.9);
    } else if (b === 'tonin') {
      p.sph(sk, r, 0, r, 0, 1, 0.95, 0.95); eyes(r * 0.9, r * 0.4, 0.03); p.sph(sk, 0.04, 0, r * 0.74, r * 0.94);
      for (let i = 0; i < 5; i++) p.sph('#c98a5a', 0.014, (i - 2) * 0.05, r * (0.72 + (i % 2) * 0.1), r * 0.9); // freckles
      p.sph(sk, 0.07, -r * 0.98, r * 0.9, 0, 0.5, 1, 1).sph(sk, 0.07, r * 0.98, r * 0.9, 0, 0.5, 1, 1); // ears holding the cap up
      p.sph(d.hair, r * 0.98, 0, r * 1.08, -0.04, 1, 0.8, 1); mouthY = r * 0.45;
    } else {
      p.sph(sk, r, 0, r, 0, 0.95, 1.02, 0.95); eyes(r * 1.05, r * 0.36, 0.022); p.sph(sk, 0.04, 0, r * 0.86, r * 0.95);
      if (b === 'gent') p.sph(d.hair, 0.08, 0, r * 0.66, r * 0.86, 1.6, 0.5, 0.5);
      p.sph(d.hair, r * 1.0, 0, r * 1.1, -0.04, 1, 0.85, 1); if (b === 'lady') p.sph(d.hair, r * 0.6, 0, r * 1.5, -0.1);
    }
    this.head.add(p.mesh(M));
    const mm = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), mat('#3a1a16')); mm.position.set(0, mouthY, mouthZ); mm.scale.set(1.3, 0.25, 0.5); if (b === 'neda') { mm.material = mat('#a8372c'); mm.scale.set(0.85, 0.3, 0.5); } this.head.add(mm); this.mouth = mm;
    if (b === 'isabel') { // the taper she carries for manuscripts
      const fl = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.12, 6), mat('#ffd36a', { emissive: '#ffb030', emissiveIntensity: 1.5 })); fl.position.set(0, 0.16, 0); this.handSlot.add(fl); this.flame = fl;
      const cd = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.2, 6), mat(PAL.cream)); cd.position.y = 0.02; this.handSlot.add(cd);
    }
    if (b === 'joyce') { const cane = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.95, 5), mat(PAL.brown)); cane.position.set(0, -0.4, 0.05); cane.castShadow = true; this.caneSlot = new THREE.Group(); this.caneSlot.add(cane); this.handSlot.add(this.caneSlot); }
    if (b === 'tonin') { const pm = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.26), mat(PAL.cream, { side: THREE.DoubleSide })); pm.position.set(0, 0.08, 0); this.foreL.children[0] && this.foreL.add(pm); pm.position.y = -this.def.armLen / 2 - 0.12; this.paper = pm; }
  }

  /** Advance animation. o: {speed, wind:{x,z} local-ish world, windS, carrying, mode} */
  update(dt, o = {}) {
    const d = this.def, b = d.build; this.t += dt;
    const sp = o.speed ?? this.speed; const mode = o.mode || this.mode; const moving = sp > 0.15 && mode !== 'sit' && mode !== 'fall';
    const k = moving ? clamp(sp / d.speed, 0.3, 1.8) : 0;
    this.amp = damp(this.amp ?? 0, moving ? 1 : 0, 9, dt);
    if (moving) this.phase += (sp * dt) / (d.stride * d.h * 2) * TAU;
    const ph = this.phase, s = Math.sin(ph), c = Math.cos(ph), A = this.amp, t = this.t;
    const B = this.body, T = this.torso, H = this.head, aL = this.armL, aR = this.armR, fL = this.foreL, fR = this.foreR, lL = this.legL, lR = this.legR, sL = this.shinL, sR = this.shinR;
    // defaults
    let hipY = this.hipY + Math.abs(c) * d.bounce * A - d.bounce * A, tz = s * d.sway * A, tx = d.lean * A * (0.5 + k * 0.5), ty = s * 0.12 * A, hx = 0, hy = 0, hz = -tz * 0.6;
    let lLx = s * d.legSwing * A, lRx = -s * d.legSwing * A, sLx = Math.max(0, -c) * d.knee * A * (s > 0 ? 0.4 : 1), sRx = Math.max(0, c) * d.knee * A * (s < 0 ? 0.4 : 1);
    let aLx = -s * d.arm * A, aRx = s * d.arm * A, aLz = 0.08, aRz = -0.08, fLx = -0.25 - 0.3 * A, fRx = -0.25 - 0.3 * A, lLz = 0, lRz = 0, by = 0, bodyRy = 0;
    const idle = 1 - A; const br = Math.sin(t * 1.7) * 0.012;
    hipY += br * idle; hx += Math.sin(t * 0.6) * 0.04 * idle; hy += Math.sin(t * 0.37) * 0.25 * idle;
    // ---- signature gaits ----
    if (b === 'joyce') { // loose-limbed, knees and elbows everywhere: the spider
      lLz = -Math.max(0, s) * 0.5 * A; lRz = Math.max(0, -s) * 0.5 * A; aLz = 0.3 + Math.max(0, s) * 0.7 * A; aRz = -0.2; aRx = -0.5 * A + s * 0.2 * A; tz *= 1.6; hz = Math.sin(ph * 2) * 0.12 * A; fLx = -0.9 * A - 0.2;
      if (mode === 'jig') { const j = Math.sin(t * 9); lLz = -Math.max(0, j) * 0.9; lRz = Math.max(0, -j) * 0.9; lLx = Math.max(0, j) * 0.7; lRx = Math.max(0, -j) * 0.7; sLx = Math.max(0, j) * 1.4; sRx = Math.max(0, -j) * 1.4; aLz = 1.2 + j * 0.5; aRz = -1.2 + j * 0.5; hipY += Math.abs(j) * 0.1; tz = j * 0.15; hz = -j * 0.2; }
    } else if (b === 'svevo') { // short quick steps, hands clasped behind, forever glancing back
      aLx = 0.5; aRx = 0.5; aLz = -0.25; aRz = 0.25; fLx = 0.5; fRx = 0.5; hy += Math.sin(t * 0.9) > 0.92 ? 1.2 : 0; tx = 0.1 + 0.03 * s * A;
      if (mode === 'smoke') { aRx = -1.5; aRz = -0.2; fRx = -2.0 + Math.sin(t * 2) * 0.2; }
    } else if (b === 'isabel') { // glides; the dress sways the wrong way, against the wind
      hipY = this.hipY + 0.14 + Math.sin(t * 1.3) * 0.07; tz = Math.sin(t * 0.8) * 0.05; tx = -0.06 * A; aLx = -0.9; aRx = -1.15; fLx = -1.1; fRx = -0.9; aLz = -0.3; aRz = 0.25; hz = Math.sin(t * 0.5) * 0.14; hx = 0.08;
      this.hipMesh.rotation.z = Math.sin(t * 1.1) * 0.06 + (o.windLocal?.x || 0) * 0.12; this.hipMesh.rotation.x = Math.sin(t * 0.9) * 0.05 - A * 0.12;
      if (this.flame) this.flame.scale.set(1 + Math.sin(t * 17) * 0.2, 1 + Math.sin(t * 23) * 0.3, 1);
    } else if (b === 'zanetti') { // the crab: scuttles sideways, never turns his back on the stock
      bodyRy = A * 1.2; lLx *= 0.4; lRx *= 0.4; lLz = -Math.max(0, s) * 0.5 * A; lRz = Math.max(0, -s) * 0.5 * A; tx = 0.32; hx = -0.2; aLx = -0.9; aRx = -0.9; aLz = -0.45; aRz = 0.45; fLx = -1.0 + Math.sin(t * 6) * 0.12; fRx = -1.0 - Math.sin(t * 6) * 0.12; hipY -= 0.03;
    } else if (b === 'police') { // parade step: nothing bends that regulations do not require to bend
      sLx = 0; sRx = 0; lLx = Math.max(-0.2, s) * 1.0 * A; lRx = Math.max(-0.2, -s) * 1.0 * A; aLx = 0; aRx = 0; fLx = 0; fRx = 0; aLz = 0.03; aRz = -0.03; tx = -0.06; tz = 0; ty = 0; hz = 0; hy = Math.round(Math.sin(t * 0.5)) * 0.5 * idle; hx = -0.08; hipY = this.hipY + Math.abs(s) * 0.03 * A;
      if (mode === 'whistle') { aRx = -2.0; fRx = -1.6; tx = 0.05; }
    } else if (b === 'docker') { // rolls like a loaded barge; the wind goes round him
      tz *= 1.5; ty = s * 0.25 * A; aRx = -2.6; aRz = -0.3; fRx = -0.9; aLx = -s * 0.4 * A; aLz = 0.3; fLx = -0.2; hz = -tz; tx = 0.06;
    } else if (b === 'marija') { // glides from the hips: the basket draws a straight line through the air
      aLz = 0.75; aRz = -0.75; aLx = 0.25; aRx = 0.25; fLx = -1.9; fRx = -1.9; tz = 0; this.hipMesh.rotation.z = s * d.sway * A * 1.6; this.hipMesh.rotation.y = c * 0.2 * A; hz = 0; hx = 0; hy *= 0.3; tx = 0; ty = 0;
    } else if (b === 'tonin') { // gallops; one arm always aloft with the latest edition
      const g = Math.abs(Math.sin(ph * 0.5)); hipY = this.hipY + g * d.bounce * 1.6 * A; aLx = -2.7 + Math.sin(t * 7) * 0.25; aLz = 0.25; fLx = -0.3; tx = 0.18 * A; lLx = s * 1.0 * A; lRx = Math.sin(ph - 0.9) * -0.9 * A;
    } else if (b === 'neda') {
      tx = 0.08 * A + (o.windS || 0) * 0.1; aLz = 0.14; aRz = -0.14; this.hipMesh.rotation.z = s * 0.05 * A; this.hipMesh.rotation.x = -(o.windLocal?.z || 0) * 0.14 - A * 0.08;
    } else if (b === 'woman' || b === 'nun') { lLx *= 0.4; lRx *= 0.4; this.hipMesh.rotation.z = s * 0.06 * A; }
    else if (b === 'lady') { lLx *= 0.35; lRx *= 0.35; aLx = -0.7; aRx = -0.7; aLz = -0.45; aRz = 0.45; fLx = -1.3; fRx = -1.3; this.hipMesh.rotation.z = s * 0.05 * A; }
    // ---- modes ----
    if (mode === 'carry') { aLx = -0.75; aRx = -0.75; aLz = -0.32; aRz = 0.32; fLx = -1.05; fRx = -1.05; tx = -0.16 + s * 0.03; tz *= 1.8; hipY -= 0.05; sLx += 0.25; sRx += 0.25; lLx = lLx * 0.6 - 0.12; lRx = lRx * 0.6 - 0.12; }
    if (mode === 'brace') { hipY -= 0.2; lLx = -0.7; lRx = 0.5; sLx = 0.9; sRx = 0.5; tx = 0.5; aLx = -2.3; aLz = -0.3; fLx = -1.5; aRx = -0.4; hx = -0.3; lLz = -0.15; lRz = 0.15; }
    if (mode === 'bracecarry') { hipY -= 0.24; lLx = -0.6; lRx = 0.5; sLx = 0.9; sRx = 0.6; tx = 0.35; aLx = -0.9; aRx = -0.9; aLz = -0.32; aRz = 0.32; fLx = -1.2; fRx = -1.2; hx = -0.25; }
    if (mode === 'rope') { aRx = -1.3; aRz = -0.9; fRx = -0.6; tx += 0.12; }
    if (mode === 'sit') { hipY = 0.5 / d.h + 0.06; lLx = 1.5; lRx = 1.5; sLx = 1.5; sRx = 1.5; tx = 0.06; aLx = -0.7; aRx = -0.6; fLx = -0.9; fRx = -1.1; lLz = -0.12; lRz = 0.12; if (b === 'joyce') { lRx = 1.75; lRz = -0.35; sRx = 1.2; } }
    if (mode === 'type') { hipY = 0.5 / d.h + 0.06; lLx = 1.5; lRx = 1.5; sLx = 1.5; sRx = 1.5; tx = 0.3; aLx = -1.1 + Math.sin(t * 19) * 0.1; aRx = -1.1 + Math.sin(t * 23 + 1) * 0.1; fLx = -0.6 + Math.sin(t * 19) * 0.3; fRx = -0.6 + Math.sin(t * 23) * 0.3; hx = 0.25; }
    if (mode === 'gossip') { tx = 0.3; hx = -0.1; hy = Math.sin(t * 3.1) * 0.2; aRx = -1.4; aRz = -0.2; fRx = -1.7 + Math.sin(t * 8) * 0.2; }
    if (mode === 'fall') { const f = clamp((o.fallT ?? 0) * 2.2); B.rotation.x = damp(B.rotation.x, -1.45 * f, 14, dt); hipY = lerp(this.hipY, 0.22, f); aLx = -2.6; aRx = -2.4; aLz = 0.9; aRz = -0.9; lLx = -0.6 + Math.sin(t * 14) * 0.5; lRx = 0.4 - Math.sin(t * 14) * 0.5; sLx = 0.8; sRx = 0.3; } else B.rotation.x = damp(B.rotation.x, 0, 8, dt);
    if (mode === 'chase') { aLx = -1.6; aRx = -1.6; fLx = -0.2; fRx = -0.2; tx = 0.35; aLz = -0.15; aRz = 0.15; }
    if (mode === 'shake') { aRx = -2.6; aRz = -0.3; fRx = -0.8 + Math.sin(t * 13) * 0.5; tx = 0.1; }
    if (mode === 'cower') { hipY -= 0.25; tx = 0.55; aLx = -2.8; aRx = -2.8; aLz = -0.5; aRz = 0.5; fLx = -1.6; fRx = -1.6; sLx = 1.0; sRx = 1.0; lLx = 0.8; lRx = 0.8; hx = 0.4; }
    if (mode === 'wave') { aRx = -2.8; aRz = -0.35 + Math.sin(t * 7) * 0.35; fRx = -0.3; }
    if (mode === 'give') { aRx = -1.35; fRx = -0.25; tx = 0.12; }
    // talking: hands and jaw
    this.talkA = damp(this.talkA ?? 0, this.talk > 0 ? 1 : 0, 10, dt);
    if (this.talkA > 0.01 && mode !== 'carry' && mode !== 'sit' || (this.talkA > 0.01 && mode === 'sit')) {
      const q = this.talkA, g1 = Math.sin(t * 5.3), g2 = Math.sin(t * 3.7 + 1);
      if (b === 'police') { aRx = lerp(aRx, -1.5 + g1 * 0.1, q); fRx = lerp(fRx, -0.2, q); hx = lerp(hx, 0.12 * g2, q); }
      else if (b === 'marija') { hz = lerp(hz, 0.2 * g2, q); }
      else if (mode !== 'carry') { aRx = lerp(aRx, -0.9 + g1 * 0.35, q); aRz = lerp(aRz, -0.35 + g2 * 0.2, q); fRx = lerp(fRx, -1.3 + g2 * 0.4, q); if (b !== 'tonin' && b !== 'docker' && b !== 'isabel') { aLx = lerp(aLx, -0.6 - g2 * 0.3, q); fLx = lerp(fLx, -1.2 + g1 * 0.4, q); } hx = lerp(hx, g1 * 0.08, q); hz = lerp(hz, g2 * 0.1, q); }
    }
    if (this.mouth) { const mo = this.talk > 0 ? 0.35 + Math.abs(Math.sin(t * 13) * Math.sin(t * 5.1)) * 1.3 : 0.25; this.mouth.scale.y = damp(this.mouth.scale.y, mo, 25, dt); }
    this.talk = Math.max(0, this.talk - dt);
    // wind lean (into the wind) on the whole body
    const wl = o.windLocal; const immune = b === 'docker' || b === 'isabel';
    this.lean.x = damp(this.lean.x, wl && !immune ? -wl.z * 0.34 : 0, 4, dt); this.lean.z = damp(this.lean.z, wl && !immune ? wl.x * 0.34 : 0, 4, dt);
    // apply with damping so mode changes ease
    const D2 = (obj, ax, v, kk = 16) => { obj.rotation[ax] = damp(obj.rotation[ax], v, kk, dt); };
    B.position.y = damp(B.position.y, hipY, 18, dt); B.rotation.y = damp(B.rotation.y, bodyRy, 8, dt);
    D2(T, 'x', tx + this.lean.x); D2(T, 'z', tz + this.lean.z); D2(T, 'y', ty); D2(H, 'x', hx - this.lean.x * 0.6); D2(H, 'y', hy, 6); D2(H, 'z', hz - this.lean.z * 0.5);
    D2(lL, 'x', -lLx); D2(lR, 'x', -lRx); D2(lL, 'z', lLz); D2(lR, 'z', lRz); D2(sL, 'x', sLx); D2(sR, 'x', sRx);
    D2(aL, 'x', aLx); D2(aR, 'x', aRx); D2(aL, 'z', aLz); D2(aR, 'z', aRz); D2(fL, 'x', fLx); D2(fR, 'x', fRx);
    if (this.hat) { const w = o.windS || 0; this.hat.rotation.z = Math.sin(t * 11) * 0.06 * w; this.hat.rotation.x = -0.05 - Math.sin(t * 7) * 0.05 * w; }
  }
}

/** Cloth strip driven by the wind: scarves, braids, capes, veils. Simulated in world space. */
export class Streamer {
  constructor(scene, color, n = 7, seg = 0.14, width = 0.12, o = {}) {
    this.n = n; this.seg = seg; this.w = width; this.o = o; this.pts = []; for (let i = 0; i < n; i++) this.pts.push(new THREE.Vector3());
    this.geo = new THREE.BufferGeometry(); this.pos = new Float32Array(n * 2 * 3); this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    const idx = []; for (let i = 0; i < n - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } this.geo.setIndex(idx);
    this.geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 2 * 3).fill(0.577), 3));
    this.mesh = new THREE.Mesh(this.geo, mat(color, { side: THREE.DoubleSide, nocache: !!o.opacity, transparent: !!o.opacity, opacity: o.opacity ?? 1 })); this.mesh.frustumCulled = false; this.mesh.castShadow = !o.opacity; this.mesh.layers.set(1);
    scene.add(this.mesh); this.init = false; this.tmp = new THREE.Vector3(); this.t = Math.random() * 9;
  }
  update(dt, anchor, wind, side) {
    const P = this.pts; this.t += dt;
    if (!this.init || P[0].distanceToSquared(anchor) > 25) { for (let i = 0; i < this.n; i++) P[i].copy(anchor).y -= i * this.seg; this.init = true; }
    P[0].copy(anchor);
    const wx = wind.x, wz = wind.z, ws = Math.hypot(wx, wz), g = this.o.gravity ?? 1.6, st = this.o.stiff ?? 0;
    for (let i = 1; i < this.n; i++) {
      const p = P[i], q = P[i - 1];
      const fl = Math.sin(this.t * (9 + ws * 5) - i * 1.3) * 0.5 * ws;
      p.x += (wx * 2.6 + -wz * fl) * dt; p.z += (wz * 2.6 + wx * fl) * dt; p.y += (-g + Math.cos(this.t * 11 - i) * ws * 0.9 + ws * 0.35) * dt;
      if (st && side) { p.x += side.x * st * dt; p.z += side.z * st * dt; }
      this.tmp.subVectors(p, q); const l = this.tmp.length() || 1; p.copy(q).addScaledVector(this.tmp, this.seg / l);
      if (p.y < (this.o.floor ?? -99)) p.y = this.o.floor;
    }
    // ribbon: widen sideways relative to direction
    for (let i = 0; i < this.n; i++) {
      const p = P[i], a = P[Math.max(0, i - 1)], b = P[Math.min(this.n - 1, i + 1)];
      let dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z; const l = Math.hypot(dx, dy, dz) || 1; dx /= l; dy /= l; dz /= l;
      // perpendicular: cross(dir, up-ish)
      let px = -dz, pz = dx, py = 0; const pl = Math.hypot(px, pz); if (pl < 0.3) { px = 1; pz = 0; } else { px /= pl; pz /= pl; }
      const w = this.w * (this.o.taper ? 1 - (i / this.n) * this.o.taper : 1) * 0.5;
      py = w * 1.2 * Math.abs(dx * 0 + 1) * (1 - Math.abs(dy)); // stand the ribbon on edge when horizontal
      const o = i * 6; this.pos[o] = p.x - px * w * Math.abs(dy); this.pos[o + 1] = p.y + py; this.pos[o + 2] = p.z - pz * w * Math.abs(dy);
      this.pos[o + 3] = p.x + px * w * Math.abs(dy); this.pos[o + 4] = p.y - py; this.pos[o + 5] = p.z + pz * w * Math.abs(dy);
    }
    this.geo.attributes.position.needsUpdate = true;
  }
}

// ---- props --------------------------------------------------------------------------------------------------
export function makeTypewriter() {
  // an upright office machine of about 1908: black japanned frame, nickel, round glass keys, a red-and-black ribbon
  const p = new Part(), K = PAL.ink;
  p.box(K, 0.42, 0.1, 0.4, 0, 0.05, 0).box(K, 0.4, 0.16, 0.2, 0, 0.18, -0.08).box(K, 0.36, 0.06, 0.3, 0, 0.12, 0.04, 0.35);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) p.cyl(r === 3 && i === 4 ? PAL.vermilion : PAL.cream, 0.016, 0.016, 0.012, -0.16 + i * 0.04 + (r % 2) * 0.012, 0.115 + r * 0.03, 0.2 - r * 0.045, 6);
  p.box(PAL.cream, 0.24, 0.012, 0.03, 0, 0.1, 0.235);
  p.cyl(K, 0.045, 0.045, 0.52, 0, 0.3, -0.12, 10, 0, Math.PI / 2).cyl('#c8ccd0', 0.06, 0.06, 0.03, -0.27, 0.3, -0.12, 10, 0, Math.PI / 2).cyl('#c8ccd0', 0.06, 0.06, 0.03, 0.27, 0.3, -0.12, 10, 0, Math.PI / 2);
  p.cyl(PAL.vermilion, 0.05, 0.05, 0.03, -0.15, 0.25, -0.02, 10).cyl(K, 0.05, 0.05, 0.03, 0.15, 0.25, -0.02, 10);
  p.box('#c8ccd0', 0.03, 0.14, 0.02, 0.29, 0.36, -0.12, 0, 0, -0.5).sph(K, 0.022, 0.33, 0.42, -0.12);
  p.box(PAL.gold, 0.16, 0.035, 0.005, 0, 0.2, 0.022);
  const m = p.mesh(); const g = new THREE.Group(); g.add(m);
  const page = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.34), mat(PAL.cream, { side: THREE.DoubleSide })); page.position.set(0, 0.5, -0.15); page.rotation.x = -0.2; g.add(page); g.userData.page = page;
  g.scale.setScalar(1.25);
  return g;
}
export function makeSewingMachine() {
  const p = new Part(), K = PAL.ink;
  p.box('#7a5a3a', 0.5, 0.05, 0.26, 0, 0.025, 0).box(K, 0.1, 0.26, 0.12, 0.17, 0.18, 0).box(K, 0.36, 0.09, 0.1, 0, 0.31, 0).box(K, 0.07, 0.16, 0.08, -0.17, 0.23, 0)
    .cyl('#c8ccd0', 0.09, 0.09, 0.03, 0.25, 0.26, 0, 12, 0, Math.PI / 2).cyl('#c8ccd0', 0.008, 0.008, 0.1, -0.17, 0.1, 0, 4).cyl(PAL.vermilion, 0.03, 0.03, 0.06, 0, 0.4, 0, 8);
  p.box(PAL.gold, 0.2, 0.03, 0.005, 0, 0.31, 0.053);
  const g = new THREE.Group(); g.add(p.mesh()); g.scale.setScalar(1.25); return g;
}
export function makeCrate() { const p = new Part(); p.box('#b8894f', 0.6, 0.45, 0.45, 0, 0.225, 0).box(PAL.brown, 0.62, 0.05, 0.47, 0, 0.1, 0).box(PAL.brown, 0.62, 0.05, 0.47, 0, 0.36, 0); for (let i = 0; i < 3; i++) p.sph('#e8872e', 0.09, -0.18 + i * 0.18, 0.47, 0.02); const g = new THREE.Group(); g.add(p.mesh()); return g; }
export function makeBook() { const p = new Part(); p.box('#7a3f3a', 0.2, 0.05, 0.28, 0, 0.025, 0).box(PAL.cream, 0.18, 0.035, 0.27, 0.005, 0.025, 0); const g = new THREE.Group(); g.add(p.mesh()); return g; }
