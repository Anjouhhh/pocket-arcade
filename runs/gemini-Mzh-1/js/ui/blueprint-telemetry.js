(function (global) {
  'use strict';

  var PA = (global.PA = global.PA || {});
  var oscCanvas = null;
  var oscCtx = null;
  var waveBuf = new Uint8Array(256);
  var lastMask = -1;
  var lastViewKey = '';

  function renderRomRack() {
    var containers = document.querySelectorAll('.rom-rack-list');
    var games = PA.games || [];
    var status = PA.os.getStatus();
    var activeId = status.activeGame ? status.activeGame.id : status.selectedGame ? status.selectedGame.id : '';

    for (var c = 0; c < containers.length; c++) {
      var rack = containers[c];
      rack.innerHTML = '';
      for (var i = 0; i < games.length; i++) {
        (function (g) {
          var isInserted = status.activeGame && status.activeGame.id === g.id;
          var isFocused = !status.activeGame && status.selectedGame && status.selectedGame.id === g.id;
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'rom-card' + (isInserted ? ' is-active' : isFocused ? ' is-selected' : '');
          btn.setAttribute('data-rom-id', g.id);

          var hi = String(PA.state.getHighScore(g.id)).padStart(6, '0');
          btn.innerHTML =
            '<div class="rom-card-top">' +
              '<span class="rom-code">' + g.code + '</span>' +
              '<span class="rom-badge">' + (isInserted ? 'INSERTED ●' : 'LOAD ▶') + '</span>' +
            '</div>' +
            '<div class="rom-title">' + g.title + '</div>' +
            '<div class="rom-sub">' + g.subtitle + '</div>' +
            '<div class="rom-meta"><span>' + g.genre + '</span><span>HI ' + hi + '</span></div>';

          btn.addEventListener('click', function () {
            PA.audio.unlock();
            PA.os.launchGameById(g.id);
            var drawer = document.getElementById('blueprint-drawer');
            if (drawer) drawer.classList.remove('is-open');
          });
          rack.appendChild(btn);
        })(games[i]);
      }
    }
    lastViewKey = (status.activeGame ? status.activeGame.id : '') + ':' + (status.selectedGame ? status.selectedGame.id : '');
  }

  function renderControlLegend() {
    var status = PA.os.getStatus();
    var g = status.activeGame || status.selectedGame;
    var els = document.querySelectorAll('.active-rom-controls');
    var html = '';
    if (g && g.controls) {
      html =
        '<div><span>D-PAD</span><strong>' + g.controls.DPAD + '</strong></div>' +
        '<div><span>BTN A</span><strong>' + g.controls.A + '</strong></div>' +
        '<div><span>BTN B</span><strong>' + g.controls.B + '</strong></div>' +
        '<div><span>START</span><strong>' + g.controls.START + '</strong></div>';
    }
    for (var i = 0; i < els.length; i++) {
      els[i].innerHTML = html;
    }

    var badge = document.getElementById('mobile-rom-badge');
    if (badge && g) {
      badge.textContent = status.activeGame
        ? g.code + ' // ' + g.title
        : 'POCKET-OS // ' + g.title;
    }
  }

  function drawOscilloscope() {
    if (!oscCanvas || !oscCtx) return;
    var w = oscCanvas.width;
    var h = oscCanvas.height;
    var styles = global.getComputedStyle(document.documentElement);
    var bg = styles.getPropertyValue('--bp-panel-bg').trim() || '#0B213D';
    var grid = styles.getPropertyValue('--bp-grid-line').trim() || 'rgba(134,197,248,0.18)';
    var ink = styles.getPropertyValue('--bp-ink').trim() || '#E8F4FF';
    var accent = styles.getPropertyValue('--bp-accent').trim() || '#86C5F8';

    oscCtx.fillStyle = bg;
    oscCtx.fillRect(0, 0, w, h);

    // Millimeter graticule
    oscCtx.strokeStyle = grid;
    oscCtx.lineWidth = 1;
    oscCtx.beginPath();
    for (var gx = 0; gx <= w; gx += 26) {
      oscCtx.moveTo(gx + 0.5, 0);
      oscCtx.lineTo(gx + 0.5, h);
    }
    for (var gy = 0; gy <= h; gy += 21) {
      oscCtx.moveTo(0, gy + 0.5);
      oscCtx.lineTo(w, gy + 0.5);
    }
    oscCtx.stroke();

    // Center 0V axis
    oscCtx.strokeStyle = accent;
    oscCtx.globalAlpha = 0.35;
    oscCtx.beginPath();
    oscCtx.moveTo(0, h / 2 + 0.5);
    oscCtx.lineTo(w, h / 2 + 0.5);
    oscCtx.stroke();
    oscCtx.globalAlpha = 1;

    // Waveform
    PA.audio.getWaveform(waveBuf);
    oscCtx.strokeStyle = ink;
    oscCtx.lineWidth = 1.6;
    oscCtx.beginPath();
    var step = w / waveBuf.length;
    for (var i = 0; i < waveBuf.length; i++) {
      var v = (waveBuf[i] - 128) / 128;
      var py = h / 2 + v * (h * 0.42);
      if (i === 0) oscCtx.moveTo(0, py);
      else oscCtx.lineTo(i * step, py);
    }
    oscCtx.stroke();
  }

  function updateGpioAndCutaway(mask) {
    var names = PA.input.NAMES;
    var activeCount = 0;
    for (var i = 0; i < names.length; i++) {
      var isDown = !!(mask & (1 << i));
      if (isDown) activeCount++;
      var row = document.querySelector('[data-gpio-pin="' + names[i] + '"]');
      if (row) {
        row.classList.toggle('is-low', isDown);
        var valEl = row.querySelector('.gpio-val');
        if (valEl) valEl.textContent = isDown ? '0 · 0.0V' : '1 · +5.0V';
      }
      var traces = document.querySelectorAll('[data-trace="' + names[i] + '"]');
      for (var t = 0; t < traces.length; t++) {
        traces[t].classList.toggle('is-live', isDown);
      }
    }

    var anyDown = activeCount > 0;
    var cutaways = document.querySelectorAll('.switch-cutaway-svg');
    for (var c = 0; c < cutaways.length; c++) {
      cutaways[c].classList.toggle('is-closed', anyDown);
    }
    var gapReadouts = document.querySelectorAll('.switch-gap-readout');
    for (var g = 0; g < gapReadouts.length; g++) {
      gapReadouts[g].textContent = anyDown ? 'TRAVEL: 0.85 mm [CLOSED]' : 'GAP: 0.85 mm [OPEN]';
    }

    var iccEls = document.querySelectorAll('.telemetry-icc');
    var powered = PA.lcd.isPowered();
    var ma = powered ? (42.8 + activeCount * 2.4).toFixed(1) : '0.0';
    for (var m = 0; m < iccEls.length; m++) {
      iccEls[m].textContent = ma + ' mA';
    }
  }

  PA.telemetry = {
    init: function () {
      oscCanvas = document.getElementById('osc-canvas');
      if (oscCanvas) oscCtx = oscCanvas.getContext('2d');
      renderRomRack();
      renderControlLegend();
      updateGpioAndCutaway(0);
    },
    onOsChange: function () {
      renderRomRack();
      renderControlLegend();
    },
    step: function (frameCount) {
      var mask = PA.input.getMask();
      if (mask !== lastMask || frameCount % 20 === 0) {
        lastMask = mask;
        updateGpioAndCutaway(mask);
      }
      if (frameCount % 2 === 0) {
        drawOscilloscope();
      }
      if (frameCount % 60 === 0) {
        var status = PA.os.getStatus();
        var key = (status.activeGame ? status.activeGame.id : '') + ':' + (status.selectedGame ? status.selectedGame.id : '');
        if (key !== lastViewKey) renderRomRack();
      }
    }
  };
})(window);
