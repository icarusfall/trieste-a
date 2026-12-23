// All interface is DOM over the canvas: HUD, subtitles, dialogue, notebook, menus. Styled as Secession print.
import { el, esc } from './util.js';
import { input, ACTIONS, keyName } from './input.js';
import { LANGS, GUESS } from './language.js';
import { TOPICS, NAMES } from './gossip.js';
import { SIGNS } from './story.js';

const SET_KEY = 'tt_settings_v1';
export const settings = Object.assign({ subtitles: true, subSize: 1, music: 0.7, sfx: 0.8, voice: 0.7, camSens: 1, invertY: false, quality: 1, hints: true, guesses: true }, (() => { try { return JSON.parse(localStorage.getItem(SET_KEY) || '{}'); } catch { return {}; } })());
export const saveSettings = () => localStorage.setItem(SET_KEY, JSON.stringify(settings));

export class UI {
  constructor(G) {
    this.G = G; const root = this.root = document.getElementById('ui');
    root.innerHTML = `
      <div id="hud">
        <div id="obj"><div class="cart-h">The errand</div><div id="obj-t"></div><button id="obj-w" tabindex="-1"></button></div>
        <div id="way"><div class="w-t"></div><div class="w-p"></div></div>
        <div id="vane"><div id="vane-dial"><div id="vane-arrow"></div></div><div id="vane-bars"></div><div id="vane-l">BORA</div></div>
        <div id="purse"></div>
        <div id="prompt"></div>
        <div id="brace">HOLD <b></b> — BRACE!</div>
        <div id="amb"></div>
        <div id="toasts"></div>
      </div>
      <div id="dlg"></div>
      <div id="menu"></div>
      <div id="card"></div>`;
    this.$ = (id) => document.getElementById(id);
    this.bars = []; for (let i = 0; i < 8; i++) { const b = el('i'); this.$('vane-bars').appendChild(b); this.bars.push(b); }
    this.menuStack = []; this.amb = []; this.dlgView = null; this.sel = 0;
    this.$('dlg').addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) G.dialogue.choose(+b.dataset.i); else if (e.target.closest('[data-again]')) G.dialogue.again(); else G.dialogue.advance(); });
    this.$('obj-w').onmousedown = (e) => e.preventDefault(); // keep the keyboard: Space is for bracing
    this.$('obj-w').onclick = () => { if (G.mode === 'play') G.way.toggle(); };
    this.applySettings();
  }
  applySettings() { document.documentElement.style.setProperty('--sub', settings.subSize); this.$('amb').style.display = settings.subtitles ? '' : 'none'; }
  showHud(v) { this.$('hud').style.display = v ? '' : 'none'; }

  // ---- HUD ---------------------------------------------------------------------------------------------------
  hud(dt) {
    const G = this.G, S = G.S, w = G.wind;
    const m = w.at(G.player.x, G.player.z);
    const rel = Math.atan2(w.dir.x, w.dir.z) - G.cam.yaw; // wind heading relative to camera
    this.$('vane-arrow').style.transform = `rotate(${(-rel * 180) / Math.PI + 180}deg)`;
    const n = Math.round(Math.min(1, m / 1.2) * 8); this.bars.forEach((b, i) => { b.className = i < n ? (i >= 6 ? 'on hot' : 'on') : ''; });
    this.$('vane').classList.toggle('warn', w.phase === 'warn' || (w.phase === 'peak' && m > 0.6));
    const need = G.needBrace(); this.$('brace').style.display = need && settings.hints ? 'block' : 'none'; if (need) this.$('brace').querySelector('b').textContent = input.label('brace');
    const key = S.money + '|' + S.items.join(',') + '|' + G.hatsHeld.length + '|' + S.pages + '|' + S.carry + '|' + S.damage;
    if (key !== this._pk) {
      this._pk = key; let h = `<span class="coin">${S.money}</span><span class="lbl">crowns</span>`;
      const names = { ticket: 'pawn ticket N° 1904', book: '“Senilità”', bread: 'a bread roll', news: '“Il Piccolo”' };
      for (const it of S.items) h += `<span class="item">${names[it] || it}</span>`;
      if (G.hatsHeld.length) h += `<span class="item">${G.hatsHeld.length} stray hat${G.hatsHeld.length > 1 ? 's' : ''}</span>`;
      if (S.flags.machine === 'typewriter') { h += '<span class="pages">'; for (let i = 0; i < 7; i++) h += `<i class="${i < S.pages ? 'on' : ''}"></i>`; h += '</span>'; }
      this.$('purse').innerHTML = h;
    }
    const o = G.objectiveText(); if (o !== this._ob) { this._ob = o; this.$('obj-t').textContent = o; }
    // ambient subtitle timeouts
    for (let i = this.amb.length - 1; i >= 0; i--) { const a = this.amb[i]; a.t -= dt; if (a.t <= 0) { a.e.remove(); this.amb.splice(i, 1); } }
  }
  /** The wayfinder's label. v: {x, y (percent of the picture), dir 'd'|'l'|'r', html} or null. */
  way(v) {
    const w = this.$('way'), lab = `<b>${input.label('guide')}</b> ${v ? 'hide the way' : 'which way?'}`; if (lab !== this._wl) { this._wl = lab; this.$('obj-w').innerHTML = lab; }
    if (!v) { if (this._wo) { this._wo = false; w.className = ''; } return; } this._wo = true;
    w.className = 'show ' + v.dir; w.style.left = v.x + '%'; w.style.top = v.y + '%'; if (v.html !== this._wh) { this._wh = v.html; w.firstElementChild.innerHTML = v.html; }
  }
  prompt(html) { if (html !== this._pr) { this._pr = html; const p = this.$('prompt'); p.innerHTML = html || ''; p.style.display = html ? 'block' : 'none'; } }
  /** Subtitle for speech heard in passing (shouts, overheard gossip) and captions for sounds. */
  ambient(who, html, dur = 5, cls = '') {
    const e = el('div', 'amb-line ' + cls, (who ? `<b>${esc(who)}</b> ` : '') + html); this.$('amb').appendChild(e); this.amb.push({ e, t: dur });
    while (this.amb.length > 4) { this.amb[0].e.remove(); this.amb.shift(); }
  }
  toast(html, dur = 4, cls = '') { for (const o of this.$('toasts').children) if (o.innerHTML === html) return; const e = el('div', 'toast ' + cls, html); this.$('toasts').appendChild(e); setTimeout(() => e.classList.add('out'), dur * 1000); setTimeout(() => e.remove(), dur * 1000 + 600); while (this.$('toasts').children.length > 2) this.$('toasts').firstChild.remove(); }

  // ---- dialogue ----------------------------------------------------------------------------------------------
  dialogue(v) {
    const d = this.$('dlg'); this.dlgView = v; this.sel = 0;
    if (!v) { d.className = ''; d.innerHTML = ''; return; }
    if (v.kind === 'choice') {
      d.className = 'show choice';
      d.innerHTML = '<div class="ch-h">Neda</div>' + v.opts.map((o, i) => `<button class="ch${o.ask ? ' ask' : ''}" data-i="${i}"><i>${i + 1}</i>${esc(o.label)}</button>`).join('');
      this.hilite();
    } else {
      d.className = 'show ' + v.kind + (v.id ? ' sp-' + v.id : '');
      d.innerHTML = (v.who ? `<div class="who">${esc(v.who)}${v.lang && LANG_TAG[v.lang] ? `<span class="lang">${LANG_TAG[v.lang]}${v.pct != null ? ` · I follow ${v.pct}%` : ''}</span>` : ''}</div>` : '') + `<div class="txt">${v.html}</div>` +
        `<div class="more">${v.blown ? '<span data-again="1"><b>R</b> “Come? Again?”</span> · ' : ''}<b>${input.label('interact')}</b> ▸</div>`;
    }
  }
  hilite() { [...this.$('dlg').querySelectorAll('.ch')].forEach((b, i) => b.classList.toggle('sel', i === this.sel)); }
  dialogueKeys() {
    const v = this.dlgView, G = this.G; if (!v) return;
    if (v.kind === 'choice') {
      const n = v.opts.length;
      if (input.rawPressed.has('ArrowDown') || input.hit('back')) { this.sel = (this.sel + 1) % n; this.hilite(); }
      if (input.rawPressed.has('ArrowUp') || input.hit('forward')) { this.sel = (this.sel + n - 1) % n; this.hilite(); }
      for (let i = 0; i < n; i++) if (input.rawPressed.has('Digit' + (i + 1)) || input.rawPressed.has('Numpad' + (i + 1))) { G.dialogue.choose(i); return; }
      if (input.hit('interact') || input.rawPressed.has('Enter')) G.dialogue.choose(this.sel);
    } else {
      if (input.rawPressed.has('KeyR')) G.dialogue.again();
      else if (input.hit('interact') || input.rawPressed.has('Enter') || input.hit('brace')) G.dialogue.advance();
    }
  }

  // ---- notebook ----------------------------------------------------------------------------------------------
  journal(tab = this._tab || 'errand') {
    this._tab = tab; const G = this.G, S = G.S;
    let body = '';
    if (tab === 'errand') {
      body = `<h3>What I am supposed to be doing</h3><p>${esc(G.objectiveText())}</p><h3>What I have</h3><p>${S.money} crowns${S.items.length ? ', ' + S.items.map((i) => ({ ticket: 'pawn ticket N° 1904', book: 'Signor Schmitz’s novel', bread: 'a bread roll', news: 'a newspaper' }[i] || i)).join(', ') : ''}.</p>` +
        (S.flags.machine === 'typewriter' ? `<p>Pages of the chapter still with the machine: <b>${S.pages}</b> of 7. Knocks it has taken: ${S.damage}.</p>` : '') +
        `<h3>How to get about</h3><p>Lost? <b>${input.label('guide')}</b> lays a trail to the next useful person. Press it again to put it away.</p><p>The bora blows from the hills to the sea. Streets that run with it are wind tunnels; cross streets and the old town are sheltered. Ropes are strung along the worst pavements: walk beside one and you hold on. In a gust, brace (<b>${input.label('brace')}</b>) or be moved.</p>` +
        `<p>Hats that blow off can be caught by running into them. Their owners pay to have them back.</p>`;
    } else if (tab === 'words') {
      const st = G.lex.stats(); body = '<p class="note">Words turn from foreign to plain as I hear them often enough, read them on a three-language sign, get someone to act them out, or catch a newspaper going past on the wind.</p>';
      const G2 = [...G.lex.words.entries()].filter(([k, w]) => w.seen && !w.k && w.guessed && GUESS[k]);
      if (G2.length) body += '<h3>What I think I heard</h3><div class="guess">' + G2.slice(-14).reverse().map(([k, w]) => `<div><i class="l-${w.lang}">«${esc(w.o)}»</i> <b>${esc(GUESS[k])}?</b>${w.from ? ` <small>${esc(w.from)}</small>` : ''}</div>`).join('') + '</div>';
      const un = Object.keys(SIGNS).filter((k) => !S.flags['sign_' + k]).map((k) => SIGN_AT[k]).filter(Boolean);
      if (un.length) body += `<p class="note">Signs in three languages I have not stopped to read: ${un.join('; ')}.</p>`;
      for (const l of ['it', 'sl', 'de', 'en']) {
        const e = st[l], pct = e.seen ? Math.round((e.known / e.seen) * 100) : 0;
        body += `<h3>${LANGS[l].name} <span class="pct">${e.known} of ${e.seen} met</span></h3><div class="bar"><i style="width:${pct}%"></i></div><div class="words">` +
          e.list.filter((w) => l !== 'sl' || w.ff || w.n > 0).sort((a, b) => (a.k === b.k ? a.o.localeCompare(b.o) : a.k ? -1 : 1)).slice(0, 80).map((w) => `<span class="${w.k ? 'k' : 'u'} l-${l}">${esc(w.o)}${w.k ? ` <em>${esc(w.ff && !w.fixed ? w.ff : w.g)}</em>` : ''}</span>`).join('') + '</div>';
      }
    } else {
      const g = G.gossip; body = '<p class="note">What I do, people see. What people see, they tell. What they tell is seldom what they saw.</p>';
      const back = Object.keys(TOPICS).filter((t) => g.returned[t]);
      if (!back.length) body += '<p>Nothing has come back to me yet. That does not mean nothing is being said.</p>';
      for (const t of back) {
        const who = Object.keys(g.returned).find((k) => k.startsWith(t + ':')).split(':')[1]; const hops = g.trace(who, t);
        body += `<h3>${TOPICS[t].name}</h3><div class="chain">`;
        body += hops.map((h) => `<div class="hop"><b>${NAMES[h.from] === 'Neda' ? 'What I did' : NAMES[h.from]}</b> → <b>${NAMES[h.to]}</b>${h.place ? ` <span class="pl">(${esc(h.place)})</span>` : ''}<br>“…${esc(TOPICS[t].en[h.stage - 1])}.”</div>`).join('');
        body += `<div class="hop back">…and ${NAMES[who]} said it to my face.</div></div>`;
      }
      if (G.heardLog.length) { body += '<h3>Overheard</h3>'; body += G.heardLog.slice(-8).reverse().map((h) => `<p class="over"><b>${NAMES[h.from]}</b> to <b>${NAMES[h.to]}</b>: ${h.html}</p>`).join(''); }
      body += `<h3>How people feel about me</h3><div class="att">` + Object.keys(g.att).filter((n) => n !== 'isabel').map((n) => `<span>${NAMES[n]} ${att(g.att[n])}</span>`).join('') + '</div>';
    }
    this.openMenu(`<div class="panel book"><div class="tabs">${[['errand', 'The errand'], ['words', 'Words'], ['talk', 'Talk of the town']].map(([k, n]) => `<button data-tab="${k}" class="${k === tab ? 'on' : ''}">${n}</button>`).join('')}</div><div class="scroll">${body}</div><div class="foot"><b>${input.label('journal')}</b> close</div></div>`, 'journal');
    this.$('menu').querySelectorAll('[data-tab]').forEach((b) => (b.onclick = () => this.journal(b.dataset.tab)));
  }

  // ---- menus -------------------------------------------------------------------------------------------------
  openMenu(html, name) { const m = this.$('menu'); m.innerHTML = html; m.className = 'show m-' + name; this.menuName = name; }
  closeMenu() { const m = this.$('menu'); m.className = ''; m.innerHTML = ''; this.menuName = null; }
  title() {
    const G = this.G, has = G.saves.some((s) => s);
    this.openMenu(`<div class="title"><div class="t-top">Trieste · Februar 1912 · Trst</div><h1>The Typewriter<br><span>of Trieste</span></h1><div class="t-sub">a comedy in a high wind</div>
      <div class="t-menu"><button data-a="new">New game</button>${has ? '<button data-a="cont">Continue</button><button data-a="load">Load</button>' : ''}<button data-a="opt">Options</button><button data-a="credits">Credits</button></div>
      <div class="t-foot">${keyName(input.keys.forward)}${keyName(input.keys.left)}${keyName(input.keys.back)}${keyName(input.keys.right)} walk · drag mouse or ←→ look · ${input.label('interact')} talk · ${input.label('brace')} brace · ${input.label('carry')} carry · ${input.label('guide')} which way?</div></div>`, 'title');
    this.bind({ new: () => G.newGame(), cont: () => G.loadLatest(), load: () => this.slots('load', 'title'), opt: () => this.options('title'), credits: () => this.credits() });
  }
  pause() {
    const G = this.G;
    this.openMenu(`<div class="panel"><h2>Paused</h2><div class="list"><button data-a="res">Back to the wind</button><button data-a="save">Save</button><button data-a="load">Load</button><button data-a="opt">Options</button><button data-a="quit">Quit to title</button></div></div>`, 'pause');
    this.bind({ res: () => G.resume(), save: () => this.slots('save', 'pause'), load: () => this.slots('load', 'pause'), opt: () => this.options('pause'), quit: () => G.toTitle() });
  }
  slots(mode, back) {
    const G = this.G; G.readSaves();
    const row = (s, i) => `<button data-s="${i}" ${mode === 'load' && !s ? 'disabled' : ''}><b>${i === 0 ? 'Autosave' : 'Slot ' + i}</b> ${s ? esc(s.label) + ' <em>' + new Date(s.when).toLocaleString() + '</em>' : '<em>empty</em>'}</button>`;
    this.openMenu(`<div class="panel"><h2>${mode === 'save' ? 'Save' : 'Load'}</h2><div class="list">${G.saves.map((s, i) => (mode === 'save' && i === 0 ? '' : row(s, i))).join('')}<button data-a="back">Back</button></div></div>`, 'slots');
    this.$('menu').querySelectorAll('[data-s]').forEach((b) => (b.onclick = () => { const i = +b.dataset.s; if (mode === 'save') { G.save(i); this.slots('save', back); this.toast('Saved.'); } else G.load(i); }));
    this.bind({ back: () => (back === 'title' ? this.title() : this.pause()) });
  }
  options(back) {
    const G = this.G; const s = settings;
    const rng = (k, label, min = 0, max = 1, step = 0.05) => `<label>${label}<input type="range" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${s[k]}"></label>`;
    const chk = (k, label) => `<label>${label}<input type="checkbox" data-k="${k}" ${s[k] ? 'checked' : ''}></label>`;
    this.openMenu(`<div class="panel wide"><h2>Options</h2><div class="cols"><div>
      <h3>Sound</h3>${rng('music', 'Music')}${rng('sfx', 'Wind and effects')}${rng('voice', 'Voices')}
      <h3>Text</h3>${chk('subtitles', 'Subtitles for overheard speech and sounds')}${rng('subSize', 'Text size', 0.8, 1.6, 0.1)}${chk('hints', 'Hints')}${chk('guesses', 'Neda’s wrong guesses beside unknown words')}
      <h3>Camera and picture</h3>${rng('camSens', 'Look sensitivity', 0.3, 2.5, 0.1)}${chk('invertY', 'Invert vertical look')}${rng('quality', 'Render scale', 0.5, 1.5, 0.25)}
      </div><div><h3>Keys</h3><div class="keys">${ACTIONS.map(([a, n]) => `<div><span>${n}</span><button data-key="${a}">${keyName(input.keys[a])}</button></div>`).join('')}</div><button data-a="reset">Reset keys</button></div></div>
      <div class="list"><button data-a="back">Back</button></div></div>`, 'options');
    this.$('menu').querySelectorAll('[data-k]').forEach((i) => (i.oninput = () => { s[i.dataset.k] = i.type === 'checkbox' ? i.checked : +i.value; saveSettings(); this.applySettings(); G.applySettings(); }));
    this.$('menu').querySelectorAll('[data-key]').forEach((b) => (b.onclick = () => { b.textContent = 'press a key…'; b.classList.add('wait'); input.capture = (code) => { if (code !== 'Escape' || b.dataset.key === 'pause') input.rebind(b.dataset.key, code); this.options(back); }; }));
    this.bind({ back: () => (back === 'title' ? this.title() : this.pause()), reset: () => { input.resetKeys(); this.options(back); } });
  }
  credits() {
    this.openMenu(`<div class="panel wide"><h2>Credits</h2><div class="scroll"><p>Everything you see and hear was made for this game in code: models, textures, animation, music, voices and sound. No asset packs. No generated images, models or audio.</p>
      <p><b>Engine</b> three.js (MIT). <b>Fonts</b> Federo, Alegreya and UnifrakturMaguntia (SIL Open Font License), Special Elite (Apache 2.0).</p>
      <p><b>With apologies to</b> James Joyce, Ettore Schmitz, Isabel Lady Burton (d. 1896, and here regardless), the Imperial and Royal Police, and the Caffè San Marco, which opened in 1914.</p>
      <p>The bora is real. So are the ropes.</p></div><div class="list"><button data-a="back">Back</button></div></div>`, 'credits');
    this.bind({ back: () => this.title() });
  }
  bind(map) { this.$('menu').querySelectorAll('[data-a]').forEach((b) => (b.onclick = () => { this.G.audio.sfx('tick'); map[b.dataset.a] && map[b.dataset.a](); })); }

  /** Full-screen intertitle cards (prologue, endings). cards: [{h, t}] ; returns a promise. */
  cards(cards, cls = '') {
    return new Promise((res) => {
      const c = this.$('card'); let i = -1; const G = this.G;
      const show = () => { i++; if (i >= cards.length) { c.className = ''; c.innerHTML = ''; c.onclick = null; this.cardNext = null; res(); return; } const k = cards[i]; c.className = 'show ' + cls + ' ' + (k.cls || ''); c.innerHTML = `<div class="card-in">${k.h ? `<h2>${k.h}</h2>` : ''}<p>${k.t}</p><div class="more"><b>${input.label('interact')}</b> ▸</div></div>`; G.audio.sfx('clack'); };
      this.cardNext = show; c.onclick = show; show();
    });
  }
}
const SIGN_AT = { typewriter: 'the typewriter shop on the Corso', hats: 'the hatter on the Corso', tabak: 'the tobacconist on the Acquedotto', bread: 'the baker at the edge of the Old Town', pawn: 'the pawnshop', gov: 'the government palace on the Piazza', tailor: 'the tailor', pharm: 'the pharmacy', arch: 'the Roman arch' };
const LANG_TAG = { it: 'Italian', tr: 'Triestine', sl: 'Slovene', de: 'German', en: 'English' };
function att(v) { return v >= 2 ? '♥♥' : v === 1 ? '♥' : v === 0 ? '·' : v === -1 ? '✗' : '✗✗'; }
