// Cheap people. A full Rig is a dozen meshes; a puppet is one. Each puppet is a Rig posed once (or a handful of
// times, for a walk cycle) and baked down to a single vertex-coloured mesh, so the streets can be full.
import * as THREE from 'three';
import { Rig, D, Part, makeHat, cm } from './chars.js';
import { PAL } from './render.js';

const P = () => new Part();
const at = (slot, part, x = 0, y = 0, z = 0) => { const m = part.mesh(); m.position.set(x, y, z); slot.add(m); return m; };

// ---- the wardrobe -------------------------------------------------------------------------------------------
export const KINDS = {
  gentTop: { build: 'gent', hat: 'top', top: PAL.ink, bottom: '#4a4a52', hatBand: PAL.grey },
  gentBowler: { build: 'gent', hat: 'bowler', top: '#5a4a3a', bottom: '#3a3430', hatCol: PAL.brown, hatBand: PAL.ink, h: 0.96 },
  gentGreen: { build: 'gent', hat: 'bowler', top: '#4c6152', bottom: '#59606b', hatCol: '#2f4a3c', hatBand: PAL.gold, h: 1.03 },
  gentBoater: { build: 'gent', hat: 'boater', top: PAL.cream, bottom: PAL.grey, hatBand: PAL.navy },
  gentStout: { build: 'gent', hat: 'top', top: '#59606b', bottom: PAL.ink, h: 0.92, shoulder: 0.27, legR: 0.1, headR: 0.23, stout: true },
  ladyPlum: { build: 'lady', hat: 'plume', top: '#7a3f5a', bottom: '#7a3f5a', hatCol: PAL.violet, hatBand: PAL.cream },
  ladyTeal: { build: 'lady', hat: 'plume', top: PAL.teal, bottom: PAL.teal, hatCol: PAL.ink, hatBand: PAL.yellow },
  ladyOchre: { build: 'lady', hat: 'plume', top: PAL.ochre, bottom: '#5a4a3a', hatCol: PAL.brown, hatBand: PAL.paleYellow, h: 0.94 },
  ladyWhite: { build: 'lady', hat: 'plume', top: PAL.white, bottom: PAL.sage, hatCol: PAL.sage, hatBand: PAL.white },
  market: { build: 'woman', hat: 'scarf', top: PAL.sage, bottom: '#5b4b7a', hatCol: PAL.paleYellow, h: 0.92, mode: 'carry', props: (r) => { const p = P().cyl('#b8894f', 0.2, 0.27, 0.22, 0, 0, 0, 10); for (let i = 0; i < 5; i++) p.sph(i % 2 ? '#7f9a4f' : '#e8872e', 0.09, Math.cos(i * 1.3) * 0.13, 0.13, Math.sin(i * 1.3) * 0.13); at(r.carrySlot, p, 0, -0.02, 0.06); } },
  granny: { build: 'woman', hat: 'scarf', top: '#4a4038', bottom: PAL.ink, hatCol: PAL.ink, h: 0.82, skin: '#d9a585', apron: PAL.grey, speed: 0.9 },
  maid: { build: 'woman', hat: 'scarf', top: PAL.navy, bottom: PAL.navy, hatCol: PAL.white, apron: PAL.white, h: 0.95 },
  fishwife: { build: 'woman', hat: 'scarf', top: PAL.rose, bottom: PAL.teal, hatCol: PAL.white, apron: PAL.cream, h: 0.98, shoulder: 0.26 },
  worker: { build: 'gent', hat: 'cap', top: '#7a6a58', bottom: '#59606b', hatCol: PAL.brown, h: 0.98, shoulder: 0.24 },
  builder: { build: 'gent', hat: 'cap', top: PAL.cream, bottom: '#8a7a62', hatCol: PAL.grey, h: 1.0, shoulder: 0.25 },
  stevedore: { build: 'gent', hat: 'cap', top: '#3f5d78', bottom: '#5a4a3a', hatCol: PAL.ink, h: 1.1, shoulder: 0.3, legR: 0.095, skin: '#d59a70' },
  sailor: { build: 'gent', hat: 'sailor', top: PAL.white, bottom: PAL.navy, h: 0.97 },
  officer: { build: 'gent', hat: 'kepi', top: '#7f9fb5', bottom: '#59606b', hatCol: '#7f9fb5', h: 1.06 },
  bosniak: { build: 'gent', hat: 'fez', top: '#7f9fb5', bottom: '#7f9fb5', h: 1.02 }, // Bosnian infantry of the garrison, in the fez they really wore
  priest: { build: 'priest', hat: 'saturno', top: PAL.ink, bottom: PAL.ink, h: 0.97 },
  nun: { build: 'nun', hat: 'nun', top: PAL.ink, bottom: PAL.ink, h: 0.96, speed: 1.1 },
  boy: { build: 'kid', hat: 'cap', top: PAL.navy, bottom: '#59606b', hatCol: PAL.navy, socks: PAL.cream },
  girl: { build: 'kidgirl', hat: 'boater', top: PAL.white, bottom: PAL.teal, hatBand: PAL.teal },
  // carriers
  porter: { build: 'gent', hat: null, top: PAL.ochre, bottom: PAL.brown, h: 0.98, mode: 'carry', props: (r) => { const c = [PAL.cream, PAL.teal, PAL.rose, PAL.paleYellow, PAL.sage]; const p = P(); for (let i = 0; i < 5; i++) { const w = 0.27 - i * 0.02; p.cyl(c[i], w, w, 0.2, Math.sin(i * 2.1) * 0.035, i * 0.235, 0, 12).cyl(PAL.ink, w + 0.012, w + 0.012, 0.035, Math.sin(i * 2.1) * 0.035, i * 0.235 + 0.085, 0, 12); } at(r.carrySlot, p, 0, 0.02, 0.1); } },
  baker: { build: 'gent', hat: null, top: PAL.white, bottom: PAL.grey, h: 0.93, props: (r) => { const p = P().box('#9a6a42', 0.95, 0.05, 0.5, 0, 0, 0).torus(PAL.cream, 0.12, 0.04, 0, -0.05, 0, Math.PI / 2); for (let i = 0; i < 8; i++) p.sph(i % 3 ? '#d9a55a' : '#c98a3a', 0.1, -0.35 + (i % 4) * 0.23, 0.08, i < 4 ? -0.12 : 0.12, 1.2, 0.8, 0.9); at(r.hatSlot, p, 0, 0.12, 0); }, pose: (r) => { r.armR.rotation.x = -2.9; r.foreR.rotation.x = -0.35; } },
  waiter: { build: 'gent', hat: null, top: PAL.ink, bottom: PAL.ink, hair: PAL.ink, h: 1.0, props: (r) => { at(r.torso, P().box(PAL.white, 0.34, 0.62, 0.03, 0, -0.32, 0.17)); at(r.handSlot, P().cyl(PAL.grey, 0.22, 0.22, 0.02, 0, 0, 0, 14).cyl(PAL.white, 0.05, 0.06, 0.08, -0.08, 0.05, 0, 8).cyl(PAL.white, 0.05, 0.06, 0.08, 0.09, 0.05, 0.05, 8).cyl(PAL.teal, 0.03, 0.03, 0.18, 0, 0.1, -0.08, 6), 0, 0.02, 0.1).rotation.x = 1.75; }, pose: (r) => { r.armR.rotation.x = -0.35; r.foreR.rotation.x = -1.4; } },
  sandwich: { build: 'gent', hat: 'bowler', top: PAL.brown, bottom: PAL.ink, h: 0.94, speed: 0.9 },
};
const DEFKEY = {};
export function def(kind) {
  if (DEFKEY[kind]) return DEFKEY[kind]; const k = KINDS[kind]; const kid = k.build === 'kid' || k.build === 'kidgirl';
  return (DEFKEY[kind] = D({ ...(kid ? { h: 0.62, headR: 0.25, legLen: 0.74, stride: 0.5, bounce: 0.07, arm: 0.8, speed: 1.1 } : { speed: 1.25 }), ...k }));
}
function make(kind, o = {}) {
  const d = o.def ? D({ ...def(kind), ...o.def }) : def(kind); const r = new Rig(d, kind); r.t = 3; r.phase = 0;
  if (o.mode === 'sit' && ['woman', 'lady', 'nun', 'priest'].includes(d.build)) { // a skirt that sits down: lap, then drape
    r.hipMesh.visible = false; const w = d.build === 'woman' ? 1.12 : 1; r.body.add(P().sph(d.bottom, 0.23, 0, 0.02, 0.0, 1.05 * w, 0.8, 1).sph(d.bottom, 0.22, 0, 0.0, 0.24, 1.15 * w, 0.62, 1.35).lathe(d.bottom, [[0.0, 0.06], [0.2 * w, 0.02], [0.24 * w, -0.2], [0.28 * w, -0.44], [0, -0.44]], 12).mesh());
    const g = r.body.children[r.body.children.length - 1]; g.geometry = g.geometry.clone(); const p = g.geometry.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) < -0.15) p.setZ(i, p.getZ(i) + 0.4);
  }
  if (d.props && !o.bare) d.props(r); if (o.props) o.props(r); if (o.hat !== undefined) r.setHat(o.hat ? makeHat(o.hat, d.hatCol, d.hatBand) : null);
  return r;
}

