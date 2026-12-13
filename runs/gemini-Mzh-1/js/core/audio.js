(function (global) {
  'use strict';

  var PA = (global.PA = global.PA || {});
  var ctx = null;
  var masterGain = null;
  var analyser = null;
  var noiseBuffer = null;
  var muted = !!(PA.state && PA.state.getSettings().muted);
  var volume = PA.state ? PA.state.getSettings().volume : 0.7;

  function ensureContext() {
    if (ctx) {
      if (ctx.state === 'suspended') {
        ctx.resume().catch(function () {});
      }
      return ctx;
    }
    var AudioCtx = global.AudioContext || global.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = muted ? 0 : volume;
      analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.65;
      masterGain.connect(analyser);
      analyser.connect(ctx.destination);

      // Pre-generate 1s LFSR-style white noise buffer
      var sr = ctx.sampleRate;
      noiseBuffer = ctx.createBuffer(1, sr, sr);
      var data = noiseBuffer.getChannelData(0);
      var lfsr = 0x7fff;
      for (var i = 0; i < sr; i++) {
        var bit = ((lfsr >> 0) ^ (lfsr >> 1)) & 1;
        lfsr = (lfsr >> 1) | (bit << 14);
        data[i] = (lfsr & 1) ? 0.85 : -0.85;
      }
    } catch (_e) {
      ctx = null;
    }
    return ctx;
  }

  function unlock() {
    ensureContext();
  }

  function tone(opts) {
    if (muted) return;
    var c = ensureContext();
    if (!c || !masterGain) return;
    var now = c.currentTime + (opts.delay || 0);
    var dur = Math.max(0.01, opts.duration || 0.08);
    var osc = c.createOscillator();
    var gain = c.createGain();
    osc.type = opts.type || 'square';
    osc.frequency.setValueAtTime(Math.max(30, opts.freq || 440), now);
    if (opts.endFreq && opts.endFreq !== opts.freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, opts.endFreq), now + dur);
    }
    var peak = Math.min(0.45, Math.max(0.001, opts.gain || 0.14));
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(now);
    osc.stop(now + dur + 0.01);
  }

  function noise(opts) {
    if (muted) return;
    var c = ensureContext();
    if (!c || !masterGain || !noiseBuffer) return;
    var now = c.currentTime + (opts.delay || 0);
    var dur = Math.max(0.01, opts.duration || 0.12);
    var src = c.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;

    var filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(opts.bandFreq || 1200, now);
    filter.Q.setValueAtTime(opts.q || 1.2, now);

    var gain = c.createGain();
    var peak = Math.min(0.45, Math.max(0.001, opts.gain || 0.18));
    gain.gain.setValueAtTime(peak, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    src.start(now);
    src.stop(now + dur + 0.01);
  }

  PA.audio = {
    unlock: unlock,
    setMuted: function (m) {
      muted = !!m;
      if (masterGain && ctx) {
        masterGain.gain.setTargetAtTime(muted ? 0 : volume, ctx.currentTime, 0.01);
      }
      if (PA.state) PA.state.updateSettings({ muted: muted });
    },
    isMuted: function () {
      return muted;
    },
    setVolume: function (v) {
      volume = Math.max(0, Math.min(1, v));
      if (masterGain && ctx && !muted) {
        masterGain.gain.setTargetAtTime(volume, ctx.currentTime, 0.01);
      }
      if (PA.state) PA.state.updateSettings({ volume: volume });
    },
    getWaveform: function (uint8Array) {
      if (!analyser || !ctx || ctx.state !== 'running' || muted) {
        uint8Array.fill(128);
        return false;
      }
      analyser.getByteTimeDomainData(uint8Array);
      return true;
    },
    tone: tone,
    noise: noise,
    clickSwitch: function (down) {
      noise({ duration: 0.009, gain: down ? 0.06 : 0.035, bandFreq: down ? 3200 : 2400, q: 2.2 });
    },
    clunkCartridge: function () {
      tone({ type: 'triangle', freq: 170, endFreq: 72, duration: 0.055, gain: 0.2 });
      tone({ type: 'square', freq: 520, endFreq: 780, duration: 0.045, gain: 0.08, delay: 0.055 });
    },
    powerSwitch: function (on) {
      noise({ duration: 0.016, gain: 0.09, bandFreq: 1900, q: 1.5 });
      if (on) {
        tone({ type: 'square', freq: 987.77, duration: 0.09, gain: 0.14, delay: 0.08 });
        tone({ type: 'square', freq: 1318.51, duration: 0.24, gain: 0.15, delay: 0.17 });
      } else {
        tone({ type: 'triangle', freq: 440, endFreq: 95, duration: 0.22, gain: 0.14 });
      }
    },
    sfxMenuMove: function () {
      tone({ type: 'square', freq: 620, endFreq: 740, duration: 0.038, gain: 0.09 });
    },
    sfxConfirm: function () {
      tone({ type: 'square', freq: 660, duration: 0.06, gain: 0.12 });
      tone({ type: 'square', freq: 990, duration: 0.11, gain: 0.13, delay: 0.06 });
    },
    sfxBack: function () {
      tone({ type: 'square', freq: 520, endFreq: 310, duration: 0.09, gain: 0.1 });
    },
    sfxLaser: function () {
      tone({ type: 'square', freq: 1180, endFreq: 280, duration: 0.075, gain: 0.09 });
    },
    sfxHit: function () {
      noise({ duration: 0.07, gain: 0.14, bandFreq: 1100, q: 1.0 });
      tone({ type: 'square', freq: 240, endFreq: 90, duration: 0.06, gain: 0.1 });
    },
    sfxExplosion: function () {
      noise({ duration: 0.28, gain: 0.24, bandFreq: 420, q: 0.8 });
      tone({ type: 'sawtooth', freq: 150, endFreq: 42, duration: 0.26, gain: 0.16 });
    },
    sfxPowerup: function () {
      tone({ type: 'square', freq: 523.25, duration: 0.06, gain: 0.11 });
      tone({ type: 'square', freq: 659.25, duration: 0.06, gain: 0.11, delay: 0.055 });
      tone({ type: 'square', freq: 783.99, duration: 0.06, gain: 0.11, delay: 0.11 });
      tone({ type: 'square', freq: 1046.5, duration: 0.14, gain: 0.13, delay: 0.165 });
    },
    sfxJump: function () {
      tone({ type: 'square', freq: 290, endFreq: 690, duration: 0.11, gain: 0.11 });
    },
    sfxDash: function () {
      noise({ duration: 0.11, gain: 0.16, bandFreq: 2200, q: 1.2 });
      tone({ type: 'triangle', freq: 780, endFreq: 260, duration: 0.1, gain: 0.12 });
    },
    sfxBounce: function () {
      tone({ type: 'square', freq: 440, endFreq: 580, duration: 0.045, gain: 0.1 });
    },
    sfxCombo: function (step) {
      var base = 440 * Math.pow(1.12246, Math.min(12, step || 0));
      tone({ type: 'square', freq: base, duration: 0.07, gain: 0.11 });
      tone({ type: 'square', freq: base * 1.5, duration: 0.09, gain: 0.09, delay: 0.045 });
    },
    sfxGameOver: function () {
      tone({ type: 'square', freq: 493.88, duration: 0.12, gain: 0.13 });
      tone({ type: 'square', freq: 440.0, duration: 0.12, gain: 0.13, delay: 0.13 });
      tone({ type: 'square', freq: 392.0, duration: 0.12, gain: 0.13, delay: 0.26 });
      tone({ type: 'sawtooth', freq: 261.63, endFreq: 130, duration: 0.36, gain: 0.14, delay: 0.39 });
    },
    sfxStageClear: function () {
      var notes = [523.25, 659.25, 783.99, 1046.5];
      for (var i = 0; i < notes.length; i++) {
        tone({ type: 'square', freq: notes[i], duration: 0.09, gain: 0.12, delay: i * 0.08 });
      }
      tone({ type: 'square', freq: 1318.51, duration: 0.22, gain: 0.14, delay: 0.34 });
    }
  };
})(window);
