// Keyboard / mouse input with remappable bindings and a virtual layer for the autopilot.
export const ACTIONS = [
  ['forward', 'Walk forward'], ['back', 'Walk back'], ['left', 'Walk left'], ['right', 'Walk right'],
  ['run', 'Hurry'], ['interact', 'Talk / use'], ['carry', 'Pick up / put down'], ['brace', 'Brace against the wind'],
  ['camLeft', 'Turn camera left'], ['camRight', 'Turn camera right'], ['journal', 'Notebook'], ['guide', 'Which way? (show / hide)'], ['pause', 'Pause menu'],
];
export const DEFAULT_KEYS = {
  forward: 'KeyW', back: 'KeyS', left: 'KeyA', right: 'KeyD', run: 'ShiftLeft', interact: 'KeyE', carry: 'KeyF',
  brace: 'Space', camLeft: 'ArrowLeft', camRight: 'ArrowRight', journal: 'Tab', guide: 'KeyH', pause: 'Escape',
};
const LS = 'tt_keys_v1';

export const input = {
  keys: { ...DEFAULT_KEYS },
  down: new Set(),
  pressed: new Set(), // actions pressed this frame
  rawPressed: new Set(), // raw key codes pressed this frame
  mouse: { dx: 0, dy: 0, drag: false, wheel: 0 },
  virtual: { move: null, hold: new Set(), press: new Set() },
  capture: null, // function(code) for rebinding

  init(canvas) {
    try { Object.assign(this.keys, JSON.parse(localStorage.getItem(LS) || '{}')); } catch { /* ignore */ }
    addEventListener('keydown', (e) => {
      if (this.capture) { e.preventDefault(); const c = this.capture; this.capture = null; c(e.code); return; }
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (['Tab', 'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
      if (!e.repeat) { this.rawPressed.add(e.code); for (const a in this.keys) if (this.keys[a] === e.code) this.pressed.add(a); }
      this.down.add(e.code);
    });
    addEventListener('keyup', (e) => this.down.delete(e.code));
    addEventListener('blur', () => this.down.clear());
    canvas.addEventListener('mousedown', () => { this.mouse.drag = true; });
    addEventListener('mouseup', () => { this.mouse.drag = false; });
    addEventListener('mousemove', (e) => { if (this.mouse.drag) { this.mouse.dx += e.movementX; this.mouse.dy += e.movementY; } });
    canvas.addEventListener('wheel', (e) => { this.mouse.wheel += Math.sign(e.deltaY); }, { passive: true });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  },
  held(a) { return this.down.has(this.keys[a]) || this.virtual.hold.has(a); },
  hit(a) { return this.pressed.has(a) || this.virtual.press.has(a); },
  endFrame() { this.pressed.clear(); this.rawPressed.clear(); this.virtual.press.clear(); this.mouse.dx = 0; this.mouse.dy = 0; this.mouse.wheel = 0; },
  rebind(action, code) {
    for (const a in this.keys) if (this.keys[a] === code && a !== action) this.keys[a] = this.keys[action]; // swap on clash
    this.keys[action] = code;
    localStorage.setItem(LS, JSON.stringify(this.keys));
  },
  resetKeys() { this.keys = { ...DEFAULT_KEYS }; localStorage.removeItem(LS); },
  label(action) { return keyName(this.keys[action]); },
};
export function keyName(code) {
  if (!code) return '?';
  return code.replace(/^Key/, '').replace(/^Digit/, '').replace('ShiftLeft', 'Shift').replace('ShiftRight', 'R-Shift')
    .replace('ControlLeft', 'Ctrl').replace('ArrowLeft', '←').replace('ArrowRight', '→').replace('ArrowUp', '↑').replace('ArrowDown', '↓')
    .replace('Escape', 'Esc');
}
