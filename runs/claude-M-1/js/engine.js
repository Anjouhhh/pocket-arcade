/* PA-1 runtime: 160x144 frame buffer, 4 tones, 8-bit input register,
   2 pulse + 1 noise audio channels, fixed 60 Hz update. */
(function () {
  'use strict';

  const W = 160, H = 144;
  const PAL = [[221, 239, 241], [134, 182, 199], [48, 96, 126], [12, 33, 53]]; // 0 light .. 3 dark
  const fb = new Uint8Array(W * H);

  /* ---------------- drawing ---------------- */
  const gfx = {
    W, H, fb,
    cls(c = 0) { fb.fill(c); },
    pset(x, y, c) { x |= 0; y |= 0; if (x >= 0 && y >= 0 && x < W && y < H) fb[y * W + x] = c; },
    pget(x, y) { x |= 0; y |= 0; return (x >= 0 && y >= 0 && x < W && y < H) ? fb[y * W + x] : -1; },
    rect(x, y, w, h, c) {
      x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h);
      const x0 = Math.max(0, x), y0 = Math.max(0, y), x1 = Math.min(W, x + w), y1 = Math.min(H, y + h);
      for (let yy = y0; yy < y1; yy++) fb.fill(c, yy * W + x0, yy * W + x1 > yy * W + x0 ? yy * W + x1 : yy * W + x0);
    },
    rectb(x, y, w, h, c) {
      gfx.rect(x, y, w, 1, c); gfx.rect(x, y + h - 1, w, 1, c); gfx.rect(x, y, 1, h, c); gfx.rect(x + w - 1, y, 1, h, c);
    },
    // ordered dither fill: level 0..4 (fraction of pixels in colour c)
    dither(x, y, w, h, c, level) {
      const M = [[0, 2], [3, 1]];
      x = Math.round(x); y = Math.round(y);
      for (let yy = Math.max(0, y); yy < Math.min(H, y + h); yy++)
        for (let xx = Math.max(0, x); xx < Math.min(W, x + w); xx++)
          if (M[yy & 1][xx & 1] < level) fb[yy * W + xx] = c;
    },
    line(x0, y0, x1, y1, c) {
      x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
      const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
      let err = dx + dy, n = 0;
      for (;;) {
        gfx.pset(x0, y0, c);
        if ((x0 === x1 && y0 === y1) || n++ > 600) break;
        const e2 = 2 * err;
        if (e2 >= dy) { err += dy; x0 += sx; }
        if (e2 <= dx) { err += dx; y0 += sy; }
      }
    },
    circ(cx, cy, r, c) {
      for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * 0.8) gfx.pset(cx + x, cy + y, c);
    },
    circb(cx, cy, r, c) {
      let x = r, y = 0, err = 1 - r;
      while (x >= y) {
        [[x, y], [y, x], [-y, x], [-x, y], [-x, -y], [-y, -x], [y, -x], [x, -y]].forEach(([a, b]) => gfx.pset(cx + a, cy + b, c));
        y++;
        if (err < 0) err += 2 * y + 1; else { x--; err += 2 * (y - x) + 1; }
      }
    },
    // sprite from array of strings; '.' transparent, '0'-'3' palette index
    spr(rows, x, y, flip = false, map = null) {
      x = Math.round(x); y = Math.round(y);
      for (let j = 0; j < rows.length; j++) {
        const row = rows[j];
        for (let i = 0; i < row.length; i++) {
          const ch = row[flip ? row.length - 1 - i : i];
          if (ch === '.') continue;
          let c = ch.charCodeAt(0) - 48;
          if (map) c = map[c];
          gfx.pset(x + i, y + j, c);
        }
      }
    }
  };

  /* ---------------- 3x5 bitmap font (original) ---------------- */
  const FONT_SRC = {
    A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111',
    F: '111100110100100', G: '011100101101011', H: '101101111101101', I: '111010010010111', J: '001001001101010',
    K: '101101110101101', L: '100100100100111', M: '101111111101101', N: '110101101101101', O: '010101101101010',
    P: '110101110100100', Q: '010101101110011', R: '110101110101101', S: '011100010001110', T: '111010010010010',
    U: '101101101101111', V: '101101101101010', W: '101101111111101', X: '101101010101101', Y: '101101010010010',
    Z: '111001010100111', 0: '111101101101111', 1: '010110010010111', 2: '110001010100111', 3: '110001010001110',
    4: '101101111001001', 5: '111100110001110', 6: '011100111101111', 7: '111001010010010', 8: '111101111101111',
    9: '111101111001110', ' ': '000000000000000', '.': '000000000000010', ',': '000000000010100', ':': '000010000010000',
    '!': '010010010000010', '?': '110001010000010', '-': '000000111000000', '+': '000010111010000', '/': '001001010100100',
    "'": '010010000000000', '(': '001010010010001', ')': '100010010010100', '%': '101001010100101', '>': '100010001010100',
    '<': '001010100010001', '=': '000111000111000', '*': '000101010101000', '#': '101111101111101', '_': '000000000000111',
    '^': '010111010010010', 'v': '010010010111010', '@': '010101111101011', '$': '011110010011110'
  };
  const FONT = {};
  for (const k in FONT_SRC) FONT[k] = FONT_SRC[k].split('').map(Number);

  gfx.text = function (str, x, y, c = 3, opt = {}) {
    str = String(str).toUpperCase();
    const s = opt.scale || 1, adv = 4 * s;
    if (opt.align === 'center') x = Math.round(x - (str.length * adv - s) / 2);
    else if (opt.align === 'right') x = Math.round(x - (str.length * adv - s));
    for (let n = 0; n < str.length; n++) {
      const g = FONT[str[n]] || FONT['?'];
      for (let i = 0; i < 15; i++) {
        if (!g[i]) continue;
        const px = x + n * adv + (i % 3) * s, py = y + Math.floor(i / 3) * s;
        if (opt.shadow !== undefined) gfx.rect(px + s, py + s, s, s, opt.shadow);
        gfx.rect(px, py, s, s, c);
      }
    }
    return str.length * adv;
  };
  gfx.textW = (str, scale = 1) => String(str).length * 4 * scale - scale;

  /* ---------------- input register ---------------- */
  const BTNS = ['up', 'down', 'left', 'right', 'a', 'b', 'start', 'select'];
  const sources = { key: {}, touch: {}, pad: {} };
  const input = { held: {}, pressed: {}, released: {}, reg: 0, listeners: [] };
  BTNS.forEach((b) => { input.held[b] = false; input.pressed[b] = false; input.released[b] = false; });
  let prevHeld = {};
  const latch = {};   // a press always lasts at least one frame, however quick the tap
  let anyNewPress = false;

  function rawHeld(b) { return !!(sources.key[b] || sources.touch[b] || sources.pad[b]); }
  input.set = function (src, b, v) {
    const was = rawHeld(b);
    sources[src][b] = v;
    const now = rawHeld(b);
    if (now && !was) { anyNewPress = true; latch[b] = true; input.listeners.forEach((fn) => fn(b, true)); }
    if (!now && was) input.listeners.forEach((fn) => fn(b, false));
  };
  input.clearSource = function (src) { BTNS.forEach((b) => { if (sources[src][b]) input.set(src, b, false); }); };
  input.isHeld = rawHeld;
  input.onChange = (fn) => input.listeners.push(fn);
  function sampleInput() {
    // gamepad (works offline, no permissions)
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const gp = pads && Array.from(pads).find((p) => p && p.connected);
    if (gp) {
      const ax = gp.axes[0] || 0, ay = gp.axes[1] || 0, B = (i) => !!(gp.buttons[i] && gp.buttons[i].pressed);
      const map = { up: B(12) || ay < -0.5, down: B(13) || ay > 0.5, left: B(14) || ax < -0.5, right: B(15) || ax > 0.5,
        a: B(0), b: B(1) || B(2), start: B(9), select: B(8) };
      BTNS.forEach((b) => { if (!!sources.pad[b] !== map[b]) input.set('pad', b, map[b]); });
    }
    let reg = 0;
    BTNS.forEach((b, i) => {
      // a rising edge since the last tick is always a fresh press, even if the button looked
      // held at the last tick (release and press again between two frames)
      const edge = !!latch[b];
      const h = rawHeld(b) || edge;
      latch[b] = false;
      input.pressed[b] = edge || (h && !prevHeld[b]);
      input.released[b] = !h && !!prevHeld[b];
      input.held[b] = h;
      prevHeld[b] = h;
      if (h) reg |= 1 << i;
    });
    input.reg = reg;
  }

  /* ---------------- audio: 2 pulse + 1 noise ---------------- */
  const audio = { ctx: null, master: null, analyser: null, muted: false, volume: 0.6 };
  audio.init = function () {
    if (audio.ctx) { if (audio.ctx.state === 'suspended') audio.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    audio.ctx = ctx;
    audio.master = ctx.createGain();
    audio.master.gain.value = audio.muted ? 0 : audio.volume * 0.5;
    audio.analyser = ctx.createAnalyser();
    audio.analyser.fftSize = 1024;
    audio.master.connect(audio.analyser);
    audio.analyser.connect(ctx.destination);
    const len = ctx.sampleRate;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    audio.noiseBuf = buf;
    audio.chan = [null, null, null];
  };
  audio.setMuted = function (m) {
    audio.muted = m;
    if (audio.master) audio.master.gain.setTargetAtTime(m ? 0 : audio.volume * 0.5, audio.ctx.currentTime, 0.02);
  };
  audio.setVolume = function (v) {
    audio.volume = v;
    if (audio.master && !audio.muted) audio.master.gain.setTargetAtTime(v * 0.5, audio.ctx.currentTime, 0.02);
  };
  // ch: 0/1 pulse, 2 noise. A new note on a channel cuts the previous one, like real hardware.
  audio.note = function (ch, freq, dur, opt = {}) {
    const ctx = audio.ctx;
    if (!ctx || ctx.state !== 'running') return;
    const t = ctx.currentTime + (opt.delay || 0);
    const prev = audio.chan[ch];
    if (prev && !opt.delay) { try { prev.g.gain.cancelScheduledValues(t); prev.g.gain.setTargetAtTime(0, t, 0.004); prev.src.stop(t + 0.03); } catch (e) { /* already stopped */ } }
    const g = ctx.createGain();
    const vol = (opt.vol !== undefined ? opt.vol : 0.5) * (ch === 2 ? 0.7 : 0.32);
    let src;
    if (ch === 2) {
      src = ctx.createBufferSource();
      src.buffer = audio.noiseBuf;
      src.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(freq, t);
      if (opt.slide) bp.frequency.exponentialRampToValueAtTime(Math.max(40, opt.slide), t + dur);
      bp.Q.value = 0.9;
      src.connect(bp); bp.connect(g);
    } else {
      src = ctx.createOscillator();
      src.type = opt.wave || 'square';
      src.frequency.setValueAtTime(freq, t);
      if (opt.slide) src.frequency.exponentialRampToValueAtTime(Math.max(20, opt.slide), t + dur);
      src.connect(g);
    }
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.004);
    g.gain.setValueAtTime(vol, t + Math.max(0.005, dur * 0.35));
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    g.connect(audio.master);
    src.start(t);
    src.stop(t + dur + 0.05);
    if (!opt.delay) audio.chan[ch] = { src, g };
  };
  const N = (n) => 440 * Math.pow(2, (n - 69) / 12); // midi -> Hz
  audio.N = N;
  audio.seq = function (ch, notes, step, opt = {}) {
    notes.forEach((n, i) => { if (n) audio.note(ch, N(n), step * (opt.len || 0.9), Object.assign({}, opt, { delay: i * step })); });
  };
  const SFX = {
    move: () => audio.note(0, 880, 0.03, { vol: 0.25 }),
    select: () => audio.note(0, 660, 0.06, { vol: 0.35, slide: 990 }),
    back: () => audio.note(0, 520, 0.06, { vol: 0.3, slide: 330 }),
    boot: () => { audio.seq(0, [72, 79, 84], 0.09, { vol: 0.45 }); audio.seq(1, [0, 0, 0, 88], 0.09, { vol: 0.35, len: 3 }); },
    pause: () => audio.seq(0, [76, 72], 0.05, { vol: 0.3 })
  };
  audio.sfx = (name) => SFX[name] && SFX[name]();

  /* ---------------- storage ---------------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('pa1.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('pa1.' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };

  /* ---------------- system: power, boot, menu, pause ---------------- */
  const games = [];
  const sys = {
    state: 'off',   // off | boot | menu | game | pause | eject
    t: 0, menuIndex: 0, pauseIndex: 0, game: null, bootTarget: null,
    frameMs: 0, fps: 60, listeners: {}
  };
  sys.on = (ev, fn) => { (sys.listeners[ev] = sys.listeners[ev] || []).push(fn); };
  sys.emit = (ev, a) => (sys.listeners[ev] || []).forEach((fn) => fn(a));

  sys.register = (g) => games.push(g);
  sys.games = games;
  sys.hiscore = (id) => store.get('hi.' + id, 0);
  sys.submitScore = (id, s) => { const h = sys.hiscore(id); if (s > h) { store.set('hi.' + id, s); return true; } return false; };

  sys.powerOn = function (target) {
    audio.init();
    if (sys.state !== 'off') return;
    sys.bootTarget = target || null;
    sys.state = 'boot'; sys.t = 0;
    sys.emit('power', true);
  };
  sys.powerOff = function () {
    sys.state = 'off'; sys.game = null;
    sys.emit('power', false); sys.emit('cart', null);
  };
  sys.insert = function (id) {
    audio.init();
    const idx = games.findIndex((g) => g.id === id);
    if (idx < 0) return;
    sys.menuIndex = idx;
    if (sys.state === 'off') { sys.powerOn(id); return; }
    sys.bootTarget = id;
    sys.state = 'eject'; sys.t = 0;
  };
  sys.startGame = function (g) {
    sys.game = g; sys.state = 'game'; sys.t = 0;
    g.init(api);
    sys.emit('cart', g);
  };
  sys.exitToMenu = function () {
    sys.game = null; sys.state = 'menu'; sys.t = 0;
    sys.emit('cart', null);
    audio.sfx('back');
  };

  const api = { gfx, input, audio, store, sys, W, H };

  function drawLogo(y, c = 3) {
    // PA-1 wordmark built from blocks
    const s = 3;
    gfx.text('PA-1', 80, y, c, { align: 'center', scale: s });
  }

  function updateSystem() {
    const I = input.pressed;
    sys.t++;
    switch (sys.state) {
      case 'off': gfx.cls(3); return;
      case 'boot': {
        const t = sys.t;
        gfx.cls(0);
        const y = Math.min(52, -20 + t * 1.6);
        drawLogo(y);
        if (t > 46) gfx.text('POCKET ARCADE', 80, 76, 2, { align: 'center' });
        if (t === 50) audio.sfx('boot');
        if (t > 62) {
          const lines = ['RAM 8192K OK', 'INPUT 8 BIT OK', 'AUDIO 2P+1N OK'];
          lines.forEach((l, i) => { if (t > 62 + i * 8) gfx.text(l, 80, 98 + i * 7, 1, { align: 'center' }); });
        }
        if (t > 110 || (t > 20 && (I.a || I.start))) {
          if (sys.bootTarget) { const g = games.find((x) => x.id === sys.bootTarget); sys.bootTarget = null; sys.startGame(g); }
          else { sys.state = 'menu'; sys.t = 0; }
        }
        return;
      }
      case 'eject': {
        // brief blank as the cartridge is swapped
        gfx.cls(sys.t < 10 ? 3 : 0);
        if (sys.t > 10) drawLogo(52, 2);
        if (sys.t > 34) { const g = games.find((x) => x.id === sys.bootTarget); sys.bootTarget = null; audio.sfx('select'); sys.startGame(g); }
        return;
      }
      case 'menu': return menu(I);
      case 'game':
        if (I.start && !(sys.game.ownsStart && sys.game.ownsStart())) { sys.state = 'pause'; sys.pauseIndex = 0; audio.sfx('pause'); sys.game.draw(api); drawPause(); return; }
        sys.game.update(api);
        sys.game.draw(api);
        return;
      case 'pause': {
        const opts = 3;
        if (I.up) { sys.pauseIndex = (sys.pauseIndex + opts - 1) % opts; audio.sfx('move'); }
        if (I.down) { sys.pauseIndex = (sys.pauseIndex + 1) % opts; audio.sfx('move'); }
        if (I.start || I.b) { sys.state = 'game'; audio.sfx('select'); }
        else if (I.a) {
          if (sys.pauseIndex === 0) { sys.state = 'game'; audio.sfx('select'); }
          else if (sys.pauseIndex === 1) { audio.sfx('select'); sys.startGame(sys.game); }
          else sys.exitToMenu();
        }
        if (sys.state === 'pause') { sys.game.draw(api); drawPause(); }
        return;
      }
    }
  }

  function drawPause() {
    gfx.dither(0, 0, W, H, 2, 2);
    gfx.rect(36, 44, 88, 58, 0); gfx.rectb(36, 44, 88, 58, 3); gfx.rectb(38, 46, 84, 54, 2);
    gfx.text('PAUSED', 80, 52, 3, { align: 'center', scale: 2 });
    ['RESUME', 'RESTART', 'BACK TO MENU'].forEach((s, i) => {
      const y = 70 + i * 9, sel = i === sys.pauseIndex;
      if (sel) { gfx.rect(44, y - 2, 72, 9, 3); gfx.text(s, 80, y, 0, { align: 'center' }); }
      else gfx.text(s, 80, y, 2, { align: 'center' });
    });
  }

  function menu(I) {
    const n = games.length;
    if (I.up) { sys.menuIndex = (sys.menuIndex + n - 1) % n; audio.sfx('move'); sys.emit('menu', games[sys.menuIndex]); }
    if (I.down) { sys.menuIndex = (sys.menuIndex + 1) % n; audio.sfx('move'); sys.emit('menu', games[sys.menuIndex]); }
    if (I.a || I.start) { audio.sfx('select'); sys.startGame(games[sys.menuIndex]); return; }
    gfx.cls(0);
    // header
    gfx.rect(0, 0, W, 15, 3);
    gfx.text('PA-1', 6, 5, 0);
    gfx.text('CHOOSE A CARTRIDGE', 154, 5, 1, { align: 'right' });
    const rowH = 34;
    games.forEach((g, i) => {
      const y = 21 + i * rowH, sel = i === sys.menuIndex;
      if (sel) { gfx.rect(4, y - 2, W - 8, rowH - 3, 3); }
      else gfx.rectb(4, y - 2, W - 8, rowH - 3, 1);
      const fg = sel ? 0 : 3, mid = sel ? 1 : 2;
      // cartridge icon
      gfx.rect(10, y + 2, 22, 24, sel ? 0 : 2);
      gfx.rect(12, y + 4, 18, 13, sel ? 3 : 0);
      g.icon(api, 13, y + 5, sel);
      for (let k = 0; k < 5; k++) gfx.rect(13 + k * 4, y + 22, 2, 3, sel ? 2 : 1);
      gfx.text(g.title, 40, y + 4, fg, { scale: 2 });
      gfx.text(g.tagline, 40, y + 16, mid);
      const hi = sys.hiscore(g.id);
      gfx.text('BEST ' + hi, 40, y + 23, mid);
      if (sel && (sys.t >> 4) & 1) gfx.text('>', 150, y + 10, 0);
    });
    gfx.text('A: PLAY   START: PAUSE IN GAME', 80, 137, 2, { align: 'center' });
  }

  /* ---------------- loop + present ---------------- */
  let canvas = null, ctx2d = null, img = null;
  sys.attach = function (cnv) {
    canvas = cnv;
    canvas.width = W; canvas.height = H;
    ctx2d = canvas.getContext('2d');
    img = ctx2d.createImageData(W, H);
  };
  function present() {
    if (!ctx2d) return;
    const d = img.data;
    for (let i = 0, j = 0; i < fb.length; i++, j += 4) {
      const c = PAL[fb[i]];
      d[j] = c[0]; d[j + 1] = c[1]; d[j + 2] = c[2]; d[j + 3] = 255;
    }
    ctx2d.putImageData(img, 0, 0);
  }

  let last = 0, acc = 0, fpsT = 0, fpsN = 0;
  const STEP = 1000 / 60;
  function frame(ts) {
    requestAnimationFrame(frame);
    if (!last) last = ts;
    let dt = ts - last; last = ts;
    if (dt > 250) dt = STEP; // tab was hidden
    acc += dt;
    fpsT += dt; fpsN++;
    if (fpsT >= 500) { sys.fps = Math.round(fpsN * 1000 / fpsT); fpsT = 0; fpsN = 0; }
    let steps = 0;
    const t0 = performance.now();
    while (acc >= STEP && steps < 4) { tick(); acc -= STEP; steps++; }
    if (steps === 4) acc = 0;
    if (steps) { present(); sys.frameMs = performance.now() - t0; sys.emit('frame', api); }
  }
  function tick() {
    sampleInput();
    if (sys.state === 'off' && anyNewPress && sys.autoPower) sys.powerOn();
    anyNewPress = false;
    updateSystem();
  }
  // Advance the machine by n frames without waiting for the display (used for automated play-testing).
  api.step = function (n = 1) { for (let i = 0; i < n; i++) tick(); present(); sys.emit('frame', api); };
  sys.autoPower = true;
  requestAnimationFrame(frame);

  window.PA = api;
})();
