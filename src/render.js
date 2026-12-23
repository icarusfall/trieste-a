// Renderer, poster materials and the lithograph post-process (ink contours, crayon grain, misregistration).
import * as THREE from 'three';

export const PAL = {
  ink: '#1b1512', paper: '#efe3c6', cream: '#f4ecd6', yellow: '#e8b64c', paleYellow: '#f1d68c', ochre: '#cf8f3a',
  terracotta: '#b9562c', vermilion: '#d9382b', teal: '#1f6f78', deepTeal: '#134a57', sky: '#86bccb', violet: '#5b4b7a',
  green: '#3f6b4f', gold: '#c9a441', stone: '#ddd3bc', grey: '#a7a394', rose: '#d98b7a', sage: '#9fb59a', slate: '#6f8791',
  brown: '#6a4630', darkBrown: '#3d2a20', navy: '#27384f', white: '#f7f2e4', black: '#231c19', skin: '#e8b592', skinDark: '#c98f6a',
};

// A wall turned away from the sun is simply in shade: without this it argues with its own shadow map in diagonal stripes.
{ const k = 'lights_fragment_begin', a = 'directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap'; const s = THREE.ShaderChunk[k], n = s.indexOf(a), e = s.indexOf(': 1.0;', n) + 6; if (n > 0) THREE.ShaderChunk[k] = s.slice(0, e) + '\n if ( receiveShadow ) directLight.color *= smoothstep( 0.0, 0.08, dot( geometryNormal, directLight.direction ) );' + s.slice(e); }

export const U = { time: { value: 0 }, wind: { value: 0.5 }, windDir: { value: new THREE.Vector2(-0.96, 0.29) } };

let gradTex;
function gradient() {
  if (gradTex) return gradTex;
  const d = new Uint8Array([120, 120, 120, 255, 205, 205, 205, 255, 255, 255, 255, 255]);
  gradTex = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat);
  gradTex.minFilter = gradTex.magFilter = THREE.NearestFilter;
  gradTex.needsUpdate = true;
  return gradTex;
}
const cache = new Map();
/** Flat two/three-tone poster material. */
export function mat(color, o = {}) {
  const key = o.map || o.nocache ? null : color + JSON.stringify(o);
  if (key && cache.has(key)) return cache.get(key);
  const m = new THREE.MeshToonMaterial({
    color: new THREE.Color(color), gradientMap: gradient(), map: o.map || null, side: o.side ?? THREE.FrontSide,
    transparent: !!o.transparent, opacity: o.opacity ?? 1, alphaTest: o.alphaTest ?? 0,
  });
  if (o.emissive) { m.emissive = new THREE.Color(o.emissive); m.emissiveIntensity = o.emissiveIntensity ?? 1; }
  if (key) cache.set(key, m);
  if (o.emissiveMap) m.emissiveMap = o.emissiveMap;
  return m;
}
/** Turn a one-sided sign plane into a board with a rim, lettered on both faces and readable from both. */
export function board(g, thick = 0.12) {
  const P = g.attributes.position, N = g.attributes.normal, T = g.attributes.uv, I = g.index, pos = [], nor = [], uv = [];
  const n = [N.getX(0), N.getY(0), N.getZ(0)], tri = I ? [...I.array] : [...Array(P.count).keys()];
  const v = (i, back, nn, u, w) => { pos.push(P.getX(i) - n[0] * back, P.getY(i) - n[1] * back, P.getZ(i) - n[2] * back); nor.push(...nn); uv.push(u, w); };
  for (const i of tri) v(i, 0, n, T.getX(i), T.getY(i));
  const m = n.map((k) => -k); for (let k = 0; k < tri.length; k += 3) for (const i of [tri[k], tri[k + 2], tri[k + 1]]) v(i, thick, m, 1 - T.getX(i), T.getY(i));
  const at = (a, b) => { for (let i = 0; i < P.count; i++) if (Math.abs(T.getX(i) - a) < 1e-3 && Math.abs(T.getY(i) - b) < 1e-3) return i; return 0; };
  const c = [at(0, 0), at(1, 0), at(1, 1), at(0, 1)];
  for (let k = 0; k < 4; k++) { // the rim takes the ink of the painted border
    const a = c[k], b = c[(k + 1) % 4], e = [P.getX(b) - P.getX(a), P.getY(b) - P.getY(a), P.getZ(b) - P.getZ(a)], r = [e[1] * n[2] - e[2] * n[1], e[2] * n[0] - e[0] * n[2], e[0] * n[1] - e[1] * n[0]], l = Math.hypot(...r) || 1, o = r.map((q) => q / l);
    for (const [i, d] of [[a, 0], [a, thick], [b, thick], [a, 0], [b, thick], [b, 0]]) v(i, d, o, 0.004, 0.02);
  }
  const out = new THREE.BufferGeometry(); out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); out.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); return out;
}
/** Make a material flutter in the wind. mode 0: free edge at uv.x=1 (flags); 1: free edge at uv.y=0 (hanging cloth).
 *  Lettered cloth reads the right way round from behind too. */
