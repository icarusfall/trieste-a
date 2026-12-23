// Trieste, compressed: Piazza Grande, the Molo, the Canal Grande, the Borsa, the Corso, the Città Vecchia and
// a Caffè San Marco that will not open for another two years. Geometry is generated and merged by material.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mat, flutter, board, PAL, U } from './render.js';
import * as TX from './textures.js';
import { mulberry32, clamp, smooth, lerp } from './util.js';
import { dress } from './dress.js';

export const WIND_DIR = { x: -0.957, z: 0.29 }; // the bora blows from the ENE, down off the Karst and out to sea
export const BOUNDS = { x0: -204, x1: 166, z0: -172, z1: 154 };
const SEA_X = -112;

export function groundY(x, z) {
  if (z < 64) return 0;
  return 9 * smooth(64, 150, z) * smooth(-22, 8, x);
}

// ---- layout -------------------------------------------------------------------------------------------------
const Y = PAL.yellow, PY = PAL.paleYellow, R = PAL.rose, SG = PAL.sage, CR = PAL.cream, OC = PAL.ochre, SL = '#b9c6c4', PK = '#e6b7a0', ST = '#e4dcc6';
// [id, x0, x1, z0, z1, floors, style, wall, opts]
export const BLOCKS = [
  ['municipio', -14, 10, -34, 34, 3, 'palazzo', ST, { roof: 'flat' }],
  ['governo', -92, -52, -66, -40, 3, 'palazzo', CR, { roof: 'flat', mosaic: true }],
  ['stratti', -44, -20, -66, -40, 4, 'eclectic', PY],
  ['lloyd', -92, -52, 40, 66, 3, 'palazzo', ST, { roof: 'flat' }],
  ['pitteri', -44, -20, 40, 66, 4, 'eclectic', R],
  ['verdi', -92, -52, -100, -76, 4, 'eclectic', Y],
  ['nw2', -44, -20, -100, -76, 4, 'teresian', SG],
  ['cn1', -92, -52, -166, -138, 4, 'teresian', PY],
  ['cn2', -44, -20, -166, -138, 4, 'teresian', PK],
  ['cn3', -12, 0, -166, -146, 4, 'teresian', Y],
  ['n1', 48, 104, -140, -100, 4, 'eclectic', SL],
  ['cafe', 112, 160, -140, -100, 4, 'secession', '#e9d9a8', { cafe: true }],
  ['r1', 70, 104, -92, -52, 5, 'eclectic', Y],
  ['r2', 112, 160, -92, -52, 4, 'secession', SG],
  ['tergesteo', 18, 62, -42, -4, 4, 'eclectic', PY],
  ['s1', 70, 104, -42, -4, 4, 'teresian', PK],
  ['s2', 112, 160, -42, -4, 5, 'eclectic', CR],
  ['t1', 18, 62, 2, 40, 4, 'teresian', OC],
  ['t2', 70, 104, 2, 40, 4, 'teresian', SG],
  ['t3', 112, 160, 2, 40, 4, 'eclectic', Y],
  // Città Vecchia
  ['a1', -14, 8, 44, 62, 3, 'oldtown', OC], ['a2', 13, 30, 44, 62, 4, 'oldtown', R], ['a3', 35, 54, 44, 62, 3, 'oldtown', PY],
  ['a4', 59, 80, 44, 62, 4, 'oldtown', SG], ['a5', 85, 106, 44, 62, 3, 'oldtown', PK], ['a6', 112, 160, 44, 62, 4, 'oldtown', OC],
  ['b1', -14, 4, 67, 86, 4, 'oldtown', PK], ['pawn', 9, 24, 67, 86, 3, 'oldtown', Y], ['b3', 29, 50, 67, 86, 4, 'oldtown', SG],
  ['b4', 55, 72, 67, 86, 3, 'oldtown', R], ['b5', 77, 106, 67, 86, 4, 'oldtown', PY], ['b6', 112, 160, 67, 86, 3, 'oldtown', PK],
  ['c1', -14, 12, 91, 116, 3, 'oldtown', SG], ['c2', 17, 28, 91, 116, 4, 'oldtown', OC], ['c3', 56, 76, 91, 116, 4, 'oldtown', PK],
  ['c4', 81, 106, 91, 116, 3, 'oldtown', Y], ['c5', 112, 160, 91, 116, 4, 'oldtown', SG],
  ['d1', -14, 20, 121, 150, 3, 'oldtown', R], ['d2', 25, 60, 121, 150, 4, 'oldtown', PY], ['d3', 65, 106, 121, 150, 3, 'oldtown', OC], ['d4', 112, 160, 121, 150, 4, 'oldtown', PK],
  // south-west quay blocks
  ['q1', -92, -52, 76, 112, 4, 'teresian', SL], ['q2', -44, -20, 76, 112, 4, 'teresian', Y],
  // boundaries
  ['bn1', -96, -20, -196, -170, 4, 'teresian', OC], ['bn2', -12, 100, -196, -166, 4, 'teresian', SG], ['bn3', 104, 190, -196, -144, 5, 'eclectic', PY],
  ['be1', 164, 190, -144, 0, 5, 'eclectic', R], ['be2', 164, 190, 0, 150, 4, 'teresian', SL],
  ['bs1', -92, -20, 118, 150, 4, 'teresian', PK], ['bs2', -20, 190, 154, 180, 4, 'oldtown', OC, { hill: 9 }],
];
// Extra invisible/solid colliders: [x0,x1,z0,z1,height,kind]
const EXTRA = [
  [8, 40, -142, -102, 18, 'solid'], // Sant'Antonio Nuovo body
  [6, 46, -92, -72, 14, 'solid'], // Borsa
  [-300, SEA_X, -300, -8, 0, 'water'], [-300, SEA_X, 8, 300, 0, 'water'], [-300, -200, -8, 8, 0, 'water'],
  [-96, -52, -128, -110, 0, 'water'], [-44, -20, -128, -110, 0, 'water'],
  [-112, -96, -200, -168, 3, 'solid'], [-112, -92, 116, 160, 3, 'solid'],
  [-41.5, -34.5, -3.5, 3.5, 3, 'solid'], // fountain
  [18.6, 21.4, -57.4, -54.6, 2, 'solid'], // Neptune
  [40.2, 41.6, 102, 106, 6, 'solid'], [47.4, 48.8, 102, 106, 6, 'solid'], // arch piers
];
export const POI = {
  start: { x: 124, z: -103 }, joyce: { x: 128, z: -110.5 }, cafeFront: { x: 128, z: -97 },
  pawn: { x: 16.5, z: 88.6 }, pawnIn: { x: 16.5, z: 85.2 }, arch: { x: 44.5, z: 108 }, docker: { x: -38, z: -105.5 },
  svevo: { x: 26, z: -60 }, fountain: { x: -38, z: 7 }, bridge: { x: -48, z: -104 }, pierEnd: { x: -188, z: 0 },
  police: { x: -70, z: 12 }, boat: { x: -70, z: -107.5 }, specchi: { x: -32, z: -37 }, crate: { x: -30, z: -104 },
  borsaSign: { x: 86, z: -49.6 }, hatSign: { x: 40, z: -44.4 }, tabak: { x: 86, z: -93.6 }, bread: { x: 45, z: 64.4 },
};

