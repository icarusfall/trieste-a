// Set dressing: everything in the streets that does not move of its own accord. Called while the city is being
// built, so that it is merged with it by material. The things that do move are in life.js.
import * as THREE from 'three';
import { mat, flutter, PAL } from './render.js';
import * as TX from './textures.js';
import { mulberry32, lerp } from './util.js';
import { BLOCKS, POI, groundY } from './city.js';

const C = {
  ink: PAL.ink, wood: '#9a6a42', dark: PAL.darkBrown, brown: PAL.brown, cream: PAL.cream, white: PAL.white, stone: PAL.stone, grey: PAL.grey, gold: PAL.gold,
  green: PAL.green, teal: PAL.teal, yellow: PAL.yellow, straw: '#c9b27a', clay: PAL.terracotta, rose: PAL.rose, sage: PAL.sage, slate: PAL.slate, orange: '#e8872e', crate: '#b8894f', navy: PAL.navy, ochre: PAL.ochre, paleYellow: PAL.paleYellow, plum: '#7a3f5a',
};
const FACE = { s: [0, 1, 0], n: [0, -1, Math.PI], e: [1, 0, Math.PI / 2], w: [-1, 0, -Math.PI / 2] };
export const RAIL_X = -107, TRAM_Z = -45;
/** Horses and what they pull: [x, z, yaw, coat, is it a dray?, who is asleep on it]. */
export const CABS = [[-20.5, 14.5, 0, '#7a5638', false, 'gentTop'], [-20.5, -9, Math.PI, '#a7a394', false, 'gentStout'], [-94.4, -88, 0, '#8a5a40', true, 'worker']];

