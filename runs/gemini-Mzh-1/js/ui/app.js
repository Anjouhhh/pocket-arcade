(function (global) {
  'use strict';

  var PA = (global.PA = global.PA || {});
  var frameCount = 0;
  var rafId = null;

  function syncToolbarUi() {
    var s = PA.state.getSettings();
    var root = document.documentElement;
    root.setAttribute('data-sheet', s.sheet || 'cyanotype');
    root.setAttribute('data-xray', s.xray ? 'true' : 'false');
    root.setAttribute('data-powered', PA.lcd.isPowered() ? 'true' : 'false');

    var pwrBtn = document.getElementById('ctrl-power');
    if (pwrBtn) {
      var on = PA.lcd.isPowered();
      pwrBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      pwrBtn.querySelector('.ctrl-val').textContent = on ? 'ON' : 'OFF';
    }

    var xrayBtn = document.getElementById('ctrl-xray');
    if (xrayBtn) {
      xrayBtn.setAttribute('aria-pressed', s.xray ? 'true' : 'false');
      xrayBtn.querySelector('.ctrl-val').textContent = s.xray ? 'ON' : 'OFF';
    }

    var lightBtn = document.getElementById('ctrl-light');
    if (lightBtn) {
      var pal = PA.lcd.getPalette();
      lightBtn.querySelector('.ctrl-val').textContent = pal.toUpperCase();
    }

    var audioBtn = document.getElementById('ctrl-audio');
    if (audioBtn) {
      var muted = PA.audio.isMuted();
      audioBtn.setAttribute('aria-pressed', !muted ? 'true' : 'false');
      audioBtn.querySelector('.ctrl-val').textContent = muted ? 'MUTE' : 'ON';
    }

    var sheetBtn = document.getElementById('ctrl-sheet');
    if (sheetBtn) {
      sheetBtn.querySelector('.ctrl-val').textContent = s.sheet === 'vellum' ? 'VELLUM' : 'DIAZO';
    }
  }

  function bindToolbar() {
    var pwrBtn = document.getElementById('ctrl-power');
    if (pwrBtn) {
      pwrBtn.addEventListener('click', function () {
        PA.audio.unlock();
        PA.os.setPowered(!PA.lcd.isPowered());
        syncToolbarUi();
      });
    }

    var xrayBtn = document.getElementById('ctrl-xray');
    if (xrayBtn) {
      xrayBtn.addEventListener('click', function () {
        PA.audio.unlock();
        PA.audio.clickSwitch(true);
        var cur = PA.state.getSettings().xray;
        PA.state.updateSettings({ xray: !cur });
        syncToolbarUi();
      });
    }

    var lightBtn = document.getElementById('ctrl-light');
    if (lightBtn) {
      lightBtn.addEventListener('click', function () {
        PA.audio.unlock();
        PA.audio.clickSwitch(true);
        PA.lcd.cyclePalette();
        syncToolbarUi();
      });
    }

    var audioBtn = document.getElementById('ctrl-audio');
    if (audioBtn) {
      audioBtn.addEventListener('click', function () {
        PA.audio.unlock();
        PA.audio.setMuted(!PA.audio.isMuted());
        if (!PA.audio.isMuted()) PA.audio.clickSwitch(true);
        syncToolbarUi();
      });
    }

    var sheetBtn = document.getElementById('ctrl-sheet');
    if (sheetBtn) {
      sheetBtn.addEventListener('click', function () {
        PA.audio.unlock();
        PA.audio.clickSwitch(true);
        var cur = PA.state.getSettings().sheet;
        PA.state.updateSettings({ sheet: cur === 'cyanotype' ? 'vellum' : 'cyanotype' });
        syncToolbarUi();
      });
    }

    var menuEjectBtn = document.getElementById('btn-menu-eject');
    if (menuEjectBtn) {
      menuEjectBtn.addEventListener('click', function () {
        PA.audio.unlock();
        var st = PA.os.getStatus();
        if (st.currentView === 'game') {
          PA.os.ejectToMenu();
        } else {
          PA.audio.clickSwitch(true);
        }
      });
    }

    // Mobile drawer
    var drawer = document.getElementById('blueprint-drawer');
    var drawerOpen = document.getElementById('ctrl-drawer');
    var drawerClose = document.getElementById('drawer-close');
    if (drawer && drawerOpen) {
      drawerOpen.addEventListener('click', function () {
        PA.audio.clickSwitch(true);
        drawer.classList.toggle('is-open');
      });
    }
    if (drawer && drawerClose) {
      drawerClose.addEventListener('click', function () {
        PA.audio.clickSwitch(true);
        drawer.classList.remove('is-open');
      });
    }

    // Manual modal
    var manualModal = document.getElementById('manual-modal');
    var manualOpen = document.getElementById('ctrl-manual');
    var manualClose = document.getElementById('manual-close');
    if (manualModal && manualOpen) {
      manualOpen.addEventListener('click', function () {
        PA.audio.clickSwitch(true);
        manualModal.hidden = false;
      });
    }
    if (manualModal && manualClose) {
      manualClose.addEventListener('click', function () {
        PA.audio.clickSwitch(true);
        manualModal.hidden = true;
      });
      manualModal.addEventListener('click', function (e) {
        if (e.target === manualModal) manualModal.hidden = true;
      });
    }
  }

  function loop() {
    frameCount++;
    PA.input.step();
    PA.os.step();
    PA.telemetry.step(frameCount);
    rafId = global.requestAnimationFrame(loop);
  }

  function init() {
    var lcdCanvas = document.getElementById('lcd-canvas');
    PA.lcd.init(lcdCanvas);
    PA.input.init();
    PA.os.init(function () {
      PA.telemetry.onOsChange();
      syncToolbarUi();
    });
    PA.telemetry.init();
    bindToolbar();
    syncToolbarUi();

    // Register Service Worker only on http/https (never file://)
    if (
      global.navigator &&
      'serviceWorker' in global.navigator &&
      (global.location.protocol === 'http:' || global.location.protocol === 'https:')
    ) {
      global.navigator.serviceWorker.register('./sw.js').catch(function () {});
    }

    // Expose clean API for inspection & automated verification
    PA.getState = function () {
      return PA.os.getStatus();
    };
    PA.stepFrames = function (n) {
      for (var i = 0; i < (n || 1); i++) {
        frameCount++;
        PA.input.step();
        PA.os.step();
        PA.telemetry.step(frameCount);
      }
    };

    rafId = global.requestAnimationFrame(loop);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