export function flutter(m, amp = 0.35, freq = 7, mode = 0) {
  const read = !!m.map?.userData.board;
  m.onBeforeCompile = (sh) => {
    if (read) sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', 'diffuseColor *= texture2D(map, gl_FrontFacing ? vMapUv : vec2(1.0 - vMapUv.x, vMapUv.y));');
    sh.uniforms.uTime = U.time; sh.uniforms.uWind = U.wind; sh.uniforms.uAmp = { value: amp }; sh.uniforms.uFreq = { value: freq }; // values, not constants: all cloth shares one program
    sh.vertexShader = 'uniform float uTime, uWind, uAmp, uFreq;\n' + sh.vertexShader.replace('#include <begin_vertex>',
      `#include <begin_vertex>
       float fw = ${mode === 0 ? 'uv.x' : '(1.0-uv.y)'};
       float ph = position.x*1.7 + position.y*1.3 + position.z*1.1;
       transformed += normal * (sin(ph*2.0 - uTime*uFreq) + 0.5*sin(ph*4.3 - uTime*uFreq*1.7)) * uAmp * fw * (0.25 + uWind);`);
  };
  m.customProgramCacheKey = () => 'fl' + mode + (read ? 'r' : '');
  m.side = THREE.DoubleSide;
  return m;
}

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
    r.autoClear = true;
    this.scale = 1;
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(0xcfe0da, 140, 520);
    this.camera = new THREE.PerspectiveCamera(48, 16 / 9, 0.4, 900);
    this.camera.layers.enable(1);
    this.normalMat = new THREE.MeshNormalMaterial();
    this.rtColor = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: true });
    this.rtColor.depthTexture = new THREE.DepthTexture(4, 4); this.rtColor.depthTexture.type = THREE.UnsignedIntType;
    this.rtNormal = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: true });
    this.rtNormal.depthTexture = new THREE.DepthTexture(4, 4); this.rtNormal.depthTexture.type = THREE.UnsignedIntType;
    this.rtNormal.texture.minFilter = this.rtNormal.texture.magFilter = THREE.NearestFilter;
    this.post = new THREE.ShaderMaterial({
      depthTest: false, depthWrite: false,
      uniforms: {
        tColor: { value: this.rtColor.texture }, tDepth: { value: this.rtColor.depthTexture }, tNormal: { value: this.rtNormal.texture }, tDepthN: { value: this.rtNormal.depthTexture },
        uRes: { value: new THREE.Vector2(4, 4) }, uNear: { value: 0.4 }, uFar: { value: 900 }, uTime: U.time,
        uInk: { value: 0 }, uFade: { value: 1 }, uTint: { value: new THREE.Color(1, 1, 1) }, uGust: U.wind, uZoom: { value: 0 },
        uFocus: { value: new THREE.Vector2(0.5, 0.5) },
      },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: POST_FRAG,
    });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.post);
    this.quad.frustumCulled = false;
    this.postScene = new THREE.Scene(); this.postScene.add(this.quad);
    this.postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.info = { renderer: 'unknown' };
    try {
      const gl = r.getContext(); const ext = gl.getExtension('WEBGL_debug_renderer_info');
      this.info.renderer = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
    } catch { /* ignore */ }
    this.buildLights(); this.buildSky();
    addEventListener('resize', () => this.resize());
    this.resize();
  }
  buildLights() {
    this.hemi = new THREE.HemisphereLight(0xb9b4e6, 0x8f7fa8, 1.25);
    this.sun = new THREE.DirectionalLight(0xfff0cf, 2.6);
    this.sunDir = new THREE.Vector3(0.45, 0.72, 0.52).normalize();
    const s = this.sun.shadow; s.mapSize.set(2048, 2048);
    const c = s.camera; c.left = -70; c.right = 70; c.top = 70; c.bottom = -70; c.near = 1; c.far = 260;
    s.bias = -0.0008; s.normalBias = 0.07;
    this.sun.castShadow = true;
    this.scene.add(this.hemi, this.sun, this.sun.target);
  }
  buildSky() {
    const m = this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { uTime: U.time, uTop: { value: new THREE.Color('#4f9bb8') }, uMid: { value: new THREE.Color('#9fcbd0') }, uLow: { value: new THREE.Color('#e9e6cf') },
        uCloud: { value: new THREE.Color('#f6efd9') }, uSun: { value: this.sunDir }, uWind: U.wind, uDusk: { value: 0 } },
      vertexShader: 'varying vec3 vP; void main(){ vP = position; vec4 p = modelViewMatrix*vec4(position,1.0); gl_Position = projectionMatrix*p; gl_Position.z = gl_Position.w*0.9999; }',
      fragmentShader: SKY_FRAG,
    });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(800, 32, 16), m);
    this.sky.layers.set(1); this.sky.renderOrder = -10; this.sky.frustumCulled = false;
    this.scene.add(this.sky);
  }
  /** t 0..1 across the day: morning, noon, late afternoon, dusk. */
  setDaylight(t) {
    const k = [
      { sun: [1.0, 0.95, 0.82], si: 2.5, hemi: [0.72, 0.72, 0.95], hi: 1.2, dir: [0.5, 0.62, 0.6], top: '#4f9bb8', mid: '#9fcbd0', low: '#ece7cd', fog: '#d3e2da' },
      { sun: [1.0, 0.97, 0.88], si: 2.7, hemi: [0.72, 0.72, 0.95], hi: 1.25, dir: [0.3, 0.85, 0.42], top: '#3f8fb5', mid: '#93c6d2', low: '#ebe8d2', fog: '#d6e4de' },
      { sun: [1.0, 0.82, 0.55], si: 2.7, hemi: [0.72, 0.62, 0.92], hi: 1.15, dir: [-0.62, 0.46, 0.5], top: '#4a7fae', mid: '#e3c79a', low: '#f4d9a0', fog: '#ecd7b0' },
      { sun: [1.0, 0.6, 0.42], si: 2.1, hemi: [0.6, 0.5, 0.9], hi: 1.1, dir: [-0.8, 0.24, 0.35], top: '#40508f', mid: '#d98f7e', low: '#f2c48a', fog: '#dfb09a' },
    ];
    const f = Math.min(2.999, Math.max(0, t * 3)); const i = Math.floor(f), u = f - i; const a = k[i], b = k[i + 1];
    const L = (x, y) => x + (y - x) * u;
    this.sun.color.setRGB(L(a.sun[0], b.sun[0]), L(a.sun[1], b.sun[1]), L(a.sun[2], b.sun[2]));
    this.sun.intensity = L(a.si, b.si);
    this.hemi.color.setRGB(L(a.hemi[0], b.hemi[0]), L(a.hemi[1], b.hemi[1]), L(a.hemi[2], b.hemi[2]));
    this.hemi.groundColor.copy(this.hemi.color).multiplyScalar(0.8);
    this.hemi.intensity = L(a.hi, b.hi);
    this.sunDir.set(L(a.dir[0], b.dir[0]), L(a.dir[1], b.dir[1]), L(a.dir[2], b.dir[2])).normalize();
    const C = (x, y) => new THREE.Color(x).lerp(new THREE.Color(y), u);
    this.skyMat.uniforms.uTop.value.copy(C(a.top, b.top)); this.skyMat.uniforms.uMid.value.copy(C(a.mid, b.mid));
    this.skyMat.uniforms.uLow.value.copy(C(a.low, b.low)); this.scene.fog.color.copy(C(a.fog, b.fog));
    this.skyMat.uniforms.uDusk.value = t;
  }
  resize() {
    const w = innerWidth, h = innerHeight;
    const pr = Math.min(devicePixelRatio || 1, 1.5) * this.scale;
    this.r.setPixelRatio(1);
    this.r.setSize(w, h, false);
    this.canvas.style.width = w + 'px'; this.canvas.style.height = h + 'px';
    const W = Math.max(8, Math.round(w * pr)), H = Math.max(8, Math.round(h * pr));
    this.r.setSize(W, H, false);
    this.rtColor.setSize(W, H); this.rtNormal.setSize(W, H);
    this.post.uniforms.uRes.value.set(W, H);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  }
  setScale(s) { this.scale = s; this.resize(); }
  /** Draw everything once behind the boot screen, so no shader or texture is first met in the street. */
  warm(focus) {
    const cull = [], vis = [];
    this.scene.traverse((o) => { if (o.frustumCulled) { cull.push(o); o.frustumCulled = false; } if (!o.visible) { vis.push(o); o.visible = true; } });
    this.r.setRenderTarget(this.rtColor); this.r.compile(this.scene, this.camera); // start every compile before waiting for any
    this.render(focus); for (const o of cull) o.frustumCulled = true; for (const o of vis) o.visible = false;
  }
  render(focus) {
    const r = this.r, cam = this.camera;
    // sun shadow frustum follows the focus point
    if (focus) {
      this.sun.target.position.set(focus.x, 0, focus.z);
      this.sun.position.copy(this.sun.target.position).addScaledVector(this.sunDir, 130);
      this.sun.target.updateMatrixWorld();
    }
    this.sky.position.copy(cam.position);
    r.setRenderTarget(this.rtColor); r.render(this.scene, cam);
    // normals for ink contours: layer 0 only, no shadows
    const sm = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false;
    cam.layers.disable(1); this.scene.overrideMaterial = this.normalMat; this.scene.matrixWorldAutoUpdate = false; // nothing has moved since the colour pass
    const bg = this.scene.background; this.scene.background = null;
    r.setRenderTarget(this.rtNormal); r.setClearColor(0x8080ff, 1); r.clear(); r.render(this.scene, cam);
    this.scene.overrideMaterial = null; cam.layers.enable(1); this.scene.matrixWorldAutoUpdate = true; this.scene.background = bg; r.shadowMap.autoUpdate = sm;
    r.setRenderTarget(null);
    r.render(this.postScene, this.postCam);
  }
}

