(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };

  var els = {
    inhale: $('inhale'), hold: $('hold'), exhale: $('exhale'), rest: $('rest'),
    cycles: $('cycles'), themeOptions: $('themeOptions'), volume: $('volume'), sound: $('sound'), voice: $('voice'), tick: $('tick'),
    lang: $('lang'), settingsSection: $('settingsSection'), presetsGroup: $('presetsGroup'), stageSection: $('stageSection'),
    frequentGroup: $('frequentGroup'), rememberFrequent: $('rememberFrequent'),
    toTimer: $('toTimer'), actionLabel: $('actionLabel'),
    phase: $('phase'), time: $('time'),
    total: $('total'), status: $('status'), message: $('message'),
    start: $('start'), reset: $('reset'), fullscreen: $('fullscreen'),
    presets: document.querySelectorAll('[data-preset]')
  };

  var STRINGS = {
    zh: {
      appTitle: '呼吸节奏 · 闭眼计时器',
      subtitle: '设置四段时长，戴上耳机或外放，闭眼跟着声音呼吸',
      toTimer: '开始呼吸 ↓', tapStart: '点击球体开始', tapPause: '点击球体暂停', tapResume: '点击球体继续', tapAgain: '点击球体再来一次',
      inhale: '吸气', hold: '憋气', exhale: '呼气', rest: '停住', seconds: '秒',
      presetBox: '箱式 4-4-4-4', presetSleep: '安睡 4-7-8',
      presetRelax: '放松 4-0-6', presetDeep: '深长 5-5-5-5',
      rememberFrequent: '记住常用搭配', frequentAria: '常用秒数搭配',
      removeFrequent: '移除该搭配', clearFrequent: '清空常用',
      languageLabel: '语言', themeLabel: '主题', themeSpace: '太空', themeForest: '森林', themeOcean: '海洋', themeTaiji: '太极',
      cyclesLabel: '循环', cyclesUnit: '轮（0 = 无限）', volumeLabel: '音量',
      soundLabel: '阶段提示音', voiceLabel: '语音播报', tickLabel: '每秒轻响',
      ready: '准备', setDurations: '请至少设置一个大于 0 秒的阶段', idleHint: '闭眼 · 跟随呼吸',
      phaseTotal: '本阶段 {n} 秒',
      statusEndless: '第 {n} 轮 · 无限循环', statusTarget: '第 {n} / {total} 轮', statusFinished: '已完成 {n} 轮',
      updated: '时长已更新，当前阶段已重新计时',
      start: '开始', pause: '暂停', resume: '继续', again: '再来一次',
      resetBtn: '重置', fullscreen: '全屏', exitFullscreen: '退出全屏',
      hintKeys: '空格 开始 / 暂停 · R 重置 · F 全屏',
      hintSound: '运行中也可改时长，当前阶段会重新计时 · 声音在点击「开始」后启用',
      settingsAria: '计时设置', presetsAria: '预设时长', stageAria: '呼吸计时显示'
    },
    en: {
      appTitle: 'Breath Rhythm · Eyes-Closed Timer',
      subtitle: 'Set four durations, put on headphones or use speakers, and follow the sounds with your eyes closed',
      toTimer: 'Start breathing ↓', tapStart: 'Tap the orb to start', tapPause: 'Tap the orb to pause', tapResume: 'Tap the orb to resume', tapAgain: 'Tap the orb to go again',
      inhale: 'Inhale', hold: 'Hold', exhale: 'Exhale', rest: 'Rest', seconds: 's',
      presetBox: 'Box 4-4-4-4', presetSleep: 'Sleep 4-7-8',
      presetRelax: 'Relax 4-0-6', presetDeep: 'Deep 5-5-5-5',
      rememberFrequent: 'Remember frequent combos', frequentAria: 'Frequent timing combos',
      removeFrequent: 'Remove this combo', clearFrequent: 'Clear all',
      languageLabel: 'Language', themeLabel: 'Theme', themeSpace: 'Space', themeForest: 'Forest', themeOcean: 'Ocean', themeTaiji: 'Taiji',
      cyclesLabel: 'Cycles', cyclesUnit: 'rounds (0 = endless)', volumeLabel: 'Volume',
      soundLabel: 'Phase cues', voiceLabel: 'Voice cues', tickLabel: 'Second ticks',
      ready: 'Ready', setDurations: 'Set at least one duration greater than 0', idleHint: 'Eyes closed · follow the breath',
      phaseTotal: 'Phase {n} s',
      statusEndless: 'Cycle {n} · endless', statusTarget: 'Cycle {n} / {total}', statusFinished: 'Completed {n} cycles',
      updated: 'Timing updated — current phase restarted',
      start: 'Start', pause: 'Pause', resume: 'Resume', again: 'Again',
      resetBtn: 'Reset', fullscreen: 'Fullscreen', exitFullscreen: 'Exit fullscreen',
      hintKeys: 'Space start/pause · R reset · F fullscreen',
      hintSound: 'Durations can be changed while running (current phase restarts) · Sound starts after pressing Start',
      settingsAria: 'Timing settings', presetsAria: 'Presets', stageAria: 'Breathing timer'
    }
  };

  var lang = 'zh';
  try {
    var savedLang = localStorage.getItem('breath-lang');
    if (savedLang === 'en' || savedLang === 'zh') lang = savedLang;
  } catch (e) {}

  var THEME_KEY = 'breath-theme';
  var THEMES = ['space', 'forest', 'ocean', 'taiji'];
  var THEME_PHASES = {
    space:  { inhale: '#c7b3ec', hold: '#e2b8d6', exhale: '#b6c4ef', rest: '#cbbde3' },
    forest: { inhale: '#b8dcbf', hold: '#d2e0b6', exhale: '#a8d5d0', rest: '#c3d3c0' },
    ocean:  { inhale: '#b6d8f0', hold: '#c4c6ef', exhale: '#a8d6ea', rest: '#bccfe4' },
    taiji:  { inhale: '#d8d8d8', hold: '#c8c8c8', exhale: '#e0e0e0', rest: '#bcbcbc' }
  };
  var theme = 'space';
  var phaseColors = THEME_PHASES[theme];
  try {
    var savedTheme = localStorage.getItem(THEME_KEY);
    if (THEMES.indexOf(savedTheme) !== -1) theme = savedTheme;
  } catch (e) {}
  phaseColors = THEME_PHASES[theme];

  function applyTheme() {
    document.body.setAttribute('data-theme', theme);
    phaseColors = THEME_PHASES[theme];
    Array.prototype.forEach.call(els.themeOptions.children, function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-theme-value') === theme);
    });
    if (activePhases.length) {
      activePhases.forEach(function (p) { p.color = phaseColors[p.key]; });
      render();
    }
  }

  var FREQUENT_KEY = 'breath-frequent-presets';
  var REMEMBER_KEY = 'breath-remember-presets';
  var MAX_FREQUENT = 8;
  var rememberFrequent = true;
  var frequentList = [];
  var BUILT_IN_PRESETS = Array.prototype.map.call(els.presets, function (btn) {
    return btn.getAttribute('data-preset');
  });

  function isBuiltInPreset(key) {
    return BUILT_IN_PRESETS.indexOf(key) !== -1;
  }

  try {
    rememberFrequent = localStorage.getItem(REMEMBER_KEY) !== '0';
  } catch (e) {}

  function t(key, vars) {
    var text = STRINGS[lang][key] || STRINGS.zh[key] || key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        text = text.replace('{' + k + '}', vars[k]);
      });
    }
    return text;
  }

  function applyLocale() {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = t('appTitle');
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (node) {
      node.textContent = t(node.getAttribute('data-i18n'));
    });
    els.settingsSection.setAttribute('aria-label', t('settingsAria'));
    els.presetsGroup.setAttribute('aria-label', t('presetsAria'));
    els.frequentGroup.setAttribute('aria-label', t('frequentAria'));
    els.stageSection.setAttribute('aria-label', t('stageAria'));
    els.lang.value = lang;
    els.lang.setAttribute('aria-label', t('languageLabel'));
    els.fullscreen.textContent = t(document.fullscreenElement ? 'exitFullscreen' : 'fullscreen');
    renderFrequent();
    render();
    setControls();
  }

  var META = {
    inhale: { labelKey: 'inhale' },
    hold:   { labelKey: 'hold' },
    exhale: { labelKey: 'exhale' },
    rest:   { labelKey: 'rest' }
  };

  var activePhases = [];
  var phaseIndex = 0;
  var phaseRemaining = 0;
  var cycle = 1;
  var state = 'idle';
  var rafId = null;
  var lastTs = 0;
  var lastTick = 0;
  var audioCtx = null;
  var wakeLock = null;

  function hexToRgba(hex, alpha) {
    var n = parseInt(hex.slice(1), 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + alpha + ')';
  }

  function clampInputs() {
    ['inhale', 'hold', 'exhale', 'rest'].forEach(function (id) {
      var el = els[id];
      var v = Math.round(Number(el.value) || 0);
      v = Math.max(0, Math.min(60, v));
      el.value = v;
    });
    var c = Math.round(Number(els.cycles.value) || 0);
    els.cycles.value = Math.max(0, Math.min(99, c));
  }

  function buildPhases() {
    return [
      ['inhale', els.inhale.value],
      ['hold', els.hold.value],
      ['exhale', els.exhale.value],
      ['rest', els.rest.value]
    ].filter(function (item) { return (Number(item[1]) || 0) > 0; })
      .map(function (item) {
        return {
          key: item[0],
          labelKey: META[item[0]].labelKey,
          color: phaseColors[item[0]],
          duration: (Number(item[1]) || 0) * 1000
        };
      });
  }

  function sortFrequent() {
    frequentList.sort(function (a, b) {
      return b.count - a.count || b.updatedAt - a.updatedAt;
    });
    frequentList = frequentList.slice(0, MAX_FREQUENT);
  }

  function loadFrequent() {
    try {
      var raw = localStorage.getItem(FREQUENT_KEY);
      var data = raw ? JSON.parse(raw) : [];
      frequentList = Array.isArray(data) ? data.filter(function (item) {
        return item && typeof item.key === 'string'
          && /^\d+(,\d+){3}$/.test(item.key)
          && !isBuiltInPreset(item.key);
      }).map(function (item) {
        return {
          key: item.key,
          count: Math.max(1, Math.round(Number(item.count) || 1)),
          updatedAt: Number(item.updatedAt) || 0
        };
      }) : [];
    } catch (e) {
      frequentList = [];
    }
    sortFrequent();
    persistFrequent();
  }

  function persistFrequent() {
    try { localStorage.setItem(FREQUENT_KEY, JSON.stringify(frequentList)); } catch (e) {}
  }

  function recordFrequent() {
    if (!rememberFrequent) return;
    var key = ['inhale', 'hold', 'exhale', 'rest'].map(function (id) {
      var v = Math.round(Number(els[id].value) || 0);
      return Math.max(0, Math.min(60, v));
    }).join(',');
    if (key === '0,0,0,0' || isBuiltInPreset(key)) return;

    var found = null;
    for (var i = 0; i < frequentList.length; i++) {
      if (frequentList[i].key === key) { found = frequentList[i]; break; }
    }
    if (found) {
      found.count += 1;
      found.updatedAt = Date.now();
    } else {
      frequentList.push({ key: key, count: 1, updatedAt: Date.now() });
    }
    sortFrequent();
    persistFrequent();
    renderFrequent();
  }

  function renderFrequent() {
    els.frequentGroup.innerHTML = '';
    els.frequentGroup.hidden = !rememberFrequent || frequentList.length === 0;
    if (els.frequentGroup.hidden) return;

    frequentList.forEach(function (item) {
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip frequent-chip';
      chip.setAttribute('data-frequent', item.key);

      var label = document.createElement('span');
      label.textContent = item.key.replace(/,/g, '-');

      var remove = document.createElement('span');
      remove.className = 'chip-remove';
      remove.setAttribute('data-remove', item.key);
      remove.setAttribute('title', t('removeFrequent'));
      remove.textContent = '×';

      chip.appendChild(label);
      chip.appendChild(remove);
      els.frequentGroup.appendChild(chip);
    });

    var clear = document.createElement('button');
    clear.type = 'button';
    clear.className = 'chip clear';
    clear.setAttribute('data-clear', '1');
    clear.textContent = t('clearFrequent');
    els.frequentGroup.appendChild(clear);
  }

  function render() {
    if (!activePhases.length) {
      els.phase.textContent = t('ready');
      els.time.textContent = '--';
      els.total.textContent = t('setDurations');
      els.status.textContent = '';
      els.stageSection.style.setProperty('--scale', '0.3');
      els.stageSection.style.setProperty('--ring-scale', '0.9');
      els.stageSection.style.setProperty('--opacity', '1');
      els.stageSection.style.setProperty('--fill', '0');
      els.stageSection.style.setProperty('--phase-color', phaseColors.inhale);
      els.stageSection.style.setProperty('--phase-glow', hexToRgba(phaseColors.inhale, 0.04));
      return;
    }

    var p = activePhases[phaseIndex];
    var progress = Math.min(1, Math.max(0, 1 - phaseRemaining / p.duration));
    var eased = progress * progress * (3 - 2 * progress);
    var scale, fill, glow, ringScale;
    if (p.key === 'inhale') {
      scale = 0.3 + 0.74 * eased;
      fill = 0.9 * eased;
      glow = 0.04 + 0.12 * eased;
      ringScale = 0.9 + 0.15 * eased;
    } else if (p.key === 'exhale') {
      scale = 1.04 - 0.74 * eased;
      fill = 0.9 * (1 - eased);
      glow = 0.16 - 0.12 * eased;
      ringScale = 1.05 - 0.15 * eased;
    } else if (p.key === 'hold') {
      scale = 1.04;
      fill = 0.9;
      glow = 0.16;
      ringScale = 1.05;
    } else {
      scale = 0.3;
      fill = 0;
      glow = 0.04;
      ringScale = 0.9;
    }

    els.phase.textContent = t(p.labelKey);
    els.time.textContent = String(Math.max(0, Math.ceil(phaseRemaining / 1000))).padStart(2, '0');
    els.total.textContent = t('phaseTotal', { n: p.duration / 1000 });
    els.stageSection.style.setProperty('--scale', scale.toFixed(3));
    els.stageSection.style.setProperty('--ring-scale', ringScale.toFixed(3));
    els.stageSection.style.setProperty('--opacity', '1');
    els.stageSection.style.setProperty('--fill', fill.toFixed(3));
    els.stageSection.style.setProperty('--phase-color', p.color);
    els.stageSection.style.setProperty('--phase-glow', hexToRgba(p.color, glow.toFixed(3)));

    var target = Number(els.cycles.value) || 0;
    if (state === 'finished') {
      els.status.textContent = t('statusFinished', { n: cycle - 1 });
    } else if (target > 0) {
      els.status.textContent = t('statusTarget', { n: cycle, total: target });
    } else {
      els.status.textContent = t('statusEndless', { n: cycle });
    }
  }

  function setControls() {
    var action = state === 'running' ? 'pause'
               : state === 'paused' ? 'resume'
               : state === 'finished' ? 'again' : 'start';
    els.start.setAttribute('aria-label', t(action));
    els.actionLabel.textContent = t(state === 'running' ? 'tapPause'
                                  : state === 'paused' ? 'tapResume'
                                  : state === 'finished' ? 'tapAgain' : 'tapStart');
    els.reset.disabled = state === 'idle';
  }

  function applySettingsChange() {
    clampInputs();
    var newPhases = buildPhases();

    if (!newPhases.length) {
      els.message.textContent = t('setDurations');
      activePhases = [];
      phaseRemaining = 0;
      if (state === 'running') pauseSession();
      else { render(); setControls(); }
      return;
    }
    els.message.textContent = '';

    if (state === 'idle' || state === 'finished') {
      state = 'idle';
      activePhases = newPhases;
      phaseIndex = 0;
      cycle = 1;
      phaseRemaining = newPhases[0].duration;
      render();
      setControls();
      return;
    }

    var currentKey = activePhases.length && activePhases[phaseIndex]
      ? activePhases[phaseIndex].key : null;
    activePhases = newPhases;
    var nextIndex = -1;
    for (var i = 0; i < activePhases.length; i++) {
      if (activePhases[i].key === currentKey) { nextIndex = i; break; }
    }
    phaseIndex = nextIndex === -1 ? 0 : nextIndex;
    phaseRemaining = activePhases[phaseIndex].duration;
    lastTick = Math.ceil(phaseRemaining / 1000);
    els.message.textContent = t('updated');
    render();
    setControls();
  }

  function ensureAudio() {
    if (!els.sound.checked) return null;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function tone(startFreq, endFreq, duration, type, level) {
    var ctx = ensureAudio();
    if (!ctx) return;
    var now = ctx.currentTime;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    var vol = Math.max(0.001, (Number(els.volume.value) || 0) / 100) * level;

    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(startFreq, now);
    if (endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(1, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + Math.min(0.04, duration / 4));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  var speechListenerAdded = false;
  var pendingSpeech = null;

  function speakText(text) {
    if (!els.voice.checked || !('speechSynthesis' in window)) return;
    var synth = window.speechSynthesis;

    function doSpeak() {
      try {
        if (synth.speaking || synth.pending) synth.cancel();
        var u = new SpeechSynthesisUtterance(text);
        u.lang = lang === 'zh' ? 'zh-CN' : 'en-US';
        u.rate = 0.9;
        u.pitch = 1;
        u.volume = Math.max(0.01, (Number(els.volume.value) || 0) / 100);
        var voices = synth.getVoices();
        var prefix = lang === 'zh' ? 'zh' : 'en';
        for (var i = 0; i < voices.length; i++) {
          if ((voices[i].lang || '').toLowerCase().indexOf(prefix) === 0) {
            u.voice = voices[i];
            break;
          }
        }
        synth.speak(u);
      } catch (e) {}
    }

    if (synth.getVoices().length) { doSpeak(); return; }

    pendingSpeech = text;
    if (!speechListenerAdded) {
      speechListenerAdded = true;
      var onReady = function () {
        if (!synth.getVoices().length) return;
        var queued = pendingSpeech;
        pendingSpeech = null;
        speechListenerAdded = false;
        if (queued) speakText(queued);
      };
      try { synth.addEventListener('voiceschanged', onReady); } catch (e) {}
      setTimeout(function () {
        if (!pendingSpeech) return;
        var queued = pendingSpeech;
        pendingSpeech = null;
        doSpeak();
      }, 600);
    }
  }

  function cuePhase(p) {
    if (els.sound.checked) {
      if (p.key === 'inhale') tone(392, 587, 0.45, 'sine', 0.26);
      else if (p.key === 'hold') tone(330, 330, 0.30, 'triangle', 0.18);
      else if (p.key === 'exhale') tone(587, 330, 0.55, 'sine', 0.24);
      else tone(220, 180, 0.26, 'sine', 0.14);
    }
    if (els.voice.checked) speakText(t(p.labelKey));
  }

  function playTick() { tone(880, 880, 0.05, 'sine', 0.07); }

  function playFinish() {
    if (!els.sound.checked) return;
    [523, 659, 784].forEach(function (f, i) {
      setTimeout(function () { tone(f, f, 0.35, 'sine', 0.18); }, i * 150);
    });
  }

  function requestWakeLock() {
    if (!('wakeLock' in navigator)) return;
    navigator.wakeLock.request('screen').then(function (lock) {
      wakeLock = lock;
      lock.addEventListener('release', function () { wakeLock = null; });
    }).catch(function () {});
  }

  function releaseWakeLock() {
    if (wakeLock) {
      try { wakeLock.release(); } catch (e) {}
      wakeLock = null;
    }
  }

  function advance(cue) {
    phaseIndex += 1;
    if (phaseIndex >= activePhases.length) {
      phaseIndex = 0;
      cycle += 1;
      var target = Number(els.cycles.value) || 0;
      if (target > 0 && cycle > target) {
        finish();
        return false;
      }
    }
    lastTick = Math.ceil(activePhases[phaseIndex].duration / 1000);
    phaseRemaining = activePhases[phaseIndex].duration;
    if (cue) cuePhase(activePhases[phaseIndex]);
    return true;
  }

  function finish() {
    state = 'finished';
    cancelAnimationFrame(rafId);
    rafId = null;
    releaseWakeLock();
    phaseRemaining = activePhases[phaseIndex].duration;
    playFinish();
    setControls();
    render();
  }

  function loop(ts) {
    if (state !== 'running') return;
    var dt = ts - lastTs;
    lastTs = ts;
    if (!Number.isFinite(dt) || dt < 0) dt = 0;

    var hiddenJump = dt > 1500;
    var advances = 0;

    while (dt > 0 && state === 'running') {
      if (phaseRemaining <= 0) {
        phaseRemaining = activePhases[phaseIndex].duration;
        continue;
      }
      if (dt < phaseRemaining) {
        phaseRemaining -= dt;
        dt = 0;
      } else {
        dt -= phaseRemaining;
        phaseRemaining = 0;
        var cue = !hiddenJump && advances === 0;
        advances += 1;
        if (!advance(cue)) break;
      }
    }

    if (state === 'running') {
      var currentSecond = Math.ceil(phaseRemaining / 1000);
      if (hiddenJump || advances > 0) {
        lastTick = currentSecond;
        if (hiddenJump) cuePhase(activePhases[phaseIndex]);
      } else if (currentSecond !== lastTick) {
        lastTick = currentSecond;
        if (els.tick.checked) playTick();
      }
      render();
      rafId = requestAnimationFrame(loop);
    }
  }

  function startSession() {
    if (state === 'running') { pauseSession(); return; }
    if (state === 'paused') { resumeSession(); return; }

    if (state === 'finished') {
      state = 'idle';
      applySettingsChange();
    }

    clampInputs();
    activePhases = buildPhases();
    if (!activePhases.length) {
      els.message.textContent = t('setDurations');
      return;
    }
    recordFrequent();

    cycle = 1;
    phaseIndex = 0;
    phaseRemaining = activePhases[0].duration;
    lastTick = Math.ceil(phaseRemaining / 1000);
    state = 'running';
    ensureAudio();
    cuePhase(activePhases[0]);
    requestWakeLock();
    setControls();
    render();
    lastTs = performance.now();
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(loop);
  }

  function pauseSession() {
    if (state !== 'running') return;
    state = 'paused';
    cancelAnimationFrame(rafId);
    rafId = null;
    releaseWakeLock();
    setControls();
    render();
  }

  function resumeSession() {
    if (state !== 'paused') return;
    state = 'running';
    lastTick = Math.ceil(phaseRemaining / 1000);
    ensureAudio();
    requestWakeLock();
    setControls();
    render();
    lastTs = performance.now();
    rafId = requestAnimationFrame(loop);
  }

  function resetSession() {
    cancelAnimationFrame(rafId);
    rafId = null;
    state = 'idle';
    releaseWakeLock();
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    applySettingsChange();
  }

  els.start.addEventListener('click', startSession);
  els.reset.addEventListener('click', resetSession);

  els.toTimer.addEventListener('click', function () {
    els.stageSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  ['inhale', 'hold', 'exhale', 'rest', 'cycles'].forEach(function (id) {
    els[id].addEventListener('input', applySettingsChange);
  });

  Array.prototype.forEach.call(els.presets, function (btn) {
    btn.addEventListener('click', function () {
      var values = btn.getAttribute('data-preset').split(',');
      els.inhale.value = values[0];
      els.hold.value = values[1];
      els.exhale.value = values[2];
      els.rest.value = values[3];
      applySettingsChange();
    });
  });

  function applyFrequentValues(key) {
    var values = key.split(',');
    els.inhale.value = values[0];
    els.hold.value = values[1];
    els.exhale.value = values[2];
    els.rest.value = values[3];
    applySettingsChange();
  }

  els.frequentGroup.addEventListener('click', function (e) {
    var target = e.target;
    if (target.nodeType !== 1) target = target.parentNode;

    var remove = target.closest('[data-remove]');
    if (remove) {
      var keyToRemove = remove.getAttribute('data-remove');
      frequentList = frequentList.filter(function (item) { return item.key !== keyToRemove; });
      persistFrequent();
      renderFrequent();
      return;
    }

    if (target.closest('[data-clear]')) {
      frequentList = [];
      persistFrequent();
      renderFrequent();
      return;
    }

    var chip = target.closest('[data-frequent]');
    if (chip) applyFrequentValues(chip.getAttribute('data-frequent'));
  });

  els.rememberFrequent.addEventListener('change', function () {
    rememberFrequent = els.rememberFrequent.checked;
    try { localStorage.setItem(REMEMBER_KEY, rememberFrequent ? '1' : '0'); } catch (e) {}
    renderFrequent();
  });

  els.fullscreen.addEventListener('click', function () {
    try {
      if (!document.fullscreenElement) {
        var req = document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen;
        if (req) req.call(document.documentElement);
      } else {
        var exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) exit.call(document);
      }
    } catch (e) {}
  });

  document.addEventListener('fullscreenchange', function () {
    els.fullscreen.textContent = t(document.fullscreenElement ? 'exitFullscreen' : 'fullscreen');
  });

  els.lang.addEventListener('change', function () {
    lang = els.lang.value === 'en' ? 'en' : 'zh';
    try { localStorage.setItem('breath-lang', lang); } catch (e) {}
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    els.message.textContent = activePhases.length ? '' : t('setDurations');
    applyLocale();
  });

  els.themeOptions.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-theme-value]');
    if (!btn) return;
    theme = btn.getAttribute('data-theme-value');
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    applyTheme();
  });

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && state === 'running') requestWakeLock();
  });

  document.addEventListener('keydown', function (e) {
    var tag = (e.target.tagName || '').toLowerCase();
    if (['input', 'textarea', 'select'].indexOf(tag) !== -1) return;
    if (e.code === 'Space') {
      if (tag === 'button') return;
      e.preventDefault();
      startSession();
    } else if (e.key.toLowerCase() === 'r') {
      resetSession();
    } else if (e.key.toLowerCase() === 'f') {
      els.fullscreen.click();
    }
  });

  if ('speechSynthesis' in window) {
    try { window.speechSynthesis.getVoices(); } catch (e) {}
  }

  loadFrequent();
  els.rememberFrequent.checked = rememberFrequent;
  applyTheme();
  applyLocale();
  applySettingsChange();
})();
