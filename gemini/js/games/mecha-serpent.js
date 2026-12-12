(function (global) {
  'use strict';

  var PA = (global.PA = global.PA || {});
  var W = 160;
  var H = 144;
  var COLS = 18;
  var ROWS = 14;
  var CELL = 8;
  var OX = 8;
  var OY = 16;

  var ICON_16 = [
    '................',
    '..33333333333...',
    '.3222222222223..',
    '.3233333333223..',
    '.323......3223..',
    '.323..333.3223..',
    '.323.310133223..',
    '.323.313133223..',
    '.323..333.3223..',
    '.323......3223..',
    '.323333...3223..',
    '..33333...3333..',
    '.....3113.......',
    '.....3003.......',
    '......33........',
    '................'
  ];

  var DIRS = {
    UP: { x: 0, y: -1 },
    DOWN: { x: 0, y: 1 },
    LEFT: { x: -1, y: 0 },
    RIGHT: { x: 1, y: 0 }
  };

  var OPPOSITE = { UP: 'DOWN', DOWN: 'UP', LEFT: 'RIGHT', RIGHT: 'LEFT' };

  var state = {};

  function isOccupied(x, y) {
    for (var i = 0; i < state.snake.length; i++) {
      if (state.snake[i].x === x && state.snake[i].y === y) return true;
    }
    for (var j = 0; j < state.blocks.length; j++) {
      if (state.blocks[j].x === x && state.blocks[j].y === y) return true;
    }
    if (state.portals) {
      for (var p = 0; p < state.portals.length; p++) {
        if (state.portals[p].x === x && state.portals[p].y === y) return true;
      }
    }
    return false;
  }

  function randomFreeCell(avoidHead) {
    var head = state.snake[0];
    for (var tries = 0; tries < 120; tries++) {
      var x = (Math.random() * COLS) | 0;
      var y = (Math.random() * ROWS) | 0;
      if (isOccupied(x, y)) continue;
      if (avoidHead && Math.abs(x - head.x) + Math.abs(y - head.y) <= 3) continue;
      return { x: x, y: y };
    }
    return { x: 0, y: 0 };
  }

  function spawnFood() {
    state.food = randomFreeCell(false);
  }

  function spawnPortals() {
    var a = randomFreeCell(true);
    var b = randomFreeCell(true);
    if (a.x === b.x && a.y === b.y) b = { x: (a.x + 5) % COLS, y: (a.y + 4) % ROWS };
    state.portals = [a, b];
  }

  function reset() {
    state = {
      frame: 0,
      stepAccum: 0,
      score: 0,
      level: 1,
      eaten: 0,
      combo: 1,
      comboTimer: 0,
      boostCharge: 100,
      boosting: false,
      brakeCooldown: 0,
      brakeTicks: 0,
      dir: 'RIGHT',
      turnQueue: [],
      snake: [
        { x: 6, y: 7 },
        { x: 5, y: 7 },
        { x: 4, y: 7 },
        { x: 3, y: 7 }
      ],
      blocks: [],
      pendingBlock: null,
      pendingTimer: 0,
      portals: null,
      food: { x: 12, y: 7 },
      bonus: null,
      bonusTimer: 0,
      sparks: [],
      gameOver: false,
      gameOverTimer: 0
    };
  }

  function queueTurn(nextDir) {
    var last = state.turnQueue.length ? state.turnQueue[state.turnQueue.length - 1] : state.dir;
    if (nextDir === last || OPPOSITE[nextDir] === last) return;
    if (state.turnQueue.length < 2) {
      state.turnQueue.push(nextDir);
    }
  }

  function stepSnake() {
    if (state.turnQueue.length) {
      state.dir = state.turnQueue.shift();
    }
    var vec = DIRS[state.dir];
    var head = state.snake[0];
    var nx = (head.x + vec.x + COLS) % COLS;
    var ny = (head.y + vec.y + ROWS) % ROWS;

    // Portal warp
    if (state.portals) {
      if (nx === state.portals[0].x && ny === state.portals[0].y) {
        nx = (state.portals[1].x + vec.x + COLS) % COLS;
        ny = (state.portals[1].y + vec.y + ROWS) % ROWS;
        PA.audio.sfxBounce();
      } else if (nx === state.portals[1].x && ny === state.portals[1].y) {
        nx = (state.portals[0].x + vec.x + COLS) % COLS;
        ny = (state.portals[0].y + vec.y + ROWS) % ROWS;
        PA.audio.sfxBounce();
      }
    }

    // Check self or block collision
    var willGrow = nx === state.food.x && ny === state.food.y;
    var bodyLimit = willGrow ? state.snake.length : state.snake.length - 1;
    for (var i = 0; i < bodyLimit; i++) {
      if (state.snake[i].x === nx && state.snake[i].y === ny) {
        triggerGameOver();
        return;
      }
    }
    for (var j = 0; j < state.blocks.length; j++) {
      if (state.blocks[j].x === nx && state.blocks[j].y === ny) {
        triggerGameOver();
        return;
      }
    }

    state.snake.unshift({ x: nx, y: ny });

    if (state.boosting) {
      state.sparks.push({
        x: OX + nx * CELL + 4,
        y: OY + ny * CELL + 4,
        life: 8
      });
    }

    if (willGrow) {
      state.eaten++;
      var mult = state.combo * (state.boosting ? 2 : 1);
      state.score += 50 * mult;
      state.combo = Math.min(5, state.combo + 1);
      state.comboTimer = 210;
      PA.audio.sfxCombo(state.combo + (state.boosting ? 2 : 0));
      PA.state.setHighScore('mecha-serpent', state.score);
      spawnFood();

      if (state.eaten % 5 === 0) {
        state.bonus = randomFreeCell(true);
        state.bonusTimer = 240;
      }
      if (state.eaten % 6 === 0) {
        state.level++;
        state.pendingBlock = randomFreeCell(true);
        state.pendingTimer = 45;
        if (state.level >= 2 && !state.portals) {
          spawnPortals();
        }
      }
    } else {
      state.snake.pop();
    }

    if (state.bonus && nx === state.bonus.x && ny === state.bonus.y) {
      PA.audio.sfxPowerup();
      state.score += 250 * state.combo;
      state.boostCharge = 100;
      state.bonus = null;
      PA.state.setHighScore('mecha-serpent', state.score);
    }
  }

  function triggerGameOver() {
    state.gameOver = true;
    state.gameOverTimer = 0;
    PA.audio.sfxGameOver();
    PA.lcd.shake(10, 3);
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

    if (input.pressed('UP')) queueTurn('UP');
    if (input.pressed('DOWN')) queueTurn('DOWN');
    if (input.pressed('LEFT')) queueTurn('LEFT');
    if (input.pressed('RIGHT')) queueTurn('RIGHT');

    if (state.brakeCooldown > 0) state.brakeCooldown--;
    if (state.brakeTicks > 0) state.brakeTicks--;
    if (input.pressed('B') && state.brakeCooldown === 0) {
      state.brakeTicks = 45;
      state.brakeCooldown = 180;
      PA.audio.sfxDash();
    }

    if (input.held('A') && state.boostCharge > 4) {
      state.boosting = true;
      state.boostCharge = Math.max(0, state.boostCharge - 1.4);
    } else {
      state.boosting = false;
      state.boostCharge = Math.min(100, state.boostCharge + 0.5);
    }

    if (state.comboTimer > 0) {
      state.comboTimer--;
      if (state.comboTimer === 0) state.combo = 1;
    }
    if (state.bonusTimer > 0) {
      state.bonusTimer--;
      if (state.bonusTimer === 0) state.bonus = null;
    }
    if (state.pendingBlock) {
      state.pendingTimer--;
      if (state.pendingTimer <= 0) {
        state.blocks.push(state.pendingBlock);
        state.pendingBlock = null;
      }
    }

    for (var sp = state.sparks.length - 1; sp >= 0; sp--) {
      state.sparks[sp].life--;
      if (state.sparks[sp].life <= 0) state.sparks.splice(sp, 1);
    }

    var baseInterval = Math.max(4.8, 10.5 - state.level * 0.65);
    var interval = state.boosting ? baseInterval * 0.48 : state.brakeTicks > 0 ? baseInterval * 1.75 : baseInterval;
    state.stepAccum += 1;
    if (state.stepAccum >= interval) {
      state.stepAccum -= interval;
      stepSnake();
    }
  }

  function render() {
    var lcd = PA.lcd;
    lcd.clear(0);

    // PCB Grid & Arena Border
    lcd.rect(OX - 1, OY - 1, COLS * CELL + 2, ROWS * CELL + 2, 3);
    for (var gx = OX + CELL; gx < OX + COLS * CELL; gx += CELL * 2) {
      for (var gy = OY + CELL; gy < OY + ROWS * CELL; gy += CELL * 2) {
        lcd.pset(gx, gy, 1);
      }
    }

    // Portals
    if (state.portals) {
      for (var p = 0; p < state.portals.length; p++) {
        var pt = state.portals[p];
        var px = OX + pt.x * CELL;
        var py = OY + pt.y * CELL;
        lcd.circle(px + 4, py + 4, 3, 3, false);
        if ((state.frame & 4) === 0) lcd.pset(px + 4, py + 4, 2);
      }
    }

    // Circuit blocks & pending telegraph
    for (var b = 0; b < state.blocks.length; b++) {
      var blk = state.blocks[b];
      var bx = OX + blk.x * CELL;
      var by = OY + blk.y * CELL;
      lcd.rectFill(bx + 1, by + 1, CELL - 2, CELL - 2, 3);
      lcd.pset(bx + 2, by + 2, 0);
      lcd.pset(bx + 5, by + 5, 0);
    }
    if (state.pendingBlock && (state.frame & 4)) {
      var pb = state.pendingBlock;
      lcd.rect(OX + pb.x * CELL + 1, OY + pb.y * CELL + 1, CELL - 2, CELL - 2, 2);
    }

    // Food (pulsing energy cell)
    var fx = OX + state.food.x * CELL;
    var fy = OY + state.food.y * CELL;
    lcd.rectFill(fx + 2, fy + 1, 4, 6, 3);
    lcd.rectFill(fx + 3, fy + 2, 2, (state.frame & 8) ? 4 : 2, 1);

    // Bonus Capacitor
    if (state.bonus) {
      var cx = OX + state.bonus.x * CELL;
      var cy = OY + state.bonus.y * CELL;
      lcd.circle(cx + 4, cy + 4, 3, 3, true);
      lcd.pset(cx + 4, cy + 4, 0);
    }

    // Sparks
    for (var s = 0; s < state.sparks.length; s++) {
      lcd.pset(state.sparks[s].x, state.sparks[s].y, 2);
    }

    // Serpent
    for (var i = state.snake.length - 1; i >= 0; i--) {
      var seg = state.snake[i];
      var sx = OX + seg.x * CELL;
      var sy = OY + seg.y * CELL;
      if (i === 0) {
        lcd.rectFill(sx + 1, sy + 1, 6, 6, 3);
        // Eyes oriented to direction
        if (state.dir === 'RIGHT') { lcd.pset(sx + 5, sy + 2, 0); lcd.pset(sx + 5, sy + 5, 0); }
        else if (state.dir === 'LEFT') { lcd.pset(sx + 2, sy + 2, 0); lcd.pset(sx + 2, sy + 5, 0); }
        else if (state.dir === 'UP') { lcd.pset(sx + 2, sy + 2, 0); lcd.pset(sx + 5, sy + 2, 0); }
        else { lcd.pset(sx + 2, sy + 5, 0); lcd.pset(sx + 5, sy + 5, 0); }
      } else if (i === state.snake.length - 1) {
        lcd.rectFill(sx + 2, sy + 2, 4, 4, 2);
      } else {
        lcd.rectFill(sx + 1, sy + 1, 6, 6, 2);
        lcd.rectFill(sx + 2, sy + 2, 4, 4, 3);
        lcd.pset(sx + 3, sy + 3, 1);
      }
    }

    // Top HUD
    lcd.rectFill(0, 0, W, 13, 3);
    lcd.text('S:' + String(state.score).padStart(5, '0'), 4, 4, 0, { font: '3x5' });
    lcd.text('LV' + state.level + ' ×' + state.combo, 74, 4, 1, { font: '3x5' });
    lcd.text('LEN:' + state.snake.length, W - 4, 4, 0, { font: '3x5', align: 'right' });

    // Bottom Overclock / Brake Telemetry Bar
    lcd.rectFill(0, H - 14, W, 14, 3);
    lcd.text('OC:', 4, H - 9, 0, { font: '3x5' });
    lcd.rect(18, H - 9, 44, 5, 0);
    lcd.rectFill(19, H - 8, Math.round((state.boostCharge / 100) * 42), 3, 1);
    var brakeTxt = state.brakeTicks > 0 ? 'SLOW!' : state.brakeCooldown === 0 ? 'B:SLOW' : 'WAIT';
    lcd.text(brakeTxt, W - 4, H - 9, state.brakeCooldown === 0 ? 0 : 1, { font: '3x5', align: 'right' });

    if (state.gameOver) {
      lcd.rectFill(24, 52, 112, 42, 3);
      lcd.rect(25, 53, 110, 40, 0);
      lcd.text('CIRCUIT FAULT', 80, 59, 0, { align: 'center' });
      lcd.text('SCORE ' + state.score, 80, 71, 1, { font: '3x5', align: 'center' });
      lcd.text('A/START: REBOOT', 80, 82, 0, { font: '3x5', align: 'center' });
    }
  }

  PA.registerGame({
    id: 'mecha-serpent',
    code: 'ROM-PA02',
    title: 'MECHA SERPENT',
    subtitle: 'PCB PORTAL SNAKE · OVERCLOCK',
    genre: 'CIRCUIT ARCADE',
    controls: {
      DPAD: '4-WAY STEER',
      A: 'OVERCLOCK 2X',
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
        level: state.level,
        length: state.snake.length,
        dir: state.dir,
        boosting: state.boosting,
        headX: state.snake[0].x,
        headY: state.snake[0].y,
        gameOver: state.gameOver
      };
    }
  });
})(window);