const SKY_FRAG = /* glsl */`
uniform float uTime, uWind, uDusk; uniform vec3 uTop, uMid, uLow, uCloud, uSun; varying vec3 vP;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ return .5*n(p)+.25*n(p*2.03)+.125*n(p*4.01)+.0625*n(p*8.1); }
void main(){
  vec3 d = normalize(vP);
  float y = d.y + 0.03*sin(atan(d.z,d.x)*9.0);
  // flat poster bands
  vec3 c = uLow;
  c = mix(c, uMid, step(0.10, y));
  c = mix(c, mix(uMid,uTop,0.5), step(0.24, y));
  c = mix(c, uTop, step(0.42, y));
  // sun: disc plus Secession rings
  float sd = distance(d, normalize(uSun));
  float ring = step(sd, 0.05) + 0.35*step(abs(sd-0.085), 0.006) + 0.22*step(abs(sd-0.12), 0.004);
  c = mix(c, vec3(1.0,0.95,0.75), clamp(ring,0.,1.));
  // bora clouds: long torn streaks racing toward the sea
  if (d.y > 0.0) {
    vec2 q = d.xz / (d.y + 0.12);
    q = vec2(q.x*0.16 + uTime*0.045, q.y*0.75 + q.x*0.22);
    float f = fbm(q*1.6);
    float m = smoothstep(0.0, 0.18, d.y);
    float cl = step(0.57, f) * m;
    float cl2 = step(0.63, f) * m;
    vec3 cc = mix(uCloud, mix(uCloud, vec3(0.95,0.55,0.4), 0.6), uDusk*uDusk);
    c = mix(c, mix(cc*0.86, cc, cl2), cl);
  }
  gl_FragColor = vec4(c, 1.0);
}`;

