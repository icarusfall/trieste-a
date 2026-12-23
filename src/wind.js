// The bora: a gusting wind field shaped by the streets, and everything loose that it carries.
import * as THREE from 'three';
import { WIND_DIR, groundY, BOUNDS } from './city.js';
import { mat, PAL, U } from './render.js';
import * as TX from './textures.js';
import { clamp, lerp, mulberry32 } from './util.js';

export const LEVELS = [0.45, 0.5, 0.7, 1.0, 0.6]; // by act (index 4: endings)

export class Wind {
  constructor(city, scene, seed = 7) {
    this.city = city; this.scene = scene; this.rng = mulberry32(seed);
    this.level = LEVELS[1]; this.gust = 0; this.phase = 'calm'; this.timer = 6; this.t = 0; this.strength = 0.3; this.warn = 0;
    this.dir = { x: WIND_DIR.x, z: WIND_DIR.z };
    this.loose = [];
    this.buildStreaks();
  }
  setAct(act) { this.level = LEVELS[act] ?? 0.6; }
  /** Force a gust now (scripted beats). */
  blast(dur = 3) { this.phase = 'warn'; this.timer = 1.2; this.nextPeak = dur; }
  update(dt) {
    this.t += dt; this.timer -= dt;
    if (this.timer <= 0) {
      if (this.phase === 'calm') { this.phase = 'warn'; this.timer = 1.4; }
      else if (this.phase === 'warn') { this.phase = 'peak'; this.timer = this.nextPeak || 2.2 + this.rng() * 1.6; this.nextPeak = 0; }
      else if (this.phase === 'peak') { this.phase = 'fade'; this.timer = 1.6; }
      else { this.phase = 'calm'; this.timer = (7 + this.rng() * 8) * (1.25 - this.level * 0.45); }
    }
    const target = this.phase === 'peak' ? 1 : this.phase === 'warn' ? 0.3 : 0;
    this.gust += (target - this.gust) * Math.min(1, dt * (this.phase === 'peak' ? 5 : 2.2));
    this.warn = this.phase === 'warn' ? 1 : 0;
    this.strength = this.level * (0.52 + 0.78 * this.gust) + Math.sin(this.t * 0.7) * 0.03;
    const a = Math.sin(this.t * 0.23) * 0.14 + Math.sin(this.t * 0.61) * 0.06;
    this.dir.x = WIND_DIR.x * Math.cos(a) - WIND_DIR.z * Math.sin(a); this.dir.z = WIND_DIR.x * Math.sin(a) + WIND_DIR.z * Math.cos(a);
    U.wind.value = this.strength;
  }
  at(x, z) { return this.strength * this.city.exposure(x, z); }