/** Flatten everything under a group into one compact geometry with vertex colours. */
export function flatten(root) {
  root.updateMatrixWorld(true); const list = []; let n = 0, ni = 0;
  root.traverse((o) => { if (!o.isMesh || !o.visible) return; const g = o.geometry; list.push([g, o]); n += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; });
  const pos = new Float32Array(n * 3), nor = new Int16Array(n * 4), col = new Uint16Array(n * 4), idx = n > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let k = 0, q0 = 0; const v = new THREE.Vector3(), nm = new THREE.Matrix3();
  for (const [g, o] of list) {
    const p = g.attributes.position, q = g.attributes.normal, c = g.attributes.color, mc = o.material.color; nm.getNormalMatrix(o.matrixWorld);
    if (g.index) for (let i = 0; i < g.index.count; i++) idx[q0++] = g.index.array[i] + k; else for (let i = 0; i < p.count; i++) idx[q0++] = i + k;
    for (let i = 0; i < p.count; i++, k++) {
      v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); pos[k * 3] = v.x; pos[k * 3 + 1] = v.y; pos[k * 3 + 2] = v.z;
      v.fromBufferAttribute(q, i).applyMatrix3(nm).normalize(); nor[k * 4] = v.x * 32767; nor[k * 4 + 1] = v.y * 32767; nor[k * 4 + 2] = v.z * 32767;
      col[k * 4] = (c ? c.getX(i) : mc.r) * 65535; col[k * 4 + 1] = (c ? c.getY(i) : mc.g) * 65535; col[k * 4 + 2] = (c ? c.getZ(i) : mc.b) * 65535; col[k * 4 + 3] = 65535;
    }
  }
  const out = new THREE.BufferGeometry(); out.setAttribute('position', new THREE.BufferAttribute(pos, 3)); out.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true)); out.setAttribute('color', new THREE.BufferAttribute(col, 4, true));
  out.setIndex(new THREE.BufferAttribute(idx, 1)); out.computeBoundingSphere(); return out;
}