export function dress(city) {
  const r = mulberry32(1913), M = (c) => mat(C[c] || c);
  /** A little local coordinate frame: things are built facing +z, then set down at x,z and turned. */
  const at = (x, z, ry = 0, y = groundY(x, z)) => {
    const put = (c, g, px, py, pz, rx = 0, rry = 0, rz = 0) => { if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); if (rry) g.rotateY(rry); g.translate(px, py, pz); if (ry) g.rotateY(ry); g.translate(x, y, z); city.add(M(c), g); return o; };
    const o = {
      box: (c, w, h, d, px = 0, py = 0, pz = 0, rx, rry, rz) => put(c, new THREE.BoxGeometry(w, h, d), px, py, pz, rx, rry, rz),
      cyl: (c, r0, r1, h, px = 0, py = 0, pz = 0, seg = 8, rx, rz) => put(c, new THREE.CylinderGeometry(r1, r0, h, seg), px, py, pz, rx, 0, rz),
      sph: (c, rad, px = 0, py = 0, pz = 0, sx = 1, sy = 1, sz = 1) => put(c, new THREE.SphereGeometry(rad, 8, 6).scale(sx, sy, sz), px, py, pz),
      tor: (c, rad, t, px, py, pz, rx, rry, arc = Math.PI * 2) => put(c, new THREE.TorusGeometry(rad, t, 5, 14, arc), px, py, pz, rx, rry),
      tex: (m, w, h, px, py, pz, rry = 0) => { const g = new THREE.PlaneGeometry(w, h); g.rotateY(rry); g.translate(px, py, pz); g.rotateY(ry); g.translate(x, y, z); city.add(m, g); return o; },
    };
    return o;
  };
  const solid = (x, z, w, d = w, h = 1.4) => city.collider(x - w / 2, x + w / 2, z - d / 2, z + d / 2, h);
  const free = (x, z, rad) => !city.colliders.some((c) => x > c.x0 - rad && x < c.x1 + rad && z > c.z0 - rad && z < c.z1 + rad);
  const sg = (lines, bg, fg, w, h) => mat('#ffffff', { map: TX.sign(lines, bg, fg, w, h) });

  // ---- a vocabulary of clutter --------------------------------------------------------------------------------
  const K = {
    crate: (o, s = 0.7) => { o.box('crate', s, s, s, 0, s / 2, 0).box('brown', s + 0.03, 0.06, s + 0.03, 0, s * 0.2, 0).box('brown', s + 0.03, 0.06, s + 0.03, 0, s * 0.8, 0); },
    barrel: (o, h = 0.95) => { o.cyl('wood', 0.3, 0.36, h / 2, 0, h / 4, 0, 10).cyl('wood', 0.36, 0.3, h / 2, 0, h * 0.75, 0, 10).cyl('ink', 0.37, 0.37, 0.05, 0, h * 0.42, 0, 10).cyl('ink', 0.35, 0.35, 0.05, 0, h * 0.72, 0, 10); },
    pot: (o, s = 1) => { o.cyl('clay', 0.16 * s, 0.24 * s, 0.36 * s, 0, 0.18 * s, 0).sph('green', 0.3 * s, 0, 0.62 * s, 0, 1, 1.15, 1).sph('green', 0.18 * s, 0.14 * s, 0.84 * s, 0.04, 1, 1, 1).sph('rose', 0.07 * s, 0.15 * s, 0.66 * s, 0.23 * s).sph('rose', 0.07 * s, -0.12 * s, 0.8 * s, 0.22 * s); },
    olive: (o) => { o.box('green', 0.6, 0.5, 0.6, 0, 0.25, 0).cyl('brown', 0.05, 0.04, 1.0, 0, 0.9, 0, 5).sph('sage', 0.42, 0, 1.6, 0).sph('sage', 0.28, 0.1, 2.0, 0); },
    sack: (o, c = 'straw') => { o.sph(c, 0.36, 0, 0.32, 0, 0.95, 1.05, 0.8).cyl(c, 0.05, 0.13, 0.16, 0, 0.72, 0, 6); },
    churn: (o) => { o.cyl('grey', 0.2, 0.18, 0.55, 0, 0.28, 0).cyl('grey', 0.17, 0.1, 0.14, 0, 0.62, 0).cyl('grey', 0.13, 0.13, 0.08, 0, 0.72, 0); },
    basket: (o, c = 'orange') => { o.cyl('crate', 0.22, 0.32, 0.3, 0, 0.15, 0, 10); for (let i = 0; i < 5; i++) o.sph(c, 0.1, Math.cos(i * 1.26) * 0.15, 0.34, Math.sin(i * 1.26) * 0.15); o.sph(c, 0.1, 0, 0.41, 0); },
    broom: (o) => { o.cyl('wood', 0.025, 0.025, 1.6, 0, 0.85, -0.12, 5, -0.16).cyl('straw', 0.18, 0.06, 0.34, 0, 0.17, 0.02, 7); },
    bike: (o) => { for (const s of [-0.52, 0.52]) o.tor('ink', 0.34, 0.03, s, 0.36, 0).cyl('grey', 0.04, 0.04, 0.12, s, 0.36, 0, 6, Math.PI / 2); o.cyl('teal', 0.025, 0.025, 0.78, 0, 0.78, 0, 5, 0, Math.PI / 2).cyl('teal', 0.025, 0.025, 0.62, -0.3, 0.57, 0, 5, 0, -0.9).cyl('teal', 0.025, 0.025, 0.6, 0.12, 0.56, 0, 5, 0, -0.7).cyl('teal', 0.025, 0.025, 0.56, 0.46, 0.62, 0, 5, 0, 0.2).box('brown', 0.24, 0.06, 0.13, -0.32, 0.96, 0).cyl('ink', 0.02, 0.02, 0.5, 0.4, 0.98, 0, 5, Math.PI / 2); },
    ladder: (o) => { for (const s of [-0.2, 0.2]) o.box('wood', 0.06, 3.0, 0.06, s, 1.48, -0.12, -0.12); for (let i = 0; i < 8; i++) o.box('wood', 0.4, 0.04, 0.05, 0, 0.35 + i * 0.35, 0.02 - i * 0.042); },
    chair: (o) => { o.cyl('dark', 0.21, 0.21, 0.06, 0, 0.5, 0).cyl('dark', 0.19, 0.04, 0.48, 0, 0.24, 0, 4).tor('dark', 0.2, 0.025, 0, 0.92, -0.2, 0, 0, Math.PI).box('dark', 0.04, 0.46, 0.04, -0.2, 0.72, -0.2).box('dark', 0.04, 0.46, 0.04, 0.2, 0.72, -0.2); },
    table: (o, c = 'white') => { o.cyl(c, 0.48, 0.48, 0.06, 0, 0.95, 0, 12).cyl('ink', 0.05, 0.05, 0.92, 0, 0.47, 0, 6).cyl('ink', 0.3, 0.3, 0.05, 0, 0.03, 0, 8).cyl('white', 0.05, 0.06, 0.09, 0.15, 1.02, 0.1, 7).cyl('teal', 0.04, 0.04, 0.24, -0.14, 1.09, -0.08, 6); },
    tub: (o) => { o.cyl('wood', 0.42, 0.48, 0.45, 0, 0.23, 0, 12).cyl('teal', 0.44, 0.44, 0.02, 0, 0.44, 0, 12).cyl('ink', 0.47, 0.48, 0.05, 0, 0.33, 0, 12).sph('white', 0.2, 0.14, 0.46, 0.05, 1.2, 0.5, 1); },
    cart: (o, load = 'straw') => { // two-wheeled hand cart, resting on its shafts
      o.box('wood', 1.1, 0.1, 1.9, 0, 0.72, 0, 0.1).box('brown', 0.06, 0.34, 1.9, -0.55, 0.9, 0, 0.1).box('brown', 0.06, 0.34, 1.9, 0.55, 0.9, 0, 0.1);
      for (const s of [-0.68, 0.68]) { o.tor('dark', 0.5, 0.045, s, 0.52, -0.1, 0, Math.PI / 2).cyl('ink', 0.07, 0.07, 0.12, s, 0.52, -0.1, 6, 0, Math.PI / 2); for (let i = 0; i < 3; i++) o.box('dark', 0.04, 0.96, 0.05, s, 0.52, -0.1, i * 1.047); }
      for (const s of [-0.4, 0.4]) o.box('wood', 0.06, 0.06, 1.3, s, 0.42, 1.45, 0.42);
      if (load === 'straw') o.sph('straw', 0.7, 0, 1.05, 0, 0.8, 0.6, 1.2); else if (load === 'casks') for (const [a, b] of [[-0.25, -0.4], [0.25, -0.4], [0, 0.3]]) o.cyl('crate', 0.26, 0.26, 0.6, a, 1.1, b, 10); else if (load === 'pumpkins') for (let i = 0; i < 9; i++) o.sph('orange', 0.23, (i % 3) * 0.33 - 0.33, 0.95 + (i % 2) * 0.12, Math.floor(i / 3) * 0.5 - 0.5, 1, 0.75, 1);
    },
  };
  const put = (k, x, z, ry = 0, ...a) => K[k](at(x, z, ry), ...a);

  // ---- doorstep clutter along ordinary walls ---------------------------------------------------------------------
  const keep = [...Object.values(POI), ...city.signs, { x: 42, z: -42 }, { x: 20, z: 90 }];
  const small = ['pot', 'pot', 'crate', 'barrel', 'broom', 'basket', 'churn', 'sack', 'bike', 'ladder', 'pot'];
  for (const [id, x0, x1, z0, z1, , style] of BLOCKS) {
    if (style === 'palazzo' || id === 'cafe' || id[0] === 'b' && (id[1] === 'n' || id[1] === 'e' || id[1] === 's')) continue; // the State sweeps its doorsteps
    const old = style === 'oldtown';
    for (const [f, a, b, w] of [['s', x0, x1, z1], ['n', x0, x1, z0], ['e', z0, z1, x1], ['w', z0, z1, x0]]) {
      const [nx, nz, ry] = FACE[f];
      for (let t = a + 1.6 + r() * 3; t < b - 1.6; t += (old ? 3.4 : 6) + r() * 5) {
        const x = nx ? w + nx * 0.4 : t, z = nz ? w + nz * 0.4 : t; if (!free(x + nx * 0.4, z + nz * 0.4, 0.3) || keep.some((p) => Math.hypot(p.x - x, p.z - z) < 2.8)) continue;
        const k = small[Math.floor(r() * small.length)]; if (k === 'bike') { put('bike', x - nx * 0.18, z - nz * 0.18, ry); t += 1; } else put(k, x, z, ry + (k === 'ladder' || k === 'broom' ? 0 : (r() - 0.5) * 0.7));
        if (k === 'crate' && r() < 0.5) { const sx = x + (nz ? 0.8 : 0), sz = z + (nx ? 0.8 : 0); put('sack', sx, sz, ry); }
      }
    }
  }
  // posters everywhere a wall is bare, and some of them more than once
  const PK = ['circo', 'ombrelli', 'sapone', 'hat', 'volta', 'amaro', 'lloyd', 'berlitz']; const pm = {}; const pmat = (k) => (pm[k] = pm[k] || mat('#ffffff', { map: TX.poster(k) }));
  const paste = (x, z, f, k, y = 1.9) => { const [nx, nz, ry] = FACE[f]; at(x + nx * 0.07, z + nz * 0.07, ry).tex(pmat(k), 1.15, 1.72, 0, y, 0); };
  [[58, -42, 'n'], [59.4, -42, 'n'], [71.5, -52, 's'], [103, -52, 's'], [113.6, -42, 'n'], [150, -42, 'n'], [62, -30, 'e'], [62, -28.6, 'e'], [70, -24, 'w'], [104, -66, 'e'], [104, -67.4, 'e'], [104, -68.8, 'e'], [112, -74, 'w'], [70, -72, 'w'], [54, -100, 's'], [55.4, -100, 's'], [92, -100, 's'], [148, -100, 's'], [156, -92, 'n'],
    [-44, -82, 'w'], [-52, -88, 'e'], [-52, -89.4, 'e'], [-20, -90, 'e'], [-20, -152, 'e'], [-46, -100, 's'], [-24, -138, 's'], [-60, -138, 's'], [8, 50, 'e'], [13, 56, 'w'], [54, 50, 'e'], [4, 72, 'e'], [106, 74, 'e'], [106, 75.4, 'e'], [50, 80, 'e'], [92, 86, 's'], [12, 96, 'e'], [106, 126, 'e'], [18, 20, 'w'], [62, 16, 'e'], [70, 18, 'w'], [104, 24, 'e']].forEach(([x, z, f], i) => paste(x, z, f, PK[(i * 3) % PK.length], 1.8 + (i % 3) * 0.1));

  // ---- signs hung out over the pavement; life.js swings them --------------------------------------------------------
  const hang = (x, z, f, kind, y = 4.5) => {
    const [nx, nz] = FACE[f], gy = groundY(x, z) + y; at(x, z, FACE[f][2], gy).box('ink', 0.06, 0.06, 1.5, 0, 0, 0.75).box('ink', 0.05, 0.05, 1.0, 0, -0.32, 0.42, -0.7);
    city.swing.push({ x: x + nx * 0.95, y: gy - 0.05, z: z + nz * 0.95, ry: Math.atan2(-nz, nx), kind });
  };
  for (const a of [[24, -42, 'n', 'umbrella'], [35.5, -42, 'n', 'hat'], [57, -42, 'n', 'boot'], [73, -42, 'n', 'specs'], [101, -42, 'n', 'key'], [114, -42, 'n', 'pipe'], [134, -42, 'n', 'clock'], [152, -42, 'n', 'violin'], [73, -52, 's', 'tooth'], [91.5, -52, 's', 'scissors'], [102, -52, 's', 'glove'], [116, -52, 's', 'boot'], [124, -52, 's', 'scissors'], [150, -52, 's', 'fish'],
    [54, -100, 's', 'key'], [68, -100, 's', 'pretzel'], [82, -100, 's', 'specs'], [96, -100, 's', 'umbrella'], [75, -92, 'n', 'hat'], [95, -92, 'n', 'pipe'], [118, -92, 'n', 'violin'], [138, -92, 'n', 'tooth'],
    [24, -4, 's', 'glove'], [54, -4, 's', 'tooth'], [74, -4, 's', 'boot'], [96, -4, 's', 'clock'], [30, 2, 'n', 'scissors'], [84, 2, 'n', 'umbrella'], [-86, -100, 's', 'fish'], [-76, -100, 's', 'pipe'], [-39, -100, 's', 'pretzel'], [-22, -100, 's', 'boot'],
    [2, 62, 's', 'boot'], [25, 62, 's', 'key'], [51, 62, 's', 'pretzel'], [70, 62, 's', 'pipe'], [100, 62, 's', 'fish'], [-8, 67, 'n', 'specs'], [40, 67, 'n', 'scissors'], [92, 67, 'n', 'glove'], [-6, 86, 's', 'umbrella'], [34, 86, 's', 'violin'], [84, 86, 's', 'clock'], [100, 86, 's', 'hat']]) hang(...a, a[1] >= 60 ? 3.9 : 4.5);

  // ---- bunting and banners -------------------------------------------------------------------------------------------
  const pen = [], pcol = [], puv = [], cols = [PAL.cream, PAL.teal, PAL.yellow, PAL.sage, PAL.rose].map((c) => new THREE.Color(c));
  const bunting = (x0, y0, z0, x1, y1, z1, sag = 1) => {
    const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L / 0.75), pts = []; const pt = (t) => [lerp(x0, x1, t), lerp(y0, y1, t) - Math.sin(t * Math.PI) * sag, lerp(z0, z1, t)];
    for (let i = 0; i <= 12; i++) pts.push(new THREE.Vector3(...pt(i / 12))); city.add(M('ink'), new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.018, 3));
    for (let i = 0; i < n; i++) { const a = pt((i + 0.15) / n), b = pt((i + 0.85) / n), c = cols[i % cols.length]; pen.push(...a, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.62, (a[2] + b[2]) / 2, ...b); puv.push(0, 1, 0.5, 0, 1, 1); for (let k = 0; k < 3; k++) pcol.push(c.r, c.g, c.b); }
  };
  for (const z of [-24, 24]) { bunting(-86, 7.5, z > 0 ? 16 : -16, -60, 8, z > 0 ? 40 : -40, 1.4); }
  bunting(-60, 9, -40, -38, 6.6, 0, 1.6); bunting(-60, 9, 40, -38, 6.6, 0, 1.6);
  for (const x of [-88, -72, -34, -24]) bunting(x, 7, -100, x + 4, 7, -138, 2.6);
  for (const x of [22, 48, 82, 98, 122, 146]) bunting(x, 8.4, -52, x + 5, 8.4, -42, 0.9);
  for (const x of [60, 84, 142]) bunting(x, 8, -100, x + 4, 8, -92, 0.8);
  { const gy = groundY(42, 100); bunting(30, gy + 6, 107, 55, gy + 6.4, 116, 1.2); bunting(28, gy + 6.4, 92, 56, gy + 6.4, 100, 1.4); }
  for (const x of [22, 66, 98]) { const g = groundY(x, 88.5); bunting(x, g + 5.6, 86, x + 2, g + 5.6, 91, 0.5); }
  { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pen, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(puv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(pcol, 3)); g.computeVertexNormals(); const m = flutter(mat('#ffffff', { nocache: true }), 0.16, 9, 1); m.vertexColors = true; const me = new THREE.Mesh(g, m); me.layers.set(1); city.group.add(me); }
  const banner = (x, y, z, w, ry, lines, bg, fg) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 0.16, 16, 3), flutter(mat('#ffffff', { map: TX.sign(lines, bg, fg, 768, 124), nocache: true }), 0.2, 6, 1)); m.position.set(x, y, z); m.rotation.y = ry; m.layers.set(1); city.group.add(m); const o = at(x, z, ry, y + w * 0.08); o.cyl('ink', 0.02, 0.02, 14, 0, 0, 0, 4, 0, Math.PI / 2); };
  banner(66, 8.6, -47, 9, Math.PI / 2, ['GRAN VEGLIONE DI CARNEVALE', 'rinviato per bora'], PAL.cream, PAL.teal); banner(108, 8.8, -47, 9, -Math.PI / 2, ['GRANDI SALDI', 'tutto deve volar via'], PAL.yellow, PAL.ink);
  banner(108, 7.8, -96, 7, -Math.PI / 2, ['BENVENUTI IN ACQUEDOTTO', 'tenersi forte'], PAL.teal, PAL.cream);

  // ---- the tramway -----------------------------------------------------------------------------------------------------
  for (const dz of [-0.55, 0.55]) { city.box(M('ink'), 81, 0.045, TRAM_Z + dz, 150, 0.03, 0.09); city.box(M('grey'), 81, 0.05, TRAM_Z + dz + 0.09, 150, 0.03, 0.05); }
  city.box(M('ink'), 81, 5.5, TRAM_Z, 152, 0.035, 0.035); for (let x = 10; x <= 156; x += 24.3) city.box(M('ink'), x, 5.55, -47, 0.03, 0.03, 10);
  for (const [x, z] of [[62.6, -43.2], [148, -51]]) { const o = at(x, z); o.cyl('green', 0.06, 0.06, 2.9, 0, 1.45, 0, 6).tex(sg(['FERMATA', 'Haltestelle · a vento'], PAL.yellow, PAL.ink), 1.1, 0.4, 0, 2.7, 0.07).tex(sg(['FERMATA', 'Haltestelle · a vento'], PAL.yellow, PAL.ink), 1.1, 0.4, 0, 2.7, -0.07, Math.PI); }

  // ---- the Riva: goods line, sheds, cranes and coffee ------------------------------------------------------------------
  for (const dx of [-0.72, 0.72]) city.box(M('ink'), RAIL_X + dx, 0.06, -26, 0.1, 0.06, 292); for (let z = -170; z < 119; z += 1.6) city.box(M('brown'), RAIL_X, 0.035, z, 2.3, 0.03, 0.3);
  for (const [z0, z1, f] of [[-198, -169.9, 1], [117.9, 150, -1]]) { // sheds the train comes out of and goes back into
    const zc = (z0 + z1) / 2, zf = f > 0 ? z1 : z0, ry = f > 0 ? 0 : Math.PI; const sh = '#cbb489';
    city.box(M(sh), -104, 3.6, zc, 15.5, 7.2, z1 - z0); city.box(M('stone'), -104, 7.4, zc, 16.4, 0.5, z1 - z0 + 0.8); const o = at(-104, zf, ry, 0); const k = f > 0 ? -1 : 1;
    o.box('ink', 4.2, 4.9, 0.08, 3 * k, 2.45, 0).box('stone', 0.5, 5.2, 0.3, 3 * k - 2.35, 2.6, 0).box('stone', 0.5, 5.2, 0.3, 3 * k + 2.35, 2.6, 0).box('stone', 5.2, 0.5, 0.3, 3 * k, 5.2, 0).box('green', 2.6, 3.2, 0.12, -3.6 * k, 1.6, 0);
    o.tex(sg(['PUNTO FRANCO', 'Freihafen · Prosta luka'], PAL.cream, PAL.ink), 7, 1.4, 0, 6.3, 0.12);
  }
  const crane = (z) => { const o = at(-110.3, z, 0, 0); o.box('green', 1.5, 0.5, 1.5, 0, 0.25, 0).box('green', 1.0, 1.7, 1.2, 0.1, 1.3, 0).box('ink', 0.5, 0.5, 0.06, 0.1, 1.6, 0.62).cyl('grey', 0.12, 0.12, 1.6, 0.4, 2.9, 0, 6).box('green', 6.4, 0.18, 0.18, -2.4, 4.0, 0, 0, 0, -0.62).box('green', 5.6, 0.1, 0.1, -2.0, 3.2, 0, 0, 0, -0.72); solid(-110.3, z, 1.6, 1.6, 2); };
  for (const z of [-78, -46, 36, 84]) crane(z);
  const sacks = (x, z, n, label) => { let k = 0; for (let l = 0; l < 3; l++) for (let i = 0; i < n - l; i++) for (let j = 0; j < 2; j++) at(x, z + (i - (n - l - 1) / 2) * 0.95, (k++ % 3) * 0.12).sph(k % 4 ? 'straw' : 'crate', 0.5, (j - 0.5) * 0.7, 0.24 + l * 0.42, 0, 0.8, 0.52, 1.0); solid(x, z, 1.8, n, 1.5); at(x + 0.95, z, Math.PI / 2, 0).box('wood', 1.7, 0.5, 0.05, 0, 0.75, 0, -0.1).tex(sg(label, PAL.cream, PAL.ink), 1.65, 0.42, 0, 0.75, 0.04); };
  sacks(-98.6, -47, 4, ['CAFFÈ SANTOS', 'non è suo']); sacks(-98.4, 79, 4, ['PEPE', 'eccì']);
  for (const [x, z] of [[-98.6, 47], [-98.6, 48.7], [-98.6, 47.8]]) at(x, z, 0, 0).box('white', 1.3, 1.1, 1.5, 0, z === 47.8 ? 1.65 : 0.55, 0).box('brown', 1.34, 1.14, 0.08, 0, z === 47.8 ? 1.65 : 0.55, 0.35).box('brown', 1.34, 1.14, 0.08, 0, z === 47.8 ? 1.65 : 0.55, -0.35); solid(-98.6, 47.8, 1.5, 3.4, 2.2);
  for (let l = 0; l < 3; l++) for (let i = 0; i < 4 - l; i++) at(-98.4, 69 + i * 0.86 + l * 0.43, 0, 0).cyl('wood', 0.42, 0.42, 1.1, 0, 0.42 + l * 0.74, 0, 10, 0, Math.PI / 2).cyl('ink', 0.44, 0.44, 0.06, 0.35, 0.42 + l * 0.74, 0, 10, 0, Math.PI / 2); solid(-98.4, 70.3, 1.3, 3.6, 1.8);
  for (const z of [-54, -20, 24, 58, 98]) at(-110, z, 0, 0).tor('straw', 0.42, 0.09, 0, 0.09, 0, Math.PI / 2).tor('straw', 0.36, 0.09, 0, 0.24, 0, Math.PI / 2).tor('straw', 0.28, 0.08, 0, 0.38, 0, Math.PI / 2);
  { const o = at(-98.8, -80, Math.PI / 2, 0); o.box('wood', 0.08, 2.4, 0.08, -2, 1.2, 0).box('wood', 0.08, 2.4, 0.08, 2, 1.2, 0).box('wood', 4.2, 0.08, 0.08, 0, 2.35, 0); for (let i = 0; i < 9; i++) o.box('slate', 0.035, 1.9, 0.035, -1.8 + i * 0.45, 1.4, 0.02, 0, 0, i % 2 ? 0.1 : -0.1); for (let i = 0; i < 5; i++) o.box('slate', 3.9, 0.03, 0.03, 0, 0.6 + i * 0.38, 0.03).sph('crate', 0.1, -1.6 + i * 0.8, 0.5, 0.05); solid(-98.8, -80, 0.4, 4.2, 2.4); }
  // the Molo, for people who have come to look at the wind
  for (const [x, z] of [[-140, 3], [-172, -3]]) { put('barrel', x, z); solid(x, z, 0.8); put('basket', x + 1, z, 0, 'slate'); }
  for (const x of [-132, -156, -180]) { at(x, 0).box('green', 0.6, 0.1, 2.2, 0, 0.45, 0).box('ink', 0.5, 0.45, 0.1, 0, 0.22, -0.9).box('ink', 0.5, 0.45, 0.1, 0, 0.22, 0.9); solid(x, 0, 0.7, 2.3, 0.6); }
  // a dreadnought in the roads, dressed overall, because it is 1912 and everyone has one on order
  { const o = at(-300, -120, 1.2, -1.4); const g = '#8b9896'; o.box(g, 9, 4, 72, 0, 1.4, 0).box(g, 5, 2.4, 6, 0, 2, 38, 0, 0.78).box(g, 6.5, 3, 30, 0, 4.8, 0).cyl(g, 1.5, 1.4, 8, 0, 10, 5, 10).cyl(g, 1.5, 1.4, 8, 0, 10, -5, 10).cyl(g, 0.3, 0.2, 20, 0, 14, 13, 6).cyl(g, 0.3, 0.2, 20, 0, 14, -13, 6).box(g, 3, 1.2, 2, 0, 16, 13); for (const s of [27, 20, -20, -27]) { o.cyl(g, 2.8, 2.6, 2, 0, 4.6 + (Math.abs(s) === 20 ? 2 : 0), s, 10); for (const q of [-0.9, 0, 0.9]) o.cyl(g, 0.26, 0.22, 7, q, 5 + (Math.abs(s) === 20 ? 2 : 0), s + Math.sign(s) * 5, 6, Math.PI / 2 - Math.sign(s) * 0.08); } o.box('yellow', 0.05, 1.6, 2.6, 0, 6, -37).box('ink', 0.06, 0.8, 2.6, 0, 6.8, -37); }

  for (const [x, z, yaw] of CABS) { const d = yaw ? 1 : -1; solid(x, z + d * 1.65, 1.8, 6.6, 1.8); }

  // ---- the piazza --------------------------------------------------------------------------------------------------------
  for (const [x, z] of [[-45, -32.6], [-40.6, -33.4], [-24.4, -32.8], [-20.4, -31.6]]) { put('table', x, z); solid(x, z, 1.1, 1.1, 1); for (const a of [0.3, 2.5, 4.4]) put('chair', x + Math.cos(a) * 1.05, z + Math.sin(a) * 1.05, Math.atan2(-Math.cos(a), -Math.sin(a))); }
  for (const x of [-46.6, -41.6, -23, -18.6]) { put('olive', x, -37.2); solid(x, -37.2, 0.6); }
  { // newspaper kiosk
    const o = at(-58, -29, 0.35, 0); o.cyl('green', 1.25, 1.25, 1.1, 0, 0.55, 0, 8).cyl('ink', 1.0, 1.0, 1.2, 0, 1.7, 0, 8).cyl('green', 1.7, 0.2, 0.9, 0, 2.75, 0, 8).sph('gold', 0.18, 0, 3.3, 0); for (let i = 0; i < 8; i++) { const a = (i + 0.5) * 0.785; o.cyl('green', 0.06, 0.06, 1.3, Math.cos(a) * 1.18, 1.7, Math.sin(a) * 1.18, 5); if (i % 2) o.box(i % 4 === 1 ? 'cream' : 'paleYellow', 0.5, 0.66, 0.03, Math.cos(a + 0.39) * 1.2, 1.55, Math.sin(a + 0.39) * 1.2, 0, Math.PI / 2 - a - 0.39); }
    o.tex(sg(['GIORNALI', 'già letti dal vento'], PAL.green, PAL.cream), 2.0, 0.5, 0, 2.3, 1.74); solid(-58, -29, 2.5, 2.5, 3);
  }
  { const o = at(-56, 27, 0, 0); o.cyl('stone', 2.6, 2.6, 0.35, 0, 0.17, 0, 16).cyl('green', 2.64, 2.64, 0.06, 0, 0.36, 0, 16); solid(-56, 27, 4.6, 4.6, 1.2); at(-56, 29.9, 0, 0).box('wood', 1.5, 0.05, 0.05, 0, 0.2, 0); o.tex(sg(['BANDA CIVICA', 'si suona controvento'], PAL.cream, PAL.ink), 2.4, 0.5, 0, 0.05 + 0.25, 2.7); }
  for (const [x, z] of [[-26, 27], [53, -58]]) { // roast chestnuts
    const o = at(x, z); o.cyl('ink', 0.34, 0.42, 0.7, 0, 0.55, 0, 10).cyl('grey', 0.5, 0.5, 0.05, 0, 0.93, 0, 10).cyl('ink', 0.05, 0.05, 1.1, 0.3, 1.4, -0.2, 5); for (let i = 0; i < 9; i++) o.sph('brown', 0.07, Math.cos(i * 2.4) * 0.05 * i, 0.99, Math.sin(i * 2.4) * 0.05 * i); for (const s of [-0.3, 0.3]) o.box('ink', 0.06, 0.4, 0.06, s, 0.12, 0); put('sack', x + 0.9, z - 0.2); solid(x, z, 1.1); solid(x + 0.9, z - 0.2, 0.6); }
  for (const [x, z] of [[-16.4, -7], [-16.4, 7], [-16.4, -20], [-16.4, 20]]) { at(x, z, 0, 0).box('stone', 0.9, 0.7, 0.9, 0, 0.35, 0).sph('green', 0.55, 0, 1.15, 0).sph('green', 0.36, 0, 1.75, 0); solid(x, z, 0.9, 0.9, 1.2); }

  // ---- market on both banks -----------------------------------------------------------------------------------------------
  const goods = {
    fish: (o) => { for (let i = 0; i < 9; i++) o.sph(i % 3 ? 'slate' : 'rose', 0.17, -1.1 + (i % 5) * 0.52, 1.08, i < 5 ? -0.3 : 0.25, 1.5, 0.35, 0.6); }, pumpkin: (o) => { for (let i = 0; i < 7; i++) o.sph('orange', 0.27, -1.05 + i * 0.35, 1.2, (i % 2) * 0.5 - 0.25, 1, 0.75, 1); },
    cheese: (o) => { for (let i = 0; i < 6; i++) o.cyl(i % 2 ? 'yellow' : 'cream', 0.25, 0.25, 0.2, -1.05 + i * 0.42, 1.12 + (i % 3 === 0 ? 0.2 : 0), (i % 2) * 0.4 - 0.2, 12); }, cabbage: (o) => { for (let i = 0; i < 10; i++) o.sph(i % 3 ? 'sage' : 'green', 0.2, -1.1 + (i % 5) * 0.52, 1.17, i < 5 ? -0.3 : 0.22); },
    flowers: (o) => { for (let i = 0; i < 7; i++) { const x = -1.15 + i * 0.38; o.cyl('grey', 0.11, 0.13, 0.26, x, 1.12, 0).sph('green', 0.16, x, 1.36, 0); for (let k = 0; k < 3; k++) o.sph(['yellow', 'white', 'rose', 'cream'][(i + k) % 4], 0.08, x + (k - 1) * 0.1, 1.5 + (k % 2) * 0.06, 0.05); } }, pots: (o) => { for (let i = 0; i < 6; i++) o.cyl(i % 2 ? 'clay' : 'teal', 0.12, 0.19, 0.34, -1.1 + i * 0.44, 1.17, (i % 2) * 0.35 - 0.15); },
  };
  const stall = (x, z, ry, kind, col, sign) => {
    const o = at(x, z, ry); o.box('wood', 2.8, 0.1, 1.3, 0, 0.98, 0).box('brown', 2.7, 0.55, 0.06, 0, 0.68, 0.6); for (const a of [-1.3, 1.3]) for (const b of [-0.6, 0.6]) o.cyl('wood', 0.05, 0.05, 2.7, a, 1.35, b, 5); goods[kind](o);
    if (sign) o.tex(sg(sign, PAL.cream, PAL.ink), 1.6, 0.36, 0, 0.7, 0.65); solid(x, z, 2.9, 1.4, 1.3);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 1.9, 8, 3), flutter(mat('#ffffff', { map: TX.stripes(col, PAL.cream), nocache: true }), 0.1, 9, 0)); m.rotation.order = 'YXZ'; m.rotation.set(-Math.PI / 2 + 0.16, ry, 0); m.position.set(x, groundY(x, z) + 2.75, z); m.layers.set(1); city.group.add(m);
  };
  stall(-73, -131.5, 0, 'pumpkin', PAL.ochre, ['ZUCCHE', 'Bučke · Kürbisse']); stall(-79, -131.5, 0, 'cabbage', PAL.green, ['CAPUZI', 'Zelje · Kraut']); stall(-31, -131.5, 0, 'cheese', PAL.yellow, ['FORMAGGIO', 'Sir · Käse']); stall(-25, -131.5, 0, 'pots', PAL.teal, ['VASI (interi)', 'per ora']);
  stall(-73, -102.6, 0, 'fish', PAL.teal, ['PESSE', 'Riba · Fisch']); stall(-79.5, -102.6, 0, 'fish', PAL.slate, ['PESSE DE IERI', 'mezzo prezzo']); stall(-86, -102.6, 0, 'flowers', PAL.rose, ['FIORI', 'Rože · Blumen']);
  for (const [k, x, z, ...a] of [['cart', -90.5, -106, 'pumpkins'], ['basket', -70.7, -101.6, 'slate'], ['basket', -76, -101.4, 'slate'], ['basket', -69, -132, 'orange'], ['basket', -75.8, -132.4, 'green'], ['sack', -28, -132.6], ['crate', -22.4, -132.6], ['barrel', -34.6, -133], ['churn', -28.6, -131]]) put(k, x, z, 0.3, ...a); solid(-90.5, -106, 1.5, 2.2, 1.2);

  // ---- Borsa, Corso, Acquedotto --------------------------------------------------------------------------------------------
  { const o = at(33.5, -43.1, 0); o.cyl('brown', 0.05, 0.05, 1.9, 0, 0.95, 0, 6).cyl('ink', 0.3, 0.3, 0.05, 0, 0.03, 0, 8); [['ink', 0, 1.95], ['brown', -0.35, 1.5], ['green', 0.35, 1.5], ['grey', -0.3, 1.05], ['navy', 0.3, 1.05]].forEach(([c, dx, y]) => o.sph(c, 0.16, dx, y, 0, 1, 0.9, 1).cyl(c, 0.24, 0.24, 0.03, dx, y - 0.02, 0, 12).box('brown', Math.abs(dx) * 2, 0.03, 0.03, dx / 2, y - 0.06, 0)); }
  for (const [x, cc] of [[92.4, 'plum'], [94, 'teal']]) { const o = at(x, -51.35, 0); o.cyl('ink', 0.22, 0.03, 0.12, 0, 0.06, 0).cyl('ink', 0.03, 0.03, 0.8, 0, 0.45, 0, 5).cyl(cc, 0.16, 0.24, 0.6, 0, 1.12, 0, 10).cyl(cc, 0.34, 0.16, 0.5, 0, 0.72, 0, 10).sph('ink', 0.06, 0, 1.5, 0); }
  { const o = at(48, -57); o.box('brown', 0.7, 0.9, 0.7, 0, 0.45, 0).box('green', 0.7, 0.9, 0.12, 0, 1.3, -0.3).box('ink', 0.2, 0.24, 0.34, 0, 0.12, 0.62); solid(48, -57, 0.9, 0.9, 1.4); } // shoeshine throne
  for (const [x, z] of [[2, -66], [58, -68], [58, -56], [-16.5, -58]]) { put('olive', x, z); solid(x, z, 0.6); }
  for (const [x, z, ry] of [[70, -96.6, 1.57], [146, -96.4, 1.57], [86, -97.6, 1.57]]) { at(x, z, ry, 0).box('green', 2.2, 0.1, 0.55, 0, 0.45, 0).box('green', 2.2, 0.35, 0.06, 0, 0.85, -0.28).box('ink', 0.08, 0.45, 0.5, -0.9, 0.22, 0).box('ink', 0.08, 0.45, 0.5, 0.9, 0.22, 0); solid(x, z, 0.7, 2.2, 1); }
  for (const [x, z] of [[-6, -43.2], [104.8, -53.5], [63, -98.8], [112.8, 61], [-20.6, -100.8]]) { const o = at(x, z); o.box('yellow', 0.55, 0.9, 0.4, 0, 1.2, 0).box('ink', 0.14, 0.75, 0.14, 0, 0.37, 0).box('ink', 0.36, 0.05, 0.03, 0, 1.45, 0.21).box('gold', 0.2, 0.2, 0.03, 0, 1.15, 0.21).box('ink', 0.62, 0.08, 0.48, 0, 1.68, 0); solid(x, z, 0.6, 0.5, 1.7); } // the Emperor's letter boxes
  // the building site that calls itself a café
  put('crate', 145, -98.9, 0.2, 0.9); put('crate', 145.9, -98.7, 0.5, 0.7); at(145, -98.9, 0.2, 0.9).box('crate', 0.7, 0.6, 0.7, 0, 0.3, 0); solid(145.4, -98.9, 2, 1.1, 1.6); put('ladder', 144.4, -99.7); for (const x of [113, 113.8]) put('sack', x, -99.2, 0, 'white'); put('barrel', 112.8, -98.2); solid(113.2, -98.9, 1.6, 1.8, 1);
  const cf = 0.05; // inside
  for (const [x, z] of [[116.2, -103.4], [141.8, -102.4], [133.6, -121]]) at(x, z, 0, cf).cyl('teal', 0.26, 0.36, 0.55, 0, 0.27, 0, 10).cyl('brown', 0.07, 0.05, 1.0, 0, 1.0, 0, 6).box('green', 1.5, 0.03, 0.22, 0, 1.6, 0, 0, 0.2, 0.25).box('green', 1.5, 0.03, 0.22, 0, 1.6, 0, 0, 1.3, -0.25).box('green', 1.4, 0.03, 0.22, 0, 1.75, 0, 0, 2.3, 0.35).box('green', 1.2, 0.03, 0.2, 0, 1.85, 0, 0, 0.8, 0.5);
  solid(116.2, -103.4, 0.7, 0.7, 1.4); solid(141.8, -102.4, 0.7, 0.7, 1.4);
  { const o = at(134.4, -101.8, 0, cf); o.cyl('dark', 0.05, 0.04, 1.9, 0, 0.95, 0, 6).cyl('dark', 0.3, 0.05, 0.12, 0, 0.06, 0, 8); for (let i = 0; i < 4; i++) { const a = i * 1.57; o.cyl('dark', 0.02, 0.02, 0.3, Math.cos(a) * 0.13, 1.8, Math.sin(a) * 0.13, 4, 0.5 * Math.sin(a), -0.5 * Math.cos(a)); } o.sph('ink', 0.16, 0.24, 1.92, 0).cyl('ink', 0.24, 0.24, 0.03, 0.24, 1.88, 0, 12).box('slate', 0.3, 0.9, 0.14, -0.2, 1.35, 0.05); solid(134.4, -101.8, 0.5, 0.5, 1.8); }
  for (const [x, z, y] of [[140.8, -106, 0], [140.8, -106.9, 0], [140.8, -106.45, 0.75]]) at(x, z, 0.1, cf + y).box('crate', 0.85, 0.75, 0.8, 0, 0.37, 0).tex(sg(['TAZZINE', 'FRAGILE (era)'], PAL.cream, PAL.ink, 256, 90), 0.7, 0.26, -0.43, 0.4, 0, -Math.PI / 2); solid(140.8, -106.45, 1, 1.8, 1.6);
  { const o = at(117, -112.5, 0, cf); for (const s of [-1, 1]) o.box('wood', 0.06, 1.1, 0.06, -0.35, 0.5, s, 0, 0, -0.3).box('wood', 0.06, 1.1, 0.06, 0.35, 0.5, s, 0, 0, 0.3); o.box('wood', 0.7, 0.07, 3, 0, 1.0, 0).cyl('teal', 0.15, 0.15, 0.28, 0, 1.18, 0.7).cyl('yellow', 0.15, 0.15, 0.28, 0.05, 1.18, 0.2).cyl('cream', 0.07, 0.07, 1.0, 0, 1.12, -0.7, 8, Math.PI / 2).cyl('sage', 0.07, 0.07, 1.0, 0.17, 1.12, -0.7, 8, Math.PI / 2); solid(117, -112.5, 1, 3, 1.2); }

  // ---- Sant'Antonio: a wedding; Città Vecchia: everybody's front room ----------------------------------------------------------
  { const o = at(-8.6, -129, Math.PI / 2, 0); o.box('brown', 0.5, 0.42, 0.6, 0, 1.5, 0.1).cyl('gold', 0.11, 0.13, 0.22, 0, 1.5, 0.5, 10, Math.PI / 2).box('ink', 0.6, 0.55, 0.3, 0, 1.5, -0.32); for (const [a, b] of [[-0.3, 0.3], [0.3, 0.3], [0, -0.35]]) o.cyl('wood', 0.03, 0.03, 1.4, a * 0.7, 0.66, b * 0.7, 5, b * 0.35, -a * 0.35); solid(-8.8, -129, 1.4, 1, 1.6); solid(-2.6, -129.2, 1.8, 6.4, 1.6); }
  { const o = at(35, 97); o.cyl('stone', 1.0, 1.0, 0.9, 0, 0.45, 0, 12).cyl('ink', 0.75, 0.75, 0.03, 0, 0.9, 0, 12).box('dark', 0.12, 1.9, 0.12, -1.0, 1.3, 0).box('dark', 0.12, 1.9, 0.12, 1.0, 1.3, 0).box('dark', 2.3, 0.12, 0.12, 0, 2.25, 0).cyl('straw', 0.02, 0.02, 0.9, 0, 1.8, 0, 4).cyl('wood', 0.15, 0.2, 0.3, 0, 1.25, 0); solid(35, 97, 2.1, 2.1, 1.2); }
  for (const [x, z] of [[31.4, 98.6], [32.6, 100]]) { put('tub', x, z); solid(x, z, 1, 1, 0.8); }
  for (const [x, z, ry, l] of [[86, 90.1, Math.PI / 2, 'pumpkins'], [98, 66.1, Math.PI / 2, 'casks'], [-17.6, 71, 0, 'straw'], [58.4, 119.8, Math.PI / 2, 'casks']]) { put('cart', x, z, ry, l); solid(x, z, ry ? 2.4 : 1.6, ry ? 1.5 : 2.4, 1.2); }
  for (const [x, z] of [[4.2, 62.7], [5.6, 62.7]]) put('chair', x, z); put('barrel', 4.9, 62.6, 0, 0.8); put('tub', 92, 62.8); put('basket', 93, 62.6, 0, 'white');
  for (const [x, z0, z1] of [[-9, 62.2, 66.8], [24, 62.2, 66.8], [47, 62.2, 66.8], [71, 62.2, 66.8], [90, 62.2, 66.8], [0, 86.2, 90.8], [38, 86.2, 90.8], [70, 86.2, 90.8], [98, 86.2, 90.8], [10, 116.2, 120.8], [70, 116.2, 120.8]]) city.laundry(x, z0, x + 0.02, z1, groundY(x, z0) + 5.4 + r() * 1.6, r);
  // osmiza: a green branch over the door means the peasant's own wine
  { const o = at(66.6, 86, 0); o.box('green', 0.1, 0.1, 1.2, -2.4, 3.1, 0.6).sph('green', 0.42, -2.4, 2.9, 1.1, 1.2, 0.9, 1).sph('sage', 0.26, -2.1, 2.75, 1.2).box('wood', 2.6, 0.08, 0.4, 0, 0.5, 0.45).box('wood', 0.08, 0.5, 0.36, -1.1, 0.25, 0.45).box('wood', 0.08, 0.5, 0.36, 1.1, 0.25, 0.45).tex(sg(['OSMIZA', 'vino · vino · uova'], PAL.brown, PAL.cream), 2.2, 0.5, 0.2, 2.7, 0.08); put('barrel', 69.2, 86.6); }
  { const o = at(39.4, 62.75, 0); o.box('brown', 0.9, 0.06, 0.5, 0.8, 0.7, 0).box('brown', 0.06, 0.7, 0.45, 0.4, 0.35, 0).box('brown', 0.06, 0.7, 0.45, 1.2, 0.35, 0).box('ink', 0.14, 0.12, 0.3, 0.7, 0.8, 0).box('clay', 0.14, 0.12, 0.3, 0.95, 0.8, 0.03).box('dark', 0.4, 0.42, 0.4, 0, 0.21, 0); }
  for (const [x, z, f] of [[13, 52, 'w'], [8, 57, 'e'], [106, 96, 'e'], [56, 111, 'w']]) { const [nx, nz, ry] = FACE[f]; const o = at(x + nx * 0.05, z + nz * 0.05, ry); o.box('stone', 0.9, 1.3, 0.22, 0, 2.5, 0.05).box('teal', 0.64, 0.95, 0.04, 0, 2.5, 0.17).cyl('white', 0.15, 0.08, 0.5, 0, 2.35, 0.24, 8).sph('white', 0.09, 0, 2.7, 0.24).tor('gold', 0.14, 0.018, 0, 2.72, 0.2).box('stone', 1.1, 0.1, 0.4, 0, 1.85, 0.15).sph('rose', 0.07, -0.3, 1.95, 0.24).sph('yellow', 0.07, 0.3, 1.95, 0.24).box('stone', 1.1, 0.1, 0.4, 0, 3.2, 0.12); }
  // balconies, each somebody's whole opinion of the street; life.js puts the people on them
  city.balconies = [];
  for (const [x, z, f, h] of [[19, 62, 's', 5.2], [74, 62, 's', 5.2], [96, 62, 's', 5.2], [45.5, 67, 'n', 5.4], [84, 67, 'n', 5.2], [-1, 67, 'n', 5.2], [40, 86, 's', 5], [90, 86, 's', 5], [22, 91, 'n', 5.4], [64, 91, 'n', 5.4], [96, 91, 'n', 5.2], [9, 72, 'w', 5], [56, 98, 'w', 5.4], [-66, -100, 's', 5.4], [-28, -138, 's', 5.6], [-82, -138, 's', 5.6], [64, -100, 's', 5.6], [100, -92, 'n', 5.6], [30, -4, 's', 5.6], [88, 2, 'n', 5.6]]) {
    const [nx, nz, ry] = FACE[f], gy = groundY(x + nx * 2, z + nz * 2) + h - 0.9, o = at(x, z, ry, gy); o.box('stone', 2.6, 0.16, 1.1, 0, 0, 0.55).box('stone', 0.16, 0.4, 0.8, -1.0, -0.26, 0.4).box('stone', 0.16, 0.4, 0.8, 1.0, -0.26, 0.4).box('dark', 1.2, 2.1, 0.06, 0, 1.1, 0.03);
    o.box('ink', 2.6, 0.06, 0.06, 0, 0.98, 1.06).box('ink', 0.06, 0.06, 1.06, -1.28, 0.98, 0.53).box('ink', 0.06, 0.06, 1.06, 1.28, 0.98, 0.53); for (let i = 0; i < 12; i++) o.box('ink', 0.035, 0.95, 0.035, -1.28 + i * 0.2327, 0.5, 1.06); for (const s of [-1.28, 1.28]) for (let i = 1; i < 5; i++) o.box('ink', 0.035, 0.95, 0.035, s, 0.5, i * 0.21);
    o.box('clay', 0.8, 0.18, 0.2, -0.8, 1.06, 1.12).sph('green', 0.17, -1.05, 1.24, 1.12).sph('green', 0.17, -0.78, 1.26, 1.12).sph('green', 0.17, -0.52, 1.24, 1.12).sph('rose', 0.07, -1.0, 1.36, 1.2).sph('white', 0.07, -0.72, 1.38, 1.2).sph('rose', 0.07, -0.5, 1.34, 1.22);
    city.balconies.push({ x: x + nx * 0.6, z: z + nz * 0.6, y: gy + 0.08, ry, nx, nz });
  }
}