  // ---- loose objects --------------------------------------------------------------------------------------
  /** kind: hat | page | news | ticket | roll | heavy. Returns the object. */
  spawn(kind, mesh, x, y, z, o = {}) {
    const L = { kind, mesh, x, y, z, vx: o.vx || 0, vy: o.vy || 0, vz: o.vz || 0, spin: 0, alive: true, age: 0, stuck: 0, ...o };
    L.drag = o.drag ?? { hat: 1.1, page: 2.6, news: 2.4, ticket: 2.6, roll: 0.25, heavy: 0 }[kind];
    L.r = o.r ?? { hat: 0.28, page: 0.2, news: 0.25, ticket: 0.15, roll: 0.1, heavy: 0.35 }[kind];
    mesh.position.set(x, y, z); this.scene.add(mesh); this.loose.push(L); return L;
  }
  remove(L) { L.alive = false; this.scene.remove(L.mesh); const i = this.loose.indexOf(L); if (i >= 0) this.loose.splice(i, 1); }
  page(x, y, z, kind = 'page', o = {}) {
    if (!this.paperMats) this.paperMats = { page: mat('#fff', { map: TX.paperTex('page'), side: THREE.DoubleSide }), news: mat('#fff', { map: TX.paperTex('news'), side: THREE.DoubleSide }), ticket: mat('#fff', { map: TX.paperTex('ticket'), side: THREE.DoubleSide }) };
    const s = kind === 'news' ? 0.5 : kind === 'ticket' ? 0.24 : 0.36;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s * 1.36), this.paperMats[kind]); m.castShadow = true; m.layers.set(1);
    return this.spawn(kind, m, x, y, z, { vx: this.dir.x * 3 + (this.rng() - 0.5) * 2, vy: 2 + this.rng() * 2, vz: this.dir.z * 3 + (this.rng() - 0.5) * 2, ...o });
  }
  updateLoose(dt, player, onEvent) {
    const city = this.city;
    for (let i = this.loose.length - 1; i >= 0; i--) {
      const L = this.loose[i]; L.age += dt;
      const m = this.at(L.x, L.z), wx = this.dir.x * m * 9, wz = this.dir.z * m * 9;
      const gy = city.isWater(L.x, L.z) ? -1.35 : groundY(L.x, L.z);
      if (L.kind === 'heavy') {
        // a typewriter does not fly; in the worst gusts on open paving it skates
        if (!L.held) {
          if (m > 0.98 && !city.isWater(L.x, L.z)) { L.vx = lerp(L.vx, this.dir.x * (m - 0.9) * 5, dt * 2); L.vz = lerp(L.vz, this.dir.z * (m - 0.9) * 5, dt * 2); if (!L.skate) { L.skate = true; onEvent('skate', L); } }
          else { L.vx *= Math.exp(-dt * 6); L.vz *= Math.exp(-dt * 6); L.skate = false; }
          L.x += L.vx * dt; L.z += L.vz * dt; const p = { x: L.x, z: L.z }; city.resolve(p, 0.4, false, 0.2); L.x = p.x; L.z = p.z;
          L.y = lerp(L.y, groundY(L.x, L.z), Math.min(1, dt * 12)); L.mesh.position.set(L.x, L.y, L.z);
          L.gustT = (L.gustT || 0) + (m > 0.85 ? dt : -dt * 0.5); if (L.gustT < 0) L.gustT = 0; if (L.gustT > 2.2) { L.gustT = 0; onEvent('exposed', L); }
        }
        continue;
      }
      if (L.stuck > 0) { // plastered against something
        L.stuck -= dt; L.mesh.rotation.z = Math.sin(L.age * 30) * 0.05 * m; if (m < 0.2) L.stuck -= dt * 2;
      } else {
        const light = L.kind !== 'hat' && L.kind !== 'roll';
        L.vx += (wx - L.vx) * L.drag * dt; L.vz += (wz - L.vz) * L.drag * dt;
        const air = L.y > gy + 0.06;
        if (light) { L.vy += (-3.2 + m * (5.5 + Math.sin(L.age * 5 + i) * 6)) * dt; L.vx += Math.sin(L.age * 3.1 + i) * m * 5 * dt * -this.dir.z; L.vz += Math.sin(L.age * 3.1 + i) * m * 5 * dt * this.dir.x; L.vy = clamp(L.vy, -3, 4); }
        else { L.vy -= 12 * dt; if (!air && m > 0.5 && this.rng() < dt * 1.5) L.vy = 2 + this.rng() * 2.5; }
        L.x += L.vx * dt; L.y += L.vy * dt; L.z += L.vz * dt;
        if (L.y < gy + 0.03) { L.y = gy + 0.03; if (L.vy < 0) L.vy *= -0.25; const f = Math.exp(-dt * (light ? 3.2 : L.kind === 'roll' ? 2.5 : 0.9)); if (m < 0.3) { L.vx *= f; L.vz *= f; } }
        if (L.y > 9) { L.y = 9; L.vy = Math.min(0, L.vy); }
        const p = { x: L.x, z: L.z };
        if (city.resolve(p, L.r, true, L.y)) { L.x = p.x; L.z = p.z; if (light && this.rng() < 0.6) { L.stuck = 2 + this.rng() * 4; L.vx = L.vz = L.vy = 0; } else { L.vx *= -0.3; L.vz *= -0.3; } }
        const sp = Math.hypot(L.vx, L.vz);
        if (L.kind === 'hat') { L.spin += sp * dt * 2.2; L.mesh.rotation.set(air ? L.spin * 0.6 : Math.PI / 2, 0, L.spin, 'YXZ'); L.mesh.rotation.y = Math.atan2(L.vx, L.vz); L.mesh.position.set(L.x, L.y + (air ? 0 : 0.26), L.z); }
        else if (L.kind === 'roll') { L.mesh.rotation.x += sp * dt * 6; L.mesh.position.set(L.x, L.y + 0.08, L.z); }
        else { L.mesh.rotation.x += (2 + sp) * dt * (air ? 2.2 : 0.2); L.mesh.rotation.y += sp * dt * 0.9; if (!air && sp < 0.4) L.mesh.rotation.x = lerp(L.mesh.rotation.x, -Math.PI / 2, dt * 6); L.mesh.position.set(L.x, L.y + 0.02, L.z); }
      }
      if (L.stuck > 0) L.mesh.position.set(L.x, L.y, L.z);
      // lost at sea / out of town
      if (city.isWater(L.x, L.z) && L.y < 0.2) { if (!L.wet) { L.wet = L.age; onEvent('splash', L); } if (L.kind !== 'hat' || L.age - L.wet > 14) { onEvent('lost', L); this.remove(L); continue; } }
      if (L.x < BOUNDS.x0 - 30 || L.x > BOUNDS.x1 || L.z < BOUNDS.z0 || L.z > BOUNDS.z1 || L.age > (L.ttl || 240)) { onEvent('lost', L); this.remove(L); continue; }
      // caught by the player
      if (player && L.age > (L.nograb ?? 0.5) && !L.wet) { const d = Math.hypot(L.x - player.x, L.z - player.z); if (d < 1.15 && L.y - player.y < 2.6) { if (onEvent('catch', L) !== false) { this.remove(L); continue; } } }
    }
  }

  // ---- visible wind: comic-strip speed lines ---------------------------------------------------------------
  buildStreaks() {
    const N = this.N = 150; const g = new THREE.PlaneGeometry(1, 1);
    const m = new THREE.MeshBasicMaterial({ color: 0xfffaf0, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide, fog: false });
    this.streaks = new THREE.InstancedMesh(g, m, N); this.streaks.frustumCulled = false; this.streaks.layers.set(1); this.streaks.renderOrder = 5;
    this.sp = []; for (let i = 0; i < N; i++) this.sp.push({ x: 0, y: -99, z: 0, life: 0, max: 1, len: 1, h: 0 });
    this.scene.add(this.streaks);
    this._m = new THREE.Matrix4(); this._x = new THREE.Vector3(); this._y = new THREE.Vector3(); this._z = new THREE.Vector3(); this._p = new THREE.Vector3();
    // leaves and grit
    const lg = new THREE.PlaneGeometry(0.12, 0.08); const lm = new THREE.MeshBasicMaterial({ color: 0x8a5a2a, side: THREE.DoubleSide, fog: false });
    this.leaves = new THREE.InstancedMesh(lg, lm, 60); this.leaves.frustumCulled = false; this.leaves.layers.set(1); this.scene.add(this.leaves);
    this.lp = []; for (let i = 0; i < 60; i++) this.lp.push({ x: 0, y: -99, z: 0, life: 0, a: 0 });
  }
  updateStreaks(dt, cam, focus) {
    const M = this._m, X = this._x, Yv = this._y, Z = this._z, P = this._p; const r = this.rng;
    for (let i = 0; i < this.N; i++) {
      const s = this.sp[i]; s.life -= dt;
      if (s.life <= 0) { const a = Math.random() * 6.283, d = 4 + Math.random() * 34; s.x = focus.x + Math.cos(a) * d - this.dir.x * 6; s.z = focus.z + Math.sin(a) * d - this.dir.z * 6; s.h = 0.3 + Math.random() * Math.random() * 7; s.max = s.life = 0.5 + Math.random() * 0.9; s.len = 1.5 + Math.random() * 4; s.ph = Math.random() * 6; }
      const m = this.at(s.x, s.z); const v = m * 26;
      s.x += this.dir.x * v * dt; s.z += this.dir.z * v * dt;
      const y = groundY(s.x, s.z) + s.h + Math.sin(s.ph + s.life * 6) * 0.25;
      const k = Math.sin((s.life / s.max) * Math.PI) * clamp((m - 0.16) * 2.4);
      X.set(this.dir.x, Math.cos(s.ph + s.life * 6) * 0.06, this.dir.z).normalize(); P.set(s.x, y, s.z); Z.subVectors(cam.position, P).normalize(); Yv.crossVectors(Z, X).normalize(); Z.crossVectors(X, Yv);
      const kc = k * clamp((cam.position.distanceTo(P) - 7) / 10); // never a white bar across the lens
      const len = s.len * (0.4 + m * 1.6) * kc, th = 0.035 * kc * (1 + m);
      M.makeBasis(X.multiplyScalar(Math.max(len, 0.001)), Yv.multiplyScalar(Math.max(th, 0.0001)), Z); M.setPosition(P); this.streaks.setMatrixAt(i, M);
    }
    this.streaks.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < 60; i++) {
      const l = this.lp[i]; l.life -= dt;
      if (l.life <= 0) { const a = Math.random() * 6.283, d = 3 + Math.random() * 26; l.x = focus.x + Math.cos(a) * d - this.dir.x * 8; l.z = focus.z + Math.sin(a) * d - this.dir.z * 8; l.y = Math.random() * 2.5; l.life = 1.5 + Math.random() * 2; l.a = Math.random() * 6; }
      const m = this.at(l.x, l.z), v = m * 11; l.x += this.dir.x * v * dt; l.z += this.dir.z * v * dt; l.a += dt * (3 + v * 2); l.y += (Math.sin(l.a * 0.7) * m * 2.5 - 0.6) * dt; const gy = groundY(l.x, l.z); if (l.y < 0.03) l.y = 0.03;
      M.makeRotationFromEuler(new THREE.Euler(l.a, l.a * 0.7, l.a * 1.3)); const sc = m > 0.12 ? 1 : 0.001; M.scale(P.set(sc, sc, sc)); M.setPosition(l.x, gy + l.y, l.z); this.leaves.setMatrixAt(i, M);
    }
    this.leaves.instanceMatrix.needsUpdate = true;
  }
  save() { return { level: this.level, gust: this.gust, phase: this.phase, timer: this.timer, t: this.t, rng: this.rng.getState() }; }
  load(s) { Object.assign(this, { level: s.level, gust: s.gust, phase: s.phase, timer: s.timer, t: s.t }); this.rng.setState(s.rng); }
}