export class City {
  constructor() {
    this.group = new THREE.Group();
    this.colliders = []; // {x0,x1,z0,z1,h,kind}
    this.dyn = []; // animated things: {update(t,dt,wind)}
    this.signs = []; // readable signs {x,z,id}
    this.ropes = []; // rope segments {x0,z0,x1,z1}
    this.batches = new Map(); this.chimneys = []; this.swing = [];
    this.rng = mulberry32(1912);
  }
  add(material, geo) {
    if (material.map?.userData.board) geo = board(geo);
    let b = this.batches.get(material);
    if (!b) this.batches.set(material, (b = []));
    b.push(geo.index ? geo.toNonIndexed() : geo);
  }
  box(material, cx, cy, cz, w, h, d, ry = 0) {
    const g = new THREE.BoxGeometry(w, h, d);
    if (ry) g.rotateY(ry);
    g.translate(cx, cy, cz); this.add(material, g);
  }
  cyl(material, cx, cy, cz, r0, r1, h, seg = 10) { const g = new THREE.CylinderGeometry(r1, r0, h, seg); g.translate(cx, cy, cz); this.add(material, g); }
  wall(material, x1, z1, x2, z2, y0, y1, uRep, v0 = 0, v1 = 1) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([x1, y0, z1, x2, y0, z2, x2, y1, z2, x1, y0, z1, x2, y1, z2, x1, y1, z1], 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute([0, v0, uRep, v0, uRep, v1, 0, v0, uRep, v1, 0, v1], 2));
    g.computeVertexNormals(); this.add(material, g);
  }
  /** Flat horizontal quad following the terrain, with world-space UVs. */
  ground(material, x0, x1, z0, z1, uvScale = 6, lift = 0, step = 4) {
    const nx = Math.max(1, Math.ceil((x1 - x0) / step)), nz = Math.max(1, Math.ceil((z1 - z0) / step));
    const flat = z1 <= 64;
    const sx = flat ? 1 : nx, sz = flat ? 1 : nz;
    const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0, sx, sz); g.rotateX(-Math.PI / 2); g.translate((x0 + x1) / 2, 0, (z0 + z1) / 2);
    const p = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, groundY(x, z) + lift); uv.setXY(i, x / uvScale, z / uvScale); }
    g.computeVertexNormals(); this.add(material, g);
  }
  collider(x0, x1, z0, z1, h = 20, kind = 'solid') { this.colliders.push({ x0, x1, z0, z1, h, kind }); }

  build() {
    const M = this.M = {
      stone: mat(PAL.stone), white: mat(PAL.white), grey: mat(PAL.grey), dark: mat(PAL.darkBrown), ink: mat(PAL.ink), brown: mat(PAL.brown),
      roof: mat('#ffffff', { map: TX.roofTex() }), gold: mat(PAL.gold), red: mat(PAL.vermilion), green: mat(PAL.green), teal: mat(PAL.teal),
      verdigris: mat('#7fb5a6'), wood: mat('#9a6a42'), cream: mat(PAL.cream), navy: mat(PAL.navy), yellow: mat(PAL.yellow), slate: mat(PAL.slate),
    };
    const pave = (k) => { const m = mat('#ffffff', { map: TX.paving(k) }); return m; };
    this.pv = { cobble: pave('cobble'), slabs: pave('slabs'), quay: pave('quay'), old: pave('old'), hall: pave('hall'), corso: pave('corso') };
    this.buildGround(); this.buildWater();
    for (const b of BLOCKS) this.buildBlock(b);
    for (const e of EXTRA) this.collider(e[0], e[1], e[2], e[3], e[4], e[5]);
    this.buildMunicipio(); this.buildChurch(); this.buildBorsa(); this.buildArch(); this.buildFountains(); this.buildBridges();
    this.buildCafe(); this.buildPawnshop(); this.buildHarbour(); this.buildStreetLife(); this.buildSkyline(); dress(this);
    // merge
    for (const [material, geos] of this.batches) {
      const g = mergeGeometries(geos, false);
      const m = new THREE.Mesh(g, material);
      m.castShadow = !material.userData.noShadow; m.receiveShadow = true; m.matrixAutoUpdate = false;
      if (material.userData.layer1) m.layers.set(1);
      this.group.add(m);
    }
    this.batches.clear();
    this.buildGrids();
    return this;
  }

  buildGround() {
    const P = this.pv;
    for (const m of Object.values(P)) m.userData.noShadow = true;
    // base land in three strips so the canal is a real cut
    this.ground(P.cobble, SEA_X, 192, -198, -128); this.ground(P.cobble, -20, 192, -128, -110); this.ground(P.cobble, SEA_X, 192, -110, 64);
    this.ground(P.old, SEA_X, 192, 64, 182, 5);
    this.ground(P.slabs, -96, -14, -40, 40, 7, 0.03); // Piazza Grande
    this.ground(P.quay, SEA_X, -96, -168, 116, 7, 0.03); // Riva
    this.ground(P.quay, -200, SEA_X, -8, 8, 7, 0.0); // Molo San Carlo
    this.ground(P.corso, -12, 160, -52, -42, 6, 0.03); // Corso
    this.ground(P.slabs, -12, 62, -72, -52, 7, 0.035); // Piazza della Borsa
    this.ground(P.slabs, -20, 8, -142, -100, 7, 0.03); // Sant'Antonio
    this.ground(P.slabs, 28, 56, 91, 116, 5, 0.03, 2); // arch square
    // quay walls
    const s = mat(PAL.stone, { side: THREE.DoubleSide }); // seen from the water and from the far bank
    this.wall(s, SEA_X, -198, SEA_X, 182, -3, 0, 60); this.wall(s, -200, 8, SEA_X, 8, -3, 0, 14); this.wall(s, SEA_X, -8, -200, -8, -3, 0, 14); this.wall(s, -200, -8, -200, 8, -3, 0, 3);
    this.wall(s, SEA_X, -110, -20, -110, -3, 0, 15); this.wall(s, -20, -128, SEA_X, -128, -3, 0, 15); this.wall(s, -20, -110, -20, -128, -3, 0, 3);
  }
  buildWater() {
    const m = this.seaMat = new THREE.ShaderMaterial({
      uniforms: { uTime: U.time, uWind: U.wind, uA: { value: new THREE.Color(PAL.teal) }, uB: { value: new THREE.Color(PAL.deepTeal) }, uC: { value: new THREE.Color('#e9f0e4') }, fogColor: { value: new THREE.Color() }, fogNear: { value: 1 }, fogFar: { value: 2 } },
      fog: true,
      vertexShader: 'varying vec3 vW; varying float vD; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; vec4 mv = viewMatrix*w; vD = -mv.z; gl_Position = projectionMatrix*mv; }',
      fragmentShader: `uniform float uTime,uWind,fogNear,fogFar; uniform vec3 uA,uB,uC,fogColor; varying vec3 vW; varying float vD;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
        float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
        // woodcut water: flat teal, dark cat's-paws where a gust lands, and rows of small white crests running out to sea
        float crest(vec2 uv, float sc, float dens){ vec2 g = vec2(uv.x/(2.8*sc) - uTime*0.55/sc, uv.y/(1.5*sc)); float row = floor(g.y); g.x += h(vec2(row, 3.1)); vec2 id = floor(g); vec2 f = fract(g) - 0.5; f += (vec2(h(id), h(id + 9.0)) - 0.5)*0.4; return step(abs(f.x + 1.1*f.y*f.y - 0.06), 0.055)*step(abs(f.y), 0.3)*step(h(id + 3.0), dens); }
        void main(){
          vec2 p = vW.xz; vec2 uv = vec2(dot(p, vec2(-0.957, 0.29)), dot(p, vec2(0.29, 0.957)));
          float gust = step(0.57, n(vec2(uv.x*0.022 - uTime*0.22, uv.y*0.06)));
          vec3 c = mix(uA, uB, gust*0.55);
          float near = 1.0 - smoothstep(60.0, 140.0, vD);
          float cap = max(crest(uv, 1.0, 0.22 + uWind*0.4)*near, crest(uv + 40.0, 3.4, 0.25 + uWind*0.35)*smoothstep(30.0, 90.0, vD));
          c = mix(c, uC, cap);
          c = mix(c, fogColor, smoothstep(fogNear, fogFar, vD)*0.85);
          gl_FragColor = vec4(c,1.0); }`,
    });
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), m); sea.rotation.x = -Math.PI / 2; sea.position.set(SEA_X - 100, -1.4, 0);
    this.group.add(sea); // in the contour pass too, so that nothing under the surface is inked on top of it
    const canal = new THREE.Mesh(new THREE.PlaneGeometry(94, 18), m); canal.rotation.x = -Math.PI / 2; canal.position.set(-66, -1.4, -119); this.group.add(canal);
  }

  buildBlock([id, x0, x1, z0, z1, floors, style, wall, o = {}]) {
    const seed = Math.floor(this.rng() * 4) + 1;
    const f = TX.facade(style, floors, wall, seed);
    const m = mat('#ffffff', { map: f.tex });
    const gy = Math.min(groundY(x0, z0), groundY(x1, z0), groundY(x0, z1), groundY(x1, z1)) + (o.hill || 0);
    const y0 = gy, y1 = gy + f.height;
    const rep = (len) => Math.max(1, Math.round(len / (f.bayW * 2)));
    const cafe = o.cafe;
    // four faces (south face of the café is built separately)
    if (!cafe) this.wall(m, x0, z1, x1, z1, y0, y1, rep(x1 - x0));
    this.wall(m, x1, z0, x0, z0, y0, y1, rep(x1 - x0));
    this.wall(m, x1, z1, x1, z0, y0, y1, rep(z1 - z0));
    this.wall(m, x0, z0, x0, z1, y0, y1, rep(z1 - z0));
    if (cafe) this.cafeFacade = { m, f, y0, y1, rep };
    // buried skirt on slopes
    if (z1 > 64) { const sk = mat(wall); this.wall(sk, x0, z1, x1, z1, y0 - 10, y0, 1); this.wall(sk, x1, z0, x0, z0, y0 - 10, y0, 1); this.wall(sk, x1, z1, x1, z0, y0 - 10, y0, 1); this.wall(sk, x0, z0, x0, z1, y0 - 10, y0, 1); }
    // cornice slab
    this.box(this.M.stone, (x0 + x1) / 2, y1 + 0.2, (z0 + z1) / 2, x1 - x0 + 1.2, 0.4, z1 - z0 + 1.2);
    // roof
    const w = x1 - x0, d = z1 - z0;
    if (o.roof === 'flat') {
      this.box(this.M.stone, (x0 + x1) / 2, y1 + 0.9, (z0 + z1) / 2, w - 0.6, 1.0, d - 0.6);
      this.box(this.M.grey, (x0 + x1) / 2, y1 + 1.45, (z0 + z1) / 2, w - 2, 0.1, d - 2);
    } else {
      const inset = Math.min(w, d) * 0.36, rh = style === 'oldtown' ? 2.4 : 3.2, ov = 0.7;
      const ax0 = x0 - ov, ax1 = x1 + ov, az0 = z0 - ov, az1 = z1 + ov, bx0 = x0 + inset, bx1 = x1 - inset, bz0 = z0 + inset, bz1 = z1 - inset, ya = y1 + 0.4, yb = y1 + 0.4 + rh;
      const g = new THREE.BufferGeometry();
      const P = [], UV = [];
      const quad = (a, b, c, e) => { P.push(...a, ...b, ...c, ...a, ...c, ...e); const ax = Math.abs(b[0] - a[0]) > Math.abs(b[2] - a[2]) ? 0 : 2; const u = (p) => p[ax] / 4, v = (p) => (p[1] - ya) / rh * 1.3; UV.push(u(a), v(a), u(b), v(b), u(c), v(c), u(a), v(a), u(c), v(c), u(e), v(e)); };
      quad([ax0, ya, az1], [ax1, ya, az1], [bx1, yb, bz1], [bx0, yb, bz1]);
      quad([ax1, ya, az0], [ax0, ya, az0], [bx0, yb, bz0], [bx1, yb, bz0]);
      quad([ax1, ya, az1], [ax1, ya, az0], [bx1, yb, bz0], [bx1, yb, bz1]);
      quad([ax0, ya, az0], [ax0, ya, az1], [bx0, yb, bz1], [bx0, yb, bz0]);
      quad([bx0, yb, bz1], [bx1, yb, bz1], [bx1, yb, bz0], [bx0, yb, bz0]);
      g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); g.computeVertexNormals();
      this.add(this.M.roof, g);
      const nch = 1 + Math.floor(this.rng() * 3);
      for (let i = 0; i < nch; i++) { const cx = lerp(bx0, bx1, this.rng()), cz = lerp(bz0, bz1, this.rng()); this.box(this.M.stone, cx, yb + 0.8, cz, 0.9, 2.2, 0.9); this.box(this.M.dark, cx, yb + 2.0, cz, 1.1, 0.25, 1.1); this.chimneys.push([cx, yb + 2.4, cz]); }
    }
    if (o.mosaic) { const mm = mat('#ffffff', { map: TX.mosaic() }); this.wall(mm, x0, z1 + 0.06, x1, z1 + 0.06, y1 - 3.4, y1 - 1.5, 6); }
    if (!cafe) this.collider(x0, x1, z0, z1, f.height + (o.hill || 0), 'solid');
  }

  buildMunicipio() {
    const M = this.M, h = 6.2 + 3 * 4.6 + 1.4;
    // clock tower on the west (piazza) face
    this.box(M.stone, -12, h + 5, 0, 9, 10, 9);
    this.box(M.stone, -12, h + 10.4, 0, 10.4, 0.8, 10.4);
    const cf = mat('#ffffff', { map: TX.clockFace() });
    const face = new THREE.CircleGeometry(3.1, 24); face.rotateY(-Math.PI / 2); face.translate(-16.56, h + 5.4, 0); this.add(cf, face);
    this.box(M.ink, -16.62, h + 6.2, 0, 0.1, 2.0, 0.22); this.box(M.ink, -16.62, h + 5.4, 0.75, 0.1, 0.22, 1.5);
    // bell and the two bronze Moors who strike it, Mikeze and Jakeze
    this.cyl(M.gold, -12, h + 12.2, 0, 1.2, 0.5, 1.6, 10);
    for (const s of [-1, 1]) { this.cyl(M.verdigris, -12, h + 12.0, s * 2.4, 0.45, 0.3, 2.2, 8); const hd = new THREE.SphereGeometry(0.42, 8, 6); hd.translate(-12, h + 13.4, s * 2.4); this.add(M.verdigris, hd); this.box(M.verdigris, -12, h + 12.7, s * 1.6, 0.16, 0.16, 1.4); }
    this.box(M.verdigris, -12, h + 14.6, 0, 6, 0.3, 6.5);
    for (const [dx, dz] of [[-2.6, -2.9], [2.6, -2.9], [-2.6, 2.9], [2.6, 2.9]]) this.cyl(M.verdigris, -12 + dx, h + 12.6, dz, 0.18, 0.18, 4, 6);
    // flags on the façade
    this.flag(-15.2, h + 1.5, -22, 'habsburg', 0); this.flag(-15.2, h + 1.5, 22, 'trieste', 0);
    // the two pili on the piazza
    for (const z of [-16, 16]) { this.cyl(M.red, -86, 1.2, z, 0.9, 0.7, 2.4, 10); this.cyl(M.white, -86, 9, z, 0.16, 0.12, 14, 8); this.flag(-86, 12.6, z, z < 0 ? 'habsburg' : 'trieste', 1); this.collider(-87, -85, z - 1, z + 1, 3); }
  }
  flag(x, y, z, kind, big) {
    const fm = flutter(mat('#ffffff', { map: TX.flagTex(kind), nocache: true, side: THREE.DoubleSide }), big ? 0.5 : 0.35, 8, 0);
    const g = new THREE.PlaneGeometry(big ? 5 : 3.4, big ? 3.2 : 2.2, 12, 4);
    const mesh = new THREE.Mesh(g, fm);
    // flag streams downwind
    mesh.position.set(x + WIND_DIR.x * (big ? 2.5 : 1.7), y, z + WIND_DIR.z * (big ? 2.5 : 1.7));
    mesh.rotation.y = Math.atan2(-WIND_DIR.z, WIND_DIR.x);
    mesh.layers.set(1); this.group.add(mesh);
    if (!big) this.box(this.M.dark, x, y + 0.2, z, 0.12, 3, 0.12);
  }
  buildChurch() {
    const M = this.M;
    // Sant'Antonio Nuovo: temple front toward the canal, dome behind
    this.box(M.stone, 24, 9, -122, 32, 18, 40);
    this.box(M.stone, 24, 18.4, -122, 33.4, 0.8, 41.4);
    this.box(M.white, 3.5, 0.5, -122, 9, 1.0, 26); this.box(M.white, 4.5, 1.2, -122, 7, 0.5, 24);
    for (let i = 0; i < 6; i++) { const z = -132 + i * 4; this.cyl(M.white, 3, 7.6, z, 0.95, 0.8, 12.4, 12); this.box(M.white, 3, 14.1, z, 2.3, 0.6, 2.3); this.box(M.white, 3, 1.7, z, 2.3, 0.5, 2.3); }
    this.box(M.stone, 4.5, 15.2, -122, 7.4, 1.6, 25);
    { // pediment
      const g = new THREE.BufferGeometry(); const a = [0.8, 16, -134.5], b = [0.8, 16, -109.5], c = [0.8, 20.2, -122], a2 = [8, 16, -134.5], b2 = [8, 16, -109.5], c2 = [8, 20.2, -122];
      const P = [...a, ...b, ...c, ...a, ...c2, ...a2, ...a, ...c, ...c2, ...b2, ...c, ...b, ...b2, ...c2, ...c];
      g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Array((P.length / 3) * 2).fill(0), 2)); g.computeVertexNormals(); this.add(M.white, g);
    }
    for (let i = 0; i < 6; i++) { const z = -132 + i * 4; this.cyl(M.grey, 9.2, 20.2, z, 0.35, 0.2, 2.2, 6); const s = new THREE.SphereGeometry(0.34, 6, 5); s.translate(9.2, 21.6, z); this.add(M.grey, s); }
    this.cyl(M.stone, 26, 21, -122, 9.5, 9.5, 5, 20);
    const dome = new THREE.SphereGeometry(9.4, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2); dome.translate(26, 23.4, -122); this.add(M.verdigris, dome);
    this.cyl(M.stone, 26, 33.6, -122, 1.2, 0.9, 2.4, 8); const ball = new THREE.SphereGeometry(0.7, 8, 6); ball.translate(26, 35.4, -122); this.add(M.gold, ball);
    this.box(M.dark, 7.7, 4.2, -122, 0.3, 6.4, 3.4);
  }
  buildBorsa() {
    const M = this.M;
    this.box(M.stone, 26, 7, -82, 40, 14, 20); this.box(M.stone, 26, 14.4, -82, 41.2, 0.8, 21.2);
    this.box(M.white, 26, 0.5, -70.4, 26, 1.0, 4);
    for (let i = 0; i < 4; i++) { const x = 17 + i * 6; this.cyl(M.white, x, 6.6, -70.5, 0.9, 0.75, 11.2, 12); this.box(M.white, x, 12.5, -70.5, 2.2, 0.6, 2.2); }
    this.box(M.stone, 26, 13.6, -70.6, 24, 1.4, 3.4);
    { const g = new THREE.BufferGeometry(); const P = [14, 14.3, -68.9, 38, 14.3, -68.9, 26, 18, -68.9, 14, 14.3, -68.9, 26, 18, -68.9, 26, 18, -72, 14, 14.3, -68.9, 26, 18, -72, 14, 14.3, -72, 38, 14.3, -72, 38, 14.3, -68.9, 26, 18, -72, 38, 14.3, -68.9, 26, 18, -68.9, 26, 18, -72]; g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Array(30).fill(0), 2)); g.computeVertexNormals(); this.add(M.white, g); }
    const sg = mat('#ffffff', { map: TX.sign(['BORSA', 'Börse · Borza'], PAL.stone, PAL.ink) }); const pg = new THREE.PlaneGeometry(9, 2); pg.translate(26, 13.6, -68.85); this.add(sg, pg);
    this.box(M.dark, 26, 3.4, -71.9, 3.4, 5.6, 0.3);
    // Neptune fountain
    this.cyl(M.stone, 20, 0.35, -56, 2.4, 2.4, 0.7, 12); this.cyl(M.teal, 20, 0.72, -56, 2.1, 2.1, 0.06, 12); this.cyl(M.stone, 20, 1.4, -56, 0.7, 0.5, 2.0, 8);
    this.cyl(M.grey, 20, 3.2, -56, 0.45, 0.3, 1.7, 8); const hd = new THREE.SphereGeometry(0.36, 8, 6); hd.translate(20, 4.3, -56); this.add(M.grey, hd); this.box(M.grey, 20.5, 3.9, -56, 0.08, 2.4, 0.08);
  }
  buildArch() {
    // Arco di Riccardo: a Roman gate half swallowed by the houses round it
    const M = this.M, gy = groundY(44.5, 104);
    const st = mat('#c9c2ae');
    this.box(st, 40.9, gy + 2.6, 104, 1.5, 7, 2.6); this.box(st, 48.1, gy + 2.6, 104, 1.5, 7, 2.6);
    this.box(st, 44.5, gy + 7.0, 104, 9.2, 1.9, 2.8);
    this.box(M.stone, 44.5, gy + 8.15, 104, 9.8, 0.4, 3.2);
    const ring = new THREE.TorusGeometry(2.95, 0.55, 6, 14, Math.PI); ring.translate(44.5, gy + 3.3, 104); this.add(st, ring);
    for (const x of [40.9, 48.1]) this.box(M.stone, x, gy + 5.9, 104, 1.8, 0.35, 2.9);
    this.buildBlock(['archw', 28, 40.15, 101.5, 106.5, 2, 'oldtown', PAL.rose]); this.buildBlock(['arche', 48.85, 56, 101.5, 106.5, 2, 'oldtown', PAL.paleYellow]);
    const sg = mat('#ffffff', { map: TX.sign(['ARCO DI RICCARDO', 'chi era Riccardo? Nessuno lo sa.'], PAL.cream, PAL.ink) }); const pg = new THREE.PlaneGeometry(4.2, 0.95); pg.translate(34.6, gy + 2.9, 106.62); this.add(sg, pg);
  }
  buildFountains() {
    const M = this.M;
    // Fountain of the Four Continents: a heap of rock, allegories and optimism
    this.cyl(M.stone, -38, 0.4, 0, 3.6, 3.6, 0.8, 14); this.cyl(M.teal, -38, 0.82, 0, 3.2, 3.2, 0.06, 14);
    const r = mulberry32(44);
    for (let i = 0; i < 9; i++) { const a = r() * 6.28, d = r() * 1.6, s = 0.8 + r() * 0.9; const g = new THREE.DodecahedronGeometry(s, 0); g.translate(-38 + Math.cos(a) * d, 1.2 + i * 0.42, Math.sin(a) * d); this.add(M.grey, g); }
    for (let i = 0; i < 4; i++) { const a = (i / 4) * 6.28 + 0.6; this.cyl(M.white, -38 + Math.cos(a) * 1.9, 2.3, Math.sin(a) * 1.9, 0.3, 0.2, 1.3, 6); const s = new THREE.SphereGeometry(0.26, 6, 5); s.translate(-38 + Math.cos(a) * 1.9, 3.15, Math.sin(a) * 1.9); this.add(M.white, s); }
    this.cyl(M.white, -38, 5.6, 0, 0.35, 0.22, 1.6, 6); const s = new THREE.SphereGeometry(0.3, 6, 5); s.translate(-38, 6.6, 0); this.add(M.white, s);
    const wing = new THREE.ConeGeometry(0.5, 1.4, 4); wing.rotateZ(1.2); wing.translate(-38.6, 6.1, 0); this.add(M.white, wing);
  }
  buildBridges() {
    const M = this.M;
    // Ponte Rosso (painted the colour of its name) and the quay bridge at the canal mouth
    for (const [x0, x1, col] of [[-52, -44, M.red], [SEA_X, -96, M.green]]) {
      this.box(M.stone, (x0 + x1) / 2, -0.3, -119, x1 - x0, 0.6, 18.4);
      this.ground(this.pv.slabs, x0, x1, -128, -110, 6, 0.02);
      for (const x of [x0 + 0.2, x1 - 0.2]) { this.box(col, x, 1.05, -119, 0.14, 0.12, 18); this.box(col, x, 0.55, -119, 0.1, 0.1, 18); for (let i = 0; i <= 6; i++) this.box(col, x, 0.55, -128 + i * 3, 0.16, 1.1, 0.16); }
      this.box(M.stone, (x0 + x1) / 2, -1.6, -119, 1.2, 2.6, 2.4);
    }
    // canal railings: low stone bollards with chain
    for (const z of [-109.6, -128.4]) for (let x = -94; x <= -22; x += 6) { if (x > -53 && x < -43) continue; this.cyl(M.stone, x, 0.45, z, 0.28, 0.22, 0.9, 6); }
  }

  buildCafe() {
    const M = this.M, { m, f, y0, y1 } = this.cafeFacade;
    const x0 = 112, x1 = 160, z1 = -100, G = f.ground;
    // upper floors of the south face, and wings either side of the opening
    const vG = G / f.height;
    this.wall(m, x0, z1, x1, z1, y0 + G, y1, Math.round(48 / (f.bayW * 2)), vG, 1);
    this.wall(m, x0, z1, 115, z1, y0, y0 + G, 0.5, 0, vG); this.wall(m, 143, z1, x1, z1, y0, y0 + G, 2.5, 0, vG);
    // hall: x 115..143, z -122..-100
    const hx0 = 115, hx1 = 143, hz0 = -122, hz1 = -100, H = 5.0;
    const cwt = TX.cafeWall(), cw = mat('#ffffff', { map: cwt, emissive: '#ffd9a0', emissiveMap: cwt, emissiveIntensity: 0.55 }); // gaslight on the panelling
    this.wall(cw, hx0, hz0, hx1, hz0, 0, H, 4); this.wall(cw, hx0, hz1, hx0, hz0, 0, H, 3); this.wall(cw, hx1, hz0, hx1, hz1, 0, H, 3);
    this.ground(this.pv.hall, hx0, hx1, hz0, hz1, 3.2, 0.05);
    { const g = new THREE.PlaneGeometry(hx1 - hx0, hz1 - hz0); g.rotateX(Math.PI / 2); g.translate((hx0 + hx1) / 2, H, (hz0 + hz1) / 2); this.add(M.cream, g); }
    this.box(M.gold, 129, H - 0.12, -111, 20, 0.08, 0.5); this.box(M.gold, 129, H - 0.12, -111, 0.5, 0.08, 14);
    // unfinished: scaffolding, ladders, the last pillars still raw
    for (const x of [115.6, 124.8, 133.2, 142.4]) { this.box(M.stone, x, H / 2, hz1 - 0.5, 1.0, H, 1.0); this.collider(x - 0.6, x + 0.6, hz1 - 1.1, hz1 + 0.1, 6); }
    for (const x of [117, 121.5]) for (const z of [-99.2, -97.6]) this.cyl(M.wood, x, 3.2, z, 0.07, 0.07, 6.4, 5);
    this.box(M.wood, 119.25, 3.3, -98.4, 5.6, 0.1, 2.0); this.box(M.wood, 119.25, 5.6, -98.4, 5.6, 0.1, 2.0);
    this.box(M.wood, 119.25, 4.4, -99.2, 5.2, 0.06, 0.06, 0); this.collider(115, 117.4, -100.5, -97.2, 2); this.collider(121.1, 121.9, -99.6, -97.2, 2);
    const sg = mat('#ffffff', { map: TX.sign(['CAFFÈ SAN MARCO', 'prossima apertura: 1914 (forse)'], PAL.darkBrown, PAL.gold, 768, 128) });
    { const g = new THREE.PlaneGeometry(13, 2.1); g.translate(133, G + 0.2, z1 + 0.12); this.add(sg, g); }
    // counter
    this.box(M.dark, 138.5, 0.6, -117, 6, 1.2, 1.4); this.box(M.white, 138.5, 1.24, -117, 6.3, 0.1, 1.7); this.collider(135.3, 141.7, -117.9, -116.1, 1.3);
    this.box(M.dark, 138.5, 2.6, -121.6, 6, 3.4, 0.5); for (let i = 0; i < 7; i++) this.cyl(i % 2 ? M.green : M.gold, 136 + i * 0.8, 2.5, -121.2, 0.12, 0.08, 0.6, 6);
    // marble tables and bentwood chairs
    this.tables = [];
    const tables = [[128, -110.5], [120, -108], [123, -115], [131, -117], [136.5, -108.5], [119, -118.5], [127.5, -104.5]];
    for (const [x, z] of tables) {
      this.cyl(M.white, x, 0.95, z, 0.75, 0.75, 0.08, 14); this.cyl(M.ink, x, 0.47, z, 0.07, 0.07, 0.94, 6); this.cyl(M.ink, x, 0.04, z, 0.4, 0.4, 0.06, 8);
      this.collider(x - 0.55, x + 0.55, z - 0.55, z + 0.55, 1); this.tables.push({ x, z });
      for (const a of [0.4, 2.6, 4.6]) { const cx = x + Math.cos(a) * 1.25, cz = z + Math.sin(a) * 1.25; this.cyl(M.dark, cx, 0.5, cz, 0.24, 0.24, 0.06, 8); this.cyl(M.dark, cx, 0.25, cz, 0.03, 0.2, 0.5, 4); this.box(M.dark, cx + Math.cos(a) * 0.22, 0.95, cz + Math.sin(a) * 0.22, 0.05, 0.9, 0.05); const t = new THREE.TorusGeometry(0.2, 0.025, 4, 10, Math.PI); t.rotateY(-a + Math.PI / 2); t.translate(cx + Math.cos(a) * 0.22, 1.2, cz + Math.sin(a) * 0.22); this.add(M.dark, t); }
    }
    // builder's clutter
    this.box(M.wood, 117.2, 1.6, -121.2, 0.5, 3.2, 0.1, 0.2); this.cyl(M.white, 118.6, 0.25, -120.6, 0.25, 0.22, 0.5, 8); this.cyl(M.red, 119.3, 0.25, -121, 0.25, 0.22, 0.5, 8);
    for (let i = 0; i < 4; i++) { const g = new THREE.SphereGeometry(0.28, 8, 6); g.translate(119 + i * 7, H - 0.75, -111); this.add(mat(PAL.cream, { emissive: '#ffe9a8', emissiveIntensity: 0.6 }), g); this.cyl(M.gold, 119 + i * 7, H - 0.3, -111, 0.03, 0.03, 0.6, 4); }
    this.collider(hx0 - 1, hx0, hz0, hz1, 6); this.collider(hx1, hx1 + 1, hz0, hz1, 6); this.collider(hx0, hx1, hz0 - 1, hz0, 6);
    // rest of the block is solid
    this.collider(x0, hx0 - 1, -140, -100, 20); this.collider(hx1 + 1, x1, -140, -100, 20); this.collider(hx0 - 1, hx1 + 1, -140, hz0 - 1, 20);
    this.cafeZone = { x0: hx0, x1: hx1, z0: hz0, z1: hz1, ceil: H };
  }

  buildPawnshop() {
    // Zanetti's: a wooden booth let into the wall of a house in the old Ghetto, under three brass balls
    const M = this.M, x = 16.5, z = 86, gy = groundY(x, z + 1.5);
    this.box(M.dark, x, gy + 0.55, z + 0.55, 3.6, 1.1, 1.1); this.box(M.wood, x, gy + 1.14, z + 0.6, 3.9, 0.1, 1.4);
    this.box(M.dark, x - 1.75, gy + 1.9, z + 0.5, 0.2, 2.8, 1.1); this.box(M.dark, x + 1.75, gy + 1.9, z + 0.5, 0.2, 2.8, 1.1); this.box(M.dark, x, gy + 3.2, z + 0.5, 3.9, 0.3, 1.3);
    this.box(M.ink, x, gy + 2.1, z + 0.04, 3.3, 2.0, 0.06);
    // shelves of other people's bad weeks
    this.box(M.wood, x, gy + 1.9, z + 0.12, 3.2, 0.06, 0.3); this.box(M.wood, x, gy + 2.55, z + 0.12, 3.2, 0.06, 0.3);
    this.cyl(M.gold, x - 1.2, gy + 2.1, z + 0.14, 0.14, 0.14, 0.3, 8); this.box(M.red, x - 0.7, gy + 2.08, z + 0.14, 0.3, 0.26, 0.2); this.box(M.verdigris, x + 1.2, gy + 2.74, z + 0.14, 0.26, 0.3, 0.2); this.cyl(M.white, x + 0.8, gy + 2.02, z + 0.14, 0.1, 0.07, 0.2, 6); this.box(M.gold, x - 1.1, gy + 2.72, z + 0.14, 0.4, 0.24, 0.1);
    const sg = mat('#ffffff', { map: TX.sign(['PEGNI · B. ZANETTI', 'Pfandleihe · Zastavljalnica'], PAL.darkBrown, PAL.gold) }); const pg = new THREE.PlaneGeometry(3.9, 0.85); pg.translate(x, gy + 3.85, z + 0.1); this.add(sg, pg);
    this.box(M.ink, x + 2.6, gy + 4.4, z + 0.5, 0.06, 0.06, 1.0);
    for (const [dx, dy] of [[-0.22, 0], [0.22, 0], [0, -0.36]]) { const g = new THREE.SphereGeometry(0.17, 8, 6); g.translate(x + 2.6 + dx, gy + 4.1 + dy, z + 0.95); this.add(M.gold, g); }
    this.collider(x - 1.95, x + 1.95, z, z + 1.25, 3.4);
    this.signs.push({ id: 'pawn', x, z: z + 2.4 });
    this.pawnPos = { x, y: gy, z };
  }

  buildHarbour() {
    const M = this.M, r = mulberry32(77);
    // bollards along the Riva and the Molo
    for (let z = -160; z <= 110; z += 9) { if (Math.abs(z) < 10 || (z < -108 && z > -130)) continue; this.cyl(M.ink, SEA_X + 1, 0.4, z, 0.3, 0.22, 0.8, 8); }
    for (let x = -196; x <= -118; x += 9) for (const z of [-7.2, 7.2]) this.cyl(M.ink, x, 0.4, z, 0.3, 0.22, 0.8, 8);
    // a lighthouse-ish beacon at the pier head and the compass rose of the winds
    this.cyl(M.white, -196, 2.2, 0, 0.7, 0.5, 4.4, 10); this.cyl(M.red, -196, 4.8, 0, 0.6, 0.6, 0.8, 10); this.collider(-197, -195, -1, 1, 5);
    // crates, barrels, sacks on the canal quay
    const cr = mat('#b8894f');
    for (const [x, z, s] of [[-34, -102.5, 1.3], [-32.6, -102.3, 1.0], [-33.4, -101.2, 1.1], [-64, -102, 1.4], [-62.5, -101.6, 1.0], [-84, -131, 1.3], [-100, -90, 1.5], [-101.5, -88.6, 1.1], [-100, 60, 1.4], [-101.6, 61.2, 1.0], [-99, 30, 1.2]]) {
      this.box(cr, x, s / 2, z, s, s, s, r() * 0.6); this.collider(x - s / 2, x + s / 2, z - s / 2, z + s / 2, s);
    }
    for (const [x, z] of [[-36.5, -101.8], [-66.5, -102.2], [-98.5, -70], [-99, -68.6], [-104, 84]]) { this.cyl(M.wood, x, 0.6, z, 0.5, 0.5, 1.2, 10); this.cyl(M.ink, x, 0.9, z, 0.52, 0.52, 0.07, 10); this.cyl(M.ink, x, 0.3, z, 0.52, 0.52, 0.07, 10); this.collider(x - 0.5, x + 0.5, z - 0.5, z + 0.5, 1.2); }
    // bragozzi with painted sails, moored in the canal; they rock
    const sails = [[PAL.ochre, PAL.vermilion], [PAL.vermilion, PAL.yellow], [PAL.yellow, PAL.brown], [PAL.rose, PAL.vermilion]];
    const boats = [[-70, -113.4, 0], [-84, -124.5, 1], [-30, -124.6, 2], [-36, -113.2, 3], [-106, -140, 1], [-150, 14, 0], [-136, -15, 2]];
    for (const [x, z, k] of boats) this.boat(x, z, sails[k], r);
    // a Lloyd steamer lying off, too big for the picture
    const st = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(70, 7, 11), M.ink); hull.position.y = 2; st.add(hull);
    const band = new THREE.Mesh(new THREE.BoxGeometry(70.2, 1.2, 11.2), M.red); band.position.y = -0.6; st.add(band);
    const sup = new THREE.Mesh(new THREE.BoxGeometry(34, 3.4, 8), M.white); sup.position.y = 7.2; st.add(sup);
    for (const dx of [-7, 7]) { const fn = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.7, 8, 12), M.ink); fn.position.set(dx, 12.5, 0); st.add(fn); const fb = new THREE.Mesh(new THREE.CylinderGeometry(1.56, 1.6, 1.6, 12), M.yellow); fb.position.set(dx, 14.6, 0); st.add(fb); }
    st.position.set(-250, 0, 60); st.rotation.y = 0.25; st.traverse((o) => { o.castShadow = false; });
    this.group.add(st); this.dyn.push({ update: (t) => { st.position.y = Math.sin(t * 0.5) * 0.25; st.rotation.z = Math.sin(t * 0.4) * 0.01; } });
  }
  boat(x, z, [c1, c2], r) {
    const g = new THREE.Group();
    const hullShape = new THREE.Shape(); hullShape.moveTo(-4.2, 0); hullShape.quadraticCurveTo(-3.6, 1.2, 0, 1.3); hullShape.quadraticCurveTo(3.8, 1.2, 4.8, 0.2); hullShape.quadraticCurveTo(3.6, -1.2, 0, -1.3); hullShape.quadraticCurveTo(-3.6, -1.2, -4.2, 0);
    const hg = new THREE.ExtrudeGeometry(hullShape, { depth: 1.5, bevelEnabled: false }); hg.rotateX(Math.PI / 2); hg.translate(0, 0.9, 0);
    const hull = new THREE.Mesh(hg, mat(PAL.navy)); g.add(hull);
    const strake = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.16, 2.5), mat(c2)); strake.position.y = 0.9; g.add(strake);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 8, 6), mat(PAL.brown)); mast.position.set(0.4, 4.6, 0); g.add(mast);
    const sg = new THREE.BufferGeometry(); // lug sail, a tall trapezoid
    sg.setAttribute('position', new THREE.Float32BufferAttribute([-2.6, 1.8, 0, 2.6, 1.6, 0, 3.2, 7.6, 0, -2.6, 1.8, 0, 3.2, 7.6, 0, -1.6, 6.2, 0], 3));
    sg.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1], 2)); sg.computeVertexNormals();
    const sail = new THREE.Mesh(sg, mat(c1, { side: THREE.DoubleSide })); sail.position.set(0.4, 0, 0.12); g.add(sail);
    const em = new THREE.Mesh(new THREE.CircleGeometry(0.9, 10), mat(c2, { side: THREE.DoubleSide })); em.position.set(0.9, 4.4, 0.16); g.add(em); const eb = em.clone(); eb.position.z = 0.08; g.add(eb);
    g.position.set(x, -1.2, z); g.rotation.y = (r() - 0.5) * 0.3;
    g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    const ph = r() * 6;
    this.group.add(g);
    this.dyn.push({ update: (t, dt, w) => { g.position.y = -1.25 + Math.sin(t * 1.3 + ph) * 0.12 * (0.5 + w); g.rotation.z = Math.sin(t * 1.1 + ph) * 0.06 * (0.4 + w); g.rotation.x = Math.sin(t * 0.9 + ph * 2) * 0.03; } });
  }

  shopSign(x, z, face, lines, bg, fg, id, w = 5.2) {
    // face: 's' (on a wall facing south, i.e. sign normal +z), 'n', 'e', 'w'
    const sg = mat('#ffffff', { map: TX.sign(lines, bg, fg) }); const g = new THREE.PlaneGeometry(w, w * 0.22);
    const gy = groundY(x, z);
    if (face === 'n') g.rotateY(Math.PI); else if (face === 'e') g.rotateY(Math.PI / 2); else if (face === 'w') g.rotateY(-Math.PI / 2);
    const off = 0.14; g.translate(x + (face === 'e' ? off : face === 'w' ? -off : 0), gy + 4.55, z + (face === 's' ? off : face === 'n' ? -off : 0)); this.add(sg, g);
    if (id) this.signs.push({ id, x: x + (face === 'e' ? 2.6 : face === 'w' ? -2.6 : 0), z: z + (face === 's' ? 2.6 : face === 'n' ? -2.6 : 0) });
  }
  awning(x, z, face, col, w = 4) {
    const am = flutter(mat('#ffffff', { map: TX.stripes(col, PAL.cream), nocache: true, side: THREE.DoubleSide }), 0.12, 9, 1);
    const g = new THREE.PlaneGeometry(w, 2.2, 8, 3);
    const m = new THREE.Mesh(g, am); m.rotation.order = 'YXZ';
    m.rotation.y = face === 'n' ? Math.PI : face === 'e' ? Math.PI / 2 : face === 'w' ? -Math.PI / 2 : 0;
    m.rotation.x = -1.05;
    const dx = face === 'e' ? 1 : face === 'w' ? -1 : 0, dz = face === 's' ? 1 : face === 'n' ? -1 : 0;
    m.position.set(x + dx * 0.95, groundY(x, z) + 3.55, z + dz * 0.95); m.layers.set(1); this.group.add(m);
  }
  lamp(x, z) {
    const M = this.M, gy = groundY(x, z);
    this.cyl(M.ink, x, gy + 2.1, z, 0.1, 0.07, 4.2, 6); this.cyl(M.ink, x, gy + 0.3, z, 0.22, 0.16, 0.6, 6);
    this.box(mat(PAL.cream, { emissive: '#ffe2a0', emissiveIntensity: 0.5 }), x, gy + 4.5, z, 0.42, 0.6, 0.42); this.box(M.ink, x, gy + 4.9, z, 0.6, 0.12, 0.6);
    this.collider(x - 0.2, x + 0.2, z - 0.2, z + 0.2, 4);
  }
  column(x, z, kinds) { // advertising column, as on every Habsburg pavement
    const M = this.M;
    this.cyl(M.stone, x, 1.9, z, 0.85, 0.85, 3.8, 14); this.cyl(M.green, x, 4.0, z, 1.05, 0.9, 0.4, 14); const top = new THREE.ConeGeometry(0.9, 0.8, 14); top.translate(x, 4.6, z); this.add(M.green, top);
    kinds.forEach((k, i) => { const a = (i / kinds.length) * Math.PI * 2 + 0.4; const g = new THREE.PlaneGeometry(1.15, 1.7); g.translate(0, 0, 0.87); g.rotateY(a); g.translate(x, 2.0, z); this.add(mat('#ffffff', { map: TX.poster(k) }), g); });
    this.collider(x - 0.85, x + 0.85, z - 0.85, z + 0.85, 4.5);
  }
  tree(x, z, r) {
    const M = this.M;
    this.cyl(M.brown, x, 1.8, z, 0.26, 0.18, 3.6, 6);
    for (let i = 0; i < 5; i++) { const a = r() * 6.28, l = 1.6 + r() * 1.4; const g = new THREE.CylinderGeometry(0.04, 0.1, l, 4); g.translate(0, l / 2, 0); g.rotateZ(0.5 + r() * 0.5); g.rotateY(a); g.translate(x, 3.3, z); this.add(M.brown, g); }
    this.collider(x - 0.3, x + 0.3, z - 0.3, z + 0.3, 3.5);
  }
  rope(x0, z0, x1, z1) {
    // ropes strung along the windiest pavements for pedestrians to haul themselves along
    const M = this.M, n = Math.max(1, Math.round(Math.hypot(x1 - x0, z1 - z0) / 7));
    for (let i = 0; i <= n; i++) { const x = lerp(x0, x1, i / n), z = lerp(z0, z1, i / n); this.cyl(M.ink, x, 0.65, z, 0.09, 0.07, 1.3, 6); const k = new THREE.SphereGeometry(0.12, 6, 5); k.translate(x, 1.34, z); this.add(M.gold, k); }
    for (let i = 0; i < n; i++) { const ax = lerp(x0, x1, i / n), az = lerp(z0, z1, i / n), bx = lerp(x0, x1, (i + 1) / n), bz = lerp(z0, z1, (i + 1) / n); const pts = []; for (let k = 0; k <= 6; k++) { const t = k / 6; pts.push(new THREE.Vector3(lerp(ax, bx, t), 1.2 - Math.sin(t * Math.PI) * 0.22, lerp(az, bz, t))); } this.add(mat('#c9b27a'), new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 6, 0.035, 4)); }
    this.ropes.push({ x0, z0, x1, z1 });
  }
  laundry(x0, z0, x1, z1, y, r) {
    this.add(this.M.ink, new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(x0, y, z0), new THREE.Vector3(x1, y, z1)), 1, 0.02, 3));
    const n = Math.floor(Math.hypot(x1 - x0, z1 - z0) / 1.1);
    const cols = [PAL.white, PAL.rose, PAL.vermilion, PAL.cream, PAL.slate, PAL.yellow];
    for (let i = 1; i < n; i++) {
      if (r() < 0.25) continue; const t = i / n, w = 0.6 + r() * 0.4, h = 0.7 + r() * 0.8;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 3, 4), flutter(mat(cols[Math.floor(r() * cols.length)], { nocache: true, side: THREE.DoubleSide }), 0.22, 8, 1));
      m.position.set(lerp(x0, x1, t), y - h / 2, lerp(z0, z1, t)); m.rotation.y = Math.atan2(-(z1 - z0), x1 - x0); m.layers.set(1); this.group.add(m);
    }
  }
  buildStreetLife() {
    const r = mulberry32(2024);
    // signs (several are trilingual Rosetta stones for the language system)
    this.shopSign(86, -52, 's', ['MACCHINE DA SCRIVERE', 'Schreibmaschinen · Pisalni stroji'], PAL.navy, PAL.cream, 'typewriter');
    this.shopSign(40, -42, 'n', ['CAPPELLI', 'Hüte · Klobuki'], PAL.vermilion, PAL.cream, 'hats');
    this.shopSign(86, -92, 'n', ['K.K. TABAK-TRAFIK', 'Tabacchi · Tobak'], PAL.ink, PAL.yellow, 'tabak');
    this.shopSign(45, 62, 's', ['PANE', 'Brot · Kruh'], PAL.brown, PAL.cream, 'bread', 3.4);
    this.shopSign(-32, -40, 's', ['CAFFÈ DEGLI SPECCHI', 'Kaffeehaus'], PAL.darkBrown, PAL.gold, null, 7);
    this.shopSign(-72, -40, 's', ['I.R. LUOGOTENENZA', 'K.K. Statthalterei · C.kr. Namestništvo'], PAL.stone, PAL.ink, 'gov', 8);
    this.shopSign(-72, 40, 'n', ['LLOYD AUSTRIACO', 'Österreichischer Lloyd'], PAL.navy, PAL.gold, null, 8);
    this.shopSign(130, -52, 's', ['SARTORIA', 'Schneiderei · Krojač'], PAL.green, PAL.cream, 'tailor');
    this.shopSign(40, -4, 's', ['FARMACIA', 'Apotheke · Lekarna'], PAL.cream, PAL.green, 'pharm');
    this.shopSign(-12, -80, 'w', ['SCUOLA BERLITZ', 'English · Deutsch · Français'], PAL.cream, PAL.vermilion, null, 6);
    this.shopSign(-72, -100, 's', ['TEATRO', 'Oggi: riposo per bora'], PAL.vermilion, PAL.cream, null, 6);
    this.shopSign(128, -42, 'n', ['OROLOGI', 'Uhren · Ure'], PAL.ink, PAL.gold, null, 4);
    // awnings along the Corso and by the canal market
    for (const [x, z, f, c] of [[30, -42, 'n', PAL.vermilion], [50, -42, 'n', PAL.green], [78, -52, 's', PAL.vermilion], [96, -52, 's', PAL.teal], [120, -42, 'n', PAL.ochre], [140, -52, 's', PAL.vermilion], [-32, -40, 's', PAL.green], [-27, -100, 's', PAL.vermilion], [-62, -100, 's', PAL.ochre]]) this.awning(x, z, f, c);
    // lamps
    for (const [x, z] of [[-90, -34], [-90, 34], [-60, -36], [-60, 36], [-22, -36], [-22, 36], [0, -47], [40, -52.6], [100, -41.4], [140, -52.6], [-48, -102], [-16, -104], [-16, -134], [60, -93], [108, -99], [150, -99], [12, 42], [60, 42], [33, 89], [58, 64.5], [10, 64.5], [-100, -60], [-100, 0 - 30], [-100, 30], [-100, 90]]) this.lamp(x, z);
    // advertising columns
    this.column(-4, -60, ['hat', 'lloyd', 'kaiser']); this.column(66, -47, ['berlitz', 'amaro', 'volta']); this.column(-56, -104, ['lloyd', 'hat', 'amaro']); this.column(108, -96, ['volta', 'berlitz', 'kaiser']);
    // posters on old-town walls
    for (const [x, z, face, k] of [[20, 62.08, 's', 'berlitz'], [62, 86.08, 's', 'amaro'], [8.08, 76, 'e', 'kaiser'], [80, 44 - 0.08, 'n', 'hat'], [72.08, 100, 'e', 'volta']]) {
      const g = new THREE.PlaneGeometry(1.3, 1.95); if (face === 'n') g.rotateY(Math.PI); if (face === 'e') g.rotateY(Math.PI / 2); g.translate(x, groundY(x, z) + 2.1, z); this.add(mat('#ffffff', { map: TX.poster(k) }), g);
    }
    // bare plane trees on the Acquedotto side and round the church
    for (let x = 52; x <= 156; x += 13) { if (Math.abs(x - 108) < 5) continue; this.tree(x, -93.2, r); }
    for (const [x, z] of [[-17, -136], [-17, -102.5], [-2, -100]]) this.tree(x, z, r);
    // ropes: the Corso, the piazza crossing, the Riva
    this.rope(-8, -42.8, 14, -42.8); this.rope(22, -51.3, 60, -51.3); this.rope(72, -42.8, 102, -42.8); this.rope(114, -51.3, 156, -51.3);
    this.rope(-94, -38, -94, 38); this.rope(-20, -38.6, -50, -38.6); this.rope(50, -99.2, 102, -99.2);
    // laundry across the alleys of the Città Vecchia
    for (const [x0, z0, x1, z1] of [[13, 63, 13, 66.5], [35, 62.5, 35, 66.8], [59, 62.5, 59, 66.8], [28.5, 86.5, 28.5, 90.5], [52, 86.5, 52, 90.5], [8.5, 70, 8.5 + 0.01, 84], [30, 117, 30, 120.5], [76.5, 95, 80.5, 95], [80.5, 108, 76.5, 108], [12.5, 100, 16.5, 100], [55, 75, 50.2, 75]]) this.laundry(x0, z0, x1, z1, groundY(x0, z0) + 6.2 + r() * 2, r);
    // market stalls by the Ponte Rosso
    for (const [x, z, c] of [[-60, -131.5, PAL.vermilion], [-66, -131.5, PAL.ochre], [-38, -131.5, PAL.green]]) {
      this.box(this.M.wood, x, 0.5, z, 3, 1.0, 1.5); this.collider(x - 1.5, x + 1.5, z - 0.75, z + 0.75, 1.2);
      for (const dx of [-1.4, 1.4]) for (const dz of [-0.7, 0.7]) this.cyl(this.M.wood, x + dx, 1.4, z + dz, 0.05, 0.05, 2.8, 4);
      const am = flutter(mat('#ffffff', { map: TX.stripes(c, PAL.cream), nocache: true, side: THREE.DoubleSide }), 0.1, 9, 0);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2, 8, 3), am); m.rotation.x = -Math.PI / 2; m.position.set(x, 2.85, z); m.layers.set(1); this.group.add(m);
      for (let i = 0; i < 6; i++) { const g = new THREE.SphereGeometry(0.16, 6, 5); g.translate(x - 1 + (i % 3) * 0.5 + r() * 0.2, 1.12, z - 0.3 + Math.floor(i / 3) * 0.4); this.add(i % 2 ? mat('#e8872e') : this.M.yellow, g); }
    }
    // police sentry box on the piazza, striped in the imperial colours
    { const x = -74, z = 16; const sm = mat('#ffffff', { map: TX.stripes(PAL.black, PAL.yellow, 8) }); this.box(sm, x, 1.4, z, 1.4, 2.8, 1.4); const top = new THREE.ConeGeometry(1.15, 0.9, 4); top.rotateY(Math.PI / 4); top.translate(x, 3.25, z); this.add(this.M.ink, top); this.collider(x - 0.7, x + 0.7, z - 0.7, z + 0.7, 3); }
    // benches
    for (const [x, z] of [[-30, 20], [-30, -20], [-10, -120], [28, -64], [44, 112]]) { const gy = groundY(x, z); this.box(this.M.green, x, gy + 0.45, z, 2.2, 0.1, 0.6); this.box(this.M.ink, x - 0.9, gy + 0.22, z, 0.1, 0.45, 0.5); this.box(this.M.ink, x + 0.9, gy + 0.22, z, 0.1, 0.45, 0.5); this.collider(x - 1.1, x + 1.1, z - 0.3, z + 0.3, 0.6); }
    // steps up into the old town at the square
    for (let i = 0; i < 4; i++) this.box(this.M.stone, 42, groundY(42, 117 + i * 0.5) + 0.05, 117 + i * 0.5, 10, 0.2, 0.5);
  }
  buildSkyline() {
    // San Giusto on its hill behind the old town: cathedral tower and castle as flat poster shapes
    const M = this.M, hm = mat('#b5a58a'), gm = mat('#8f9d7c');
    const hill = new THREE.SphereGeometry(90, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2); hill.scale(1.5, 0.34, 0.9); hill.translate(70, 8, 235); this.add(gm, hill);
    this.box(hm, 40, 40, 215, 18, 12, 14); this.box(hm, 31, 47, 215, 8, 24, 8); const cone = new THREE.ConeGeometry(6, 5, 4); cone.rotateY(Math.PI / 4); cone.translate(31, 61.5, 215); this.add(M.roof, cone);
    this.box(hm, 90, 39, 220, 44, 9, 16); for (let i = 0; i < 8; i++) this.box(hm, 70 + i * 5.6, 44.5, 212.2, 2.6, 2, 0.8);
    this.cyl(hm, 112, 41, 216, 7, 7, 13, 10);
    // Karst plateau behind the city to the east and north, where the wind comes from
    const karst = mat('#a9b59a');
    const k2 = new THREE.SphereGeometry(100, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2); k2.scale(1.0, 0.55, 5.2); k2.translate(360, 0, -40); this.add(karst, k2);
    const k3 = new THREE.SphereGeometry(100, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2); k3.scale(5.0, 0.5, 1.0); k3.translate(120, 0, -330); this.add(karst, k3);
    const k4 = new THREE.SphereGeometry(100, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2); k4.scale(2.2, 0.3, 1.0); k4.translate(-260, 0, -420); this.add(karst, k4);
    for (const m of [gm, hm, karst]) m.userData.noShadow = true;
  }

  // ---- queries ----------------------------------------------------------------------------------------------
  buildGrids() {
    // spatial hash for colliders
    this.hash = new Map(); const C = 16;
    this.colliders.forEach((c) => { for (let i = Math.floor(c.x0 / C); i <= Math.floor(c.x1 / C); i++) for (let j = Math.floor(c.z0 / C); j <= Math.floor(c.z1 / C); j++) { if (i < -20 || i > 14 || j < -20 || j > 14) continue; const k = i * 1000 + j; let a = this.hash.get(k); if (!a) this.hash.set(k, (a = [])); a.push(c); } });
    // walk grid (2 m)
    const B = BOUNDS, S = 2; this.gw = Math.ceil((B.x1 - B.x0) / S); this.gh = Math.ceil((B.z1 - B.z0) / S); this.walk = new Uint8Array(this.gw * this.gh);
    for (let j = 0; j < this.gh; j++) for (let i = 0; i < this.gw; i++) { const x = B.x0 + (i + 0.5) * S, z = B.z0 + (j + 0.5) * S; this.walk[j * this.gw + i] = this.blocked(x, z, 0.75) ? 0 : 1; }
    // wind exposure grid (4 m): how far upwind is the nearest tall thing?
    const E = 4; this.ew = Math.ceil((B.x1 - B.x0) / E) + 1; this.eh = Math.ceil((B.z1 - B.z0) / E) + 1; this.expo = new Float32Array(this.ew * this.eh);
    for (let j = 0; j < this.eh; j++) for (let i = 0; i < this.ew; i++) {
      const x = B.x0 + i * E, z = B.z0 + j * E; let d = 64;
      for (let s = 2; s <= 64; s += 2) { if (this.blocked(x - WIND_DIR.x * s, z - WIND_DIR.z * s, 0, true)) { d = s; break; } }
      let e = 0.12 + 0.88 * smooth(5, 46, d);
      if (x < -14 && x > -98 && Math.abs(z) < 42) e = Math.max(e, 0.9); // Piazza Grande: the wind comes over the roofs
      if (x < -96) e = Math.max(e, 1.05); if (x < SEA_X) e = 1.3; // Riva and Molo
      if (z > 60 && x > -14) e = Math.min(e, 0.42); // old town alleys
      const cz = this.cafeZone; if (x > cz.x0 && x < cz.x1 && z < cz.z1 - 2 && z > cz.z0) e = 0.05;
      this.expo[j * this.ew + i] = e;
    }
  }
  near(x, z) { return this.hash.get(Math.floor(x / 16) * 1000 + Math.floor(z / 16)) || []; }
  blocked(x, z, r = 0, solidOnly = false) {
    for (const c of this.near(x, z)) { if (solidOnly && (c.kind !== 'solid' || c.h < 6)) continue; if (x > c.x0 - r && x < c.x1 + r && z > c.z0 - r && z < c.z1 + r) return true; }
    return x < BOUNDS.x0 || x > BOUNDS.x1 || z < BOUNDS.z0 || z > BOUNDS.z1;
  }
  isWater(x, z) { for (const c of this.near(x, z)) if (c.kind === 'water' && x > c.x0 && x < c.x1 && z > c.z0 && z < c.z1) return true; return x < -300; }
  /** Push a circle out of colliders. Mutates p {x,z}. solidOnly for flying things (water does not stop them). */
  resolve(p, r, solidOnly = false, y = 0) {
    let hit = false;
    for (let it = 0; it < 2; it++) for (const c of this.near(p.x, p.z)) {
      if (solidOnly && c.kind !== 'solid') continue;
      if (y > c.h) continue;
      const nx = clamp(p.x, c.x0, c.x1), nz = clamp(p.z, c.z0, c.z1); let dx = p.x - nx, dz = p.z - nz; const d2 = dx * dx + dz * dz;
      if (d2 >= r * r) continue; hit = true;
      if (d2 > 1e-8) { const d = Math.sqrt(d2); p.x = nx + (dx / d) * r; p.z = nz + (dz / d) * r; }
      else { // centre inside: push out through nearest face
        const l = p.x - c.x0, rr = c.x1 - p.x, t = p.z - c.z0, b = c.z1 - p.z, m = Math.min(l, rr, t, b);
        if (m === l) p.x = c.x0 - r; else if (m === rr) p.x = c.x1 + r; else if (m === t) p.z = c.z0 - r; else p.z = c.z1 + r;
      }
    }
    p.x = clamp(p.x, BOUNDS.x0 + 1, BOUNDS.x1 - 1); p.z = clamp(p.z, BOUNDS.z0 + 1, BOUNDS.z1 - 1);
    return hit;
  }
  exposure(x, z) {
    const B = BOUNDS, fx = clamp((x - B.x0) / 4, 0, this.ew - 1.001), fz = clamp((z - B.z0) / 4, 0, this.eh - 1.001), i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, e = this.expo, w = this.ew;
    return lerp(lerp(e[j * w + i], e[j * w + i + 1], u), lerp(e[(j + 1) * w + i], e[(j + 1) * w + i + 1], u), v);
  }
  /** Distance from a point to the nearest rope, for hauling along in the wind. */
  ropeDist(x, z) {
    let best = 99;
    for (const s of this.ropes) { const dx = s.x1 - s.x0, dz = s.z1 - s.z0, t = clamp(((x - s.x0) * dx + (z - s.z0) * dz) / (dx * dx + dz * dz)); const d = Math.hypot(x - (s.x0 + dx * t), z - (s.z0 + dz * t)); if (d < best) best = d; }
    return best;
  }
  /** Is the straight line between two points free of camera-blocking colliders? Returns fraction reachable 0..1. */
  sight(ax, az, bx, bz, y = 2) {
    const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 0.5);
    for (let i = 1; i <= n; i++) { const t = i / n, x = lerp(ax, bx, t), z = lerp(az, bz, t); for (const c of this.near(x, z)) if (c.kind === 'solid' && c.h > y && x > c.x0 - 0.25 && x < c.x1 + 0.25 && z > c.z0 - 0.25 && z < c.z1 + 0.25) return (i - 1) / n; }
    return 1;
  }
  cell(x, z) { return [clamp(Math.floor((x - BOUNDS.x0) / 2), 0, this.gw - 1), clamp(Math.floor((z - BOUNDS.z0) / 2), 0, this.gh - 1)]; }
  freeCell(i, j) { if (this.walk[j * this.gw + i]) return [i, j]; for (let r = 1; r < 8; r++) for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) { const a = i + di, b = j + dj; if (a >= 0 && b >= 0 && a < this.gw && b < this.gh && this.walk[b * this.gw + a]) return [a, b]; } return [i, j]; }
  lineFree(ax, az, bx, bz) { const n = Math.ceil(Math.hypot(bx - ax, bz - az) / 1.0); for (let i = 0; i <= n; i++) { const t = i / n; const [ci, cj] = this.cell(lerp(ax, bx, t), lerp(az, bz, t)); if (!this.walk[cj * this.gw + ci]) return false; } return true; }
  /** A* over the walk grid; returns smoothed waypoints [{x,z}...] ending at the goal. */
  path(ax, az, bx, bz) {
    const W = this.gw, H = this.gh; let [si, sj] = this.freeCell(...this.cell(ax, az)); let [gi, gj] = this.freeCell(...this.cell(bx, bz));
    const N = W * H, g = new Float32Array(N).fill(1e9), from = new Int32Array(N).fill(-1), closed = new Uint8Array(N);
    const heap = []; const push = (n, f) => { heap.push([f, n]); let i = heap.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
    const pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { const a = i * 2 + 1, b = a + 1; let m = i; if (a < heap.length && heap[a][0] < heap[m][0]) m = a; if (b < heap.length && heap[b][0] < heap[m][0]) m = b; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return t; };
    const hh = (i, j) => { const dx = Math.abs(i - gi), dz = Math.abs(j - gj); return Math.max(dx, dz) + 0.414 * Math.min(dx, dz); };
    const s = sj * W + si, goal = gj * W + gi; g[s] = 0; push(s, hh(si, sj));
    let found = false, guard = 0;
    while (heap.length && guard++ < 60000) {
      const [, n] = pop(); if (closed[n]) continue; closed[n] = 1; if (n === goal) { found = true; break; }
      const i = n % W, j = (n / W) | 0;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        if (!di && !dj) continue; const a = i + di, b = j + dj; if (a < 0 || b < 0 || a >= W || b >= H) continue; const m = b * W + a; if (!this.walk[m] || closed[m]) continue;
        if (di && dj && (!this.walk[j * W + a] || !this.walk[b * W + i])) continue;
        const c = g[n] + (di && dj ? 1.414 : 1); if (c < g[m]) { g[m] = c; from[m] = n; push(m, c + hh(a, b)); }
      }
    }
    if (!found) return [{ x: bx, z: bz }];
    const cells = []; for (let n = goal; n !== -1; n = from[n]) cells.push(n); cells.reverse();
    const pts = cells.map((n) => ({ x: BOUNDS.x0 + ((n % W) + 0.5) * 2, z: BOUNDS.z0 + (((n / W) | 0) + 0.5) * 2 }));
    pts[0] = { x: ax, z: az }; pts.push({ x: bx, z: bz });
    const out = []; let i = 0;
    while (i < pts.length - 1) { let k = Math.min(pts.length - 1, i + 40); while (k > i + 1 && !this.lineFree(pts[i].x, pts[i].z, pts[k].x, pts[k].z)) k--; out.push(pts[k]); i = k; }
    return out;
  }
  update(t, dt, wind) { for (const d of this.dyn) d.update(t, dt, wind); }
}
