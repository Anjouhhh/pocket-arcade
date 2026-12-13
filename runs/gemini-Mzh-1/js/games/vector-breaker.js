(function (global) {
  'use strict';

  var PA = (global.PA = global.PA || {});
  var W = 160;
  var H = 144;
  var HUD_H = 13;

  var ICON_16 = [
    '................',
    '.33333.3333.333.',
    '.31113.3223.313.',
    '.33333.3333.333.',
    '.32223.3113.....',
    '.33333.3333.333.',
    '............323.',
    '.......33...333.',
    '......3013......',
    '......3123......',
    '.......33.......',
    '................',
    '....33333333....',
    '...3111111113...',
    '....33333333....',
    '................'
  ];

  // 10 columns x 5 rows stages. '.'=empty, '1'=1HP, '2'=2HP, '3'=3HP, 'X'=TNT, 'T'=Titanium
  var STAGES = [
    [
      '1111111111',
      '22.2222.22',
      '11X1111X11',
      '22.2222.22',
      '1111111111'
    ],
    [
      'T.222222.T',
      '1111XX1111',
      '222.22.222',
      '1111111111',
      '.T.1111.T.'
    ],
    [
      '3211XX1123',
      '22.2222.22',
      '11T1111T11',
      '22.2222.22',
      '1111111111'
    ],
    [
      'T33T..T33T',
      '2X221122X2',
      '1111221111',
      '22X2112X22',
      'T.111111.T'
    ],
    [
      '3333XX3333',
      '2T222222T2',
      '1113333111',
      '22X1111X22',
      '1111111111'
    ]
  ];

  var state = {};

  function loadStage(idx) {
    var tpl = STAGES[(idx - 1) % STAGES.length];
    state.bricks = [];
    for (var r = 0; r < tpl.length; r++) {
      for (var c = 0; c < tpl[r].length; c++) {
        var ch = tpl[r].charAt(c);
        if (ch === '.') continue;
        state.bricks.push({
          x: 6 + c * 15,
          y: HUD_H + 8 + r * 8,
          w: 13,
          h: 6,
          hp: ch === 'T' ? 99 : ch === 'X' ? 1 : parseInt(ch, 10),
          maxHp: ch === 'T' ? 99 : ch === 'X' ? 1 : parseInt(ch, 10),
          type: ch === 'T' ? 'titan' : ch === 'X' ? 'tnt' : 'norm'
        });
      }
    }
    state.paddle.x = W / 2;
    state.paddle.w = 26;
    state.paddle.laser = false;
    state.paddle.magnet = false;
    state.lasers = [];
    state.capsules = [];
    state.balls = [{ x: W / 2, y: state.paddle.y - 4, vx: 1.2, vy: -1.7, docked: true, offset: 0 }];
  }

  function reset() {
    state = {
      frame: 0,
      score: 0,
      lives: 3,
      stage: 1,
      paddle: { x: W / 2, y: H - 12, w: 26, laser: false, magnet: false, fireCd: 0 },
      bricks: [],
      balls: [],
      capsules: [],
      lasers: [],
      particles: [],
      gameOver: false,
      gameOverTimer: 0
    };
    loadStage(1);
  }

  function spawnParticles(x, y, count) {
    for (var i = 0; i < count; i++) {
      state.particles.push({
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 2.4,
        vy: (Math.random() - 0.5) * 2.4,
        life: 12 + ((Math.random() * 8) | 0)
      });
    }
  }

  function damageBrick(brick, fromExplosion) {
    if (brick.type === 'titan') {
      PA.audio.sfxBounce();
      return;
    }
    brick.hp--;
    if (brick.hp <= 0) {
      state.score += brick.maxHp * 50;
      PA.state.setHighScore('vector-breaker', state.score);
      spawnParticles(brick.x + 6, brick.y + 3, 6);
      if (brick.type === 'tnt' && !fromExplosion) {
        PA.audio.sfxExplosion();
        PA.lcd.shake(8, 2);
        for (var i = 0; i < state.bricks.length; i++) {
          var nb = state.bricks[i];
          if (nb !== brick && nb.hp > 0 && Math.abs(nb.x - brick.x) <= 18 && Math.abs(nb.y - brick.y) <= 10) {
            damageBrick(nb, true);
          }
        }
      } else {
        PA.audio.sfxHit();
      }
      if (Math.random() < 0.18) {
        var kinds = ['W', 'M', 'L', 'C'];
        state.capsules.push({
          x: brick.x + 6,
          y: brick.y + 3,
          kind: kinds[(Math.random() * kinds.length) | 0],
          vy: 0.9
        });
      }
    } else {
      PA.audio.sfxBounce();
    }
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

    var pad = state.paddle;
    var speed = input.held('B') ? 1.45 : 2.9;
    var move = (input.held('RIGHT') ? 1 : 0) - (input.held('LEFT') ? 1 : 0);
    pad.x = Math.max(pad.w / 2 + 2, Math.min(W - pad.w / 2 - 2, pad.x + move * speed));
    if (pad.fireCd > 0) pad.fireCd--;

    if (input.pressed('A')) {
      var launched = false;
      for (var bi = 0; bi < state.balls.length; bi++) {
        if (state.balls[bi].docked) {
          state.balls[bi].docked = false;
          state.balls[bi].vx = (move * 0.45) || (state.balls[bi].offset * 0.12) || 1.1;
          state.balls[bi].vy = -1.75;
          launched = true;
        }
      }
      if (launched) PA.audio.sfxBounce();
      else if (pad.laser && pad.fireCd === 0) {
        PA.audio.sfxLaser();
        state.lasers.push({ x: pad.x - pad.w / 2 + 3, y: pad.y - 4 });
        state.lasers.push({ x: pad.x + pad.w / 2 - 3, y: pad.y - 4 });
        pad.fireCd = 16;
      }
    }

    // Lasers
    for (var li = state.lasers.length - 1; li >= 0; li--) {
      var lz = state.lasers[li];
      lz.y -= 3.8;
      if (lz.y < HUD_H) { state.lasers.splice(li, 1); continue; }
      for (var k = 0; k < state.bricks.length; k++) {
        var br = state.bricks[k];
        if (br.hp > 0 && lz.x >= br.x && lz.x <= br.x + br.w && lz.y >= br.y && lz.y <= br.y + br.h) {
          damageBrick(br, false);
          state.lasers.splice(li, 1);
          break;
        }
      }
    }

    // Balls
    for (var i = state.balls.length - 1; i >= 0; i--) {
      var ball = state.balls[i];
      if (ball.docked) {
        ball.x = pad.x + ball.offset;
        ball.y = pad.y - 3;
        continue;
      }
      ball.x += ball.vx;
      ball.y += ball.vy;

      if (ball.x < 3) { ball.x = 3; ball.vx = Math.abs(ball.vx); PA.audio.sfxBounce(); }
      if (ball.x > W - 3) { ball.x = W - 3; ball.vx = -Math.abs(ball.vx); PA.audio.sfxBounce(); }
      if (ball.y < HUD_H + 3) { ball.y = HUD_H + 3; ball.vy = Math.abs(ball.vy); PA.audio.sfxBounce(); }

      // Paddle collision
      if (ball.vy > 0 && ball.y >= pad.y - 3 && ball.y <= pad.y + 3 && Math.abs(ball.x - pad.x) <= pad.w / 2 + 2) {
        var rel = (ball.x - pad.x) / (pad.w / 2);
        var boost = input.pressed('B') ? 1.15 : 1.0;
        var spd = Math.min(2.8, Math.hypot(ball.vx, ball.vy) * boost);
        var angle = rel * 1.1;
        ball.vx = Math.sin(angle) * spd;
        ball.vy = -Math.max(0.9, Math.cos(angle) * spd);
        ball.y = pad.y - 3;
        if (pad.magnet) {
          ball.docked = true;
          ball.offset = ball.x - pad.x;
        }
        PA.audio.sfxBounce();
      }

      // Brick collision
      for (var j = 0; j < state.bricks.length; j++) {
        var b = state.bricks[j];
        if (b.hp <= 0) continue;
        if (ball.x + 2 >= b.x && ball.x - 2 <= b.x + b.w && ball.y + 2 >= b.y && ball.y - 2 <= b.y + b.h) {
          var overlapX = Math.min(ball.x + 2 - b.x, b.x + b.w - (ball.x - 2));
          var overlapY = Math.min(ball.y + 2 - b.y, b.y + b.h - (ball.y - 2));
          if (overlapX < overlapY) ball.vx *= -1;
          else ball.vy *= -1;
          damageBrick(b, false);
          break;
        }
      }

      if (ball.y > H + 4) {
        state.balls.splice(i, 1);
      }
    }

    // Lose life if all balls lost
    if (state.balls.length === 0) {
      state.lives--;
      PA.audio.sfxHit();
      PA.lcd.shake(8, 2);
      if (state.lives <= 0) {
        state.gameOver = true;
        state.gameOverTimer = 0;
        PA.audio.sfxGameOver();
      } else {
        state.paddle.w = 26;
        state.paddle.laser = false;
        state.paddle.magnet = false;
        state.balls.push({ x: pad.x, y: pad.y - 3, vx: 1.1, vy: -1.7, docked: true, offset: 0 });
      }
    }

    // Check stage clear
    var remaining = 0;
    for (var r = 0; r < state.bricks.length; r++) {
      if (state.bricks[r].hp > 0 && state.bricks[r].type !== 'titan') remaining++;
    }
    if (remaining === 0) {
      PA.audio.sfxStageClear();
      state.stage++;
      loadStage(state.stage);
    }

    // Capsules
    for (var ci = state.capsules.length - 1; ci >= 0; ci--) {
      var cap = state.capsules[ci];
      cap.y += cap.vy;
      if (Math.abs(cap.x - pad.x) < pad.w / 2 + 5 && Math.abs(cap.y - pad.y) < 6) {
        PA.audio.sfxPowerup();
        if (cap.kind === 'W') pad.w = 38;
        else if (cap.kind === 'L') pad.laser = true;
        else if (cap.kind === 'C') pad.magnet = true;
        else if (cap.kind === 'M' && state.balls.length > 0 && state.balls.length < 4) {
          var src = state.balls[0];
          src.docked = false;
          state.balls.push({ x: src.x, y: src.y, vx: -src.vx - 0.35, vy: src.vy, docked: false, offset: 0 });
          state.balls.push({ x: src.x, y: src.y, vx: src.vx + 0.35, vy: -Math.abs(src.vy), docked: false, offset: 0 });
        }
        state.score += 100;
        state.capsules.splice(ci, 1);
        continue;
      }
      if (cap.y > H + 6) state.capsules.splice(ci, 1);
    }

    for (var pt = state.particles.length - 1; pt >= 0; pt--) {
      var p = state.particles[pt];
      p.x += p.vx; p.y += p.vy; p.life--;
      if (p.life <= 0) state.particles.splice(pt, 1);
    }
  }

  function render() {
    var lcd = PA.lcd;
    lcd.clear(0);

    // Arena boundary walls
    lcd.rect(1, HUD_H, W - 2, H - HUD_H, 2);

    // Bricks
    for (var i = 0; i < state.bricks.length; i++) {
      var b = state.bricks[i];
      if (b.hp <= 0) continue;
      if (b.type === 'titan') {
        lcd.rectFill(b.x, b.y, b.w, b.h, 3);
        lcd.hline(b.x + 1, b.y + 1, b.w - 2, 1);
        lcd.hline(b.x + 1, b.y + b.h - 2, b.w - 2, 2);
      } else if (b.type === 'tnt') {
        lcd.rectFill(b.x, b.y, b.w, b.h, 3);
        lcd.rect(b.x + 1, b.y + 1, b.w - 2, b.h - 2, (state.frame & 8) ? 0 : 1);
        lcd.pset(b.x + 6, b.y + 3, 0);
      } else {
        var fillShade = b.hp >= 3 ? 3 : b.hp === 2 ? 2 : 1;
        lcd.rectFill(b.x, b.y, b.w, b.h, fillShade);
        lcd.rect(b.x, b.y, b.w, b.h, 3);
        if (b.hp < b.maxHp) {
          lcd.line(b.x + 2, b.y + 1, b.x + 5, b.y + 4, 0);
        }
      }
    }

    // Capsules
    for (var ci = 0; ci < state.capsules.length; ci++) {
      var cap = state.capsules[ci];
      lcd.rectFill(cap.x - 4, cap.y - 4, 9, 8, 3);
      lcd.text(cap.kind, cap.x - 1, cap.y - 2, 0, { font: '3x5' });
    }

    // Lasers
    for (var li = 0; li < state.lasers.length; li++) {
      lcd.vline(state.lasers[li].x, state.lasers[li].y, 4, 3);
    }

    // Paddle
    var pad = state.paddle;
    var px = Math.round(pad.x - pad.w / 2);
    lcd.rectFill(px, pad.y - 2, pad.w, 4, 3);
    lcd.hline(px + 2, pad.y - 1, pad.w - 4, 1);
    if (pad.laser) {
      lcd.pset(px + 2, pad.y - 3, 3);
      lcd.pset(px + pad.w - 3, pad.y - 3, 3);
    }

    // Balls
    for (var bi = 0; bi < state.balls.length; bi++) {
      var ball = state.balls[bi];
      lcd.circle(Math.round(ball.x), Math.round(ball.y), 2, 3, true);
      lcd.pset(ball.x - 1, ball.y - 1, 0);
    }

    // Particles
    for (var pt = 0; pt < state.particles.length; pt++) {
      lcd.pset(state.particles[pt].x, state.particles[pt].y, 2);
    }

    // HUD
    lcd.rectFill(0, 0, W, HUD_H, 3);
    lcd.text('S:' + String(state.score).padStart(5, '0'), 3, 4, 0, { font: '3x5' });
    lcd.text('STG-' + state.stage, 72, 4, 1, { font: '3x5' });
    lcd.text('♥' + state.lives, W - 3, 4, 0, { font: '3x5', align: 'right' });

    if (state.gameOver) {
      lcd.rectFill(24, 52, 112, 42, 3);
      lcd.rect(25, 53, 110, 40, 0);
      lcd.text('CORE BREACHED', 80, 59, 0, { align: 'center' });
      lcd.text('SCORE ' + state.score, 80, 71, 1, { font: '3x5', align: 'center' });
      lcd.text('A/START: RETRY', 80, 82, 0, { font: '3x5', align: 'center' });
    }
  }

  PA.registerGame({
    id: 'vector-breaker',
    code: 'ROM-PA03',
    title: 'VECTOR BREAKER',
    subtitle: '5-STAGE KINETIC ARKANOID',
    genre: 'KINETIC ARKANOID',
    controls: {
      DPAD: 'PADDLE L/R',
      A: 'LAUNCH / LASER',
      B: 'PRECISION SLOW',
      START: 'PAUSE'
    },
    icon: ICON_16,
    init: reset,
    update: update,
    render: render,
    getSnapshot: function () {
      return {
        score: state.score,
        lives: state.lives,
        stage: state.stage,
        paddleX: Math.round(state.paddle.x),
        balls: state.balls.length,
        docked: state.balls[0] ? state.balls[0].docked : false,
        bricksLeft: state.bricks.filter(function (b) { return b.hp > 0 && b.type !== 'titan'; }).length,
        gameOver: state.gameOver
      };
    }
  });
})(window);
