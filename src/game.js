// The game itself: Neda, the camera, and the glue between wind, language, gossip and story.
import * as THREE from 'three';
import { Renderer, U, PAL, mat } from './render.js';
import { City, POI, groundY } from './city.js';
import { Rig, DEFS, Streamer, makeTypewriter, makeSewingMachine, makeCrate, makeHat } from './chars.js';
import { Wind } from './wind.js';
import { Lexicon, LEX_OPTS } from './language.js';
import { Gossip, NPC_LANG, NAMES, TOPICS, CONFRONT } from './gossip.js';
import { People } from './npc.js';
import { Life } from './life.js';
import { Dialogue } from './dialogue.js';
import { talkNode, SIGNS, objective, nameOf } from './story.js';
import { Way } from './way.js';
import { UI, settings } from './ui.js';
import { AudioSys } from './audio.js';
import { Page } from './page.js';
import { input } from './input.js';
import { clamp, damp, dampAng, lerp, mulberry32, angDiff } from './util.js';

const SAVE = 'tt_save_v1_';
const DAY = [0, 0.04, 0.3, 0.7, 0.97];
const ME = { errand: 'was asked to fetch a typewriter', hats: 'caught a hat and gave it back', curse: 'told one small lie about a typewriter', marija: 'misunderstood one Slovene word', cheap: 'mistook forty for four', spy: 'had no papers on me', sewing: 'carried the wrong machine across town', ghost: 'spoke politely to a lady in an arch' };
const NOTHING = { it: '[Niente]{nothing}. [Per adesso]{for now}.', sl: 'Nič{nothing}. [Za zdaj]{for now}.', de: 'Nichts{nothing}. Weitergehen{move along}.' };
const HAT_THANKS = { it: ['[El mio capel]{my hat}! Grazie{+thank you}, picia{little one}!', 'tr'], sl: ['[Moj klobuk]{my hat}! Hvala{thank you}, mala{little one}!', 'sl'], de: ['[Mein Hut]{my hat}! Danke{thank you}!', 'de'] };
const HAT_GRUDGE = { it: ['[Bori]{money}? [Per el mio capel]{for my own hat}?! …Ciapa{take it}.', 'tr'], sl: ['Denar{money}? [Za moj klobuk]{for my own hat}?! …Na{here}.', 'sl'], de: ['Geld{money}? [Für meinen eigenen Hut]{for my own hat}?! …Da{there}.', 'de'] };
const HEADLINES = ['[Ultima edizion]{latest edition}! [La bora]{the bora} [ga portà via]{has carried off} [un tram]{a tram}!', '«Il Piccolo»! [El Lloyd]{the Lloyd} [in ritardo]{is late}: [colpa del vento]{the wind is to blame}!', '[Ultima edizion]{latest edition}! [Un capel]{a hat} [rivà a Venezia]{has arrived in Venice} [senza paron]{without its owner}!', '«Il Piccolo»! [El Imperator]{the Emperor} [sta ben]{is well}! [Come sempre]{as always}!'];

export class Game {
  constructor() {
    const G = this; window.G = this;
    this.R = new Renderer(document.getElementById('gl')); this.rng = mulberry32(1912);
    this.city = new City().build(); this.R.scene.add(this.city.group); this.city.signs.push({ id: 'arch', x: 34.6, z: 108.4 });
    this.audio = new AudioSys(); this.audio.alias = {};
    this.lex = new Lexicon(); this.gossip = new Gossip(mulberry32(77)); this.wind = new Wind(this.city, this.R.scene);
    this.S = this.freshState(); this.hatsHeld = []; this.heardLog = []; this.saves = [null, null, null, null];
    this.mode = 'boot'; this.timeScale = 1; this.next = null; this.cam = { yaw: 0.6, pitch: 0.3, dist: 6.5, manual: 0, pos: new THREE.Vector3(), tgt: new THREE.Vector3() };
    // Neda
    const rig = new Rig(DEFS.neda, 'neda'); this.R.scene.add(rig.root);
    this.player = { x: POI.start.x, z: POI.start.z, y: 0, yaw: 2.6, rig, speed: 0, fall: 0, gustT: 0, safe: 0, brace: false, rope: false, pageT: 0, step: 0 };
    this.scarf = new Streamer(this.R.scene, PAL.vermilion, 7, 0.13, 0.13, { gravity: 1.2 }); this.braid = new Streamer(this.R.scene, PAL.ink, 5, 0.1, 0.06, { gravity: 3 });
    // props
    this.props = {}; for (const [k, f] of [['typewriter', makeTypewriter], ['sewing', makeSewingMachine], ['crate', makeCrate]]) { const mesh = f(); mesh.visible = false; this.R.scene.add(mesh); this.props[k] = { mesh, L: null, where: 'none' }; }
    { const p = this.city.pawnPos; const m = new THREE.Mesh(new THREE.BoxGeometry(3.3, 1.9, 0.08), mat('#6a5038')); m.position.set(p.x, p.y + 2.15, p.z + 1.06); this.R.scene.add(m); this.shutter = m; this.shutT = 0; this.shutV = 0; }
    this.fire = this.buildFire();
    this.dialogue = new Dialogue(this); this.ui = new UI(this); this.people = new People(this); this.page = new Page(this);
    this.people.list.forEach((n, i) => { if (n.named) return; const b = n.def.build; NAMES[n.id] = b === 'lady' ? 'A lady' : b === 'priest' ? 'A priest' : n.def.hat === 'sailor' ? 'A sailor' : n.def.hat === 'kepi' ? 'A lieutenant' : 'A gentleman'; n.lang = ['it', 'de', 'sl'][i % 3]; this.people.by[n.id] = n; this.audio.alias[n.id] = b === 'lady' ? 'marija' : b === 'priest' ? 'docker' : n.def.hat === 'kepi' ? 'police' : 'svevo'; });
    this.readSaves(); this.applySettings(); this.resetWorld(); this.life = new Life(this); this.way = new Way(this);
    this.day = 0; this.R.setDaylight(0); this.toninT = 12; this.clackT = 0;
    document.getElementById('boot').style.display = 'none';
    this.toTitle();
    const wake = () => { G.audio.init(); G.audio.setVol(settings); }; addEventListener('pointerdown', wake); addEventListener('keydown', wake);
  }
  freshState() { return { t: 0, act: 1, money: 0, items: [], carry: null, pages: 7, damage: 0, flags: {}, props: {} }; }
  npc(id) { return this.people.by[id]; }
  keyLabel(a) { return input.label(a); }
  objectiveText() { return objective(this); }

