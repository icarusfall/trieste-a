// Language: Neda speaks Slavic languages, some Italian, a few words of English and no German.
// Script lines are written in the original language with per-word glosses:  word{gloss}  [two words]{gloss}
//   {+gloss}      known from the start          {?gloss}  a Slovene word she does not know
//   {wrong|right} a false friend: she "understands" the wrong meaning until someone corrects her
// What the player reads is what Neda understands. The rest stays foreign (and German stays in blackletter).
import { esc } from './util.js';

export const LANGS = {
  it: { name: 'Italian & Triestine', need: 2 }, sl: { name: 'Slovene', need: 1 }, de: { name: 'German', need: 3 }, en: { name: 'English', need: 2 },
};
const fam = (l) => (l === 'tr' ? 'it' : l);
const norm = (s) => s.toLowerCase().replace(/[.,!?;:«»"“”()…—–]/g, '').replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();
const RE = /(\[[^\]]+\]|[^\s{}\[\]]+)\{([^}]*)\}/g;

export class Lexicon {
  constructor() { this.words = new Map(); this.fresh = []; this.cache = new Map(); }
  parse(text) {
    if (this.cache.has(text)) return this.cache.get(text);
    const out = []; let last = 0, m; RE.lastIndex = 0;
    while ((m = RE.exec(text))) {
      if (m.index > last) out.push(text.slice(last, m.index));
      let o = m[1]; if (o[0] === '[') o = o.slice(1, -1);
      let g = m[2], plus = false, hard = false, ff = null;
      if (g[0] === '+') { plus = true; g = g.slice(1); } else if (g[0] === '?') { hard = true; g = g.slice(1); }
      if (g.includes('|')) { ff = g.split('|'); g = ff[1]; }
      // trailing punctuation stays outside the word
      const pm = o.match(/^(.*?)([.,!?;:…»]*)$/); out.push({ o: pm[1], g, plus, hard, ff, tail: pm[2] });
      last = RE.lastIndex;
    }
    if (last < text.length) out.push(text.slice(last));
    this.cache.set(text, out); return out;
  }
  key(lang, o) { return fam(lang) + ':' + norm(o); }
  entry(lang, tok) {
    const k = this.key(lang, tok.o); let w = this.words.get(k);
    if (!w) { w = { n: 0, k: tok.plus || (fam(lang) === 'sl' && !tok.hard && !tok.ff), o: norm(tok.o), g: tok.ff ? tok.ff[1] : tok.g, lang: fam(lang), ff: tok.ff ? tok.ff[0] : null, fixed: false, seen: false }; this.words.set(k, w); }
    return w;
  }
  knows(k) { const w = this.words.get(k); return !!(w && w.k); }
  /** Render a line as HTML. blow: probability that the wind takes each word. Returns {html, frac, unknown, toks, blown}. */
  render(lang, text, blow = 0, rnd = Math.random) {
    const toks = this.parse(text); let html = '', known = 0, total = 0; const unknown = [], blown = new Set();
    toks.forEach((t, i) => {
      if (typeof t === 'string') { html += esc(t); return; }
      total++; const w = this.entry(lang, t);
      if (blow > 0 && rnd() < blow) { blown.add(i); html += `<span class="w b">${'~'.repeat(Math.max(2, Math.min(7, t.o.length)))}</span>${esc(t.tail)}`; return; }
      if (w.ff && !w.fixed) { known++; html += `<span class="w k">${esc(cap(t.ff[0], t.o))}</span>${esc(t.tail)}`; return; }
      if (w.k) { known++; html += `<span class="w k">${esc(cap(t.g, t.o))}</span>${esc(t.tail)}`; }
      else { unknown.push(this.key(lang, t.o)); html += `<span class="w ${w.n > 0 ? 'f' : 'u'} l-${fam(lang)}">${esc(t.o)}</span>${esc(t.tail)}`; }
    });
    return { html, frac: total ? known / total : 1, unknown, toks, blown, lang };
  }
  /** Count a hearing of every word in a rendered line that the wind did not take. */
  expose(r) {
    r.toks.forEach((t, i) => {
      if (typeof t === 'string' || r.blown.has(i)) return; const w = this.entry(r.lang, t); w.seen = true;
      if (w.k) return; w.n++;
      if (w.n >= LANGS[w.lang].need) { w.k = true; this.fresh.push(w); }
    });
  }
  learn(k, quiet = false) { const w = this.words.get(k); if (w) { if (!w.k && !quiet) this.fresh.push(w); w.k = true; w.seen = true; } else { const [lang, o] = [k.slice(0, 2), k.slice(3)]; this.words.set(k, { n: 9, k: true, o, g: LEARN_GLOSS[k] || o, lang, ff: null, fixed: false, seen: true }); if (!quiet) this.fresh.push(this.words.get(k)); } }
  fix(k) { const w = this.words.get(k); if (w && w.ff && !w.fixed) { w.fixed = true; w.k = true; this.fresh.push({ ...w, corrected: true }); } }
  isFixed(k) { const w = this.words.get(k); return !!(w && w.fixed); }
  stats() { const s = {}; for (const l in LANGS) s[l] = { known: 0, seen: 0, list: [] }; for (const w of this.words.values()) { if (!w.seen) continue; const e = s[w.lang]; if (!e) continue; e.seen++; if (w.k) e.known++; e.list.push(w); } return s; }
  plain(text) { return this.parse(text).map((t) => (typeof t === 'string' ? t : t.o + t.tail)).join(''); }
  english(text) { return this.parse(text).map((t) => (typeof t === 'string' ? t : t.g + t.tail)).join(''); }
  save() { const o = {}; for (const [k, w] of this.words) if (w.n > 0 || w.seen || w.fixed) o[k] = [w.n, w.k ? 1 : 0, w.fixed ? 1 : 0, w.o, w.g, w.ff]; return o; }
  load(o) { this.words.clear(); for (const k in o) { const [n, kn, fx, orig, g, ff] = o[k]; this.words.set(k, { n, k: !!kn, fixed: !!fx, o: orig, g, lang: k.slice(0, 2), ff, seen: true }); } }
}
function cap(g, o) { return o && o[0] !== o[0].toLowerCase() && g ? g[0].toUpperCase() + g.slice(1) : g; }

// words that can be taught outright (signs, lessons) before they are ever heard in a sentence
export const LEARN_GLOSS = {
  'it:scrivere': 'to write', 'it:da scrivere': 'for writing', 'it:macchina': 'machine', 'it:macchine da scrivere': 'typewriters', 'it:cucire': 'to sew', 'it:cappello': 'hat', 'it:cappelli': 'hats', 'it:quaranta': 'forty',
  'it:pegni': 'pawned goods', 'it:pane': 'bread', 'it:tabacchi': 'tobacco', 'it:biglietto': 'ticket', 'it:ponte': 'bridge', 'it:sartoria': "tailor's", 'it:farmacia': 'pharmacy',
  'de:schreibmaschine': 'typewriter', 'de:schreibmaschinen': 'typewriters', 'de:hut': 'hat', 'de:hüte': 'hats', 'de:brot': 'bread', 'de:pfandleihe': 'pawnshop', 'de:ausweis': 'papers', 'de:halt': 'halt',
  'de:höllenmaschine': 'infernal machine (a bomb)', 'de:bitte': 'please', 'de:tabak': 'tobacco', 'de:schneiderei': "tailor's", 'de:apotheke': 'pharmacy', 'de:weitergehen': 'move along', 'de:statthalterei': "governor's office",
  'en:typewriter': 'typewriter',
};
