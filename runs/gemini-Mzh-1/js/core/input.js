(function (global) {
  'use strict';

  var PA = (global.PA = global.PA || {});

  var BITS = {
    RIGHT: 0,
    LEFT: 1,
    UP: 2,
    DOWN: 3,
    A: 4,
    B: 5,
    SELECT: 6,
    START: 7
  };

  var NAMES = ['RIGHT', 'LEFT', 'UP', 'DOWN', 'A', 'B', 'SELECT', 'START'];

  var KEY_MAP = {
    ArrowRight: 'RIGHT',
    KeyD: 'RIGHT',
    ArrowLeft: 'LEFT',
    KeyA: 'LEFT',
    ArrowUp: 'UP',
    KeyW: 'UP',
    ArrowDown: 'DOWN',
    KeyS: 'DOWN',
    KeyJ: 'A',
    KeyZ: 'A',
    Space: 'A',
    KeyK: 'B',
    KeyX: 'B',
    Backspace: 'B',
    ShiftLeft: 'SELECT',
    ShiftRight: 'SELECT',
    KeyC: 'SELECT',
    Enter: 'START',
    KeyP: 'START',
    Escape: 'START'
  };

  var keyboardMask = 0;
  var pointerMask = 0;
  var gamepadMask = 0;
  var virtualMask = 0;

  var currMask = 0;
  var prevMask = 0;
  var holdFrames = new Uint16Array(8);
  var activePointers = new Map(); // pointerId -> { zone, btns: [] }
  var dpadEl = null;

  function recomputePointerMask() {
    var m = 0;
    activePointers.forEach(function (entry) {
      for (var i = 0; i < entry.btns.length; i++) {
        var b = entry.btns[i];
        if (BITS[b] !== undefined) m |= 1 << BITS[b];
      }
    });
    pointerMask = m;
  }

  function resolveDpadButtons(clientX, clientY) {
    if (!dpadEl) return [];
    var rect = dpadEl.getBoundingClientRect();
    var cx = rect.left + rect.width / 2;
    var cy = rect.top + rect.height / 2;
    var dx = clientX - cx;
    var dy = clientY - cy;
    var r = Math.min(rect.width, rect.height) * 0.5;
    var dist = Math.hypot(dx, dy);
    if (dist < r * 0.14) return [];

    var deg = (Math.atan2(dy, dx) * 180) / Math.PI; // -180..180, 0=RIGHT, 90=DOWN
    if (deg >= -22.5 && deg < 22.5) return ['RIGHT'];
    if (deg >= 22.5 && deg < 67.5) return ['RIGHT', 'DOWN'];
    if (deg >= 67.5 && deg < 112.5) return ['DOWN'];
    if (deg >= 112.5 && deg < 157.5) return ['LEFT', 'DOWN'];
    if (deg >= 157.5 || deg < -157.5) return ['LEFT'];
    if (deg >= -157.5 && deg < -112.5) return ['LEFT', 'UP'];
    if (deg >= -112.5 && deg < -67.5) return ['UP'];
    return ['RIGHT', 'UP'];
  }

  function syncDomActiveStates(mask) {
    for (var i = 0; i < NAMES.length; i++) {
      var name = NAMES[i];
      var active = !!(mask & (1 << i));
      var els = document.querySelectorAll('[data-hw-btn="' + name + '"]');
      for (var j = 0; j < els.length; j++) {
        els[j].setAttribute('data-active', active ? 'true' : 'false');
      }
    }
    if (dpadEl) {
      dpadEl.setAttribute('data-up', mask & (1 << BITS.UP) ? 'true' : 'false');
      dpadEl.setAttribute('data-down', mask & (1 << BITS.DOWN) ? 'true' : 'false');
      dpadEl.setAttribute('data-left', mask & (1 << BITS.LEFT) ? 'true' : 'false');
      dpadEl.setAttribute('data-right', mask & (1 << BITS.RIGHT) ? 'true' : 'false');
    }
  }

  function pollGamepad() {
    if (!global.navigator || !global.navigator.getGamepads) {
      gamepadMask = 0;
      return;
    }
    var pads = global.navigator.getGamepads();
    var m = 0;
    for (var p = 0; p < pads.length; p++) {
      var gp = pads[p];
      if (!gp || !gp.connected) continue;
      if (gp.buttons[0] && gp.buttons[0].pressed) m |= 1 << BITS.A;
      if (gp.buttons[1] && gp.buttons[1].pressed) m |= 1 << BITS.B;
      if (gp.buttons[8] && gp.buttons[8].pressed) m |= 1 << BITS.SELECT;
      if (gp.buttons[9] && gp.buttons[9].pressed) m |= 1 << BITS.START;
      if (gp.buttons[12] && gp.buttons[12].pressed) m |= 1 << BITS.UP;
      if (gp.buttons[13] && gp.buttons[13].pressed) m |= 1 << BITS.DOWN;
      if (gp.buttons[14] && gp.buttons[14].pressed) m |= 1 << BITS.LEFT;
      if (gp.buttons[15] && gp.buttons[15].pressed) m |= 1 << BITS.RIGHT;
      if (gp.axes && gp.axes.length >= 2) {
        if (gp.axes[0] < -0.45) m |= 1 << BITS.LEFT;
        if (gp.axes[0] > 0.45) m |= 1 << BITS.RIGHT;
        if (gp.axes[1] < -0.45) m |= 1 << BITS.UP;
        if (gp.axes[1] > 0.45) m |= 1 << BITS.DOWN;
      }
      break;
    }
    gamepadMask = m;
  }

  function attachListeners() {
    global.addEventListener('keydown', function (e) {
      var tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      var btn = KEY_MAP[e.code];
      if (!btn) return;
      if (e.code.indexOf('Arrow') === 0 || e.code === 'Space') {
        e.preventDefault();
      }
      if (PA.audio) PA.audio.unlock();
      if (!(keyboardMask & (1 << BITS[btn]))) {
        keyboardMask |= 1 << BITS[btn];
        if (PA.audio) PA.audio.clickSwitch(true);
      }
    });

    global.addEventListener('keyup', function (e) {
      var btn = KEY_MAP[e.code];
      if (!btn) return;
      keyboardMask &= ~(1 << BITS[btn]);
    });

    global.addEventListener('blur', function () {
      keyboardMask = 0;
      activePointers.clear();
      recomputePointerMask();
    });

    dpadEl = document.getElementById('dpad-touch-zone');
    if (dpadEl) {
      dpadEl.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        if (PA.audio) PA.audio.unlock();
        try { dpadEl.setPointerCapture(e.pointerId); } catch (_err) {}
        var btns = resolveDpadButtons(e.clientX, e.clientY);
        activePointers.set(e.pointerId, { zone: 'dpad', btns: btns });
        recomputePointerMask();
        if (btns.length && PA.audio) PA.audio.clickSwitch(true);
        if (btns.length && navigator.vibrate) navigator.vibrate(7);
      });

      dpadEl.addEventListener('pointermove', function (e) {
        var entry = activePointers.get(e.pointerId);
        if (!entry || entry.zone !== 'dpad') return;
        var prevLen = entry.btns.length;
        entry.btns = resolveDpadButtons(e.clientX, e.clientY);
        recomputePointerMask();
        if (!prevLen && entry.btns.length && PA.audio) PA.audio.clickSwitch(true);
      });

      var endDpad = function (e) {
        if (activePointers.has(e.pointerId)) {
          activePointers.delete(e.pointerId);
          recomputePointerMask();
        }
      };
      dpadEl.addEventListener('pointerup', endDpad);
      dpadEl.addEventListener('pointercancel', endDpad);
    }

    var btnEls = document.querySelectorAll('[data-hw-btn]');
    for (var i = 0; i < btnEls.length; i++) {
      (function (el) {
        var btnName = el.getAttribute('data-hw-btn');
        if (!btnName || BITS[btnName] === undefined) return;
        el.addEventListener('pointerdown', function (e) {
          e.preventDefault();
          if (PA.audio) PA.audio.unlock();
          try { el.setPointerCapture(e.pointerId); } catch (_err) {}
          activePointers.set(e.pointerId, { zone: 'btn', btns: [btnName] });
          recomputePointerMask();
          if (PA.audio) PA.audio.clickSwitch(true);
          if (navigator.vibrate) navigator.vibrate(8);
        });
        var releaseBtn = function (e) {
          if (activePointers.has(e.pointerId)) {
            activePointers.delete(e.pointerId);
            recomputePointerMask();
          }
        };
        el.addEventListener('pointerup', releaseBtn);
        el.addEventListener('pointercancel', releaseBtn);
      })(btnEls[i]);
    }
  }

  PA.input = {
    BITS: BITS,
    NAMES: NAMES,
    init: function () {
      attachListeners();
    },
    step: function () {
      pollGamepad();
      prevMask = currMask;
      currMask = (keyboardMask | pointerMask | gamepadMask | virtualMask) & 0xff;
      for (var i = 0; i < 8; i++) {
        if (currMask & (1 << i)) {
          holdFrames[i] = holdFrames[i] < 65000 ? holdFrames[i] + 1 : 65000;
        } else {
          holdFrames[i] = 0;
        }
      }
      syncDomActiveStates(currMask);
    },
    held: function (btn) {
      var b = BITS[btn];
      return b !== undefined && !!(currMask & (1 << b));
    },
    pressed: function (btn) {
      var b = BITS[btn];
      return b !== undefined && !!((currMask & ~prevMask) & (1 << b));
    },
    released: function (btn) {
      var b = BITS[btn];
      return b !== undefined && !!((~currMask & prevMask) & (1 << b));
    },
    anyPressed: function () {
      return (currMask & ~prevMask) !== 0;
    },
    repeat: function (btn, initialFrames, intervalFrames) {
      var b = BITS[btn];
      if (b === undefined) return false;
      var f = holdFrames[b];
      if (f === 1) return true;
      var init = initialFrames || 16;
      var step = intervalFrames || 5;
      return f > init && (f - init) % step === 0;
    },
    getMask: function () {
      return currMask;
    },
    setVirtual: function (btn, down) {
      var b = BITS[btn];
      if (b === undefined) return;
      if (down) virtualMask |= 1 << b;
      else virtualMask &= ~(1 << b);
    },
    clearVirtual: function () {
      virtualMask = 0;
    }
  };
})(window);