  // ------------------------------------------------------------------ world state
  resetWorld() {
    for (const L of [...this.wind.loose]) this.wind.remove(L);
    for (const h of this.hatsHeld) { h.owner.rig.setHat(h.mesh); h.owner.hatOut = false; } this.hatsHeld = [];
    for (const n of this.people.list) { n.hatOut = false; if (n.def.hat && !n.rig.hat) n.rig.setHat(makeHat(n.def.hat, n.def.hatCol || PAL.ink, n.def.hatBand || PAL.vermilion)); n.setVisible(true); n.mode = 'idle'; n.then = null; if (!n.named) n.state = 'walk'; }
    this.way?.off(); this.people.reset(); this.chase = 0; this.isabelAt = false;
    const p = this.player; p.x = POI.start.x; p.z = POI.start.z; p.yaw = 2.6; p.fall = 0; p.rig.root.visible = true;
    this.syncProps(); this.wind.setAct(this.S.act); this.cam.yaw = 0.2; this.fireT = 0; this.fire.visible = false;
    this.R.post.uniforms.uInk.value = 0; this.R.post.uniforms.uFade.value = 1; this.R.post.uniforms.uZoom.value = 0;
  }
  /** Put the machines where the story state says they are. */
  syncProps() {
    const S = this.S, F = S.flags, pp = this.city.pawnPos;
    for (const k in this.props) {
      const P = this.props[k], m = P.mesh; if (P.L) { this.wind.remove(P.L); P.L = null; } if (m.parent) m.parent.remove(m); m.rotation.set(0, 0, 0); m.visible = true;
      const placed = S.props[k];
      if (S.carry === k) { this.player.rig.carrySlot.add(m); m.position.set(0, -0.12, 0.06); P.where = 'carry'; }
      else if (placed && placed.ground) { P.where = 'ground'; P.L = this.wind.spawn('heavy', m, placed.x, groundY(placed.x, placed.z), placed.z, { prop: k }); }
      else if (placed) { this.R.scene.add(m); m.position.set(placed.x, placed.y, placed.z); m.rotation.y = placed.r || 0; P.where = 'set'; }
      else if (k !== 'crate' && !(k === 'typewriter' ? F.machine === 'typewriter' : (F.machine === 'sewing' || F.sewingDelivered))) { this.R.scene.add(m); m.position.set(pp.x + (k === 'typewriter' ? -0.75 : 0.8), pp.y + 1.2, pp.z + 0.72); m.rotation.y = k === 'typewriter' ? 0.2 : -0.3; P.where = 'shelf'; }
      else { this.R.scene.add(m); m.visible = false; P.where = 'none'; }
    }
    const pg = this.props.typewriter.mesh.userData.page; if (pg) pg.visible = S.pages > 0;
  }
  setShutter(closed) { this.shutT = closed ? 1 : 0; }
  setAct(n) { this.S.act = n; this.wind.setAct(n); this.audio.music(n >= 4 ? null : n === 3 ? 'bora' : 'town'); if (n === 3) { this.wind.blast(3); this.ui.toast('The bora has been waiting for this. <b>Brace</b> in the gusts or the chapter goes to sea — and with both arms full you cannot hold the ropes.', 10); } }
  placeName(x, z) {
    const c = this.city.cafeZone; if (x > c.x0 - 4 && x < c.x1 + 4 && z < c.z1 + 8 && z > c.z0) return 'the Caffè San Marco';
    if (Math.hypot(x - 16.5, z - 88) < 12) return 'the pawnshop'; if (Math.hypot(x - 44.5, z - 106) < 14) return 'the arch';
    if (z > 58) return 'the Old Town'; if (x < -96) return 'the Riva'; if (z < -96 && x < 4) return 'the canal'; if (Math.abs(z) < 42 && x < -14) return 'the Piazza Grande'; if (z < -36 && z > -58) return 'the Corso'; if (z < -86) return 'the Acquedotto';
    return 'the street';
  }
  inCafe(x = this.player.x, z = this.player.z) { const c = this.city.cafeZone; return x > c.x0 && x < c.x1 && z > c.z0 && z < c.z1; }

  // ------------------------------------------------------------------ purse
  pay(n) { if (!n) return; this.S.money = Math.max(0, this.S.money + n); this.audio.sfx('coin'); this.ui.toast((n > 0 ? '+' : '−') + Math.abs(n) + ' crown' + (Math.abs(n) === 1 ? '' : 's'), 3, 'coin'); }
  has(i) { return this.S.items.includes(i); }
  addItem(i) { if (!this.has(i)) this.S.items.push(i); }
  dropItem(i) { const k = this.S.items.indexOf(i); if (k >= 0) this.S.items.splice(k, 1); }
  toast(h, d, c) { this.ui.toast(h, d, c); }
  price() { const f = this.gossip.fear(); return f <= 0 ? 40 : f === 1 ? 32 : 20; }
  knowsPrice() { return this.price() !== 40 || this.lex.knows('it:quaranta'); }
  blowProb() { if (this.inCafe()) return 0; const m = this.wind.at(this.player.x, this.player.z); return clamp((m - 0.68) * 0.9, 0, 0.45); }
  flushWords() { const fr = this.lex.fresh; if (!fr.length) return; this.audio.sfx('word'); for (const w of fr.slice(0, 3)) this.ui.toast(w.corrected ? `<i>«${w.o}»</i> is not “${w.ff}”. It is <b>${w.g}</b>.` : `<i>«${w.o}»</i> — <b>${w.g}</b>`, 4.5, 'word l-' + w.lang); this.lex.fresh = []; }

