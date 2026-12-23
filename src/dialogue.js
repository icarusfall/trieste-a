// Conversation runner: walks the script nodes, renders each line through Neda's partial understanding,
// lets the wind steal words, and offers "what does that mean?" when a friendly speaker loses her.
import { NODES, nameOf } from './story.js';
import { NAMES } from './gossip.js';
import { clamp } from './util.js';
import { GUESS } from './language.js';

const lower = (s) => s.replace(/^A /, 'the ');
export class Dialogue {
  constructor(G) { this.G = G; this.active = false; this.stack = []; this.ctx = {}; this.node = null; this.lastFrac = 1; this.unknown = []; this.asked = 0; this.view = null; this.cool = 0; }
  start(node, ctx = {}) {
    const G = this.G; this.active = true; this.ctx = ctx; this.unknown = []; this.asked = 0; this.lastFrac = 1; this.lastSpeaker = ctx.npc?.id || null;
    this.stack = []; this.goto(node); G.onDialogue(true, ctx); this.next();
  }
  goto(node) { this.node = typeof node === 'string' ? node : null; const steps = typeof node === 'string' ? NODES[node] : node; if (!steps) { console.warn('no node', node); this.stack = []; return; } this.stack = [{ steps, i: 0 }]; }
  end() { if (!this.active) return; this.active = false; this.stack = []; this.view = null; this.G.ui.dialogue(null); this.G.onDialogue(false, this.ctx); }
  next() {
    const G = this.G; let guard = 0;
    while (this.active && guard++ < 200) {
      const fr = this.stack[this.stack.length - 1]; if (!fr) { this.end(); return; }
      if (fr.i >= fr.steps.length) { this.stack.pop(); continue; }
      const st = fr.steps[fr.i++];
      if (st.if) {
        if (st.if(G, this.ctx)) {
          if (st.steps) { if ('go' in st) this.stack = [{ steps: [...st.steps, st.go ? { go: st.go } : { end: true }], i: 0 }]; else this.stack.push({ steps: st.steps, i: 0 }); }
          else if ('go' in st) { if (st.go) this.goto(st.go); else { this.end(); return; } }
        }
        continue;
      }
      if (st.do) { const r = st.do(G, this.ctx); if (Array.isArray(r)) this.stack.push({ steps: r, i: 0 }); continue; }
      if (st.go) { this.goto(st.go); continue; }
      if (st.end) { this.end(); return; }
      if (st.ch) { this.showChoices(st, fr); return; }
      this.showLine(st); return;
    }
  }
  showLine(st) {
    const G = this.G; let v;
    if (st.s && st.s !== 'neda') {
      const text = st.t.replace('{price}', G.price() + ' corone');
      const blow = G.blowProb(); G.lex.src = NAMES[st.s] || null; const r = G.lex.render(st.l, text, blow); G.lex.expose(r); G.lex.src = null; G.flushWords();
      this.lastFrac = r.blown.size ? Math.min(r.frac, 0.5) : r.frac; this.lastSpeaker = st.s;
      for (const k of r.unknown) if (!this.unknown.includes(k)) this.unknown.push(k);
      v = { kind: 'line', who: nameOf(G, st.s) || st.s, id: st.s, html: r.html, lang: st.l, pct: G.lex.percent(st.l), blown: r.blown.size > 0, st };
      const npc = G.people.by[st.s]; const plain = G.lex.plain(text); const dur = clamp(plain.length * 0.055, 1.2, 6);
      if (npc) npc.rig.talk = dur; G.audio.speak(st.s, plain, st.l);
      if (r.blown.size && !G.S.flags.blowHint) { G.S.flags.blowHint = true; G.toast('The wind took some of that. Press <b>R</b> to ask again — better still, wait for the gust to pass.', 7); }
    } else if (st.s === 'neda') { v = { kind: 'line', who: 'Neda', id: 'neda', html: '“' + st.plain + '”', lang: 'mk' }; G.audio.speak('neda', st.plain, 'mk'); }
    else if (st.th !== undefined) { let t = st.th; if (typeof t === 'function') t = t(G, this.ctx); if (Array.isArray(t)) t = this.lastFrac < 0.62 ? t[0] : t[1]; v = { kind: 'thought', who: 'Neda thinks', html: t }; }
    else if (st.n !== undefined) { let t = st.n; if (typeof t === 'function') t = t(G, this.ctx); v = { kind: 'narr', html: t }; }
    else { this.next(); return; }
    this.view = v; this.cool = 0.25; G.ui.dialogue(v);
  }
  showChoices(st, fr) {
    const G = this.G; // guess: an option that only makes sense while she has the word wrong; word: one that needs the word
    const opts = st.ch.filter((c) => (!c.if || c.if(G, this.ctx)) && (!c.guess || (G.lex.guesses && G.lex.words.get(c.guess) && !G.lex.knows(c.guess))) && (!c.word || G.lex.knows(c.word))).map((c) => ({ c, label: typeof c.t === 'function' ? c.t(G, this.ctx) : c.t }));
    // offer to ask about a word if the last speaker is someone who would bother to explain
    const sp = this.lastSpeaker; const friendly = sp && sp !== 'police' && (G.gossip.att[sp] ?? 0) >= -1;
    const unk = this.unknown.filter((k) => !G.lex.knows(k)).sort((a, b) => (GUESS[b] ? 1 : 0) - (GUESS[a] ? 1 : 0)); // the words she has wrong first
    if (friendly && unk.length && this.asked < 3) { const w = G.lex.words.get(unk[0]); if (w) opts.push({ ask: unk[0], label: `«${w.o}»…? Ask ${lower(nameOf(G, sp))} what that means.` }); }
    if (!opts.length) { this.next(); return; }
    this.view = { kind: 'choice', opts, st, fr }; this.cool = 0.3; G.ui.dialogue(this.view);
  }
  choose(i) {
    const v = this.view; if (!v || v.kind !== 'choice' || this.cool > 0) return; const o = v.opts[i]; if (!o) return; const G = this.G;
    G.audio.sfx('tick');
    if (o.ask) {
      const w = G.lex.words.get(o.ask); this.asked++; G.lex.src = NAMES[this.lastSpeaker] || null; G.lex.learn(o.ask); G.lex.src = null; G.flushWords(); v.fr.i--; // show the menu again afterwards
      this.stack.push({ steps: [{ n: `${nameOf(G, this.lastSpeaker)} acts it out, with feeling. «${w.o}»: ${w.g}.` }], i: 0 }); this.next(); return;
    }
    const c = o.c; if (c.do) c.do(G, this.ctx);
    const steps = []; if (c.say) steps.push({ s: 'neda', plain: c.say }); if (c.steps) steps.push(...c.steps);
    if (c.go) steps.push({ go: c.go }); else if (c.steps && this.node && /_hub$/.test(this.node)) steps.push({ go: this.node });
    this.unknown = [];
    if (steps.length) this.stack.push({ steps, i: 0 }); this.next();
  }
  advance() { if (!this.active || this.cool > 0 || !this.view) return; if (this.view.kind === 'choice') return; this.G.audio.stopVoice(); this.next(); }
  again() { const v = this.view; if (v && v.kind === 'line' && v.blown) { this.G.audio.stopVoice(); this.showLine(v.st); } }
  update(dt) { if (this.cool > 0) this.cool -= dt; }
}