/** One frozen pose. o: {mode, pose(rig), props(rig), hat, def, bare} */
export function still(kind, o = {}) {
  const r = make(kind, o); for (let i = 0; i < 24; i++) r.update(0.08, { speed: 0, mode: o.mode || 'idle', windS: 0 });
  if (r.def.pose && !o.bare) r.def.pose(r); if (o.pose) o.pose(r);
  const g = flatten(r.root); const hand = new THREE.Vector3(); r.handSlot.getWorldPosition(hand); g.userData.hand = hand; g.userData.h = r.h; return g;
}
const walks = new Map();
/** A walk cycle as a flip-book of baked geometries (shared by everyone of that kind). */
export function walk(kind, n = 6, o = {}) {
  const key = kind + n + (o.key || ''); if (walks.has(key)) return walks.get(key);
  const r = make(kind, o), d = r.def, sp = d.speed, mode = o.mode || d.mode || 'idle'; const cycle = (d.stride * d.h * 2) / sp, dt = cycle / (n * 3); const frames = [];
  for (let t = 0; t < 1.2; t += dt) r.update(dt, { speed: sp, mode, windS: 0 });
  for (let i = 0; i < n; i++) { for (let j = 0; j < 3; j++) r.update(dt, { speed: sp, mode, windS: 0 }); if (d.pose) d.pose(r); if (o.pose) o.pose(r); frames.push(flatten(r.root)); }
  const w = { frames, idle: still(kind, { ...o, mode: mode === 'carry' ? 'carry' : 'idle' }), len: d.stride * d.h * 2, speed: sp, h: r.h }; walks.set(key, w); return w;
}
export const mesh = (geo, shadow = true) => { const m = new THREE.Mesh(geo, cm()); m.castShadow = shadow; m.receiveShadow = false; return m; };