  // ------------------------------------------------------------------ carrying
  giveMachine(kind) {
    const S = this.S; if (S.carry) this.putDown(true);
    S.flags.machine = kind; S.carry = kind; delete S.props[kind]; if (kind === 'typewriter') { S.pages = 7; this.setAct(3); }
    this.syncProps(); this.audio.sfx('thud'); this.setShutter(true); this.autosave();
  }
  clearCarry() { const k = this.S.carry; if (!k) return; this.S.carry = null; delete this.S.props[k]; this.syncProps(); if (k === 'crate') this.props.crate.mesh.visible = false; }
  placeProp(k, x, z) { this.S.props[k] = this.inCafe(x, z) ? { x: 128.5, y: 0.99, z: -110.35, r: 0.5 } : { x, y: groundY(x, z), z }; if (this.S.carry === k) this.S.carry = null; this.syncProps(); }
  putDown(quiet) {
    const S = this.S, k = S.carry, p = this.player; if (!k) return; S.carry = null;
    const q = { x: p.x + Math.sin(p.yaw) * 0.85, z: p.z + Math.cos(p.yaw) * 0.85 }; this.city.resolve(q, 0.4);
    S.props[k] = { x: q.x, z: q.z, ground: true }; this.syncProps(); if (!quiet) this.audio.sfx('thud');
  }
  pickUp(k) { const S = this.S; if (S.carry) return; S.carry = k; delete S.props[k]; this.syncProps(); this.audio.sfx('tick'); }
  forceDrop() { if (this.S.carry) this.putDown(); }
  spawnCrate() { this.S.props.crate = { x: POI.crate.x, z: POI.crate.z, ground: true }; this.syncProps(); this.ui.toast('The crate is by the canal. <b>' + input.label('carry') + '</b> picks things up and puts them down.', 7); }
  losePages(n, fly) {
    const S = this.S, p = this.player; const k = Math.min(n, S.pages); if (k <= 0) return; S.pages -= k;
    if (fly) { let x = p.x, z = p.z; const L = this.props.typewriter.L; if (L) { x = L.x; z = L.z; } for (let i = 0; i < k; i++) this.wind.page(x, p.y + 1.3, z, 'page', { chapter: true, ttl: 70, nograb: 1.2 }); this.audio.sfx('paper'); this.ui.toast(`A page of the chapter is away! Catch it. <b>${S.pages}</b> of 7 left.`, 5, 'bad'); this.ui.ambient('', '<i>[paper tearing loose]</i>', 3); }
    const pg = this.props.typewriter.mesh.userData.page; if (pg) pg.visible = S.pages > 0;
  }
  throwRoll() { const m = this.npc('marija'), p = this.player; const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), mat('#c98f4a')); mesh.scale.set(1.3, 0.8, 1); const d = Math.hypot(p.x - m.x, p.z - m.z) || 1; this.wind.spawn('roll', mesh, m.x, m.y + 1.6, m.z, { vx: ((p.x - m.x) / d) * 6, vy: 2.5, vz: ((p.z - m.z) / d) * 6, nograb: 2, ttl: 40 }); this.audio.sfx('thud'); }

  // ------------------------------------------------------------------ gossip glue
  /** Somebody repeats to Neda's face what the town is saying. Pushes the lines onto the running conversation. */
  confront(id, p) {
    const g = this.gossip, base = NPC_LANG[id] || this.npc(id)?.lang || 'it', lang = base === 'en' ? 'it' : base; const ln = g.line(p.topic, p.stage, lang, CONFRONT); const hops = g.trace(id, p.topic).length;
    if (g.held[id]) g.markReturned(id, p.topic); const F = this.S.flags; F.back = (F.back || 0) + 1; if (p.topic === 'curse' || (p.topic === 'marija' && F.trudna === 2)) F.lieBack = true;
    const th = p.stage === 1 ? (p.topic === 'curse' ? 'My own lie, walking about on its own legs.' : 'True, more or less. Give it a day.') : `What happened: I ${ME[p.topic]}. That was ${hops} mouth${hops === 1 ? '' : 's'} ago. Now: “${TOPICS[p.topic].en[p.stage - 1]}.”`;
    const steps = [{ s: id, l: ln.l === 'it' && (id === 'zanetti' || id === 'tonin') ? 'tr' : ln.l, t: ln.t }, { th }];
    if (p.topic === 'curse' && p.stage >= 2 && id !== 'zanetti') steps.push({ th: 'I said “bad luck”. I never said it wrote by itself. I am almost proud of it.' });
    this.dialogue.stack.push({ steps, i: 0 });
  }
  askGossip(npc) {
    const p = this.gossip.pending(npc.id); if (p) return this.confront(npc.id, p);
    const l = NPC_LANG[npc.id] === 'en' ? 'it' : NPC_LANG[npc.id]; this.dialogue.stack.push({ steps: [{ s: npc.id, l, t: NOTHING[l] }, { th: 'Nothing. In Trieste that means: nothing yet.' }], i: 0 });
  }
  returnHat(npc) {
    const h = this.hatsHeld.find((x) => x.owner === npc); if (!h) return; const lang = npc.lang === 'en' ? 'it' : npc.lang || 'it', tip = npc.tip || 1, p = this.player;
    const give = (charge) => { this.hatsHeld.splice(this.hatsHeld.indexOf(h), 1); npc.rig.setHat(h.mesh); npc.hatOut = false; npc.hatCool = 90; this.pay(charge ? tip + 2 : tip); this.gossip.witness('hats', charge ? 2 : 1, p.x, p.z, this.people.witnesses(), this.S.t, 30); if (charge) this.S.flags.hatFee = (this.S.flags.hatFee || 0) + 1; };
    const A = HAT_THANKS[lang], B = HAT_GRUDGE[lang];
    this.dialogue.stack.push({ i: 0, steps: [{ n: 'I hold out the hat. It has been to places its owner has not.' }, { ch: [
      { t: 'Give it back.', steps: [{ do: () => give(false) }, { s: npc.id, l: A[1], t: A[0] }, { n: `${tip} crown${tip > 1 ? 's' : ''}, pressed into my hand before I can refuse. I had not planned to refuse.` }] },
      { t: 'Give it back — and hold out the other hand.', steps: [{ do: () => give(true) }, { s: npc.id, l: B[1], t: B[0] }, { th: 'More crowns. And a look. People saw the look.' }] }] }] });
  }
  onGossip(a, b, said) {
    const p = this.player; if (this.mode !== 'play' && this.mode !== 'talk') return; const d = Math.min(Math.hypot(a.x - p.x, a.z - p.z), Math.hypot(b.x - p.x, b.z - p.z)); if (d > 15) return;
    for (const s of said) { const ln = this.gossip.line(s.topic, s.stage, s.lang); const r = this.lex.render(ln.l, ln.t, clamp(this.blowProb() + d * 0.012, 0, 0.5)); this.lex.expose(r); this.ui.ambient(NAMES[s.from] + ' to ' + NAMES[s.to] + ':', r.html, 7, 'over'); this.heardLog.push({ from: s.from, to: s.to, html: r.html }); }
    this.flushWords(); if (!this.S.flags.overHint) { this.S.flags.overHint = true; this.ui.toast('People talk when they meet. Stand near and you overhear — as much as you understand.', 7); }
  }
  onHatLost(npc) { const p = this.player; if (Math.hypot(npc.x - p.x, npc.z - p.z) < 30) { this.ui.ambient(NAMES[npc.id] || '', '<i>[a hat departs]</i>', 3); if (!this.S.flags.hatHint) { this.S.flags.hatHint = true; this.ui.toast('A hat is loose. Run into it to catch it; its owner will pay to have it back.', 7); } } }

  // ------------------------------------------------------------------ story hooks
  startPage() { this.S.flags.intro = true; this.next = 'page'; }
  pageDone() { this.mode = 'play'; this.audio.music('town'); ['en:typewriter', 'en:hat', 'en:wind', 'en:bridge'].forEach((k) => this.lex.learn(k, true)); this.talk(this.npc('joyce'), 'joyce_after'); }
  policeChase() { this.next = 'chase'; }
  panic() { const p = this.player; for (const n of this.people.list) if (!n.named && Math.hypot(n.x - p.x, n.z - p.z) < 32 && n.state === 'walk') { n.state = 'cower'; n.wait = 5 + this.rng() * 3; n.say('!', 2); } this.ui.ambient('', '<i>[a police whistle; a street emptying]</i>', 4); }
  calm() {}
  isabelToPawn() { const I = this.npc('isabel'), z = this.npc('zanetti'); I.goto(POI.pawn.x + 2.4, POI.pawn.z + 1.6, () => { this.isabelAt = true; I.face(POI.pawn.x, POI.pawn.z - 2); }); I.state = 'script'; I.scriptSpeed = 2.4; if (z.inBooth) z.wait = Math.max(z.wait, 600); }
  isabelAppear() { const I = this.npc('isabel'); I.state = 'frozen'; I.path = null; I.place(125.6, -109.6, 1.2); I.setVisible(true); this.audio.sfx('bell'); }
  burnFx(big) { const I = this.npc('isabel'); this.fire.position.set(I.x + Math.sin(I.yaw) * 0.7, I.y + 1.1, I.z + Math.cos(I.yaw) * 0.7); this.fire.visible = true; this.fireT = big ? 5 : 2.2; this.audio.sfx('fire'); this.ui.ambient('', '<i>[paper burning]</i>', 3); }
  buildFire() { const g = new THREE.Group(); for (let i = 0; i < 9; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(0.09 + (i % 3) * 0.03, 0.4, 5), new THREE.MeshBasicMaterial({ color: i % 3 ? 0xf2a23a : 0xd9382b, fog: false })); m.layers.set(1); g.add(m); } g.visible = false; this.R.scene.add(g); return g; }
  finish(k) { this.next = { ending: k }; }

  // ------------------------------------------------------------------ conversations
  talk(npc, node) {
    node = node || talkNode(this, npc); if (!node) return;
    let steps = node; const pend = npc.named && !['zanetti', 'joyce', 'isabel', 'marija'].includes(npc.id) && node !== 'hat_return' && node !== 'police_stop' && this.gossip.pending(npc.id, 2);
    if (pend && typeof node === 'string') steps = [{ do: (G) => G.confront(npc.id, pend) }, { go: node }];
    this.dialogue.start(steps, { npc });
  }
  onDialogue(on, ctx) {
    const n = ctx.npc, p = this.player;
    if (on) { this.mode = 'talk'; this.ui.prompt(''); p.speed = 0; if (n) { if (['walk', 'wait', 'gossip', 'shake', 'cower', 'chase'].includes(n.state)) { n.prevTalk = n.state === 'walk' ? 'walk' : 'wait'; n.state = 'talk'; } if (!n.inBooth && n.id !== 'joyce') n.face(p.x, p.z); p.yawT = Math.atan2(n.x - p.x, n.z - p.z); } return; }
    if (n && n.state === 'talk') { n.state = n.prevTalk || 'wait'; if (n.state === 'walk' && !n.path) n.nextStop(); }
    this.audio.stopVoice(); this.mode = 'play'; const nx = this.next; this.next = null;
    if (nx === 'page') { this.mode = 'page'; this.page.start(); this.audio.music('page'); }
    else if (nx === 'chase') { const P = this.npc('police'); P.state = 'hunt'; P.huntT = 0; this.chase = 16; this.audio.sfx('whistle'); this.ui.toast('Run! He is fast in a straight line and has never been round a corner in his life.', 6); }
    else if (nx && nx.ending) this.ending(nx.ending);
  }

  // ------------------------------------------------------------------ endings
  async ending(k) {
    const S = this.S, F = S.flags, J = this.npc('joyce'), p = this.player; this.mode = 'ending'; this.setAct(4); F.ended = k; if (window.TT) { window.TT.ending = k; window.TT.endStats = { t: Math.round(S.t), money: S.money, pages: S.pages, back: F.back || 0, lieBack: !!F.lieBack, falls: F.falls || 0, burned: F.burned || null, heard: Object.keys(this.gossip.returned || {}) }; }
    S.carry = null; S.props.typewriter = { x: 128, y: 0.99, z: -110.5, r: k === 'A' ? Math.PI : 0 }; this.syncProps(); this.ui.showHud(false); this.audio.music(k === 'A' ? 'endA' : 'endB');
    if (k === 'A') { J.mode = 'type'; p.x = 130.4; p.z = -108.6; p.yaw = Math.atan2(128 - p.x, -110.5 - p.z); }
    else { J.state = 'frozen'; J.place(131, -112.6, -0.9); J.mode = 'jig'; p.x = 129.15; p.z = -110.01; p.yaw = Math.atan2(128 - p.x, -110.5 - p.z); p.sit = true; S.props.typewriter.r = 1.17; this.syncProps(); }
    this.cam.yaw = k === 'A' ? 0.75 : 0.35; this.cam.pitch = 0.3; this.typing = true;
    const lost = 7 - S.pages, c = [];
    if (k === 'A') {
      c.push({ h: 'I. The Artist', t: `Professor Joyce counted the pages. ${S.pages === 7 ? 'All seven.' : `${S.pages} of seven.`} ${lost ? 'He said the missing ones had been the weak ones, and' : 'He looked almost disappointed, as if he had been hoping to be wronged. Then he'} began to type. He typed until the gas ran out. The plasterers went home. The bora did not.` });
      c.push({ t: 'He paid me in full: one English lesson. The word was «indefatigable». I have not yet found a use for it.' });
    } else {
      c.push({ h: 'II. The Typist', t: F.burned === 'chapter' ? 'Lady Burton read the chapter by the light of its own burning and pronounced it indecent — which, from her, is a review.' : `Of seven pages, ${S.pages} came home. The others are in the Adriatic, or in Vienna, or wrapped round a fish in the Ponte Rosso market.` });
      c.push({ t: 'Professor Joyce looked at the empty roller for some time. Then he pulled out a chair and said: «Sit.»' });
      c.push({ t: 'He walked up and down between the scaffolding and dictated the whole chapter again from memory, with improvements. I typed. I understood one word in five. He said that put me ahead of the critics.' });
      c.push({ t: 'It took until Easter. I learned English one word at a time, in an order no school would recommend. He still owes me for the typing.' });
    }
    if (F.dockerBaby || F.marijaAngry) c.push({ t: 'By Easter half of Trieste had been invited to Marija and Jože\'s wedding, and the other half was knitting. Nobody could say who had first mentioned a baby. I could. I did not.' });
    else if (F.msgSaid === 'truth' || F.msgSaid === 'love') c.push({ t: 'At six, a mountain in two hats stood on the Red Bridge with a clean neck. Marija came at a quarter past, so as not to seem eager.' });
    if (F.policeMachine) c.push({ t: 'Wachmann Pichler\'s report on the Infernal Machine reached Vienna in triplicate. Vienna replied that it had no objection to literature, provided it was registered.' });
    else if (this.gossip.returned.spy) c.push({ t: 'I am still, in a file somewhere in the Statthalterei, a Serbian spy of medium height. The file notes that it was windy.' });
    if (F.book === 3 && !F.svevoSad) c.push({ t: 'Signor Schmitz went on smoking his last cigarette for sixteen years, and then wrote a novel about it. That one, people read.' });
    else if (F.svevoSad) c.push({ t: 'Signor Schmitz added adjectives for a month. Then he took them all out again, and felt much better.' });
    if (F.burned === 'book') c.push({ t: 'Lady Burton says “Senilità” burned better than anything of Richard\'s. I have not told Signor Schmitz. It is the best notice he has had.' });
    if (F.haunted) c.push({ t: 'Zanetti now keeps a horseshoe over the shutter and will not take anything in pawn that has moving parts.' });
    else if (F.lieBack) c.push({ t: 'The typewriter is still cursed, by the way. Everybody says so. I only said it once.' });
    c.push({ h: k === 'A' ? 'Ending A' : 'Ending B', cls: 'fin', t: (k === 'A' ? 'The chapter was printed years later, a long way from here. I am told there is a wind in it.' : 'The chapter was printed years later, a long way from here. I am told it is quite different from the one that burned or blew away. I am told it is better.') + '<br><br><small>THE TYPEWRITER OF TRIESTE — there is another ending.</small>' });
    await this.ui.cards(c, 'end');
    if (window.TT) window.TT.ended = true; this.typing = false; p.sit = false; this.toTitle();
  }

  // ------------------------------------------------------------------ save / load
  readSaves() { this.saves = [0, 1, 2, 3].map((i) => { try { return JSON.parse(localStorage.getItem(SAVE + i) || 'null'); } catch { return null; } }); }
  snapshot() { const p = this.player, S = this.S; return { v: 1, when: Date.now(), label: `${['', 'Morning', 'Midday', 'The gale', 'Evening'][S.act] || ''} · ${S.money} crowns · ${Math.floor(S.t / 60)} min`, S: JSON.parse(JSON.stringify(S)), p: [p.x, p.z, p.yaw], cam: this.cam.yaw, lex: this.lex.save(), gossip: JSON.parse(JSON.stringify(this.gossip.save())), people: this.people.save(), wind: this.wind.save(), isabelAt: this.isabelAt, heard: this.heardLog.slice(-8) }; }
  save(i) { if (this.dialogue.active || this.mode === 'page' || this.mode === 'ending') { this.ui.toast('Not in the middle of a sentence.'); return false; } try { localStorage.setItem(SAVE + i, JSON.stringify(this.snapshot())); } catch { return false; } this.readSaves(); return true; }
  autosave() { if (this.mode === 'page' || this.mode === 'ending') return; try { localStorage.setItem(SAVE + 0, JSON.stringify(this.snapshot())); } catch { /* */ } }
  load(i) {
    this.readSaves(); const d = this.saves[i]; if (!d) return false;
    if (this.dialogue.active) { this.dialogue.active = false; this.dialogue.stack = []; this.ui.dialogue(null); } this.next = null;
    this.S = d.S; this.resetWorld(); const p = this.player; [p.x, p.z, p.yaw] = d.p; this.cam.yaw = d.cam; this.lex.load(d.lex); this.gossip.load(d.gossip); this.people.load(d.people); this.wind.load(d.wind); this.wind.setAct(this.S.act); this.isabelAt = !!d.isabelAt; this.heardLog = d.heard || [];
    for (const n of this.people.list) if (n.def.hat && !n.rig.hat) n.rig.setHat(makeHat(n.def.hat, n.def.hatCol || PAL.ink, n.def.hatBand || PAL.vermilion));
    const z = this.npc('zanetti'); this.setShutter(!z.inBooth || !!this.S.flags.machine && this.S.flags.machine === 'typewriter'); this.shutV = this.shutT;
    if (this.S.flags.deal && !this.S.flags.haunted) this.isabelToPawn();
    this.syncProps(); this.day = DAY[this.S.act]; this.enterPlay(); this.ui.toast('Loaded.'); return true;
  }
  loadLatest() { this.readSaves(); let b = -1; this.saves.forEach((s, i) => { if (s && (b < 0 || s.when > this.saves[b].when)) b = i; }); if (b >= 0) this.load(b); }
  enterPlay() { this.ui.closeMenu(); this.ui.showHud(true); this.mode = 'play'; this.audio.init(); this.audio.music(this.S.act === 3 ? 'bora' : 'town'); this.audio.preload(['page', 'bora', 'endA', 'endB']); }
  async newGame() {
    this.audio.init(); this.S = this.freshState(); this.lex = new Lexicon(); this.gossip = new Gossip(mulberry32(77)); this.heardLog = []; this.resetWorld(); this.day = 0; this.ui.closeMenu(); this.mode = 'cards'; this.audio.music('town');
    await this.ui.cards([{ h: 'Trieste · February 1912', t: 'I am Neda. I came from Bitola by way of two wars that had not quite started yet. I speak Macedonian, which gets me most of the way through Slovene; some market Italian; no German whatever; and exactly the English that Professor Joyce has given me in exchange for running his errands.' }, { t: 'The wind here has a name. It is called the <b>bora</b>, and when it blows the city strings ropes along the pavements so that the citizens are not delivered to Venice.<br><br>It has been blowing for three days.' }], 'pro');
    this.enterPlay(); this.autosave();
  }
  resume() { this.ui.closeMenu(); this.mode = this.prevMode || 'play'; }
  toTitle() { this.mode = 'title'; this.ui.showHud(false); this.readSaves(); this.ui.title(); this.audio.music('title'); if (this.S.flags.ended) { this.S = this.freshState(); this.lex = new Lexicon(); this.gossip = new Gossip(mulberry32(77)); this.resetWorld(); this.day = 0; } }
  applySettings() { LEX_OPTS.guesses = settings.guesses; this.audio.setVol(settings); this.R.setScale(settings.quality); }

  // ------------------------------------------------------------------ frame
  /** One fixed step of simulation. */
  step(dt) {
    const S = this.S, ui = this.ui, mode = this.mode; U.time.value += dt;
    if (ui.cardNext && (input.hit('interact') || input.hit('brace') || input.rawPressed.has('Enter'))) ui.cardNext();
    if (mode === 'page') { this.page.update(dt); this.audio.wind(0.2, 0, 1); return; }
    if (ui.menuName) {
      if (input.hit('pause') || (ui.menuName === 'journal' && input.hit('journal'))) { if (mode !== 'title') this.resume(); else if (ui.menuName !== 'title') ui.title(); }
      if (mode !== 'title') return;
    } else if ((mode === 'play' || mode === 'talk') && input.hit('pause')) { this.prevMode = mode; this.mode = 'menu'; ui.pause(); return; }
    else if (mode === 'play' && input.hit('journal')) { this.prevMode = mode; this.mode = 'menu'; ui.journal(); return; }
    if (mode === 'play' && input.hit('guide')) this.way.toggle();
    if (mode === 'play' || mode === 'talk') S.t += dt;
    this.wind.update(dt); this.city.update(U.time.value, dt, this.wind.strength);
    if (mode === 'play') this.updatePlayer(dt); else this.idlePlayer(dt);
    this.people.update(dt, this.wind); this.life.update(dt);
    this.wind.updateLoose(dt, mode === 'play' ? this.player : null, (e, L) => this.looseEvent(e, L));
    if (mode === 'talk') { this.dialogue.update(dt); ui.dialogueKeys(); }
    if (mode === 'play') { this.triggers(dt); this.interact(); }
    if (mode === 'play' || mode === 'talk') ui.hud(dt);
    this.updateCamera(dt); this.ambience(dt); if (this.mode === 'play') this.way.update(dt); else ui.way(null);
  }
  idlePlayer(dt) {
    const p = this.player; if (p.yawT != null) { p.yaw = dampAng(p.yaw, p.yawT, 8, dt); }
    p.y = groundY(p.x, p.z); p.rig.root.position.set(p.x, p.y, p.z); p.rig.root.rotation.y = p.yaw; p.speed = 0;
    const m = this.inCafe() ? 0 : this.wind.at(p.x, p.z);
    p.rig.update(dt, { speed: 0, mode: p.sit ? 'type' : this.S.carry ? 'carry' : 'idle', windLocal: this.local(m), windS: m }); this.streamers(dt, m);
  }
  local(m) { const p = this.player, c = Math.cos(-p.yaw), s = Math.sin(-p.yaw), wx = this.wind.dir.x * m, wz = this.wind.dir.z * m; return { x: wx * c + wz * s, z: -wx * s + wz * c }; }
  streamers(dt, m) { const p = this.player, r = p.rig, a = new THREE.Vector3(0, r.def.torsoLen * 0.98, -0.1); r.torso.localToWorld(a); const w = { x: this.wind.dir.x * m * 1.2 - Math.sin(p.yaw) * (0.15 + p.speed * 0.25), z: this.wind.dir.z * m * 1.2 - Math.cos(p.yaw) * (0.15 + p.speed * 0.25) }; this.scarf.update(dt, a, w); const b = new THREE.Vector3(0, r.def.headR * 0.9, -r.def.headR * 0.95); r.head.localToWorld(b); this.braid.update(dt, b, { x: w.x * 0.5, z: w.z * 0.5 }); }
  needBrace() { const p = this.player, w = this.wind; if (this.mode !== 'play' || this.inCafe() || p.fall > 0) return false; const heavy = this.S.carry === 'typewriter' || this.S.carry === 'sewing'; if (p.rope && !heavy) return false; return (w.phase === 'warn' || w.phase === 'peak') && w.level * 1.3 * this.city.exposure(p.x, p.z) > (heavy ? 0.74 : 0.86); }

  updatePlayer(dt) {
    const p = this.player, S = this.S, w = this.wind, cam = this.cam, cafe = this.inCafe(); p.yawT = null;
    const m = cafe ? 0 : w.at(p.x, p.z); const heavy = S.carry === 'typewriter' || S.carry === 'sewing';
    let mx = 0, mz = 0;
    if (input.virtual.move) { mx = input.virtual.move.x; mz = input.virtual.move.z; }
    else { const f = (input.held('forward') ? 1 : 0) - (input.held('back') ? 1 : 0), r = (input.held('right') ? 1 : 0) - (input.held('left') ? 1 : 0); mx = -Math.sin(cam.yaw) * f + Math.cos(cam.yaw) * r; mz = -Math.cos(cam.yaw) * f - Math.sin(cam.yaw) * r; }
    const ml = Math.hypot(mx, mz); if (ml > 1) { mx /= ml; mz /= ml; }
    p.brace = input.held('brace') && p.fall <= 0; p.rope = !heavy && S.carry !== 'crate' && m > 0.45 && this.city.ropeDist(p.x, p.z) < 1.35;
    let mode = 'idle', sp = 0;
    if (p.fall > 0) { // bowled over: slide downwind
      p.fall -= dt; const k = clamp(p.fall / 1.5); p.x += w.dir.x * 5 * k * dt; p.z += w.dir.z * 5 * k * dt; mode = 'fall'; p.fallT += dt; if (p.fall <= 0) p.safe = 1.2;
    } else {
      let v = DEFS.neda.speed * (input.held('run') && !S.carry ? 1.45 : 1) * (heavy ? 0.64 : S.carry === 'crate' ? 0.8 : 1) * (p.brace ? 0.16 : 1);
      if (ml > 0.05) { const head = -(mx * w.dir.x + mz * w.dir.z) * m; v *= clamp(1 - head * 0.5, 0.35, 1.25); p.x += mx * v * dt; p.z += mz * v * dt; p.yaw = dampAng(p.yaw, Math.atan2(mx, mz), 12, dt); sp = v * ml; }
      let push = Math.max(0, m - 0.4) * 5.5; if (p.brace) push *= 0.06; else if (p.rope) push *= 0.28; if (heavy) push *= 0.75;
      p.x += w.dir.x * push * dt; p.z += w.dir.z * push * dt; if (push > 1.2 && sp < 0.5) sp = push * 0.5;
      // too long in a gust on open ground, unbraced: over she goes
      p.safe -= dt; const lim = heavy ? 0.84 : 0.9;
      if (m > lim && !p.brace && !p.rope && p.safe <= 0) { p.gustT += dt * (1 + (m - lim) * 3); if (p.gustT > 0.55) this.tumble(); } else p.gustT = Math.max(0, p.gustT - dt * 2);
      mode = p.brace ? (S.carry ? 'bracecarry' : 'brace') : S.carry ? 'carry' : p.rope ? 'rope' : 'idle';
      // the chapter in the roller: gusts pick at it
      if (S.carry === 'typewriter' && S.pages > 0 && m > 0.72 && !p.brace) { p.pageT += dt * (m - 0.6) * 2; if (p.pageT > 1.6) { p.pageT = 0; this.losePages(1, true); } } else p.pageT = Math.max(0, p.pageT - dt * 0.5);
    }
    const q = { x: p.x, z: p.z }; this.city.resolve(q, 0.34); p.x = q.x; p.z = q.z;
    for (const n of this.people.list) { if (n.ghost || !n.visible) continue; const d = Math.hypot(p.x - n.x, p.z - n.z), r = 0.34 + n.def.radius * 0.8; if (d < r && d > 0.001) { p.x += ((p.x - n.x) / d) * (r - d); p.z += ((p.z - n.z) / d) * (r - d); } }
    p.speed = damp(p.speed, sp, 12, dt); p.y = damp(p.y, groundY(p.x, p.z), 16, dt);
    p.rig.root.position.set(p.x, p.y, p.z); p.rig.root.rotation.y = p.yaw;
    p.rig.update(dt, { speed: p.speed, mode, windLocal: this.local(m), windS: m, fallT: p.fallT }); this.streamers(dt, m);
    if (p.speed > 0.6 && p.fall <= 0) { p.step += p.speed * dt; if (p.step > 1.25) { p.step = 0; this.audio.sfx('step', cafe ? 1.2 : 0.8); } }
    // crate delivery
    if (S.carry === 'crate' && Math.hypot(p.x + 60, p.z + 129.4) < 5) { this.clearCarry(); S.flags.crate = 2; this.pay(5); this.ui.toast('Oranges delivered, dry.', 4); }
  }
  tumble() {
    const p = this.player, S = this.S; p.fall = 1.5; p.fallT = 0; p.gustT = 0; this.audio.sfx('whoosh'); this.audio.sfx('thud'); S.flags.falls = (S.flags.falls || 0) + 1;
    if (S.carry === 'typewriter') { this.putDown(true); S.damage++; this.losePages(1, true); this.audio.sfx('ding'); this.ui.toast('The machine hits the paving. Something inside it says <i>ding</i>.', 4, 'bad'); }
    else if (S.carry === 'sewing') { this.putDown(true); this.ui.toast('It is very well made. The paving is chipped.', 4); }
    else if (S.carry === 'crate') { this.clearCarry(); S.flags.crate = 0; this.ui.toast('The oranges are learning to swim. Jože may have another crate.', 5, 'bad'); }
    else if (!S.flags.fallHint) { S.flags.fallHint = true; this.ui.toast('Blown over. Next time: brace (<b>' + input.label('brace') + '</b>) when the vane turns red, walk by a rope, or keep to the cross streets.', 8); }
  }
  looseEvent(e, L) {
    const S = this.S;
    if (e === 'catch') {
      if (L.kind === 'hat') { if (!L.owner) return false; L.mesh.rotation.set(0, 0, 0); this.hatsHeld.push({ owner: L.owner, mesh: L.mesh }); L.owner.hatOut = true; this.audio.sfx('good'); this.ui.toast('Caught a hat. Its owner is the one shaking a fist at the sky.', 4); return true; }
      if (L.kind === 'page' && L.chapter) { S.pages = Math.min(7, S.pages + 1); this.audio.sfx('paper'); this.ui.toast(`Got it. A boot-print improves it. <b>${S.pages}</b> of 7.`, 4); const pg = this.props.typewriter.mesh.userData.page; if (pg) pg.visible = true; return true; }
      if (L.kind === 'roll') { if (this.has('bread')) return false; this.addItem('bread'); this.ui.toast('A bread roll, slightly used.', 3); return true; }
      if (L.kind === 'news') { if (!this.has('news')) { this.addItem('news'); this.ui.toast('Today\'s «Il Piccolo», delivered by the wind.', 3); } this.readNews(); return true; }
      return false;
    }
    if (e === 'lost') { if (L.kind === 'hat' && L.owner) { L.owner.newHat = 40; L.owner.hatOut = false; } if (L.kind === 'page' && L.chapter) this.ui.toast('That page is gone for good.', 3, 'bad'); }
    if (e === 'splash') { if (Math.hypot(L.x - this.player.x, L.z - this.player.z) < 40) { this.audio.sfx('splash', 0.6); } }
    if (e === 'exposed' && L.prop === 'typewriter' && S.pages > 0) this.losePages(1, true);
    if (e === 'skate' && L.prop) this.ui.toast('The machine is sliding away over the paving!', 3, 'bad');
    return undefined;
  }

  /** One headline in three languages teaches one word. */
  readNews() { const k = this.lex.headline(); if (!k) return; this.lex.src = '“Il Piccolo”'; this.lex.learn(k); this.lex.src = null; this.flushWords(); }
  /** Things that happen because of where Neda is. */
  triggers(dt) {
    const S = this.S, F = S.flags, p = this.player, P = this.npc('police'), w = this.wind;
    for (const k in this.props) { const L = this.props[k].L; if (L && S.props[k]) { S.props[k].x = L.x; S.props[k].z = L.z; } }
    for (const n of this.people.list) if (n.newHat > 0) { n.newHat -= dt; if (n.newHat <= 0 && !n.rig.hat) n.rig.setHat(makeHat(n.def.hat, n.def.hatCol || PAL.ink, n.def.hatBand || PAL.vermilion)); }
    // the law
    const dP = Math.hypot(P.x - p.x, P.z - p.z);
    if (this.chase > 0) {
      this.chase -= dt;
      if (dP < 1.3) { this.chase = 0; P.state = 'wait'; P.wait = 4; this.talk(P, 'police_caught'); return; }
      if (this.chase <= 0 || dP > 45) { this.chase = 0; P.state = 'walk'; P.nextStop(); this.gossip.seed('police', 'spy', 1, 'you', S.t, this.placeName(p.x, p.z)); F.policeSus = true; this.ui.toast('He has stopped to write it all down. With Pichler, that is worse.', 5); }
    } else if (S.act >= 2 && !this.inCafe() && dP < 8 && (P.state === 'walk' || P.state === 'wait') && this.city.sight(P.x, P.z, p.x, p.z) >= 1) {
      if (!F.policeMet) { P.face(p.x, p.z); this.talk(P, 'police_stop'); return; }
      if (S.carry === 'typewriter' && !F.policeClear && !F.policeMachine && this.gossip.stage('police', 'errand') >= 3) { P.face(p.x, p.z); this.talk(P, 'police_machine'); return; }
    }
    // Lady Burton keeps her appointment
    if (F.deal && !F.haunted && this.isabelAt) { const z = this.npc('zanetti'); if (z.inBooth && Math.hypot(p.x - POI.pawn.x, p.z - POI.pawn.z) < 7) { this.isabelAt = false; const I = this.npc('isabel'); I.state = 'walk'; I.ri = 0; I.goto(44.5, 109); this.setShutter(false); this.talk(z, 'haunt'); return; } }
    if (F.hauntT && S.t - F.hauntT > 45) { F.hauntT = 0; this.gossip.seed('joyce', 'curse', 3, 'tonin', S.t, 'Caffè San Marco'); } // Tonin shouts it in at the café door
    if (F.deal && !F.haunted) { const z = this.npc('zanetti'); if (z.inBooth) z.wait = Math.max(z.wait, 30); }
    // Tonin's headlines
    this.toninT -= dt; const T = this.npc('tonin');
    if (this.toninT <= 0 && S.act >= 2) { this.toninT = 22 + this.rng() * 14; if (Math.hypot(T.x - p.x, T.z - p.z) < 26 && T.state === 'walk') { const pend = this.gossip.pending('tonin'); let ln; if (pend && this.rng() < 0.7) ln = this.gossip.line(pend.topic, pend.stage, 'it'); else ln = { l: 'tr', t: HEADLINES[Math.floor(this.rng() * HEADLINES.length)] }; const r = this.lex.render(ln.l, (pend && ln.l === 'it' ? '[Ultima edizion]{latest edition}! ' : '') + ln.t, this.blowProb()); this.lex.expose(r); this.flushWords(); this.ui.ambient('Tonin:', r.html, 6); T.rig.talk = 2.5; } }
    // papers on the wind
    if (w.phase === 'peak' && this.lastPhase !== 'peak' && !this.inCafe() && w.at(p.x, p.z) > 0.5) { const n = 1 + Math.floor(this.rng() * 2); for (let i = 0; i < n; i++) w.page(p.x - w.dir.x * (10 + this.rng() * 10) + (this.rng() - 0.5) * 8, 1 + this.rng() * 2, p.z - w.dir.z * (10 + this.rng() * 10) + (this.rng() - 0.5) * 8, 'news', { ttl: 22, nograb: 0.2 }); }
    if (w.phase === 'warn' && this.lastPhase !== 'warn' && this.needBrace()) this.ui.ambient('', '<i>[the wind draws breath]</i>', 2.5);
    this.lastPhase = w.phase;
    if (!F.cafeHint && !F.intro && S.t > 3) { F.cafeHint = true; this.ui.toast('Walk: <b>' + ['forward', 'left', 'back', 'right'].map((a) => input.label(a)).join(' ') + '</b>. Look: drag the mouse or <b>← →</b>. Talk: <b>' + input.label('interact') + '</b>. Lost: <b>' + input.label('guide') + '</b>.', 9); }
  }

  /** What the interact and carry keys would do here; shows the prompt and does it. */
  interact() {
    const p = this.player, S = this.S, ui = this.ui; if (p.fall > 0) { ui.prompt(''); return; }
    const E = `<b>${input.label('interact')}</b> `, F = `<b>${input.label('carry')}</b> `; let html = '', act = null, carry = null;
    const n = this.people.nearest(p.x, p.z);
    if (n && !(n.id === 'police' && this.chase > 0)) { html = E + (n.named ? 'Talk to ' + nameOf(this, n.id).replace(/^A /, 'the ') : 'Return the hat'); act = () => this.talk(n); }
    else { let best = null, bd = 5.5; for (const s of this.city.signs) { if (!s.id || !SIGNS[s.id]) continue; const d = Math.hypot(s.x - p.x, s.z - p.z); if (d < bd) { bd = d; best = s; } } if (best) { html = E + (S.flags['sign_' + best.id] ? 'Read the sign again' : 'Study the sign'); act = () => this.readSign(best.id); } }
    if (S.carry) { carry = () => this.putDown(); html += (html ? ' &nbsp; ' : '') + F + 'Put it down'; }
    else for (const k in this.props) { const L = this.props[k].L; if (L && Math.hypot(L.x - p.x, L.z - p.z) < 1.7) { carry = () => this.pickUp(k); html += (html ? ' &nbsp; ' : '') + F + 'Pick up the ' + (k === 'sewing' ? 'machine' : k); break; } }
    ui.prompt(html);
    if (act && input.hit('interact')) act(); else if (carry && input.hit('carry')) carry();
  }
  readSign(id) {
    const s = SIGNS[id], F = this.S.flags; const first = !F['sign_' + id]; F['sign_' + id] = true; if (s.flag) F[s.flag] = true;
    this.dialogue.start([{ n: '<span class="signtxt">' + s.title + '</span>' }, { th: s.th }, { do: (G) => { if (first) { s.learn.forEach((k) => G.lex.learn(k)); G.flushWords(); } } }], {});
  }

  updateCamera(dt) {
    const cam = this.cam, p = this.player, C = this.R.camera, mode = this.mode;
    if (mode === 'title') { cam.yaw += dt * 0.03; const a = cam.yaw; C.position.set(-106 + Math.sin(a * 4) * 5, 7.5 + Math.sin(a * 2.7) * 1.5, 10 + Math.cos(a * 4) * 12); C.lookAt(-40, 10, -6); this.focus = { x: -60, z: 0 }; this.wind.updateStreaks(dt, C, this.focus); return; }
    if (mode === 'play') {
      const k = 0.0042 * settings.camSens; if (input.mouse.dx || input.mouse.dy) { cam.yaw -= input.mouse.dx * k; cam.pitch = clamp(cam.pitch + input.mouse.dy * k * (settings.invertY ? -1 : 1), 0.06, 1.1); cam.manual = 2.5; }
      const kr = (input.held('camLeft') ? 1 : 0) - (input.held('camRight') ? 1 : 0); if (kr) { cam.yaw += kr * dt * 2.1 * settings.camSens; cam.manual = 1.2; }
      if (input.mouse.wheel) cam.dist = clamp(cam.dist + input.mouse.wheel * 0.7, 3.5, 11);
      cam.manual -= dt; if (cam.manual <= 0 && p.speed > 1 && p.fall <= 0) { const want = p.yaw + Math.PI; const d = angDiff(cam.yaw, want); if (Math.abs(d) < 2.4) cam.yaw += d * Math.min(1, dt * 0.7); }
    }
    let tx = p.x, tz = p.z, ty = p.y + 1.35, dist = cam.dist, pitch = cam.pitch;
    const n = this.dialogue.active && this.dialogue.ctx.npc; if (n) { tx = (p.x + n.x) / 2; tz = (p.z + n.z) / 2; ty = p.y + 1.45; dist = Math.min(dist, 5.4); }
    if (mode === 'ending') { tx = 128.6; tz = -110.3; ty = 1.3; dist = 5.2; cam.yaw += dt * 0.02; }
    const cafe = this.inCafe(tx, tz); if (cafe) { dist = Math.min(dist, 5.2); pitch = Math.min(pitch, 0.42); }
    cam.tgt.x = damp(cam.tgt.x, tx, 9, dt); cam.tgt.y = damp(cam.tgt.y, ty, 9, dt); cam.tgt.z = damp(cam.tgt.z, tz, 9, dt);
    if (Math.hypot(cam.tgt.x - tx, cam.tgt.z - tz) > 12) cam.tgt.set(tx, ty, tz);
    const dx = Math.sin(cam.yaw) * Math.cos(pitch), dy = Math.sin(pitch), dz = Math.cos(cam.yaw) * Math.cos(pitch);
    const fr = this.city.sight(cam.tgt.x, cam.tgt.z, cam.tgt.x + dx * dist, cam.tgt.z + dz * dist, cam.tgt.y + dy * dist * 0.6); const dd = Math.max(1.6, dist * fr - 0.3);
    cam.cd = dd < (cam.cd ?? dd) ? dd : damp(cam.cd ?? dd, dd, 3, dt);
    let cy = cam.tgt.y + dy * cam.cd; if (cafe) cy = Math.min(cy, this.city.cafeZone.ceil - 0.5);
    C.position.set(cam.tgt.x + dx * cam.cd, Math.max(cy, groundY(cam.tgt.x + dx * cam.cd, cam.tgt.z + dz * cam.cd) + 0.5), cam.tgt.z + dz * cam.cd); C.lookAt(cam.tgt.x, cam.tgt.y + 0.15, cam.tgt.z);
    this.focus = { x: p.x, z: p.z }; this.wind.updateStreaks(dt, C, this.focus);
  }
  ambience(dt) {
    const p = this.player, S = this.S, cafe = this.mode !== 'title' && this.inCafe(); const m = this.mode === 'title' ? 0.45 : this.wind.at(p.x, p.z);
    this.audio.wind(cafe ? 0.12 : m, this.wind.warn, cafe ? 1 : 0);
    this.day = damp(this.day, DAY[S.act] + (S.act === 2 ? clamp(S.t / 1500) * 0.25 : 0), 0.25, dt); this.R.setDaylight(this.day);
    this.shutV = damp(this.shutV, this.shutT, 6, dt); this.shutter.scale.y = Math.max(0.02, this.shutV); this.shutter.position.y = this.city.pawnPos.y + 3.1 - 0.95 * this.shutV; this.shutter.visible = this.shutV > 0.03;
    if (this.fireT > 0) { this.fireT -= dt; this.fire.children.forEach((f, i) => { const a = U.time.value * (5 + i) + i; f.position.set(Math.sin(a) * 0.14, 0.1 + ((a * 0.3) % 0.5), Math.cos(a * 1.3) * 0.14); f.scale.setScalar(0.5 + Math.abs(Math.sin(a * 2)) * clamp(this.fireT)); }); if (this.fireT <= 0) this.fire.visible = false; }
    if (this.typing) { this.clackT -= dt; if (this.clackT <= 0) { this.clackT = 0.09 + Math.random() * 0.22; this.audio.sfx(Math.random() < 0.04 ? 'ding' : 'clack', 0.35); } }
  }
  render() { if (this.mode === 'page' && this.page.cover) return; this.R.render(this.focus || this.player); }
}
