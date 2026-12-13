(function (global) {
  'use strict';

  var PA = (global.PA = global.PA || {});
  var memStore = {};

  function safeGet(key, fallback) {
    try {
      var raw = global.localStorage && global.localStorage.getItem(key);
      if (raw === null || raw === undefined) return fallback;
      return JSON.parse(raw);
    } catch (_e) {
      return Object.prototype.hasOwnProperty.call(memStore, key) ? memStore[key] : fallback;
    }
  }

  function safeSet(key, val) {
    memStore[key] = val;
    try {
      if (global.localStorage) {
        global.localStorage.setItem(key, JSON.stringify(val));
      }
    } catch (_e) {
      // Ignore storage quota or file:// SecurityError
    }
  }

  var DEFAULT_SETTINGS = {
    palette: 'olive',
    sheet: 'cyanotype',
    xray: false,
    muted: false,
    volume: 0.7
  };

  var settings = safeGet('pa89_settings', null);
  if (!settings || typeof settings !== 'object') {
    settings = Object.assign({}, DEFAULT_SETTINGS);
  } else {
    settings = Object.assign({}, DEFAULT_SETTINGS, settings);
  }

  PA.games = PA.games || [];
  PA.registerGame = function (spec) {
    PA.games.push(spec);
  };

  PA.state = {
    safeGet: safeGet,
    safeSet: safeSet,
    getSettings: function () {
      return Object.assign({}, settings);
    },
    updateSettings: function (patch) {
      settings = Object.assign({}, settings, patch);
      safeSet('pa89_settings', settings);
      return settings;
    },
    getHighScore: function (gameId) {
      var val = safeGet('pa89_hi_' + gameId, 0);
      return typeof val === 'number' && isFinite(val) ? val : 0;
    },
    setHighScore: function (gameId, score) {
      var prev = PA.state.getHighScore(gameId);
      var clean = Math.max(0, Math.floor(score || 0));
      if (clean > prev) {
        safeSet('pa89_hi_' + gameId, clean);
        return true;
      }
      return false;
    }
  };
})(window);
