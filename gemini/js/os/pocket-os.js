(function (global) {
  'use strict';

  var PA = (global.PA = global.PA || {});
  var W = 160;
  var H = 144;

  var view = 'boot'; // 'boot' | 'menu' | 'game' | 'off'
  var bootFrame = 0;
  var menuIndex = 0;
  var transitionFrames = 0;
  var transitionTarget = null;
  var paused = false;
  var pauseIndex = 0;
  var softResetHold = 0;
  var activeGame = null;
  var onChangeCb = null;

  function notifyChange() {
    if (onChangeCb) onChangeCb(PA.os.getStatus());
  }

  function startTransition(fn) {
    transitionFrames = 14;
    transitionTarget = fn;
  }

  function launchGame(index) {
    var games = PA.games || [];
    if (!games.length) return;
    menuIndex = ((index % games.length) + games.length) % games.length;
    var game = games[menuIndex];
    PA.audio.clunkCartridge();
    startTransition(function () {
      activeGame = game;
      activeGame.init();
      paused = false;
      pauseIndex = 0;
      view = 'game';
      notifyChange();
    });
  }

  function ejectToMenu() {
    PA.audio.clunkCartridge();
    startTransition(function () {
      activeGame = null;
      paused = false;
      view = 'menu';
      notifyChange();
    });
  }

  function setPowered(on) {
    if (on === PA.lcd.isPowered()) return;
    PA.lcd.setPowered(on);
    PA.audio.powerSwitch(on);
    if (on) {
      bootFrame = 0;
      view = 'boot';
      activeGame = null;
      paused = false;
    } else {
      view = 'off';
      activeGame = null;
      paused = false;
      transitionFrames = 0;
    }
    notifyChange();
  }

  function update() {
    var input = PA.input;
    if (!PA.lcd.isPowered()) return;

    if (transitionFrames > 0) {
      transitionFrames--;
      if (transitionFrames === 7 && transitionTarget) {
        var fn = transitionTarget;
        transitionTarget = null;
        fn();
      }
      return;
    }

    if (view === 'boot') {
      bootFrame++;
      if (bootFrame === 10) {
        PA.audio.tone({ type: 'square', freq: 987.77, duration: 0.08, gain: 0.11 });
        PA.audio.tone({ type: 'square', freq: 1318.51, duration: 0.18, gain: 0.12, delay: 0.08 });
      }
      if (bootFrame > 62 || (bootFrame > 12 && input.anyPressed())) {
        view = 'menu';
        notifyChange();
      }
      return;
    }

    if (view === 'menu') {
      var games = PA.games || [];
      if (games.length) {
        if (input.repeat('DOWN') || input.pressed('SELECT')) {
          menuIndex = (menuIndex + 1) % games.length;
          PA.audio.sfxMenuMove();
          notifyChange();
        } else if (input.repeat('UP')) {
          menuIndex = (menuIndex - 1 + games.length) % games.length;
          PA.audio.sfxMenuMove();
          notifyChange();
        } else if (input.pressed('A') || input.pressed('START')) {
          launchGame(menuIndex);
        }
      }
      return;
    }

    if (view === 'game' && activeGame) {
      // SELECT + START held for 20 frames -> soft reset to PocketOS
      if (input.held('SELECT') && input.held('START')) {
        softResetHold++;
        if (softResetHold >= 20) {
          softResetHold = 0;
          ejectToMenu();
          return;
        }
      } else {
        softResetHold = 0;
      }

      if (input.pressed('START')) {
        paused = !paused;
        pauseIndex = 0;
        PA.audio.sfxConfirm();
        notifyChange();
        return;
      }

      if (paused) {
        if (input.repeat('DOWN')) {
          pauseIndex = (pauseIndex + 1) % 3;
          PA.audio.sfxMenuMove();
        } else if (input.repeat('UP')) {
          pauseIndex = (pauseIndex + 2) % 3;
          PA.audio.sfxMenuMove();
        } else if (input.pressed('B')) {
          paused = false;
          PA.audio.sfxBack();
          notifyChange();
        } else if (input.pressed('A')) {
          if (pauseIndex === 0) {
            paused = false;
            PA.audio.sfxConfirm();
            notifyChange();
          } else if (pauseIndex === 1) {
            paused = false;
            PA.audio.sfxConfirm();
            activeGame.init();
            notifyChange();
          } else {
            ejectToMenu();
          }
        }
        return;
      }

      activeGame.update();
    }
  }

  function renderBoot() {
    var lcd = PA.lcd;
    lcd.clear(0);
    var t = Math.min(1, bootFrame / 28);
    var y = Math.round(-14 + t * 70);
    lcd.rect(18, y - 6, 124, 24, 3);
    lcd.text('POCKET ARCADE', 80, y, 3, { align: 'center' });
    if (bootFrame > 28) {
      lcd.text('MODEL PA-89 // 4.19MHZ', 80, y + 10, 2, { font: '3x5', align: 'center' });
    }
    if (bootFrame > 40) {
      lcd.text('4 ROMS READY', 80, 114, 2, { font: '3x5', align: 'center' });
    }
  }

  function renderMenu() {
    var lcd = PA.lcd;
    var games = PA.games || [];
    lcd.clear(0);

    // Top bar
    lcd.rectFill(0, 0, W, 13, 3);
    lcd.text('POCKET-OS V1.4', 4, 4, 0, { font: '3x5' });
    // Battery glyph
    lcd.rect(W - 16, 4, 11, 5, 0);
    lcd.rectFill(W - 5, 5, 2, 3, 0);
    lcd.rectFill(W - 14, 5, 7, 3, 1);

    // Left cartridge preview card
    var sel = games[menuIndex];
    lcd.rect(4, 18, 48, 88, 3);
    lcd.rectFill(5, 19, 46, 10, 2);
    lcd.text(sel ? sel.code : 'ROM', 28, 22, 0, { font: '3x5', align: 'center' });
    if (sel && sel.icon) {
      lcd.sprite(12, 36, sel.icon, { scale: 2 });
    }
    lcd.hline(6, 74, 44, 2);
    lcd.text('HI-SCORE', 28, 80, 2, { font: '3x5', align: 'center' });
    var hi = sel ? PA.state.getHighScore(sel.id) : 0;
    lcd.text(String(hi).padStart(6, '0'), 28, 90, 3, { font: '3x5', align: 'center' });

    // Right ROM selector list
    lcd.text('SELECT ROM:', 57, 19, 2, { font: '3x5' });
    for (var i = 0; i < games.length; i++) {
      var g = games[i];
      var ry = 29 + i * 19;
      var active = i === menuIndex;
      if (active) {
        lcd.rectFill(56, ry, 100, 16, 3);
        lcd.text('▶', 59, ry + 5, 0, { font: '3x5' });
        lcd.text(g.title, 66, ry + 3, 0, { font: '3x5' });
        lcd.text(g.genre, 66, ry + 10, 1, { font: '3x5' });
      } else {
        lcd.rect(56, ry, 100, 16, 2);
        lcd.text(g.title, 62, ry + 3, 3, { font: '3x5' });
        lcd.text(g.genre, 62, ry + 10, 2, { font: '3x5' });
      }
    }

    // Bottom prompt
    lcd.rectFill(0, H - 14, W, 14, 2);
    lcd.text('DPAD:SEL  A/START:BOOT', 80, H - 9, 0, { font: '3x5', align: 'center' });
  }

  function renderPauseOverlay() {
    var lcd = PA.lcd;
    lcd.ditherRect(0, 0, W, H, 3, 8);
    lcd.rectFill(24, 38, 112, 66, 0);
    lcd.rect(24, 38, 112, 66, 3);
    lcd.rectFill(26, 40, 108, 12, 3);
    lcd.text('SYSTEM PAUSED', 80, 44, 0, { font: '3x5', align: 'center' });

    var items = ['RESUME', 'RESTART ROM', 'EJECT TO MENU'];
    for (var i = 0; i < items.length; i++) {
      var iy = 60 + i * 13;
      if (i === pauseIndex) {
        lcd.rectFill(32, iy - 2, 96, 10, 3);
        lcd.text('▶ ' + items[i], 38, iy, 0, { font: '3x5' });
      } else {
        lcd.text('  ' + items[i], 38, iy, 3, { font: '3x5' });
      }
    }
  }

  function render() {
    var lcd = PA.lcd;
    if (!lcd.isPowered() || view === 'off') {
      lcd.present();
      return;
    }

    if (view === 'boot') renderBoot();
    else if (view === 'menu') renderMenu();
    else if (view === 'game' && activeGame) {
      activeGame.render();
      if (paused) renderPauseOverlay();
    }

    if (transitionFrames > 0) {
      var density = transitionFrames > 7 ? (14 - transitionFrames) * 2 + 2 : transitionFrames * 2;
      lcd.ditherRect(0, 0, W, H, 3, density);
    }

    lcd.stepEffects();
    lcd.present();
  }

  PA.os = {
    init: function (cb) {
      onChangeCb = cb;
      view = 'boot';
      bootFrame = 0;
      notifyChange();
    },
    step: function () {
      update();
      render();
    },
    launchGameById: function (id) {
      var games = PA.games || [];
      for (var i = 0; i < games.length; i++) {
        if (games[i].id === id) {
          if (!PA.lcd.isPowered()) setPowered(true);
          launchGame(i);
          return true;
        }
      }
      return false;
    },
    ejectToMenu: ejectToMenu,
    setPowered: setPowered,
    getStatus: function () {
      var games = PA.games || [];
      return {
        powered: PA.lcd.isPowered(),
        currentView: view,
        paused: paused,
        menuIndex: menuIndex,
        selectedGame: games[menuIndex] || null,
        activeGame: activeGame
      };
    }
  };
})(window);
