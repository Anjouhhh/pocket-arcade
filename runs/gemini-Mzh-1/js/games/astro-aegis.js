(function (global) {
  'use strict';

  var PA = (global.PA = global.PA || {});
  var W = 160;
  var H = 144;
  var HUD_H = 12;

  var ICON_16 = [
    '.......33.......',
    '......3113......',
    '......3113......',
    '.....321123.....',
    '....32100123....',
    '...3213003123...',
    '..311331133113..',
    '.31122111122113.',
    '3122.312213.2213',
    '32...321123...23',
    '3....322223....3',
    '.....3.33.3.....',
    '....31....13....',
    '....2......2....',
    '....1......1....',
    '................'
  ];

  var SHIP_CENTER = [
    '.....3.....',
    '....313....',
    '....313....',
    '...32123...',
    '..3130313..',
    '.312313213.',
    '31232123213',
    '32.32223.23',
    '3..3.3.3..3'
  ];

  var SHIP_BANK = [
    '....3.....',
    '...313....',
    '...313....',
    '..32123...',
    '.3130313..',
    '312313213.',
    '323212323.',
    '.3.3223.3.',
    '...3.3....'
  ];

  var ENEMY_DART = [
    '3.......3',
    '32..3..23',
    '.3231323.',
    '..31013..',
    '...323...',
    '....3....'
  ];

  var ENEMY_INTERCEPTOR = [
    '..3...3..',
    '.323.323.',
    '312333213',
    '321030123',
    '.3211123.',
    '..3.3.3..'
  ];

  var ENEMY_SPINNER = [
    '...33...',
    '..3113..',
    '.312013.',
    '31200213',
    '31200213',
    '.310213.',
    '..3113..',
    '...33...'
  ];

  var BOSS_SPRITE = [
    '........33333333333333333333........',
    '......332211112222222211112233......',
    '....3321113333110000113333111233....',
    '..33212233111133000033111133221233..',
    '.3212233112222113333112222113322123.',
    '321233112233332211112233332211332123',
    '3123112233....33222233....3322113213',
    '312311223......321123......322113213',
    '323.3223.......310013.......3223.323',
    '33...33........310013........33...33',
    '...............321123...............',
    '................3223................'
  ];

  var state = {};

  function reset() {
    var stars = [];
    for (var i = 0; i < 34; i++) {
      stars.push({
        x: Math.random() * W,
        y: HUD_H + Math.random() * (H - HUD_H),
        speed: i < 20 ? 0.35 : 0.85,
        shade: i < 20 ? 1 : 2
      });
    }
    state = {
      frame: 0,
      score: 0,
      lives: 3,
      bombs: 2,
      wave: 1,
      chain: 1,
      chainTimer: 0,
      waveTimer: 0,
      gameOver: false,
      gameOverTimer: 0,
      novaFlash: 0,
      novaRadius: 0,
      player: {
        x: W / 2,
        y: H - 20,
        vx: 0,
        weaponLv: 1,
        shield: false,
        invuln: 60,
        fireCooldown: 0
      },
      stars: stars,
      bullets: [],
      eBullets: [],
      enemies: [],
      powerups: [],
      particles: [],
      pops: [],
      boss: null
    };
  }

  function addScore(pts) {
    state.score += pts * state.chain;
    state.chainTimer = 150;
    if (state.chain < 8) state.chain++;
    PA.state.setHighScore('astro-aegis', state.score);
  }

  function spawnParticles(x, y, count, speed) {
    for (var i = 0; i < count; i++) {
      var a = Math.random() * Math.PI * 2;
      var sp = (0.4 + Math.random() * 0.9) * (speed || 1.5);
      state.particles.push({
        x: x,
        y: y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        life: 12 + ((Math.random() * 12) | 0),
        shade: i % 2 === 0 ? 3 : 2
      });
    }
  }

  function spawnWave() {
    var w = state.wave;
    if (w % 3 === 0 && !state.boss) {
      state.boss = {
        x: W / 2,
        y: -20,
        targetY: HUD_H + 18,
        vx: 0.7,
        hp: 45 + w * 10,
        maxHp: 45 + w * 10,
        fireTick: 0,
        hitFlash: 0
      };
      return;
    }

    var pattern = w % 3;
    if (pattern === 1) {
      for (var i = 0; i < 5; i++) {
        state.enemies.push({
          type: 'dart',
          x: 24 + i * 28,
          y: -10 - i * 10,
          baseX: 24 + i * 28,
          vx: 0,
          vy: 0.75 + Math.min(0.6, w * 0.06),
          hp: 1,
          phase: i * 0.7,
          fireTick: 45 + i * 12,
          hitFlash: 0
        });
      }
    } else if (pattern === 2) {
      for (var j = 0; j < 4; j++) {
        state.enemies.push({
          type: 'interceptor',
          x: 22 + j * 38,
          y: -12 - (j % 2) * 14,
          vx: j < 2 ? 0.25 : -0.25,
          vy: 0.65 + Math.min(0.5, w * 0.05),
          hp: 2 + ((w / 4) | 0),
          phase: j,
          fireTick: 35 + j * 15,
          hitFlash: 0
        });
      }
    } else {
      for (var k = 0; k < 3; k++) {
        state.enemies.push({
          type: 'spinner',
          x: 34 + k * 46,
          y: -12 - k * 16,
          vx: (k - 1) * 0.35,
          vy: 0.52,
          hp: 3 + ((w / 3) | 0),
          phase: 0,
          fireTick: 60 + k * 20,
          hitFlash: 0
        });
      }
    }
  }

  function damagePlayer() {
    var p = state.player;
    if (p.invuln > 0 || state.gameOver) return;
    if (p.shield) {
      p.shield = false;
      p.invuln = 60;
      state.chain = 1;
      PA.audio.sfxHit();
      PA.lcd.shake(6, 2);
      spawnParticles(p.x, p.y, 10, 1.8);
      return;
    }
    state.lives--;
    p.weaponLv = Math.max(1, p.weaponLv - 1);
    state.chain = 1;
    PA.audio.sfxExplosion();
    PA.lcd.shake(12, 3);
    spawnParticles(p.x, p.y, 18, 2.2);
    if (state.lives <= 0) {
      state.gameOver = true;
      state.gameOverTimer = 0;
      PA.audio.sfxGameOver();
    } else {
      p.invuln = 95;
      p.x = W / 2;
      p.y = H - 20;
    }
  }

  function update() {
    var input = PA.input;
    state.frame++;

    for (var s = 0; s < state.stars.length; s++) {
      var st = state.stars[s];
      st.y += st.speed;
      if (st.y >= H) {
        st.y = HUD_H;
        st.x = Math.random() * W;
      }
    }

    if (state.gameOver) {
      state.gameOverTimer++;
      if (state.gameOverTimer > 28 && (input.pressed('A') || input.pressed('START'))) {
        PA.audio.sfxConfirm();
        reset();
      }
      return;
    }

    var p = state.player;
    if (p.invuln > 0) p.invuln--;
    if (p.fireCooldown > 0) p.fireCooldown--;
    if (state.chainTimer > 0) {
      state.chainTimer--;
      if (state.chainTimer === 0) state.chain = 1;
    }

    var dx = (input.held('RIGHT') ? 1 : 0) - (input.held('LEFT') ? 1 : 0);
    var dy = (input.held('DOWN') ? 1 : 0) - (input.held('UP') ? 1 : 0);
    var spd = 2.1;
    if (dx !== 0 && dy !== 0) spd *= 0.72;
    p.vx = dx;
    p.x = Math.max(8, Math.min(W - 8, p.x + dx * spd));
    p.y = Math.max(HUD_H + 10, Math.min(H - 9, p.y + dy * spd));

    if (input.held('A') && p.fireCooldown === 0) {
      PA.audio.sfxLaser();
      if (p.weaponLv === 1) {
        state.bullets.push({ x: p.x, y: p.y - 6, vx: 0, vy: -4.2 });
        p.fireCooldown = 8;
      } else if (p.weaponLv === 2) {
        state.bullets.push({ x: p.x - 3, y: p.y - 5, vx: 0, vy: -4.4 });
        state.bullets.push({ x: p.x + 3, y: p.y - 5, vx: 0, vy: -4.4 });
        p.fireCooldown = 8;
      } else {
        state.bullets.push({ x: p.x, y: p.y - 6, vx: 0, vy: -4.6 });
        state.bullets.push({ x: p.x - 4, y: p.y - 4, vx: -0.95, vy: -4.2 });
        state.bullets.push({ x: p.x + 4, y: p.y - 4, vx: 0.95, vy: -4.2 });
        p.fireCooldown = 7;
      }
    }

    if (input.pressed('B') && state.bombs > 0 && state.novaFlash === 0) {
      state.bombs--;
      state.novaFlash = 18;
      state.novaRadius = 6;
      state.eBullets = [];
      PA.audio.sfxExplosion();
      PA.lcd.shake(10, 3);
      for (var bi = state.enemies.length - 1; bi >= 0; bi--) {
        state.enemies[bi].hp -= 4;
        state.enemies[bi].hitFlash = 6;
      }
      if (state.boss) {
        state.boss.hp -= 12;
        state.boss.hitFlash = 8;
      }
    }

    if (state.novaFlash > 0) {
      state.novaFlash--;
      state.novaRadius += 9;
    }

    // Spawn waves
    if (!state.boss && state.enemies.length === 0) {
      state.waveTimer++;
      if (state.waveTimer > 40) {
        state.waveTimer = 0;
        spawnWave();
      }
    }

    // Update player bullets
    for (var i = state.bullets.length - 1; i >= 0; i--) {
      var b = state.bullets[i];
      b.x += b.vx;
      b.y += b.vy;
      if (b.y < HUD_H - 4 || b.x < -4 || b.x > W + 4) {
        state.bullets.splice(i, 1);
        continue;
      }
      var hit = false;
      for (var ei = state.enemies.length - 1; ei >= 0; ei--) {
        var en = state.enemies[ei];
        if (Math.abs(b.x - en.x) < 7 && Math.abs(b.y - en.y) < 6) {
          en.hp--;
          en.hitFlash = 4;
          hit = true;
          PA.audio.sfxHit();
          break;
        }
      }
      if (!hit && state.boss) {
        var bs = state.boss;
        if (Math.abs(b.x - bs.x) < 18 && Math.abs(b.y - bs.y) < 10) {
          bs.hp--;
          bs.hitFlash = 3;
          hit = true;
          PA.audio.sfxHit();
        }
      }
      if (hit) state.bullets.splice(i, 1);
    }

    // Update enemies
    for (var k = state.enemies.length - 1; k >= 0; k--) {
      var e = state.enemies[k];
      if (e.hitFlash > 0) e.hitFlash--;
      if (e.hp <= 0) {
        PA.audio.sfxExplosion();
        spawnParticles(e.x, e.y, 10, 1.7);
        if (e.type === 'spinner') {
          state.eBullets.push({ x: e.x, y: e.y, vx: 0, vy: 1.7 });
          state.eBullets.push({ x: e.x, y: e.y, vx: 0, vy: -1.7 });
          state.eBullets.push({ x: e.x, y: e.y, vx: 1.7, vy: 0 });
          state.eBullets.push({ x: e.x, y: e.y, vx: -1.7, vy: 0 });
        }
        addScore(e.type === 'spinner' ? 150 : 100);
        if (Math.random() < 0.22) {
          var kinds = ['P', 'P', 'S', 'B'];
          state.powerups.push({
            x: e.x,
            y: e.y,
            kind: kinds[(Math.random() * kinds.length) | 0],
            vy: 0.7
          });
        }
        state.enemies.splice(k, 1);
        if (state.enemies.length === 0 && !state.boss) state.wave++;
        continue;
      }

      e.phase += 0.08;
      if (e.type === 'dart') {
        e.x = e.baseX + Math.sin(e.phase) * 14;
      } else {
        e.x += e.vx;
        if (e.x < 12 || e.x > W - 12) e.vx *= -1;
      }
      e.y += e.vy;

      e.fireTick--;
      if (e.fireTick <= 0 && e.y > HUD_H + 6 && e.y < H - 36) {
        var ang = Math.atan2(p.y - e.y, p.x - e.x);
        state.eBullets.push({
          x: e.x,
          y: e.y + 4,
          vx: Math.cos(ang) * 1.45,
          vy: Math.sin(ang) * 1.45
        });
        e.fireTick = Math.max(45, 95 - state.wave * 4);
      }

      if (Math.abs(e.x - p.x) < 8 && Math.abs(e.y - p.y) < 7) {
        e.hp = 0;
        damagePlayer();
      } else if (e.y > H + 12) {
        state.enemies.splice(k, 1);
        if (state.enemies.length === 0 && !state.boss) state.wave++;
      }
    }

    // Update boss
    if (state.boss) {
      var boss = state.boss;
      if (boss.hitFlash > 0) boss.hitFlash--;
      if (boss.y < boss.targetY) {
        boss.y += 0.55;
      } else {
        boss.x += boss.vx;
        if (boss.x < 24 || boss.x > W - 24) boss.vx *= -1;
        boss.fireTick++;
        if (boss.fireTick % 46 === 0) {
          for (var a = -2; a <= 2; a++) {
            state.eBullets.push({
              x: boss.x + a * 4,
              y: boss.y + 8,
              vx: a * 0.45,
              vy: 1.55
            });
          }
        }
      }
      if (boss.hp <= 0) {
        PA.audio.sfxStageClear();
        PA.lcd.shake(16, 4);
        spawnParticles(boss.x, boss.y, 28, 2.5);
        addScore(1500);
        state.powerups.push({ x: boss.x, y: boss.y, kind: 'B', vy: 0.65 });
        state.boss = null;
        state.wave++;
      }
    }

    // Enemy bullets
    for (var eb = state.eBullets.length - 1; eb >= 0; eb--) {
      var ebItem = state.eBullets[eb];
      ebItem.x += ebItem.vx;
      ebItem.y += ebItem.vy;
      if (ebItem.y < HUD_H || ebItem.y > H + 4 || ebItem.x < -4 || ebItem.x > W + 4) {
        state.eBullets.splice(eb, 1);
        continue;
      }
      if (Math.abs(ebItem.x - p.x) < 4 && Math.abs(ebItem.y - p.y) < 4) {
        state.eBullets.splice(eb, 1);
        damagePlayer();
      }
    }

    // Powerups
    for (var pi = state.powerups.length - 1; pi >= 0; pi--) {
      var pw = state.powerups[pi];
      pw.y += pw.vy;
      if (Math.abs(pw.x - p.x) < 9 && Math.abs(pw.y - p.y) < 9) {
        PA.audio.sfxPowerup();
        if (pw.kind === 'P') p.weaponLv = Math.min(3, p.weaponLv + 1);
        else if (pw.kind === 'S') p.shield = true;
        else if (pw.kind === 'B') state.bombs = Math.min(5, state.bombs + 1);
        addScore(200);
        state.powerups.splice(pi, 1);
        continue;
      }
      if (pw.y > H + 8) state.powerups.splice(pi, 1);
    }

    // Particles
    for (var pt = state.particles.length - 1; pt >= 0; pt--) {
      var part = state.particles[pt];
      part.x += part.vx;
      part.y += part.vy;
      part.life--;
      if (part.life <= 0) state.particles.splice(pt, 1);
    }
  }

  function render() {
    var lcd = PA.lcd;
    lcd.clear(0);

    // Stars
    for (var s = 0; s < state.stars.length; s++) {
      var st = state.stars[s];
      lcd.pset(st.x, st.y, st.shade);
    }

    // Nova bomb ring
    if (state.novaFlash > 0) {
      lcd.circle(state.player.x, state.player.y, state.novaRadius, 3, false);
      if (state.novaFlash > 12) {
        lcd.ditherRect(0, HUD_H, W, H - HUD_H, 1, 8);
      }
    }

    // Powerups
    for (var pi = 0; pi < state.powerups.length; pi++) {
      var pw = state.powerups[pi];
      var px = Math.round(pw.x - 4);
      var py = Math.round(pw.y - 4);
      lcd.rectFill(px, py, 9, 9, 3);
      lcd.rect(px + 1, py + 1, 7, 7, 0);
      lcd.text(pw.kind, px + 3, py + 2, 0, { font: '3x5' });
    }

    // Enemies
    for (var ei = 0; ei < state.enemies.length; ei++) {
      var e = state.enemies[ei];
      var spr = e.type === 'dart' ? ENEMY_DART : e.type === 'spinner' ? ENEMY_SPINNER : ENEMY_INTERCEPTOR;
      var map = e.hitFlash > 0 ? { 1: 0, 2: 0, 3: 1 } : null;
      lcd.sprite(Math.round(e.x - spr[0].length / 2), Math.round(e.y - spr.length / 2), spr, { map: map });
    }

    // Boss
    if (state.boss) {
      var bs = state.boss;
      var bmap = bs.hitFlash > 0 ? { 1: 0, 2: 0, 3: 1 } : null;
      lcd.sprite(Math.round(bs.x - 18), Math.round(bs.y - 6), BOSS_SPRITE, { map: bmap });
      var barW = Math.round((Math.max(0, bs.hp) / bs.maxHp) * 32);
      lcd.rect(bs.x - 16, bs.y - 10, 32, 3, 3);
      lcd.rectFill(bs.x - 15, bs.y - 9, Math.max(0, barW - 2), 1, 2);
    }

    // Player bullets & Enemy bullets
    for (var bi = 0; bi < state.bullets.length; bi++) {
      var b = state.bullets[bi];
      lcd.rectFill(Math.round(b.x), Math.round(b.y - 2), 1, 4, 3);
    }
    for (var ebi = 0; ebi < state.eBullets.length; ebi++) {
      var eb = state.eBullets[ebi];
      lcd.rectFill(Math.round(eb.x - 1), Math.round(eb.y - 1), 2, 2, 3);
      lcd.pset(eb.x, eb.y, 1);
    }

    // Player
    var p = state.player;
    if (!state.gameOver && (p.invuln === 0 || (state.frame & 2) === 0)) {
      var pSpr = p.vx !== 0 ? SHIP_BANK : SHIP_CENTER;
      lcd.sprite(Math.round(p.x - pSpr[0].length / 2), Math.round(p.y - 4), pSpr, { flipX: p.vx > 0 });
      // Thruster flame
      if ((state.frame & 1) === 0) {
        lcd.vline(Math.round(p.x), Math.round(p.y + 5), 3, 2);
      }
      if (p.shield) {
        lcd.circle(Math.round(p.x), Math.round(p.y), 8, 2, false);
      }
    }

    // Particles
    for (var pt = 0; pt < state.particles.length; pt++) {
      var part = state.particles[pt];
      lcd.pset(part.x, part.y, part.shade);
    }

    // Top HUD
    lcd.rectFill(0, 0, W, HUD_H, 3);
    lcd.hline(0, HUD_H, W, 2);
    lcd.text('S:' + String(state.score).padStart(5, '0'), 3, 3, 0, { font: '3x5' });
    lcd.text('W' + state.wave + ' ×' + state.chain, 64, 3, 1, { font: '3x5' });
    lcd.text('♥' + state.lives + ' B' + state.bombs, W - 3, 3, 0, { font: '3x5', align: 'right' });

    if (state.gameOver) {
      lcd.rectFill(24, 52, 112, 42, 3);
      lcd.rect(25, 53, 110, 40, 0);
      lcd.text('MISSION FAILED', 80, 59, 0, { align: 'center' });
      lcd.text('SCORE ' + state.score, 80, 71, 1, { font: '3x5', align: 'center' });
      lcd.text('A/START: RETRY', 80, 82, 0, { font: '3x5', align: 'center' });
    }
  }

  PA.registerGame({
    id: 'astro-aegis',
    code: 'ROM-PA01',
    title: 'ASTRO AEGIS',
    subtitle: '60FPS VERTICAL SHMUP · WAVE BOSS',
    genre: 'VERTICAL SHMUP',
    controls: {
      DPAD: '8-WAY STEER',
      A: 'RAPID LASER',
      B: 'EMP NOVA BOMB',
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
        bombs: state.bombs,
        wave: state.wave,
        x: Math.round(state.player.x),
        y: Math.round(state.player.y),
        bullets: state.bullets.length,
        enemies: state.enemies.length,
        gameOver: state.gameOver
      };
    }
  });
})(window);
