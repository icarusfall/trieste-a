// The wayfinder. Off until asked for: one key lays a trail of yellow handbills along the walkable route to whoever or
// whatever matters next, and pins a label over them. It puts itself away when Neda arrives.
import * as THREE from 'three';
import { mat } from './render.js';
import { groundY } from './city.js';
import { handbill } from './textures.js';
import { wayTarget } from './story.js';
import { clamp, esc } from './util.js';

const N = 26, GAP = 2.1; // sheets on the ground, metres between them
export class Way {
  constructor(G) {
    this.G = G; this.on = false; this.t = 0; this.repath = 0; this.pts = []; this.target = null;
    const g = new THREE.PlaneGeometry(0.62, 0.86); g.rotateX(-Math.PI / 2); g.rotateY(Math.PI); // arrow toward +z, the way yaw is measured
    this.m = new THREE.InstancedMesh(g, mat('#ffffff', { map: handbill(), nocache: true, side: THREE.DoubleSide }), N);
    this.m.count = 0; this.m.frustumCulled = false; this.m.layers.set(1); this.m.receiveShadow = true; G.R.scene.add(this.m); this.o = new THREE.Object3D(); this.v = new THREE.Vector3();
  }
  toggle() { if (this.on) { this.off(); return; } this.on = true; this.t = 0; this.repath = 0; this.G.audio.sfx('paper'); this.update(0); }
  off() { if (!this.on) return; this.on = false; this.m.count = 0; this.target = null; this.G.ui.way(null); }
  update(dt) {
    if (!this.on) { this.G.ui.way(null); return; } const G = this.G, p = G.player; this.t += dt; this.repath -= dt;
    const T = wayTarget(G); if (!T) { this.off(); return; }
    const d = Math.hypot(T.x - p.x, T.z - p.z);
    if (this.target && T.id === this.target.id && d < (T.near || 3.2)) { this.off(); return; } // arrived: out of the way
    if (this.repath <= 0 || !this.target || this.target.id !== T.id) { this.repath = 0.8; this.route(p, T); }
    this.target = T; this.lay(); this.pin(T, d);
  }
  /** Points every GAP metres along the walking route, starting just ahead of Neda. */
  route(p, T) {
    const w = [{ x: p.x, z: p.z }, ...this.G.city.path(p.x, p.z, T.x, T.z)], out = []; let next = 1.7, run = 0;
    for (let i = 1; i < w.length; i++) {
      const a = w[i - 1], b = w[i], l = Math.hypot(b.x - a.x, b.z - a.z); if (l < 1e-4) continue;
      while (next <= run + l) { const k = (next - run) / l; const q = { x: a.x + (b.x - a.x) * k, z: a.z + (b.z - a.z) * k, a: Math.atan2(b.x - a.x, b.z - a.z) }; this.G.city.resolve(q, 0.4, true); out.push(q); next += GAP; }
      run += l;
    }
    this.pts = out; this.len = run;
  }
  lay() {
    const n = Math.min(N, this.pts.length); this.m.count = n;
    for (let i = 0; i < n; i++) {
      const q = this.pts[i], o = this.o, y = groundY(q.x, q.z), s = Math.sin(q.a), c = Math.cos(q.a), wave = Math.max(0, Math.sin(this.t * 5 - i * 0.55)), k = clamp(this.t * 14 - i) * (1 - 0.35 * (i / N));
      const up = groundY(q.x + s * 0.4, q.z + c * 0.4) - groundY(q.x - s * 0.4, q.z - c * 0.4);
      o.position.set(q.x, y + 0.09 + wave * 0.05, q.z); o.rotation.set(-Math.atan2(up, 0.8) - wave * 0.07, q.a, 0, 'YXZ'); o.scale.setScalar(Math.max(0.001, k)); o.updateMatrix(); this.m.setMatrixAt(i, o.matrix);
    }
    this.m.instanceMatrix.needsUpdate = true;
  }
  /** The label: over the target when it is in view, at the edge of the picture pointing round to it when it is not. */
  pin(T, d) {
    const C = this.G.R.camera, v = this.v.set(T.x, groundY(T.x, T.z) + (T.h || 2.5), T.z); C.updateMatrixWorld(); v.applyMatrix4(C.matrixWorldInverse); const behind = v.z > -0.1;
    const f = 1 / Math.tan((C.fov * Math.PI) / 360); let x = (v.x * f) / C.aspect / Math.max(0.1, Math.abs(v.z)), y = (v.y * f) / Math.max(0.1, Math.abs(v.z)); if (behind) { x = Math.sign(v.x || 1) * 9; y = -0.2; }
    const cx = clamp(x, -0.68, 0.68), cy = clamp(y, -0.45, 0.6), off = Math.abs(cx - x) > 0.001;
    this.G.ui.way({ x: (cx * 0.5 + 0.5) * 100, y: (0.5 - cy * 0.5) * 100, dir: off ? (x < 0 ? 'l' : 'r') : 'd', html: `<b>${esc(T.name)}</b><span>${esc(T.look)}</span><em>${Math.max(1, Math.round(Math.max(d, this.len || 0)))} paces</em>` });
  }
}