const POST_FRAG = /* glsl */`
precision highp float;
uniform sampler2D tColor, tDepth, tNormal, tDepthN; uniform vec2 uRes, uFocus; uniform float uNear, uFar, uTime, uInk, uFade, uGust, uZoom; uniform vec3 uTint;
varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
float lin(float d){ float z = d*2.-1.; return 2.*uNear*uFar/(uFar+uNear - z*(uFar-uNear)); }
float D(vec2 uv){ return lin(texture2D(tDepth, uv).x); }
vec3 N(vec2 uv){ return texture2D(tNormal, uv).xyz*2.-1.; }
vec3 toSRGB(vec3 c){ return pow(clamp(c,0.,1.), vec3(1./2.2)); }
void main(){
  vec2 uv = vUv;
  uv = (uv - uFocus) * (1.0 - uZoom*0.92) + uFocus;
  vec2 px = 1./uRes;
  float sc = uRes.y/1080.;
  // hand wobble: the line never sits quite where the ruler would put it
  float tq = floor(uTime*6.0);
  vec2 wob = (vec2(n(uv*uRes*0.035 + tq*7.1), n(uv*uRes*0.035 + 31.7 + tq*3.3)) - .5) * 2.2 * px * sc;
  vec2 u2 = uv + wob;
  float d0 = D(u2);
  vec3 n0 = N(u2);
  float w = mix(1.7, 0.85, smoothstep(4., 70., d0)) * sc;
  vec2 o = px*w;
  float dA = D(u2+vec2(-o.x,-o.y)), dB = D(u2+vec2(o.x,o.y)), dC = D(u2+vec2(-o.x,o.y)), dE = D(u2+vec2(o.x,-o.y));
  float graz = 1.0 - abs(n0.z);
  float thr = mix(0.018, 0.30, graz*graz);
  float de = (abs(dA-dB)+abs(dC-dE)) / max(min(min(dA,dB),min(dC,dE)), 0.5);
  float eD = smoothstep(thr, thr*2.2, de);
  vec3 nA = N(u2+vec2(-o.x,-o.y)), nB = N(u2+vec2(o.x,o.y)), nC = N(u2+vec2(-o.x,o.y)), nE = N(u2+vec2(o.x,-o.y));
  float ne = (1.-dot(nA,nB)) + (1.-dot(nC,nE));
  float eN = smoothstep(0.35, 0.75, ne);
  eN *= 1.0 - step(0.02*d0 + 0.05, lin(texture2D(tDepthN, u2).x) - d0); // cloth is not in the normals pass: do not ink the street behind it onto the washing
  float edge = max(eD, eN);
  edge *= 1.0 - 0.75*smoothstep(160., 380., d0);
  // colour, with a whisker of litho misregistration on the red stone
  vec3 col;
  col.r = texture2D(tColor, uv + vec2(1.1,0.4)*px*sc).r;
  col.gb = texture2D(tColor, uv).gb;
  col = toSRGB(col);
  float lum = dot(col, vec3(0.299,0.587,0.114));
  // crayon grain in the darks, paper tooth everywhere
  vec2 gp = uv*uRes/sc;
  float g = n(gp*0.9)*0.6 + h(floor(gp*0.75))*0.4;
  col *= 1.0 - 0.13*step(g, 0.62 - lum*0.75);
  col += 0.035*step(0.86, g)*(1.0-lum);
  float tooth = n(gp*0.23)*0.5 + n(gp*0.07)*0.5;
  col *= 0.93 + 0.09*tooth;
  vec3 ink = vec3(0.105,0.082,0.07);
  col = mix(col, ink, edge*0.9);
  col *= uTint;
  // vignette like a worn poster margin
  vec2 vq = vUv*2.-1.;
  float vig = smoothstep(1.25, 0.55, length(vq*vec2(0.9,1.0)));
  col *= mix(0.80, 1.0, vig);
  // typed-page conversion: world collapses to ink on paper
  if (uInk > 0.001) {
    float bw = smoothstep(0.38, 0.46, lum + (g-0.5)*0.25) * (1.0-edge);
    vec3 page = mix(ink, vec3(0.937,0.89,0.776), bw);
    col = mix(col, page, clamp(uInk*1.3,0.,1.));
    col = mix(col, vec3(0.937,0.89,0.776), smoothstep(0.55,1.0,uInk));
  }
  col *= uFade;
  gl_FragColor = vec4(col, 1.0);
}`;
