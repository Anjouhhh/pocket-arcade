(function (global) {
  'use strict';

  var PA = (global.PA = global.PA || {});
  var W = 160;
  var H = 144;
  var HUD_H = 12;
  var GROUND_Y = 122;

  var ICON_16 = [
    '................',
    '......3333......',
    '.....311113.....',
    '.....313313.....',
    '.....311113.....',
    '......3223......',
    '....33333333....',
    '...3211331123...',
    '...3211331123...',
    '....3.3223.3....',
    '......3223......',
    '.....33..33.....',
    '....313..313....',
    '....33....33....',
    '..111111111111..',
    '................'
  ];

  var RUN_FRAMES = [
    [
      '..3333..',
      '.310013.',
      '.313313.',
      '..3223..',
      '.332233.',
      '31.33.13',
      '...33...',
      '..3..3..',
      '.3....3.'
    ],
    [
      '..3333..',
      '.310013.',
      '.313313.',
      '..3223..',
      '.332233.',
      '..3333..',
      '...33...',
      '..3.3...',
      '..3..3..'
    ],
    [
      '..3333..',
      '.310013.',
      '.313313.',
      '..3223..',
      '.332233.',
      '..3333..',
      '...33...',
      '...3.3..',
      '..3..3..'
    ]
  ];

  var state = {};

  function spawnChunk(startX) {
    var kind = (Math.random() * 4) | 0;
    if (kind === 0) {
      // Elevated girder + chip arc
      state.platforms.push({ x: startX, y: 92, w: 46 });
      for (var i = 0; i < 3; i++) {
        state.chips.push({ x: startX + 10 + i * 12, y: 82 });
      }
      state.hazards.push({ type: 'spikes', x: startX + 14, y: GROUND_Y - 5, w: 18, h: 5 });
    } else if (kind === 1) {
      // Smashable crate + chips
      state.hazards.push({ type: 'crate', x: startX + 12, y: GROUND_Y - 14, w: 12, h: 14 });
      state.chips.push({ x: startX + 18, y: GROUND_Y - 26 });
      state.chips.push({ x: startX + 34, y: GROUND_Y - 18 });
    } else if (kind === 2) {
      // Laser gate (dashable or jumpable)
      state.hazards.push({ type: 'laser', x: startX + 20, y: GROUND_Y - 30, w: 4, h: 30 });
      state.platforms.push({ x: startX + 4, y: 84, w: 36 });
      state.chips.push({ x: startX + 22, y: 74 });
    } else {
      // Pit gap + high girder bridge
      state.pits.push({ x: startX + 10, w: 28 });
      state.platforms.push({ x: startX + 6, y: 96, w: 36 });
      state.chips.push({ x: startX + 18, y: 86 });
      state.chips.push({ x: startX + 30, y: 86 });
    }
    return startX + 86 + ((Math.random() * 24) | 0);
  }

  function reset() {
    state = {
      frame: 0,
      distance: 0,
      score: 0,
      speed: 1.55,
      nextChunkX: W + 24,
      player: {
        x: 34,
        y: GROUND_Y - 9,
        vy: 0,
        grounded: true,
        jumpsLeft: 2,
        dashTicks: 0,
        dashCd: 0
      },
      platforms: [],
      pits: [],
      hazards: [],
      chips: [],
      particles: [],
      gameOver: false,
      gameOverTimer: 0
    };
  }

  function spawnExhaust(x, y, count) {
    for (var i = 0; i < count; i++) {
      state.particles.push({
        x: x,
        y: y,
        vx: -0.8 - Math.random() * 1.2,
        vy: (Math.random() - 0.5) * 1.2,
        life: 10 + ((Math.random() * 8) | 0)
      });
    }
  }

  function hasPitAt(x) {
    for (var i = 0; i < state.pits.length; i++) {
      var pt = state.pits[i];
      if (x > pt.x + 2 && x < pt.x + pt.w - 2) return true;
    }
    return false;
  }

  function update() {
    var input = PA.input;
    state.frame++;

    if (state.gameOver) {
      state.gameOverTimer++;
      if (state.gameOverTimer > 24 && (input.pressed('A') || input.pressed('START'))) {
        PA.audio.sfxConfirm();
        reset();
      }
      return;
    }

    var p = state.player;
    state.speed = Math.min(2.75, 1.55 + state.distance * 0.00045);
    var scroll = p.dashTicks > 0 ? state.speed * 2.1 : state.speed;
    state.distance += scroll * 0.14;
    state.score = Math.max(state.score, Math.floor(state.distance * 5));
    PA.state.setHighScore('gear-runner', state.score);

    // Horizontal micro-positioning
    var moveX = (input.held('RIGHT') ? 1 : 0) - (input.held('LEFT') ? 1 : 0);
    p.x = Math.max(16, Math.min(96, p.x + moveX * 1.3));

    // Jump + Double Jump
    if (input.pressed('A') && p.jumpsLeft > 0) {
      p.vy = p.grounded ? -3.35 : -2.95;
      p.grounded = false;
      p.jumpsLeft--;
      PA.audio.sfxJump();
      spawnExhaust(p.x, p.y + 8, 5);
    }
    if (!input.held('A') && p.vy < -1.4) {
      p.vy *= 0.72;
    }
    if (input.held('DOWN') && !p.grounded) {
      p.vy += 0.35;
    }

    // Phase Dash
    if (p.dashCd > 0) p.dashCd--;
    if (p.dashTicks > 0) {
      p.dashTicks--;
      p.vy = 0;
      if ((state.frame & 1) === 0) spawnExhaust(p.x - 2, p.y + 4, 2);
    } else {
      if (input.pressed('B') && p.dashCd === 0) {
        p.dashTicks = 14;
        p.dashCd = 42;
        PA.audio.sfxDash();
      }
      p.vy = Math.min(4.2, p.vy + 0.19);
    }

    var prevBottom = p.y + 9;
    p.y += p.vy;
    p.grounded = false;

    // Platform landing
    if (p.vy >= 0 && !input.held('DOWN')) {
      for (var pl = 0; pl < state.platforms.length; pl++) {
        var plat = state.platforms[pl];
        if (p.x + 3 >= plat.x && p.x - 3 <= plat.x + plat.w && prevBottom <= plat.y + 2 && p.y + 9 >= plat.y) {
          p.y = plat.y - 9;
          p.vy = 0;
          p.grounded = true;
          p.jumpsLeft = 2;
        }
      }
    }

    // Ground landing
    if (p.y + 9 >= GROUND_Y && !hasPitAt(p.x) && prevBottom <= GROUND_Y + 6) {
      p.y = GROUND_Y - 9;
      p.vy = 0;
      p.grounded = true;
      p.jumpsLeft = 2;
    }

    if (p.y > H + 10) {
      state.gameOver = true;
      state.gameOverTimer = 0;
      PA.audio.sfxGameOver();
      PA.lcd.shake(10, 3);
      return;
    }

    // Scroll world
    state.nextChunkX -= scroll;
    if (state.nextChunkX < W + 40) {
      state.nextChunkX = spawnChunk(Math.max(W + 10, state.nextChunkX));
    }

    for (var i = state.platforms.length - 1; i >= 0; i--) {
      state.platforms[i].x -= scroll;
      if (state.platforms[i].x + state.platforms[i].w < -10) state.platforms.splice(i, 1);
    }
    for (var j = state.pits.length - 1; j >= 0; j--) {
      state.pits[j].x -= scroll;
      if (state.pits[j].x + state.pits[j].w < -10) state.pits.splice(j, 1);
    }
    for (var c = state.chips.length - 1; c >= 0; c--) {
      var ch = state.chips[c];
      ch.x -= scroll;
      if (Math.abs(ch.x - p.x) < 8 && Math.abs(ch.y - (p.y + 4)) < 8) {
        PA.audio.sfxPowerup();
        state.score += 75;
        PA.state.setHighScore('gear-runner', state.score);
        state.chips.splice(c, 1);
        continue;
      }
      if (ch.x < -8) state.chips.splice(c, 1);
    }

    for (var h = state.hazards.length - 1; h >= 0; h--) {
      var hz = state.hazards[h];
      hz.x -= scroll;
      if (hz.x + hz.w < -10) {
        state.hazards.splice(h, 1);
        continue;
      }
      var hit = p.x + 3 > hz.x && p.x - 3 < hz.x + hz.w && p.y + 8 > hz.y && p.y + 1 < hz.y + hz.h;
      if (hit) {
        if (p.dashTicks > 0) {
          if (hz.type === 'crate') {
            PA.audio.sfxExplosion();
            PA.lcd.shake(5, 2);
            spawnExhaust(hz.x + 6, hz.y + 6, 10);
            state.score += 120;
            state.hazards.splice(h, 1);
          }
        } else {
          state.gameOver = true;
          state.gameOverTimer = 0;
          PA.audio.sfxGameOver();
          PA.lcd.shake(10, 3);
          return;
        }
      }
    }

    for (var pt = state.particles.length - 1; pt >= 0; pt--) {
      var pr = state.particles[pt];
      pr.x += pr.vx; pr.y += pr.vy; pr.life--;
      if (pr.life <= 0) state.particles.splice(pt, 1);
    }
  }

  function render() {
    var lcd = PA.lcd;
    lcd.clear(0);

    // Parallax clockwork gears in background
    var gOff = Math.floor(state.distance * 2) % 48;
    for (var gx = 20 - gOff; gx < W + 24; gx += 48) {
      lcd.circle(gx, 66, 14, 1, false);
      lcd.circle(gx, 66, 5, 1, false);
      lcd.hline(gx - 16, 66, 3, 1);
      lcd.hline(gx + 14, 66, 3, 1);
      lcd.vline(gx, 50, 3, 1);
      lcd.vline(gx, 80, 3, 1);
    }

    // Ground with pits
    lcd.rectFill(0, GROUND_Y, W, H - GROUND_Y, 2);
    lcd.hline(0, GROUND_Y, W, 3);
    for (var pIdx = 0; pIdx < state.pits.length; pIdx++) {
      var pt = state.pits[pIdx];
      lcd.rectFill(Math.round(pt.x), GROUND_Y, pt.w, H - GROUND_Y, 0);
      lcd.vline(Math.round(pt.x), GROUND_Y, H - GROUND_Y, 3);
      lcd.vline(Math.round(pt.x + pt.w - 1), GROUND_Y, H - GROUND_Y, 3);
    }

    // Platforms
    for (var pl = 0; pl < state.platforms.length; pl++) {
      var plat = state.platforms[pl];
      lcd.rectFill(Math.round(plat.x), plat.y, plat.w, 4, 3);
      lcd.hline(Math.round(plat.x) + 1, plat.y + 1, plat.w - 2, 1);
    }

    // Hazards
    for (var h = 0; h < state.hazards.length; h++) {
      var hz = state.hazards[h];
      var hx = Math.round(hz.x);
      if (hz.type === 'spikes') {
        for (var sx = hx; sx < hx + hz.w; sx += 4) {
          lcd.line(sx, hz.y + 5, sx + 2, hz.y, 3);
          lcd.line(sx + 2, hz.y, sx + 4, hz.y + 5, 3);
        }
      } else if (hz.type === 'crate') {
        lcd.rectFill(hx, hz.y, hz.w, hz.h, 2);
        lcd.rect(hx, hz.y, hz.w, hz.h, 3);
        lcd.line(hx + 1, hz.y + 1, hx + hz.w - 2, hz.y + hz.h - 2, 3);
      } else if (hz.type === 'laser') {
        lcd.rectFill(hx, hz.y, 3, hz.h, (state.frame & 2) ? 3 : 1);
      }
    }

    // Chips
    for (var c = 0; c < state.chips.length; c++) {
      var ch = state.chips[c];
      lcd.rectFill(Math.round(ch.x - 2), Math.round(ch.y - 2), 5, 5, 3);
      lcd.pset(ch.x, ch.y, (state.frame & 4) ? 0 : 1);
    }

    // Player
    var p = state.player;
    var rFrame = p.grounded ? RUN_FRAMES[((state.frame / 5) | 0) % 3] : RUN_FRAMES[0];
    if (p.dashTicks > 0) {
      lcd.sprite(Math.round(p.x - 9), Math.round(p.y), rFrame, { map: { 1: 1, 2: 1, 3: 1 } });
    }
    lcd.sprite(Math.round(p.x - 4), Math.round(p.y), rFrame);

    for (var pr = 0; pr < state.particles.length; pr++) {
      lcd.pset(state.particles[pr].x, state.particles[pr].y, 2);
    }

    // HUD
    lcd.rectFill(0, 0, W, HUD_H, 3);
    lcd.text('DIST:' + Math.floor(state.distance) + 'M', 3, 3, 0, { font: '3x5' });
    lcd.text('S:' + state.score, 74, 3, 1, { font: '3x5' });
    lcd.text(p.dashCd === 0 ? 'B:DASH' : 'CD', W - 3, 3, p.dashCd === 0 ? 0 : 1, { font: '3x5', align: 'right' });

    if (state.gameOver) {
      lcd.rectFill(24, 52, 112, 42, 3);
      lcd.rect(25, 53, 110, 40, 0);
      lcd.text('UNIT OFFLINE', 80, 59, 0, { align: 'center' });
      lcd.text('DIST ' + Math.floor(state.distance) + 'M', 80, 71, 1, { font: '3x5', align: 'center' });
      lcd.text('A/START: RETRY', 80, 82, 0, { font: '3x5', align: 'center' });
    }
  }

  PA.registerGame({
    id: 'gear-runner',
    code: 'ROM-PA04',
    title: 'GEAR RUNNER',
    subtitle: 'CLOCKWORK FOUNDRY RUNNER',
    genre: 'FOUNDRY PLATFORMER',
    controls: {
      DPAD: 'ADJUST X / DROP',
      A: 'JUMP / JETPACK',
      B: 'PHASE DASH SMASH',
      START: 'PAUSE'
    },
    icon: ICON_16,
    init: reset,
    update: update,
    render: render,
    getSnapshot: function () {
      return {
        distance: Math.floor(state.distance),
        score: state.score,
        x: Math.round(state.player.x),
        y: Math.round(state.player.y),
        grounded: state.player.grounded,
        dashTicks: state.player.dashTicks,
        dashCd: state.player.dashCd,
        gameOver: state.gameOver
      };
    }
  });
})(window);
