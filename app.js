/* Tara! — the learning engine and screens. No frameworks, no build step.
   It works for any language in languages/: the language's settings come from Tara.language, its lessons
   from Tara.course and its voice recordings from Tara.audio, all loaded by boot.js. */
'use strict';

(function () {
  const T = window.Tara, K = T.kit, LANG = T.language, C = T.course;
  const AIDX = T.audio || {};
  const BASE = T.base || '';            // the language's folder, e.g. languages/tl/
  const REG = LANG.register || null;    // formal vs. casual speech (po & opo in Tagalog), if the language has it
  const STORE_KEY = 'tara-v3', OLD_KEY = 'tara-v2';
  const DAY = 86400000;
  const INTERVALS = [0, 1, 2, 4, 8, 16, 32]; // review spacing in days, by strength level
  const MAX_BOX = INTERVALS.length - 1;

  // ---------- the language you learn from: English or German ----------
  // Courses are written in English. With German chosen (Tara.ui, set by boot.js) every English text the
  // learner sees is swapped for its German version from K.de when the app starts; anything without a German
  // version stays English (and is listed in __tara.missing, for checking).
  const DE = T.ui === 'de';
  const MISSING = new Set();
  const german = (s) => { const v = K.de[s]; if (v === undefined) { MISSING.add(s); return s; } return v; };
  // t(): the app's own words. {name} is filled in from vars.
  const t = (s, vars) => {
    let r = DE ? german(s) : s;
    if (Array.isArray(r)) r = r[0];
    return vars ? r.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : r;
  };
  const q = (s) => (DE ? `„${s}“` : `“${s}”`);   // quotation marks
  if (DE) toGerman();
  function toGerman() {
    const swap = (o, k) => { if (o && typeof o[k] === 'string' && o[k]) { const v = german(o[k]); o[k] = Array.isArray(v) ? v[0] : v; } };
    for (const k in C.cast) swap(C.cast[k], 'role');
    swap(C.guide, 'title'); C.guide.tips.forEach((x) => { swap(x, 'h'); swap(x, 'p'); });
    C.stages.forEach((sg) => {
      swap(sg, 'en'); swap(sg, 'about');
      sg.chapters.forEach((ch) => {
        swap(ch, 'en'); swap(ch, 'goal'); ch.tips.forEach((x) => { swap(x, 'h'); swap(x, 'p'); });
        ch.lessons.forEach((l) => {
          swap(l, 'title');
          l.items.forEach((it) => {
            // the German meaning, plus other German ways to say it (accepted when building the sentence)
            const v = german(it.en);
            it.en = Array.isArray(v) ? v[0] : v;
            it.enAlt = Array.isArray(v) ? v.slice(1) : undefined;
            swap(it, 'note');
          });
          if (l.chat) {
            swap(l.chat, 'title');
            l.chat.lines.forEach((ln) => { swap(ln, 'en'); (ln.wrong || []).forEach((w) => { swap(w, 'en'); swap(w, 'why'); }); });
          }
        });
      });
    });
    swap(LANG, 'name'); swap(LANG.tts, 'credit');
    const ui = LANG.ui;
    [...ui.praise, ...ui.oops].forEach((pr) => { const v = german(pr[1]); pr[1] = Array.isArray(v) ? v[0] : v; });
    ui.greetings.forEach((g) => swap(g, 'en'));
    ['perfect', 'good', 'keepGoing', 'goalThanks'].forEach((k) => swap(ui, k));
    (LANG.guides || []).forEach((gd) => { swap(gd, 'title'); swap(gd, 'sub'); });
    if (LANG.register) {
      ['name', 'casualLabel', 'politeLabel', 'politeBadge', 'casualBadge', 'tag', 'drillTitle', 'buildTitle', 'buildHint', 'buildDone'].forEach((k) => swap(LANG.register, k));
      Object.assign(LANG.register, K.deLanguage.register || {});
    }
  }

  const PRAISE = LANG.ui.praise, OOPS = LANG.ui.oops;

  // ---------- utilities ----------
  const app = document.getElementById('app');
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (arr, n) => shuffle(arr).slice(0, n);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const todayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const dayDiff = (a, b) => Math.round((new Date(b + 'T00:00') - new Date(a + 'T00:00')) / DAY);
  const norm = K.norm;   // ignores case, accents and punctuation
  const stripParens = (s) => String(s).replace(/\s*\([^)]*\)/g, '').trim();
  const uniqById = (arr) => { const seen = new Set(); return arr.filter((x) => (seen.has(x.id) ? false : seen.add(x.id))); };

  function lev(a, b) {
    if (a === b) return 0;
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, i) => i);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }

  // ---------- course index ----------
  const STAGES = C.stages, CHAPTERS = [], LESSONS = [], ITEMS = {}, ALL = [];
  STAGES.forEach((sg, si) => {
    sg.index = si;
    sg.chapters.forEach((ch) => {
      ch.stage = sg; ch.index = CHAPTERS.length; CHAPTERS.push(ch);
      ch.lessons.forEach((l, li) => {
        l.chapter = ch; l.num = li + 1; l.index = LESSONS.length; LESSONS.push(l);
        l.items.forEach((it) => {
          it.id = K.itemId(it);
          it.lesson = l; it.isSentence = !!it.s;
          if (REG && it.polite) it.pair = { casual: it.target, polite: it.polite };
          else if (REG && it.casual) it.pair = { casual: it.casual, polite: it.target };
          if (!ITEMS[it.id]) { ITEMS[it.id] = it; ALL.push(it); }
        });
      });
    });
  });
  const FORMAL = REG ? REG.formalPeople : [], CASUAL = REG ? REG.casualPeople : [];
  const isFormal = (p) => ('formal' in p ? p.formal : p.elder);   // speak formally to them (po, Vi, ju…)
  const voiceOf = (who, partner) => K.voiceOf(C.cast, who, partner);

  // ---------- saved progress ----------
  // One record for the whole app: shared settings, plus each language's own progress in langs[id].
  // Opening or switching a language never touches another language's XP, streak, lessons, words or saved lesson.
  function langDefaults() {
    return { done: {}, items: {}, xp: 0, xpDays: {}, streak: 0, best: 0, lastDay: null, sessions: 0, saved: {}, audioSaved: false, plan: null };
  }
  function defaults() {
    return { v: 3, active: LANG.id, settings: { goal: 30, sound: true, autoplay: true, theme: 'auto', ui: T.ui || 'en' }, installDismissed: false, langs: {} };
  }
  // Versions before December 2026 (v2) kept one course's progress at the top level. It was always Tagalog.
  function fromV2(old) {
    const d = defaults(), p = langDefaults();
    for (const k in p) if (old[k] !== undefined) p[k] = old[k];
    d.settings = Object.assign(d.settings, old.settings || {});
    d.installDismissed = !!old.installDismissed;
    d.active = 'tl';
    d.langs.tl = p;
    return d;
  }
  // Fills in anything missing from a saved record.
  function tidy(data) {
    const d = defaults();
    const out = Object.assign(d, data, { settings: Object.assign(d.settings, { ui: 'en' }, data.settings || {}), langs: Object.assign({}, data.langs) });   // records from before German stay English
    for (const id in out.langs) out.langs[id] = Object.assign(langDefaults(), out.langs[id]);
    return out;
  }
  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY));
      if (raw && raw.v === 3) return tidy(raw);
    } catch (e) { /* ignore corrupt data */ }
    try {
      // First start after the update: copy the old progress. The old record is left untouched, as a fallback.
      const old = JSON.parse(localStorage.getItem(OLD_KEY));
      if (old && old.v === 2) {
        const moved = fromV2(old);
        try { localStorage.setItem(STORE_KEY, JSON.stringify(moved)); } catch (e) { /* storage blocked */ }
        return moved;
      }
    } catch (e) { /* ignore corrupt data */ }
    return defaults();
  }
  let S = load(), P;   // P: the progress of the language that is open
  const openLang = () => { P = S.langs[LANG.id] || (S.langs[LANG.id] = langDefaults()); };
  openLang();
  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { /* storage blocked */ } };

  const streakNow = () => (!P.lastDay ? 0 : (dayDiff(P.lastDay, todayKey()) <= 1 ? P.streak : 0));
  // The daily goal is for the whole app: XP from every language counts towards it.
  const xpOn = (day) => Object.values(S.langs).reduce((a, p) => a + (p.xpDays[day] || 0), 0);
  const xpToday = () => xpOn(todayKey());
  const isDone = (l) => (P.done[l.id] || 0) > 0;
  const nextLesson = () => { for (const ch of plan().todo) { const l = ch.lessons.find((x) => !isDone(x)); if (l) return l; } return null; };
  const learnedItems = () => ALL.filter((it) => P.items[it.id] || isDone(it.lesson));
  const strength = (it) => (P.items[it.id] ? P.items[it.id].b : 0);
  const isDue = (it) => { const r = P.items[it.id]; return !r || r.due <= Date.now(); };
  const chapterDone = (ch) => ch.lessons.filter(isDone).length;

  // ---------- your plan: level and learning goals ----------
  // Chosen per language when you start it (and changed any time in Me). Stored as P.plan = { level: 1–4,
  // focus: [goal ids] }. The level moves easier chapters to "what you probably know"; topic goals put the
  // matching chapters first; "skills" and "refresh" change how lessons and reviews work. Nothing is ever hidden.
  const LEVELS = K.LEVELS.map((lv) => ({ ...lv, title: t(lv.title), sub: t(lv.sub) }));
  const levelOf = (ch) => ch.level || 1;
  const hasLevel = (n) => CHAPTERS.some((ch) => levelOf(ch) === n);          // otherwise "coming soon" here
  const hasLessonsFor = (f) => f.how || CHAPTERS.some((ch) => (ch.focus || []).includes(f.id));   // else "lessons coming soon"
  const FOCUSES = K.FOCUSES.map((f) => ({ ...f, title: t(f.title), sub: t(f.sub) }));
  // Plans saved by earlier versions: rename retired goal ids, drop unknown ones, keep the level in range.
  function fixPlan(p) {
    if (!p) return null;
    const ids = (p.focus || []).map((f) => K.OLD_FOCUS[f] || f).filter((f) => FOCUSES.some((x) => x.id === f));
    return { level: Math.min(4, Math.max(1, Math.round(+p.level) || 1)), focus: FOCUSES.map((f) => f.id).filter((f) => ids.includes(f)) };
  }
  for (const id in S.langs) if (S.langs[id].plan) S.langs[id].plan = fixPlan(S.langs[id].plan);
  const myPlan = () => P.plan || { level: 1, focus: [] };
  const hasFocus = (id) => myPlan().focus.includes(id);
  // known: chapters below your level. todo: the rest, in learning order — by level, then the chapters
  // that match your focus, then the others, each in course order.
  function plan() {
    const { level, focus } = myPlan();
    const matches = (ch) => (ch.focus || []).some((f) => focus.includes(f));
    return {
      known: CHAPTERS.filter((ch) => levelOf(ch) < level),
      todo: CHAPTERS.filter((ch) => levelOf(ch) >= level)
        .sort((a, b) => (levelOf(a) - levelOf(b)) || (Number(!matches(a)) - Number(!matches(b))) || (a.index - b.index))
    };
  }

  // ---------- light / dark ----------
  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  function applyTheme() {
    const pref = S.settings.theme;
    const t = pref === 'light' || pref === 'dark' ? pref : (darkQuery.matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = t;
    document.querySelectorAll('meta[name=theme-color]').forEach((m) => { m.removeAttribute('media'); m.content = t === 'dark' ? '#16141C' : '#FBF8F4'; });
  }
  const onSystemTheme = () => { if (S.settings.theme !== 'light' && S.settings.theme !== 'dark') applyTheme(); };
  if (darkQuery.addEventListener) darkQuery.addEventListener('change', onSystemTheme); else darkQuery.addListener(onSystemTheme);
  applyTheme();

  function recordActivity(xp) {
    const t = todayKey();
    const firstToday = P.lastDay !== t;
    if (firstToday) {
      const gap = P.lastDay ? dayDiff(P.lastDay, t) : 99;
      P.streak = gap === 1 ? P.streak + 1 : 1;
      P.lastDay = t;
    }
    P.best = Math.max(P.best, P.streak);
    P.xp += xp; P.xpDays[t] = (P.xpDays[t] || 0) + xp; P.sessions++;
    save();
    return firstToday;
  }
  function updateItem(id, ok) {
    const r = P.items[id] || { b: 0, due: 0, c: 0, w: 0 };
    if (ok) { r.b = Math.min(r.b + 1, MAX_BOX); r.c++; } else { r.b = 0; r.w++; }
    r.due = Date.now() + INTERVALS[r.b] * DAY - 3600000;
    P.items[id] = r;
  }

  // ---------- audio: voice recordings ----------
  // On iPhone, leaving the app (another app, the lock screen, a call) interrupts its audio, and the old
  // audio context can stay silent afterwards, sometimes while still claiming to be "running". So once the
  // app has been hidden or interrupted, the next tap starts a fresh audio context. Clips that were already
  // loaded are kept, so nothing is downloaded again and the app doesn't need to reload.
  let actx = null, master = null, curSrc = null, curEnd = null, unlocked = false, stale = false;
  const bufs = new Map();
  function freshContext() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    stopVoice();
    if (actx) { try { actx.close(); } catch (e) { /* already closed */ } }
    const c = new AC();
    c.onstatechange = () => { if (c === actx && c.state === 'interrupted') stale = true; };   // 'interrupted': iOS only
    actx = c; master = c.createGain(); master.connect(c.destination);
    unlocked = false;
    return c;
  }
  function ctx() {
    if (!actx || actx.state === 'closed') freshContext();
    if (actx && actx.state !== 'running') { const r = actx.resume(); if (r && r.catch) r.catch(() => {}); }
    return actx;
  }
  // Runs at the start of every tap: the only moment iOS lets a page start sound.
  function unlockAudio() {
    if (stale || (actx && actx.state === 'interrupted')) { stale = false; freshContext(); }
    const c = ctx(); if (!c) return;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* older iOS */ }
    if (!unlocked) { // play one silent sample inside the tap so iOS allows later playback
      const b = c.createBuffer(1, 1, 22050), src = c.createBufferSource();
      src.buffer = b; src.connect(c.destination); src.start(0); unlocked = true;
    }
  }
  function appHidden() {
    stopVoice();
    document.querySelectorAll('.playing').forEach((b) => b.classList.remove('playing'));
    stale = true;
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) appHidden(); });
  window.addEventListener('pagehide', appHidden);
  window.addEventListener('pageshow', (e) => { if (e.persisted) stale = true; });
  try {
    if (navigator.audioSession) navigator.audioSession.addEventListener('statechange', () => { if (navigator.audioSession.state === 'interrupted') stale = true; });
  } catch (e) { /* not supported */ }

  const fileFor = (text, voice = 'f', slow = false) => AIDX[K.audioKey(voice, text, slow)];
  const hasAudio = (text, voice = 'f') => !!(fileFor(text, voice) || fileFor(text, voice === 'f' ? 'm' : 'f'));
  const itemText = (it) => it.say || it.target;
  function loadBuf(id) {
    if (bufs.has(id)) return bufs.get(id);
    const p = fetch(`${BASE}audio/${id}.mp3`)
      .then((r) => { if (!r.ok) throw new Error('missing audio'); return r.arrayBuffer(); })
      .then((ab) => new Promise((res, rej) => { const c = ctx(); if (!c) rej(new Error('no audio')); else c.decodeAudioData(ab, res, rej); }));
    bufs.set(id, p); p.catch(() => bufs.delete(id));
    return p;
  }
  // Stops the voice; whoever was waiting for it to finish carries on.
  function stopVoice() {
    if (curSrc) { try { curSrc.onended = null; curSrc.stop(); } catch (e) { /* already stopped */ } curSrc = null; }
    if (curEnd) { const end = curEnd; curEnd = null; end(); }
  }
  function markPlaying(text, on) {
    document.querySelectorAll('.spk, .listen-btn').forEach((b) => { if (b.dataset.text === text) b.classList.toggle('playing', on); });
  }
  function play(text, voice = 'f', slow = false) {
    if (!text) return Promise.resolve();
    const exactSlow = slow && fileFor(text, voice, true);
    const id = exactSlow || fileFor(text, voice) || fileFor(text, voice === 'f' ? 'm' : 'f');
    if (!id || !ctx()) return Promise.resolve();
    markPlaying(text, true);
    return loadBuf(id).then((buf) => new Promise((res) => {
      stopVoice();
      const c = ctx();
      const src = c.createBufferSource();
      src.buffer = buf;
      if (slow && !exactSlow) src.playbackRate.value = 0.8;
      src.connect(master);
      const end = () => { markPlaying(text, false); res(); };
      src.onended = () => { if (curSrc === src) { curSrc = null; curEnd = null; } end(); };
      src.start(); curSrc = src; curEnd = end;
    })).catch(() => { markPlaying(text, false); });
  }
  function prefetch(list) { if (!ctx()) return; list.forEach(([t, v]) => { const id = fileFor(t, v || 'f'); if (id) loadBuf(id).catch(() => {}); }); }
  const autoplay = (text, voice) => { if (S.settings.autoplay) play(text, voice); };

  const spk = (text, voice = 'f', cls = '') => (hasAudio(text, voice)
    ? `<button class="spk ${cls}" data-act="play" data-text="${esc(text)}" data-voice="${voice}" aria-label="${t('Listen')}">${ICON.speaker}</button>` : '');
  const slowBtn = (text, voice = 'f') => (hasAudio(text, voice)
    ? `<button class="spk slow" data-act="play" data-slow="1" data-text="${esc(text)}" data-voice="${voice}" aria-label="${t('Listen slowly')}">🐢</button>` : '');

  // ---------- sound effects (generated) ----------
  function tone(freqs, dur = 0.12, type = 'sine', gap = 0.09, vol = 0.12) {
    if (!S.settings.sound) return;
    const c = ctx(); if (!c) return;
    const t0 = c.currentTime + 0.01;
    freqs.forEach((f, i) => {
      const o = c.createOscillator(), g = c.createGain();
      o.type = type; o.frequency.value = f;
      const st = t0 + i * gap;
      g.gain.setValueAtTime(0.0001, st); g.gain.exponentialRampToValueAtTime(vol, st + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, st + dur);
      o.connect(g); g.connect(c.destination); o.start(st); o.stop(st + dur + 0.03);
    });
  }
  const sfx = {
    ok: () => tone([659, 988], 0.16, 'sine', 0.08),
    bad: () => tone([233, 196], 0.2, 'triangle', 0.13, 0.1),
    tap: () => tone([620], 0.05, 'sine', 0, 0.04),
    pair: () => tone([784, 1046], 0.08, 'sine', 0.05, 0.08),
    pop: () => tone([880], 0.06, 'sine', 0, 0.05),
    win: () => tone([523, 659, 784, 1047, 1319], 0.22, 'sine', 0.1, 0.11)
  };

  // ---------- icons & mascot ----------
  const ICON = {
    x: '<svg viewBox="0 0 24 24" width="24" height="24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5.5v13a1 1 0 001.5.86l10.5-6.5a1 1 0 000-1.72L9.5 4.64A1 1 0 008 5.5z" fill="currentColor"/></svg>',
    speaker: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path class="w1" d="M15.5 8.5a5 5 0 010 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path class="w2" d="M18 6a8.5 8.5 0 010 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    home: '<svg viewBox="0 0 24 24" width="25" height="25"><path d="M3.5 10.5L12 4l8.5 6.5V20a1 1 0 01-1 1H15v-6H9v6H4.5a1 1 0 01-1-1z" fill="currentColor"/></svg>',
    practice: '<svg viewBox="0 0 24 24" width="25" height="25"><path d="M13 2L4.5 13.5H11L10 22l8.5-11.5H12z" fill="currentColor"/></svg>',
    phrases: '<svg viewBox="0 0 24 24" width="25" height="25"><path d="M4 4h16a1 1 0 011 1v11a1 1 0 01-1 1h-9l-5 4v-4H4a1 1 0 01-1-1V5a1 1 0 011-1z" fill="currentColor"/></svg>',
    me: '<svg viewBox="0 0 24 24" width="25" height="25"><circle cx="12" cy="8" r="4.2" fill="currentColor"/><path d="M3.8 21a8.2 8.2 0 0116.4 0z" fill="currentColor"/></svg>',
    share: '<svg viewBox="0 0 24 24" width="17" height="17" style="vertical-align:-3px"><path d="M12 3v12M7.5 7.5L12 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 11H6v9h12v-9h-2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>'
  };
  const RAYS = Array.from({ length: 8 }, (_, i) => `<path transform="rotate(${i * 45} 50 50)" d="M50 4 L56 19 L44 19 Z"/>`).join('');
  function mascot(mood = 'happy', cls = '') {
    const mouth = {
      happy: '<path d="M40 56 Q50 66 60 56" fill="none" stroke="#5A3A00" stroke-width="3.4" stroke-linecap="round"/>',
      wow: '<ellipse cx="50" cy="59" rx="6" ry="7" fill="#5A3A00"/><ellipse cx="50" cy="62" rx="3.5" ry="3" fill="#FF7A7A"/>',
      sad: '<path d="M42 62 Q50 55 58 62" fill="none" stroke="#5A3A00" stroke-width="3.4" stroke-linecap="round"/>'
    }[mood];
    const eyes = mood === 'happy'
      ? '<path d="M37 46 Q41 41 45 46 M55 46 Q59 41 63 46" fill="none" stroke="#5A3A00" stroke-width="3.2" stroke-linecap="round"/>'
      : '<ellipse cx="41" cy="46" rx="3.4" ry="4.4" fill="#5A3A00"/><ellipse cx="59" cy="46" rx="3.4" ry="4.4" fill="#5A3A00"/><circle cx="42.2" cy="44.4" r="1.2" fill="#fff"/><circle cx="60.2" cy="44.4" r="1.2" fill="#fff"/>';
    return `<svg class="mascot ${mood} ${cls}" viewBox="0 0 100 100" aria-hidden="true">
      <g class="rays" fill="#FFD45C">${RAYS}</g>
      <circle cx="50" cy="50" r="27" fill="#FFD45C"/><circle cx="50" cy="50" r="27" fill="url(#sunShade)"/>
      <circle cx="35" cy="56" r="4.5" fill="#FF8A65" opacity=".45"/><circle cx="65" cy="56" r="4.5" fill="#FF8A65" opacity=".45"/>
      ${eyes}${mouth}</svg>`;
  }
  const SVG_DEFS = '<svg width="0" height="0" style="position:absolute"><defs><radialGradient id="sunShade" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#FFF3C4" stop-opacity=".9"/><stop offset=".55" stop-color="#FFD45C" stop-opacity="0"/><stop offset="1" stop-color="#F59E0B" stop-opacity=".55"/></radialGradient></defs></svg>';

  const grad = (ch) => `--g1:${ch.c[0]};--g2:${ch.c[1]}`;
  function ring(pct, size = 46, stroke = 5, label = '') {
    const r = size / 2 - stroke, c = 2 * Math.PI * r;
    return `<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-bg" stroke-width="${stroke}"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-fg" stroke-width="${stroke}" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - Math.min(1, pct))}" transform="rotate(-90 ${size / 2} ${size / 2})"/>
    </svg>${label ? `<span>${label}</span>` : ''}</div>`;
  }
  const avatar = (who, cls = '') => {
    const p = C.cast[who] || { emoji: '🙂' };
    return `<span class="ava ${cls} ${p.elder ? 'elder' : ''}">${p.emoji}</span>`;
  };

  // ---------- exercise builders ----------
  function mkMC(item, dir, pool) {
    const key = dir === 'toTarget' ? (x) => norm(x.target) : (x) => norm(x.en);
    const seen = new Set([key(item)]), out = [];
    const take = (cands) => {
      for (const c of shuffle(cands)) {
        if (out.length >= 3) break;
        if (c === item || c.isSentence !== item.isSentence || seen.has(key(c))) continue;
        seen.add(key(c)); out.push(c);
      }
    };
    take(pool); take(ALL);
    return { t: 'mc', item, dir, options: shuffle([item, ...out]) };
  }
  function mkListen(item, pool) {
    const st = mkMC(item, 'toTarget', pool);
    st.t = 'listen';
    return st;
  }
  function tokens(str, lang) {
    const toks = stripParens(str).split(/\s+/).map((x) => x.replace(/[.,!?¿¡"“”]/g, '')).filter(Boolean);
    if (toks.length && !(lang === 'en' && (DE || /^I($|')/.test(toks[0])))) toks[0] = toks[0].charAt(0).toLowerCase() + toks[0].slice(1);
    return toks;
  }
  function tilesFor(answerText, lang, avoid, extraFrom, want) {
    const answer = tokens(answerText, lang);
    const used = new Set(answer.map(norm));
    const extra = [];
    for (const t of avoid) { if (extra.length >= want) break; if (!used.has(norm(t))) { used.add(norm(t)); extra.push(t); } }
    for (const c of shuffle(extraFrom)) {
      if (extra.length >= want) break;
      for (const tk of shuffle(tokens(lang === 'target' ? c.target : c.en, lang))) {
        if (extra.length >= want) break;
        if (!used.has(norm(tk)) && tk.length > 1) { used.add(norm(tk)); extra.push(tk); }
      }
    }
    return shuffle([...answer, ...extra]);
  }
  function mkBuild(item, dir, pool) {
    const lang = dir === 'toTarget' ? 'target' : 'en';
    const text = lang === 'target' ? item.target : item.en;
    const want = tokens(text, lang).length <= 3 ? 2 : 3;
    const others = pool.filter((p) => p !== item).concat(ALL.filter((p) => p !== item));
    const accepted = [text, ...((lang === 'target' ? item.alt : item.enAlt) || [])].map((a) => norm(stripParens(a)));
    return { t: 'build', item, dir, tiles: tilesFor(text, lang, [], others, want), accepted };
  }
  const mkType = (item) => ({ t: 'type', item });
  function mkMatch(seed, pool) {
    const chosen = [], seenTl = new Set(), seenEn = new Set();
    const add = (it) => {
      if (chosen.length >= 5 || it.isSentence) return;
      const a = norm(it.target), b = norm(it.en);
      if (seenTl.has(a) || seenEn.has(b)) return;
      seenTl.add(a); seenEn.add(b); chosen.push(it);
    };
    seed.forEach(add); shuffle(pool).forEach(add);
    return { t: 'match', items: chosen, left: shuffle(chosen), right: shuffle(chosen) };
  }
  // Formal or casual: pick the right version for the person you're talking to.
  function mkRegister(item) {
    const formal = Math.random() < REG.formalShare;
    const person = formal ? pick(FORMAL) : pick(CASUAL);
    return {
      t: 'register', item, person, answer: formal ? 'polite' : 'casual',
      options: shuffle([{ target: item.pair.casual, kind: 'casual' }, { target: item.pair.polite, kind: 'polite' }])
    };
  }
  // Formal: rebuild the casual sentence respectfully, with tiles.
  function mkPBuild(item, pool) {
    const person = pick(FORMAL);
    const polite = item.pair.polite, casual = item.pair.casual;
    const politeSet = new Set(tokens(polite, 'target').map(norm));
    const trap = tokens(casual, 'target').filter((t) => !politeSet.has(norm(t)));
    const tiles = tilesFor(polite, 'target', trap, pool.filter((p) => p !== item), Math.max(2, trap.length + 1));
    return { t: 'pbuild', item, person, tiles, accepted: [norm(polite)] };
  }
  const typeable = (it) => !it.isSentence || tokens(it.target, 'target').length <= 4;
  // Fill the gap: one word of a sentence is missing; pick it from four. The meaning is shown as a hint.
  const PUNCT = /^([¿¡"“«(]*)(.*?)([.,!?:;"”»)]*)$/;
  function mkGap(item, pool) {
    const words = stripParens(item.target).split(/\s+/);
    if (words.length < 3) return null;
    const cands = words.map((w, i) => ({ i, core: w.match(PUNCT)[2] })).filter((c) => c.core.length >= 3);
    if (!cands.length) return null;
    cands.sort((a, b) => b.core.length - a.core.length);
    const gap = pick(cands.slice(0, 3));
    const ans = gap.core, cap = /^\p{Lu}/u.test(ans) && gap.i > 0;   // a name stays capitalised
    const inSentence = new Set(words.map((w) => norm(w)));
    const seen = new Set([norm(ans)]), out = [];
    const from = shuffle(pool.filter((p) => p !== item)).concat(shuffle(ALL));
    for (const c of from) {
      if (out.length >= 3) break;
      for (const tk of shuffle(tokens(c.target, 'target'))) {
        const n = norm(tk);
        if (tk.length < 3 || seen.has(n) || inSentence.has(n)) continue;
        seen.add(n); out.push(cap || gap.i === 0 ? tk.charAt(0).toUpperCase() + tk.slice(1) : tk.toLowerCase());
        break;
      }
    }
    if (out.length < 3) return null;
    return { t: 'gap', item, words, gi: gap.i, answer: ans, options: shuffle([ans, ...out]) };
  }

  function randomStep(it, pool) {
    const opts = [];
    const more = hasFocus('skills') ? 2 : 1;   // "Improve my language skills": more typing and sentence building
    if (it.isSentence) {
      opts.push(() => mkBuild(it, 'toEn', pool), ...Array(more).fill(() => mkBuild(it, 'toTarget', pool)),
        () => mkMC(it, 'toEn', pool), () => mkMC(it, 'toTarget', pool), () => mkGap(it, pool) || mkMC(it, 'toEn', pool));
      if (hasAudio(itemText(it))) opts.push(() => mkListen(it, pool));
      if (typeable(it)) opts.push(...Array(more).fill(() => mkType(it)));
    } else {
      opts.push(() => mkMC(it, 'toTarget', pool), () => mkMC(it, 'toEn', pool), ...Array(more).fill(() => mkType(it)));
      if (hasAudio(itemText(it))) opts.push(() => mkListen(it, pool));
    }
    if (it.pair) opts.push(() => mkRegister(it), () => mkPBuild(it, pool));
    return pick(opts)();
  }
  function regen(st, pool) {
    switch (st.t) {
      case 'mc': return mkMC(st.item, st.dir, pool);
      case 'listen': return mkListen(st.item, pool);
      case 'build': return mkBuild(st.item, st.dir, pool);
      case 'type': return mkType(st.item);
      case 'register': return mkRegister(st.item);
      case 'pbuild': return mkPBuild(st.item, pool);
      case 'gap': return mkGap(st.item, pool) || mkBuild(st.item, 'toTarget', pool);
    }
    return null;
  }

  function planNewLesson(l) {
    const pool = uniqById([...l.items, ...learnedItems()]);
    const words = l.items.filter((i) => !i.isSentence);
    const sents = l.items.filter((i) => i.isSentence);
    const steps = [];
    // refresh: no new-word cards, straight to practice. skills: every sentence built both ways, two typing steps.
    const refresh = hasFocus('refresh'), skills = hasFocus('skills');
    words.forEach((w, i) => {
      if (!refresh) steps.push({ t: 'intro', item: w });
      steps.push(i % 2 && hasAudio(itemText(w)) ? mkListen(w, pool) : mkMC(w, 'toTarget', pool));
      if (i === 2 && words.length > 4) {
        const seen = words.slice(0, 3);
        steps.push(mkMatch(seen, pool.filter((p) => !l.items.includes(p) || seen.includes(p))));
      }
    });
    // Sentences: a different kind of exercise each time, so a lesson of phrases isn't all word tiles.
    const sentFirst = [
      (s) => mkBuild(s, 'toTarget', pool),
      (s) => mkMC(s, 'toEn', pool),
      (s) => mkGap(s, pool) || mkBuild(s, 'toTarget', pool),
      (s) => (hasAudio(itemText(s)) ? mkListen(s, pool) : mkMC(s, 'toTarget', pool)),
      (s) => mkMC(s, 'toTarget', pool)
    ];
    const start = Math.floor(Math.random() * 2);
    sents.forEach((s, i) => {
      if (words.length < 3 && !refresh) steps.push({ t: 'intro', item: s });
      steps.push(sentFirst[(start + i) % sentFirst.length](s));
      if (skills) steps.push(i % 2 ? mkBuild(s, 'toEn', pool) : mkBuild(s, 'toTarget', pool));
    });
    shuffle(l.items.filter((i) => i.pair)).slice(0, 3).forEach((it, i) => steps.push(i % 2 ? mkPBuild(it, pool) : mkRegister(it)));
    const review = sample(words, Math.min(3, words.length)).map((w, i) => {
      if (i === 0) return mkType(w);
      if (i === 1) return skills ? mkType(w) : mkMC(w, 'toEn', pool);
      return hasAudio(itemText(w)) ? mkListen(w, pool) : mkMC(w, 'toEn', pool);
    });
    // Then sentences again, harder: build, translate back, type the short ones, fill a gap.
    const sentLater = [
      (s) => mkBuild(s, 'toTarget', pool),
      (s) => mkBuild(s, 'toEn', pool),
      (s) => (typeable(s) ? mkType(s) : mkGap(s, pool) || mkBuild(s, 'toEn', pool)),
      (s) => mkGap(s, pool) || mkMC(s, 'toTarget', pool)
    ];
    const again = shuffle(sents).slice(0, Math.min(sents.length, words.length >= 3 ? 2 : 4))
      .map((s, i) => sentLater[i % sentLater.length](s));
    steps.push(...shuffle([...review, ...again]));
    if (words.length >= 3) steps.push(mkMatch(shuffle(words), pool));
    if (l.chat) steps.push({ t: 'chat', chat: l.chat });
    return { steps, pool };
  }
  function planReview(items, extra, chatFrom) {
    const pool = uniqById([...items, ...extra]);
    const steps = items.map((it) => randomStep(it, pool));
    const words = items.filter((i) => !i.isSentence);
    if (words.length >= 3) steps.splice(Math.floor(steps.length / 2), 0, mkMatch(shuffle(words), pool));
    if (chatFrom && chatFrom.chat) steps.push({ t: 'chat', chat: chatFrom.chat });
    return { steps, pool };
  }
  function reviewItems(limit = 10, filter = () => true) {
    return learnedItems().filter(filter)
      .map((it) => ({ it, r: P.items[it.id] || { b: 0, due: 0 } }))
      .sort((a, b) => (a.r.due - b.r.due) || (a.r.b - b.r.b) || (Math.random() - 0.5))
      .slice(0, limit).map((x) => x.it);
  }

  // ---------- unfinished lessons: pick up where you left off ----------
  // A lesson in progress is stored after every step, with words and conversations stored by reference.
  const LESSON_BY_ID = Object.fromEntries(LESSONS.map((l) => [l.id, l]));
  function pack(v) {
    if (Array.isArray(v)) return v.map(pack);
    if (v && typeof v === 'object') {
      if (typeof v.target === 'string' && v.lesson) return { $i: [v.lesson.id, v.lesson.items.indexOf(v)] };
      if (Array.isArray(v.lines) && v.with) return { $c: LESSONS.find((l) => l.chat === v).id };
      const o = {}; for (const k in v) o[k] = pack(v[k]); return o;
    }
    return v;
  }
  const OLD_DIR = { en2tl: 'toTarget', tl2en: 'toEn' };
  function unpack(v) {
    if (Array.isArray(v)) return v.map(unpack);
    if (v && typeof v === 'object') {
      if (v.$i) { const l = LESSON_BY_ID[v.$i[0]], it = l && l.items[v.$i[1]]; if (!it) throw new Error('course changed'); return it; }
      if (v.$c) { const l = LESSON_BY_ID[v.$c]; if (!l || !l.chat) throw new Error('course changed'); return l.chat; }
      // Lessons saved by older versions used 'tl' for the language's text and en2tl / tl2en for directions.
      const o = {};
      for (const k in v) o[k === 'tl' ? 'target' : k] = k === 'dir' ? (OLD_DIR[v[k]] || v[k]) : unpack(v[k]);
      return o;
    }
    return v;
  }
  function saveSession() {
    if (!L || !L.lesson || (L.mode !== 'lesson' && L.mode !== 'replay')) return;
    P.saved[L.lesson.id] = {
      mode: L.mode, idx: L.idx, orig: L.orig, progress: L.progress, correct: L.correct, mistakes: L.mistakes,
      bestCombo: L.bestCombo, res: L.res, secs: Math.round((Date.now() - L.start) / 1000), at: Date.now(),
      steps: pack(L.steps), pool: pack(L.pool), wrong: pack(L.wrong)
    };
    save();
  }
  const savedFor = (l) => { const sv = P.saved[l.id]; return sv && sv.idx < sv.steps.length ? sv : null; };
  const savedPct = (sv) => Math.min(99, Math.round((sv.progress / sv.orig) * 100));
  const lastSaved = () => {
    const ids = Object.keys(P.saved).filter((id) => LESSON_BY_ID[id] && savedFor(LESSON_BY_ID[id]));
    ids.sort((a, b) => P.saved[b].at - P.saved[a].at);
    return ids.length ? LESSON_BY_ID[ids[0]] : null;
  };

  // ---------- app state ----------
  let view = 'home', tab = 'home', chapterIdx = 0, lastView = 'home', showKnown = false;
  let setupStep = 'language', setupFrom = 0, draft = null;   // the language / level / focus screens; setupFrom: the step it was opened on
  let L = null, R = null;
  const phraseFilter = { q: '', all: false };

  function startSession(mode, lesson, fresh) {
    if (view !== 'result') lastView = view === 'chapter' ? 'chapter' : 'home';
    let plan, resumed = null;
    if (mode === 'lesson' && lesson) {
      const sv = savedFor(lesson);
      if (sv && !fresh) { try { resumed = Object.assign({}, sv, { steps: unpack(sv.steps), pool: unpack(sv.pool), wrong: unpack(sv.wrong || []) }); } catch (e) { resumed = null; } }
      if (!resumed) delete P.saved[lesson.id];
    }
    if (resumed) { mode = resumed.mode; plan = resumed; }
    else if (mode === 'lesson' && !isDone(lesson)) plan = planNewLesson(lesson);
    else if (mode === 'lesson') { mode = 'replay'; plan = planReview(shuffle(lesson.items).slice(0, 9), learnedItems(), lesson); }
    else if (mode === 'polite') {
      const items = reviewItems(8, (it) => it.pair);
      if (items.length < 2) return;
      const pool = uniqById([...items, ...learnedItems()]);
      plan = { steps: shuffle(items.flatMap((it) => [mkRegister(it), mkPBuild(it, pool)])).slice(0, 12), pool };
    } else if (mode === 'mistakes') {
      const items = uniqById(lesson || []);
      if (!items.length) return;
      lesson = null;
      plan = planReview(shuffle(items.length < 6 ? [...items, ...items] : items).slice(0, 12), learnedItems());   // each mistake twice, in different ways
    } else if (mode === 'listen') {
      const items = reviewItems(10, (it) => !it.isSentence && hasAudio(itemText(it)));
      if (items.length < 4) return;
      const pool = uniqById([...items, ...learnedItems()]);
      plan = { steps: items.map((it) => mkListen(it, pool)), pool };
    } else {
      const items = reviewItems(10);
      if (!items.length) return;
      plan = planReview(items, learnedItems());
    }
    L = {
      mode, lesson, steps: plan.steps, pool: plan.pool, idx: 0, orig: plan.steps.length,
      progress: 0, correct: 0, mistakes: 0, combo: 0, bestCombo: 0, res: {}, wrong: [], start: Date.now(),
      answered: false, sel: null, built: [], mSel: null, matched: new Set(), chat: null
    };
    if (resumed) {
      Object.assign(L, {
        idx: resumed.idx, orig: resumed.orig, progress: resumed.progress, correct: resumed.correct, mistakes: resumed.mistakes,
        bestCombo: resumed.bestCombo, res: resumed.res || {}, wrong: resumed.wrong || [], start: Date.now() - (resumed.secs || 0) * 1000
      });
    }
    // warm up the voice clips for this session
    const used = uniqById(plan.steps.filter((s) => s.item).map((s) => s.item));
    prefetch(used.flatMap((it) => [[itemText(it), 'f']].concat(it.pair ? [[it.pair.casual, 'f'], [it.pair.polite, 'f']] : [])));
    view = 'lesson';
    closeSheet();
    render();
  }

  // Lessons are kept to continue later; practice rounds are not, so ask first.
  function quitLesson() {
    if (L && L.lesson && (L.mode === 'lesson' || L.mode === 'replay')) {
      saveSession(); L = null; view = lastView; render(); toast(t('Saved — you’ll pick up right here next time'));
    } else confirmSheet(t('Stop practicing?'), t('This practice round won’t be saved.'), t('Stop'), 'confirm-quit', true);
  }

  function finishSession() {
    const secs = Math.round((Date.now() - L.start) / 1000);
    const total = L.correct + L.mistakes;
    const acc = total ? Math.round((L.correct / total) * 100) : 100;
    let xp = L.mode === 'lesson' ? 20 : 12;
    if (acc === 100) xp += 5;
    Object.entries(L.res).forEach(([id, ok]) => updateItem(id, ok));
    if (L.mode === 'lesson' || L.mode === 'replay') { P.done[L.lesson.id] = (P.done[L.lesson.id] || 0) + 1; delete P.saved[L.lesson.id]; }
    const goalBefore = xpToday() >= S.settings.goal;
    const firstToday = recordActivity(xp);
    R = {
      mode: L.mode, lesson: L.lesson, xp, acc, secs, streak: P.streak, firstToday,
      goalReached: !goalBefore && xpToday() >= S.settings.goal,
      learned: L.mode === 'lesson' ? L.lesson.items.filter((i) => !i.isSentence).slice(0, 8) : [],
      wrong: L.wrong
    };
    L = null; view = 'result';
    render(); sfx.win(); confetti();
  }

  // ---------- rendering ----------
  function render() {
    stopVoice();
    if (view === 'lesson') renderLesson();
    else if (view === 'result') renderResult();
    else if (view === 'chapter') renderChapter();
    else if (view === 'setup') renderSetup();
    else renderHome();
    queueSync();
  }
  // Redraws the same screen without jumping back to the top (settings, filters, show/hide).
  function rerender() {
    const y = (document.getElementById('scroll') || {}).scrollTop || 0;
    render();
    const sc = document.getElementById('scroll'); if (sc) sc.scrollTop = y;
  }

  // The greeting comes from the language; the colour follows the time of day (morning, midday, afternoon, evening).
  const DAY_COLORS = [['#FFE9D6', '#E0855A'], ['#FFF1CF', '#B97C22'], ['#FCE4E8', '#CF667D'], ['#E9E4FA', '#7F6DCB']];
  function timeOfDay() {
    const h = new Date().getHours(), list = LANG.ui.greetings;
    const greet = list.find((x) => h < x.until) || list[list.length - 1];
    return { text: greet.text, en: greet.en, g: DAY_COLORS[h < 11 ? 0 : h < 13 ? 1 : h < 18 ? 2 : 3] };
  }

  function tabBar() {
    const tabs = [['home', t('Learn')], ['practice', t('Practice')], ['phrases', t('Phrases')], ['me', t('Me')]];
    return `<nav class="tabbar">${tabs.map(([k, label]) =>
      `<button class="tab ${tab === k ? 'active' : ''}" data-act="tab" data-tab="${k}">${ICON[k]}<span>${label}</span></button>`).join('')}</nav>`;
  }
  const isStandalone = () => window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches;
  const isAndroid = () => /android/i.test(navigator.userAgent);
  const isIOS = () => !isAndroid() && (/iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));   // iPads say they are Macs

  // ---------- installing on the phone ----------
  // Android's browser can offer a real install button (boot.js keeps its offer in T.installOffer); iPhone only has the Share menu.
  let installed = false;
  const canInstall = () => !isStandalone() && !installed;
  const installBtn = () => `<button class="btn primary wide" data-act="install">${t('Install Tara!')}</button>`;
  function installTip() {   // on the Learn tab, until it is closed
    if (!canInstall() || S.installDismissed || !(isIOS() || isAndroid())) return '';
    const how = isIOS() ? t('Tap {icon} <b>Share</b> → <b>Add to Home Screen</b>. It opens full screen, like a real app.', { icon: ICON.share })
      : T.installOffer ? t('It opens full screen, like a real app.') + installBtn()
      : t('Tap <b>⋮</b> → <b>Add to Home screen</b>. It opens full screen, like a real app.');
    return `<div class="install card"><div><b>${t('Put Tara! on your Home Screen')}</b><br>${how}</div>
      <button class="icon-btn" data-act="dismiss-install" aria-label="${t('Close')}">${ICON.x}</button></div>`;
  }
  function installCard() {   // in Me
    if (!canInstall()) return '';
    const steps = (list) => `<ol class="steps">${list.map((x) => `<li>${x}</li>`).join('')}</ol>`;
    let title = t('Install on your phone'), body;
    if (isIOS()) {
      title = t('Install on iPhone');
      body = steps([t('Open this page in <b>Safari</b>.'), t('Tap {icon} <b>Share</b>.', { icon: ICON.share }), t('Choose <b>Add to Home Screen</b>, then <b>Add</b>.')])
        + `<p class="fine">${t('Safari and the Home Screen app keep separate progress, so install it before you build your streak.')}</p>`;
    } else if (T.installOffer) body = `<p class="sheet-p">${t('It opens full screen, like a real app.')}</p>${installBtn()}`;
    else if (isAndroid()) body = steps([t('Open this page in <b>Chrome</b>.'), t('Tap <b>⋮</b> at the top right.'), t('Choose <b>Add to Home screen</b> or <b>Install app</b>.')]);
    else body = `<p class="fine">${t('Open this page on your phone to install it there.')}</p>`;
    return `<div class="card"><div class="card-h">${title}</div>${body}</div>`;
  }
  // The browser's offer can arrive or end at any time.
  const installChanged = () => { if (view === 'home' && (tab === 'home' || tab === 'me')) rerender(); };
  T.onInstallOffer = installChanged;
  window.addEventListener('appinstalled', () => { installed = true; T.installOffer = null; installChanged(); toast(t('Installed ✨ Open Tara! from your Home Screen')); });
  async function doInstall() {
    const offer = T.installOffer;
    if (!offer) return;
    T.installOffer = null;   // an offer works only once
    try { await offer.prompt(); await offer.userChoice; } catch (e) { /* closed */ }
    installChanged();
  }

  // ---------- the phone's back button (Android) ----------
  // Each open layer (tab, chapter, lesson, sheet) gets one browser history entry, so "back" closes the top one,
  // and on the Learn tab it leaves the app. iPhone keeps the app's own buttons only.
  const useBack = !isIOS();
  let sheetOpen = false;
  let level = (useBack && history.state && history.state.tara) || 0;   // entries we have added
  let moving = false, syncQueued = false, leaving = null;
  function depth() {
    let n = tab === 'home' ? 0 : 1;
    if (view === 'chapter') n += 1;
    else if (view === 'lesson' || view === 'result') n += lastView === 'chapter' ? 2 : 1;
    else if (view === 'setup') n += SETUP_STEPS.indexOf(setupStep) - setupFrom + (P.plan ? 1 : 0);
    return n + (sheetOpen ? 1 : 0);
  }
  function queueSync() {
    if (!useBack || syncQueued) return;
    syncQueued = true;
    queueMicrotask(() => { syncQueued = false; syncBack(); });
  }
  function syncBack() {
    if (moving || leaving) return;
    const want = depth();
    while (level < want) history.pushState({ tara: ++level }, '');
    if (level > want) { moving = true; history.go(want - level); }
  }
  function stepBack() {   // closes the top layer
    if (sheetOpen) closeSheet();
    else if (view === 'lesson') quitLesson();   // may ask first
    else if (view === 'result') { view = lastView; R = null; render(); }
    else if (view === 'chapter') { view = 'home'; render(); }
    else if (view === 'setup' && SETUP_STEPS.indexOf(setupStep) > setupFrom) { setupStep = SETUP_STEPS[SETUP_STEPS.indexOf(setupStep) - 1]; render(); }
    else if (view === 'setup' && P.plan) { view = 'home'; render(); }
    else if (tab !== 'home') { tab = 'home'; view = 'home'; render(); }
  }
  if (useBack) window.addEventListener('popstate', (e) => {
    level = (e.state && e.state.tara) || 0;
    if (leaving) { const url = leaving; leaving = null; location.href = url; return; }
    if (moving) moving = false;   // our own tidying up, not the person going back
    else if (level < depth()) stepBack();
    queueSync();
  });
  // Reloads the app (new language), without leaving old entries behind for "back" to run into.
  function reloadTo(url) {
    if (!level) { location.href = url; return; }
    leaving = url; history.go(-level);
  }

  function renderHome() {
    let body;
    if (tab === 'practice') body = practiceTab();
    else if (tab === 'phrases') body = phrasesTab();
    else if (tab === 'me') body = meTab();
    else body = homeTab();
    app.innerHTML = `<div class="screen home"><main class="scroll" id="scroll">${body}</main>${tabBar()}</div>`;
    if (tab === 'phrases') bindPhraseSearch();
  }

  function statPills(light) {
    const st = streakNow();
    return `<div class="pills ${light ? 'light' : ''}">
      ${light ? `<button class="pill flag" data-act="languages" aria-label="${t('Languages')}">${MY_LANG.flag}</button>` : ''}
      <button class="pill ${st ? 'hot' : ''}" data-act="tab" data-tab="me"><span class="flame">🔥</span>${st}</button>
      <button class="pill" data-act="tab" data-tab="me">${ring(xpToday() / S.settings.goal, 22, 3.5)}${xpToday()}<small>/${S.settings.goal}</small></button>
    </div>`;
  }

  function homeTab() {
    const tod = timeOfDay();
    const paused = lastSaved();
    const nl = paused || nextLesson();
    const due = learnedItems().filter(isDue).length;
    let cont;
    if (!paused && hasFocus('refresh') && due >= 5) {   // "Refresh what I already know": review before new lessons
      cont = `<button class="continue" style="--g1:#E3F1EA;--g2:#4E9A78" data-act="practice">
        <div class="cont-emoji">🔄</div><div class="cont-txt"><div class="kicker">${t('Refresh first')}</div><div class="cont-title">${t('Review {n} words', { n: due })}</div><div class="cont-sub">${t('The ones you\'re most likely to forget')}</div></div><div class="cont-go">${ICON.play}</div></button>`;
    } else if (nl) {
      const ch = nl.chapter, sv = paused && savedFor(paused);
      cont = `<button class="continue" style="${grad(ch)}" data-act="start" data-l="${nl.index}">
        <div class="cont-emoji">${ch.emoji}</div>
        <div class="cont-txt">
          <div class="kicker">${sv ? t('Continue') : P.sessions ? t('Up next') : t('Start here')}</div>
          <div class="cont-title">${esc(nl.title)}</div>
          <div class="cont-sub">${esc(ch.title)} · ${esc(ch.en)}</div>
          ${sv ? `<div class="mini-bar"><i style="width:${savedPct(sv)}%"></i></div>` : ''}
        </div>
        <div class="cont-go">${ICON.play}</div>
      </button>`;
    } else {
      cont = `<button class="continue" style="--g1:#E9E4FA;--g2:#7F6DCB" data-act="practice">
        <div class="cont-emoji">🏆</div><div class="cont-txt"><div class="kicker">${t('Course complete!')}</div><div class="cont-title">${t('Keep it fresh')}</div><div class="cont-sub">${t('Smart review of your words')}</div></div><div class="cont-go">${ICON.play}</div></button>`;
    }
    const install = installTip();

    const { known, todo } = plan();
    const focusIcons = FOCUSES.filter((f) => hasFocus(f.id)).map((f) => f.emoji).join('') || '🎯';
    return `<header class="hero" style="--g1:${tod.g[0]};--g2:${tod.g[1]}">
        <div class="hero-top"><div class="brand">Tara!</div>${statPills(true)}</div>
        <div class="hero-greet">
          <button class="greet" data-act="play" data-text="${esc(tod.text)}" data-voice="f">${esc(tod.text)}!${hasAudio(tod.text) ? ' <span class="greet-spk">🔊</span>' : ''}</button>
          <p>${esc(tod.en)}!</p>
        </div>
        ${mascot('happy', 'hero-sun')}
      </header>
      <div class="home-body">
        ${cont}
        ${install}
        <div class="section-h"><h3>${t('Your plan')}</h3><button class="plan-chip" data-act="edit-plan">${focusIcons}<span>${t('Edit')}</span></button></div>
        <div class="ch-list">${todo.map(chapterCard).join('')}</div>
        ${known.length ? `<button class="known-toggle" data-act="toggle-known">${showKnown ? t('Hide what you probably know') : t('Show what you probably know')} <small>${known.length}</small></button>
          ${showKnown ? `<div class="ch-list known">${known.map(chapterCard).join('')}</div>` : ''}` : ''}
      </div>`;
  }

  function chapterCard(ch) {
    const done = chapterDone(ch), total = ch.lessons.length;
    const nl = nextLesson();
    const state = done === total ? 'done' : (nl && nl.chapter === ch) || done > 0 ? 'active' : 'idle';
    return `<button class="ch-card ${state} ${nl && nl.chapter === ch ? 'now' : ''}" style="${grad(ch)}" data-act="chapter" data-c="${ch.index}">
      <div class="ch-icon">${ch.emoji}</div>
      <div class="ch-txt">
        <div class="ch-title">${esc(ch.title)}</div>
        <div class="ch-en">${esc(ch.en)}</div>
      </div>
      ${ring(done / total, 44, 4.5, state === 'done' ? '✓' : `${done}/${total}`)}
    </button>`;
  }

  function renderChapter() {
    const ch = CHAPTERS[chapterIdx];
    const nl = nextLesson();
    const rows = ch.lessons.map((l) => {
      const sv = savedFor(l), done = isDone(l), cur = nl === l || !!sv;
      const words = l.items.filter((i) => !i.isSentence).slice(0, 4).map((i) => i.target);
      const preview = (words.length ? words : l.items.slice(0, 2).map((i) => stripParens(i.target))).join(' · ');
      const hasPairs = l.items.some((i) => i.pair);
      return `<li class="tl-row ${sv ? 'current' : done ? 'done' : cur ? 'current' : ''}">
        <button data-act="lesson" data-l="${l.index}">
          <span class="tl-dot">${sv ? ICON.play : done ? ICON.check : cur ? ICON.play : l.num}</span>
          <span class="tl-body"><b>${esc(l.title)}</b><small>${esc(preview)}</small>
            <span class="tags">${l.chat ? `<span class="tag">💬 ${t('Conversation')}</span>` : ''}${hasPairs ? `<span class="tag">${esc(REG.tag)}</span>` : ''}${sv ? `<span class="tag go">▶ ${t('{n}% done', { n: savedPct(sv) })}</span>` : ''}${done ? `<span class="tag ok">${t('Done {n}×', { n: P.done[l.id] })}</span>` : ''}</span>
          </span>
        </button>
      </li>`;
    }).join('');
    app.innerHTML = `<div class="screen chapter" style="${grad(ch)}">
      <main class="scroll">
        <header class="ch-hero">
          <div class="ch-hero-top"><button class="icon-btn light" data-act="back" aria-label="${t('Back')}">${ICON.back}</button>
            <button class="glass-btn" data-act="tips" data-c="${ch.index}">📖 ${t('Tips')}</button></div>
          <div class="ch-hero-emoji">${ch.emoji}</div>
          <h1>${esc(ch.title)}</h1>
          <p class="ch-hero-en">${esc(ch.en)}</p>
          <div class="goal glass">🎯 <span><b>${t('Goal:')}</b> ${esc(ch.goal)}</span></div>
        </header>
        <ol class="timeline">${rows}</ol>
        <div class="pad"><button class="card row-btn" data-act="tips" data-c="${ch.index}"><span class="row-emoji">📖</span><span><b>${t('Chapter guide')}</b><br><small>${t('{n} tips about {topic}', { n: ch.tips.length, topic: esc(DE ? ch.en : ch.en.toLowerCase()) })}</small></span><span class="chev">›</span></button></div>
      </main>
    </div>`;
  }

  function practiceTab() {
    const learned = learnedItems();
    if (!learned.length) {
      return `<div class="page-h"><h1>${t('Practice')}</h1></div><div class="empty">${mascot('wow', 'big')}<h2>${t('Nothing to practice yet')}</h2><p>${t('Finish your first lesson and your words show up here for review.')}</p>
        <button class="btn primary" data-act="tab" data-tab="home">${t('Go to lessons')}</button></div>`;
    }
    const due = learned.filter(isDue).length;
    const pairs = learned.filter((i) => i.pair).length;
    const audioCount = learned.filter((i) => !i.isSentence && hasAudio(itemText(i))).length;
    const strong = learned.filter((it) => strength(it) >= 4).length;
    const drill = (act, emoji, title, sub, ok, g) => `<button class="drill ${ok ? '' : 'off'}" style="--g1:${g[0]};--g2:${g[1]}" data-act="${ok ? act : 'noop'}">
      <span class="drill-emoji">${emoji}</span><b>${title}</b><small>${ok ? sub : t('Unlocks as you learn')}</small></button>`;
    return `<div class="page-h"><h1>${t('Practice')}</h1>${statPills(false)}</div>
      <div class="pad">
        <button class="continue" style="--g1:#DFEBFA;--g2:#5A88CF" data-act="practice">
          <div class="cont-emoji">🧠</div>
          <div class="cont-txt"><div class="kicker">${t('Smart review')}</div><div class="cont-title">${due ? t(due === 1 ? '1 word ready' : '{n} words ready', { n: due }) : t('All caught up!')}</div>
          <div class="cont-sub">${due ? t('Words you are about to forget come back first') : t('Practice anyway to make words stronger')}</div></div>
          <div class="cont-go">${ICON.play}</div>
        </button>
        <div class="grid2">
          ${REG ? drill('polite', REG.emoji, esc(REG.drillTitle), esc(REG.drillSub(pairs)), pairs >= 2, ['#F5E3F0', '#B06C9F']) : ''}
          ${drill('listen', '🎧', t('Listening'), t('{n} words · train your ear', { n: audioCount }), audioCount >= 4, ['#DAF0F2', '#3C95A3'])}
        </div>
        <div class="grid2">
          <div class="card mini"><div class="mini-num">${learned.length}</div><div class="mini-lbl">${t('words learned')}</div></div>
          <div class="card mini"><div class="mini-num">${strong}</div><div class="mini-lbl">${t('words mastered')}</div></div>
        </div>
        <div class="section-h"><h3>${t('Guides')}</h3></div>
        <button class="card row-btn" data-act="guide"><span class="row-emoji">🗣️</span><span><b>${t('Pronunciation guide')}</b><br><small>${t('How {lang} sounds work', { lang: esc(LANG.name) })}</small></span><span class="chev">›</span></button>
        ${(LANG.guides || []).map((gd) => {
          const i = CHAPTERS.findIndex((c) => c.id === gd.chapter);
          return i < 0 ? '' : `<button class="card row-btn" data-act="tips" data-c="${i}"><span class="row-emoji">${gd.emoji}</span><span><b>${esc(gd.title)}</b><br><small>${esc(gd.sub)}</small></span><span class="chev">›</span></button>`;
        }).join('')}
      </div>`;
  }

  function dots(it) {
    const b = strength(it);
    return `<span class="dots">${Array.from({ length: 5 }, (_, i) => `<i class="${i < Math.ceil(b * 5 / MAX_BOX) ? 'on' : ''}"></i>`).join('')}</span>`;
  }
  function phraseListHTML() {
    const learned = new Set(learnedItems().map((i) => i.id));
    const qn = norm(phraseFilter.q);
    let any = false;
    const html = CHAPTERS.map((ch) => {
      const items = uniqById(ch.lessons.flatMap((l) => l.items)).filter((it) =>
        (phraseFilter.all || learned.has(it.id)) && (!qn || norm(it.target).includes(qn) || norm(it.en).includes(qn) || (it.pair && norm(it.pair.polite).includes(qn))));
      if (!items.length) return '';
      any = true;
      return `<h3 class="list-h"><span class="list-emoji" style="${grad(ch)}">${ch.emoji}</span>${esc(ch.title)} <small>${esc(ch.en)}</small></h3>
        <div class="card list">${items.map((it) => `<div class="word-row">
          ${spk(itemText(it))}
          <button class="wr-main" data-act="word" data-id="${it.id}"><b>${esc(it.target)}</b><span>${esc(it.en)}</span>${it.pair && it.polite ? `<em>${REG.emoji} ${esc(it.polite)}</em>` : ''}</button>
          ${learned.has(it.id) ? dots(it) : ''}
        </div>`).join('')}</div>`;
    }).join('');
    return any ? html : `<div class="empty small"><p>${qn ? t('No matches.') : t('Words you learn appear here. Switch to <b>All</b> to browse the whole phrasebook.')}</p></div>`;
  }
  function phrasesTab() {
    return `<div class="page-h"><h1>${t('Phrasebook')}</h1></div>
      <div class="pad">
        <input id="psearch" class="search" type="search" placeholder="${t('Search English or {lang}', { lang: esc(LANG.name) })}" value="${esc(phraseFilter.q)}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">
        <div class="seg"><button class="${!phraseFilter.all ? 'on' : ''}" data-act="pfilter" data-all="0">${t('Learned')}</button><button class="${phraseFilter.all ? 'on' : ''}" data-act="pfilter" data-all="1">${t('All {n}', { n: ALL.length })}</button></div>
        <div id="plist">${phraseListHTML()}</div>
      </div>`;
  }
  function bindPhraseSearch() {
    const inp = document.getElementById('psearch');
    if (inp) inp.addEventListener('input', () => { phraseFilter.q = inp.value; document.getElementById('plist').innerHTML = phraseListHTML(); });
  }

  function meTab() {
    const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); return d; });
    const vals = days.map((d) => xpOn(todayKey(d)));
    const max = Math.max(S.settings.goal, ...vals);
    const audioFiles = new Set(Object.values(AIDX)).size;
    const lv = LEVELS[myPlan().level - 1];
    return `<div class="page-h"><h1>${t('Profile')}</h1></div>
      <div class="pad">
        <div class="card list">
          <div class="course-row"><span class="course-flag">${MY_LANG.flag}</span><div><b>${esc(LANG.name)}</b><small>${esc(lv.title)}</small></div></div>
          ${P.plan && P.plan.focus.length ? `<div class="focus-chips">${FOCUSES.filter((f) => hasFocus(f.id)).map((f) => `<span class="tag">${f.emoji} ${esc(f.title)}</span>`).join('')}</div>` : ''}
          <button class="set-row" data-act="edit-plan"><span>🎯 ${t('Level & learning goals')}</span><span class="chev">›</span></button>
          <button class="set-row" data-act="languages"><span>🌍 ${t('Languages')}</span><span class="chev">›</span></button>
        </div>
        <div class="grid2">
          <div class="card mini"><div class="mini-num">🔥 ${streakNow()}</div><div class="mini-lbl">${t('day streak · best {n}', { n: P.best })}</div></div>
          <div class="card mini"><div class="mini-num">⚡ ${P.xp}</div><div class="mini-lbl">${t('total XP')}</div></div>
          <div class="card mini"><div class="mini-num">${learnedItems().length}</div><div class="mini-lbl">${t('words learned')}</div></div>
          <div class="card mini"><div class="mini-num">${LESSONS.filter(isDone).length}<small>/${LESSONS.length}</small></div><div class="mini-lbl">${t('lessons done')}</div></div>
        </div>
        <div class="card">
          <div class="card-h">${t('This week')}</div>
          <div class="week">${days.map((d, i) => `<div class="wk"><div class="wk-bar"><i style="height:${Math.round((vals[i] / max) * 100)}%" class="${vals[i] >= S.settings.goal ? 'hit' : ''}"></i></div><span>${d.toLocaleDateString(DE ? 'de-DE' : undefined, { weekday: 'narrow' })}</span></div>`).join('')}</div>
          <div class="fine">${t('A new lesson gives 20–25 XP, a review 12–17 XP.')}</div>
        </div>
        <div class="card">
          <div class="card-h">${t('Daily goal')}</div>
          <div class="chips-row">${[15, 30, 50, 80].map((g) => `<button class="chip-btn ${S.settings.goal === g ? 'on' : ''}" data-act="goal" data-g="${g}">${g} XP<br><small>${t({ 15: 'Casual', 30: 'Regular', 50: 'Serious', 80: 'Intense' }[g])}</small></button>`).join('')}</div>
        </div>
        <div class="card">
          <div class="card-h">${t('Learn from')}</div>
          <div class="seg">${[['en', '🇬🇧 English'], ['de', '🇩🇪 Deutsch']].map(([k, label]) => `<button class="${T.ui === k ? 'on' : ''}" data-act="ui-lang" data-ui="${k}">${label}</button>`).join('')}</div>
          <p class="fine">${t('The language of the app, the meanings and the explanations.')}</p>
        </div>
        <div class="card">
          <div class="card-h">${t('Appearance')}</div>
          <div class="seg">${[['auto', t('Auto')], ['light', '☀️ ' + t('Light')], ['dark', '🌙 ' + t('Dark')]].map(([k, label]) => `<button class="${(S.settings.theme || 'auto') === k ? 'on' : ''}" data-act="theme" data-t="${k}">${label}</button>`).join('')}</div>
          ${(S.settings.theme || 'auto') === 'auto' ? `<p class="fine">${t('Auto follows your phone’s light or dark setting.')}</p>` : ''}
        </div>
        <div class="card list">
          <label class="set-row"><span>🔊 ${t('Play voice automatically')}</span><input type="checkbox" class="switch" data-set="autoplay" ${S.settings.autoplay ? 'checked' : ''}></label>
          <label class="set-row"><span>🎵 ${t('Sound effects')}</span><input type="checkbox" class="switch" data-set="sound" ${S.settings.sound ? 'checked' : ''}></label>
          ${isIOS() || isAndroid() ? `<p class="fine set-note">${isIOS() ? t('No sound? Check that your iPhone isn’t on silent.') : t('No sound? Turn up the media volume.')}</p>` : ''}
          ${audioFiles ? `<button class="set-row" data-act="save-audio"><span>📥 ${P.audioSaved ? t('Voice saved for offline ✓') : t('Save voice for offline use')}</span><small>${t('{n} clips', { n: audioFiles })}</small></button>` : ''}
        </div>
        ${installCard()}
        <div class="card list">
          <button class="set-row" data-act="backup"><span>${t('Copy backup code')}</span><span class="chev">›</span></button>
          <button class="set-row" data-act="restore"><span>${t('Restore from backup')}</span><span class="chev">›</span></button>
          <button class="set-row danger" data-act="reset"><span>${t('Reset {lang} progress', { lang: esc(LANG.name) })}</span><span class="chev">›</span></button>
        </div>
        <p class="fine center">${t('Tara! · {c} chapters · {l} lessons', { c: CHAPTERS.length, l: LESSONS.length })}<br>${t('Voices:')} ${esc(LANG.tts.credit)}</p>
      </div>`;
  }

  // ---------- setup: language → level → learning goals ----------
  const MY_LANG = T.languages.find((l) => l.id === LANG.id) || { flag: '🏳️', name: LANG.name };
  const SETUP_STEPS = ['language', 'level', 'focus'];
  function openSetup(step) {
    setupStep = step;
    setupFrom = P.plan ? SETUP_STEPS.indexOf(step) : 0;
    draft = { level: myPlan().level, focus: myPlan().focus.slice() };
    view = 'setup'; closeSheet(); render();
  }
  const doneLabel = () => (!draft.focus.length ? t('Continue without a goal') : P.plan ? t('Update my plan') : t('Build my plan'));
  function renderSetup() {
    const first = !P.plan;   // the first time there is no way out until the plan is made
    const at = SETUP_STEPS.indexOf(setupStep);
    const left = at > 0 ? `<button class="icon-btn" data-act="setup-back" aria-label="${t('Back')}">${ICON.back}</button>`
      : first ? '<span class="icon-btn"></span>' : `<button class="icon-btn" data-act="setup-close" aria-label="${t('Close')}">${ICON.x}</button>`;
    const right = !first && at > 0 ? `<button class="icon-btn" data-act="setup-close" aria-label="${t('Close')}">${ICON.x}</button>` : '<span class="icon-btn"></span>';
    let body = '', foot = '';
    if (setupStep === 'language') {
      body = `<div class="seg ui-seg">${[['en', '🇬🇧 I speak English'], ['de', '🇩🇪 Ich spreche Deutsch']].map(([k, label]) => `<button class="${T.ui === k ? 'on' : ''}" data-act="ui-lang" data-ui="${k}">${label}</button>`).join('')}</div>
        ${mascot('happy', 'setup-sun')}<h1 class="setup-h center">${t('Which language do you want to learn?')}</h1>
        <div class="opt-list">${T.languages.filter((l) => l.status !== 'hidden' || l.id === LANG.id).map((l) => {
          const soon = l.status === 'soon', cur = l.id === LANG.id, p = S.langs[l.id];
          const sub = soon ? t('Coming soon')
            : cur && P.plan ? `${t('{a}/{b} lessons', { a: LESSONS.filter(isDone).length, b: LESSONS.length })} · ${LEVELS[myPlan().level - 1].title}`
            : p && p.plan ? `${p.xp} XP` : esc(l.native || '');
          return `<button class="opt-card ${soon ? 'off' : ''} ${cur && P.plan ? 'on' : ''}" data-act="${soon ? 'noop' : 'pick-lang'}" data-id="${l.id}">
            <span class="opt-emoji">${l.flag}</span><span class="opt-txt"><b>${esc(t(l.name))}</b><small>${sub}</small></span>
            ${soon ? `<span class="tag soon">${t('Soon')}</span>` : '<span class="chev">›</span>'}</button>`;
        }).join('')}</div>`;
    } else if (setupStep === 'level') {
      body = `<h1 class="setup-h">${t('Where are you starting with {lang}?', { lang: esc(LANG.name) })}</h1>
        <p class="setup-p">${t('Choose the option that best describes your current knowledge.')}</p>
        <div class="opt-list">${LEVELS.map((lv) => {
          const ok = hasLevel(lv.n);
          return `<button class="opt-card ${ok ? '' : 'off'} ${ok && draft.level === lv.n ? 'on' : ''}" data-act="${ok ? 'pick-level' : 'noop'}" data-n="${lv.n}" aria-pressed="${ok && draft.level === lv.n}">
            <span class="opt-num">0${lv.n}</span><span class="opt-txt"><b>${esc(lv.title)}</b><small>${esc(lv.sub)}</small>${ok ? '' : `<em>${t('Coming soon for {lang}', { lang: esc(LANG.name) })}</em>`}</span>
            ${ok ? `<span class="opt-check">${ICON.check}</span>` : `<span class="tag soon">${t('Soon')}</span>`}</button>`;
        }).join('')}</div>`;
      foot = `<footer class="footer"><button class="btn primary wide" data-act="setup-next">${t('Continue')}</button></footer>`;
    } else {
      body = `<h1 class="setup-h">${t('What would you like to learn the language for?')}</h1>
        <p class="setup-p">${t('Choose all that apply. We\'ll tailor your learning experience around your goals.')}</p>
        <div class="opt-list">${FOCUSES.map((f) => `<button class="opt-card multi ${draft.focus.includes(f.id) ? 'on' : ''}" data-act="pick-focus" data-id="${f.id}" aria-pressed="${draft.focus.includes(f.id)}">
          <span class="opt-emoji">${f.emoji}</span><span class="opt-txt"><b>${esc(f.title)}</b><small>${esc(f.sub)}</small>${hasLessonsFor(f) ? '' : `<em>${t('Lessons coming soon for {lang}', { lang: esc(LANG.name) })}</em>`}</span>
          <span class="opt-check">${ICON.check}</span></button>`).join('')}</div>`;
      foot = `<footer class="footer"><button class="btn primary wide" id="setupDone" data-act="setup-done">${doneLabel()}</button></footer>`;
    }
    app.innerHTML = `<div class="screen setup">
      <header class="setup-top">${left}<div class="setup-dots">${SETUP_STEPS.map((x, i) => `<i class="${i <= at ? 'on' : ''}"></i>`).join('')}</div>${right}</header>
      <main class="scroll"><div class="setup-body pop-in">${body}</div></main>${foot}
    </div>`;
  }

  // ---------- lesson screen ----------
  const progressPct = () => Math.min(100, Math.round((L.progress / L.orig) * 100));
  function renderLesson() {
    saveSession();
    const st = L.steps[L.idx];
    const ch = L.lesson ? L.lesson.chapter : (st.item ? st.item.lesson.chapter : CHAPTERS[1] || CHAPTERS[0]);
    app.innerHTML = `<div class="screen lesson" style="${grad(ch)}">
      <header class="lesson-top">
        <button class="icon-btn" data-act="quit" aria-label="${t('Quit lesson')}">${ICON.x}</button>
        <div class="bar"><div class="bar-fill" style="width:${progressPct()}%"></div></div>
        <div class="combo ${L.combo >= 3 ? 'show' : ''}">🔥${L.combo}</div>
      </header>
      <main class="ex" id="ex">${stepHTML(st)}</main>
      <footer class="footer" id="footer">${footerHTML(st)}</footer>
    </div>`;
    afterStep(st);
  }

  function personCard(who, sub) {
    const p = C.cast[who];
    return `<div class="person">${avatar(who, 'lg')}<div><div class="person-name">${esc(p.name)}</div><div class="person-role">${esc(p.role)}${sub ? ` · ${sub}` : ''}</div></div></div>`;
  }
  const pairCard = (it) => `<div class="pair-card"><div class="pair"><small>${esc(REG.casualLabel)}</small><b>${esc(it.pair.casual)}</b>${spk(it.pair.casual, 'f', 'mini')}</div><div class="pair polite"><small>${esc(REG.politeLabel)}</small><b>${esc(it.pair.polite)}</b>${spk(it.pair.polite, 'f', 'mini')}</div></div>`;

  function stepHTML(st) {
    const it = st.item;
    switch (st.t) {
      case 'intro': {
        const say = itemText(it);
        return `<div class="intro pop-in">
          <div class="badge-new">✨ ${it.isSentence ? t('New phrase') : t('New word')}</div>
          <div class="intro-card">
            <div class="big-tl">${esc(it.target)}</div>
            <div class="big-en">${esc(it.en)}</div>
            ${hasAudio(say) ? `<div class="audio-row">${spk(say, 'f', 'big')}${slowBtn(say)}</div>` : ''}
          </div>
          ${it.pair ? pairCard(it) : ''}
          ${it.note ? `<div class="note"><span>💡</span><span>${esc(it.note)}</span></div>` : ''}
          ${hasAudio(say) ? `<p class="say-it">🗣️ ${t('Say it out loud after the voice!')}</p>` : ''}
        </div>`;
      }
      case 'mc': {
        const ctxNote = /\(/.test(it.en) ? `<small class="ctx">${esc(it.en.match(/\(([^)]*)\)/)[1])}</small>` : '';
        const prompt = st.dir === 'toTarget'
          ? `${t('How do you say {x}?', { x: `<span class="hl">${q(esc(stripParens(it.en) || it.en))}</span>` })}${ctxNote}`
          : `${t('What does {x} mean?', { x: `<span class="hl">${q(esc(it.target))}</span>` })} ${spk(itemText(it))}`;
        return `<h2 class="prompt">${prompt}</h2>
          <div class="options">${st.options.map((o, i) => `<button class="opt" data-act="opt" data-i="${i}"><span class="key">${i + 1}</span><span>${esc(st.dir === 'toTarget' ? o.target : o.en)}</span></button>`).join('')}</div>`;
      }
      case 'listen':
        return `<h2 class="prompt">${t('Tap what you hear')}</h2>
          <div class="listen-box"><button class="listen-btn" data-act="play" data-text="${esc(itemText(it))}" data-voice="f" aria-label="${t('Listen')}">${ICON.speaker}</button>${slowBtn(itemText(it))}</div>
          <div class="options">${st.options.map((o, i) => `<button class="opt" data-act="opt" data-i="${i}"><span class="key">${i + 1}</span><span>${esc(o.target)}</span></button>`).join('')}</div>`;
      case 'build': {
        const src = st.dir === 'toTarget' ? it.en : it.target;
        return `<h2 class="prompt">${st.dir === 'toTarget' ? t('Say this in {lang}', { lang: esc(LANG.name) }) : t('What does this mean?')}</h2>
          <div class="bubble-row">${mascot('happy', 'ava-sun')}<div class="bubble">${st.dir === 'toEn' ? spk(itemText(it), 'f', 'mini') : ''}<span>${esc(src)}</span></div></div>
          <div class="answer-line" id="answer">${buildAnswerHTML(st)}</div>
          <div class="bank fresh" id="bank">${buildBankHTML(st)}</div>`;
      }
      case 'gap': {
        const line = st.words.map((w, i) => {
          if (i !== st.gi) return esc(w);
          const m = w.match(PUNCT), chosen = L.sel !== null ? st.options[L.sel] : '';
          return `${esc(m[1])}<span class="gap-slot ${chosen ? 'filled' : ''}" id="gapslot">${esc(chosen) || '&nbsp;'}</span>${esc(m[3])}`;
        }).join(' ');
        return `<h2 class="prompt">${t('Fill in the missing word')}</h2>
          <div class="bubble-row">${mascot('happy', 'ava-sun')}<div class="bubble"><span>${esc(it.en)}</span></div></div>
          <div class="gap-line">${line}</div>
          <div class="options">${st.options.map((o, i) => `<button class="opt" data-act="opt" data-i="${i}"><span class="key">${i + 1}</span><span>${esc(o)}</span></button>`).join('')}</div>`;
      }
      case 'pbuild':
        return `<h2 class="prompt">${esc(REG.buildTitle)}</h2>
          ${personCard(st.person, esc(REG.buildHint))}
          <div class="casual-line"><small>${esc(REG.casualLabel)}</small><b>${esc(it.pair.casual)}</b><span>“${esc(stripParens(it.en))}”</span></div>
          <p class="hint-line">${t('Say it to {name}:', { name: esc(C.cast[st.person].name) })}</p>
          <div class="answer-line" id="answer">${buildAnswerHTML(st)}</div>
          <div class="bank fresh" id="bank">${buildBankHTML(st)}</div>`;
      case 'register':
        return `<h2 class="prompt">${t('Who are you talking to?')}</h2>
          ${personCard(st.person)}
          <p class="hint-line">${t('You want to say {x}. Which fits?', { x: `<b>${q(esc(stripParens(it.en)))}</b>` })}</p>
          <div class="options">${st.options.map((o, i) => `<button class="opt" data-act="opt" data-i="${i}"><span class="key">${i + 1}</span><span>${esc(o.target)}</span></button>`).join('')}</div>`;
      case 'type':
        return `<h2 class="prompt">${t('Write this in {lang}', { lang: esc(LANG.name) })}</h2>
          <div class="bubble-row">${mascot('happy', 'ava-sun')}<div class="bubble"><span>${esc(it.en)}</span></div></div>
          <textarea id="typein" class="typein" rows="2" placeholder="${t('Type in {lang}…', { lang: esc(LANG.name) })}" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" enterkeyhint="done"></textarea>`;
      case 'match':
        return `<h2 class="prompt">${t('Match the pairs')}</h2>
          <div class="match"><div class="col">${st.left.map((x, i) => matchBtn(x, 'l', i, x.target)).join('')}</div><div class="col">${st.right.map((x, i) => matchBtn(x, 'r', i, x.en)).join('')}</div></div>`;
      case 'chat': {
        const p = C.cast[st.chat.with];
        return `<div class="chat">
          <div class="chat-head">${avatar(st.chat.with, 'lg')}<div><div class="chat-title">${esc(st.chat.title)}</div><div class="person-role">${esc(p.name)} · ${esc(p.role)}</div>
            ${REG ? `<div class="chat-badge ${isFormal(p) ? 'po' : 'casual'}">${esc(isFormal(p) ? REG.politeBadge : REG.casualBadge)}</div>` : ''}</div></div>
          <div class="chat-log" id="chatlog"></div>
          <div class="chat-choices" id="choices"></div>
        </div>`;
      }
    }
    return '';
  }

  function bubbleHTML(m, partner) {
    const voice = voiceOf(m.me ? 'me' : m.who, partner);
    if (m.me) return `<div class="msg me pop-in"><div class="msg-b"><b>${esc(m.target)}</b><small>${esc(m.en)}</small></div></div>`;
    return `<div class="msg them pop-in">${avatar(m.who, 'sm')}<div class="msg-b"><div class="msg-tl"><b>${esc(m.target)}</b>${spk(m.target, voice, 'mini')}</div>
      <button class="reveal" data-act="reveal"><small class="blur">${esc(m.en)}</small></button></div></div>`;
  }

  function matchBtn(x, side, i, label) {
    const matched = L.matched.has(x.id);
    const sel = L.mSel && L.mSel.side === side && L.mSel.i === i;
    return `<button class="mt ${matched ? 'done' : ''} ${sel ? 'sel' : ''}" data-act="mt" data-side="${side}" data-i="${i}" ${matched ? 'disabled' : ''}>${esc(label)}</button>`;
  }
  const buildAnswerHTML = (st) => L.built.map((ti, p) => `<button class="tile in" data-act="untile" data-p="${p}">${esc(st.tiles[ti])}</button>`).join('') || `<span class="answer-ph">${t('Tap the words below')}</span>`;
  const buildBankHTML = (st) => st.tiles.map((t, i) => `<button class="tile ${L.built.includes(i) ? 'ghost' : ''}" data-act="tile" data-i="${i}" ${L.built.includes(i) ? 'disabled' : ''}>${esc(t)}</button>`).join('');

  function footerHTML(st) {
    if (st.t === 'intro') return `<button class="btn primary wide" data-act="next">${t('Continue')}</button>`;
    if (st.t === 'match') return `<div class="hint">${t('Tap a {lang} word, then its meaning', { lang: esc(LANG.name) })}</div>`;
    if (st.t === 'chat') return `<div class="hint">${t('Tap a message to see the English · 🔊 to replay')}</div>`;
    return `<button class="btn primary wide" data-act="check" id="checkBtn" ${canCheck(st) ? '' : 'disabled'}>${t('Check')}</button>`;
  }
  function canCheck(st) {
    if (st.t === 'mc' || st.t === 'listen' || st.t === 'register' || st.t === 'gap') return L.sel !== null;
    if (st.t === 'build' || st.t === 'pbuild') return L.built.length > 0;
    if (st.t === 'type') { const el = document.getElementById('typein'); return !!(el && el.value.trim()); }
    return false;
  }
  function refreshCheck() { const b = document.getElementById('checkBtn'); if (b) b.disabled = !canCheck(L.steps[L.idx]); }

  function afterStep(st) {
    if (st.t === 'intro') autoplay(itemText(st.item));
    if (st.t === 'listen') setTimeout(() => { if (L && L.steps[L.idx] === st) play(itemText(st.item)); }, 300);
    if (st.t === 'mc' && st.dir === 'toEn') autoplay(itemText(st.item));
    if (st.t === 'type') {
      const el = document.getElementById('typein');
      el.addEventListener('input', refreshCheck);
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); if (canCheck(st)) check(); } });
      setTimeout(() => el.focus(), 60);
    }
    if (st.t === 'chat') {
      L.chat = { pos: 0, mistakes: 0, options: null };
      prefetch(st.chat.lines.map((ln) => [ln.target, voiceOf(ln.me ? 'me' : ln.who, st.chat.with)]));
      runChat(L.chat);
    }
  }

  // ---------- conversations ----------
  async function runChat(cs) {
    const st = L.steps[L.idx], c = st.chat;
    const alive = () => L && L.chat === cs;
    const log = document.getElementById('chatlog');
    while (alive() && cs.pos < c.lines.length) {
      const line = c.lines[cs.pos];
      if (line.me) { showChoices(cs, line); return; }
      const typing = document.createElement('div');
      typing.className = 'msg them typing';
      typing.innerHTML = `${avatar(line.who, 'sm')}<div class="msg-b"><i></i><i></i><i></i></div>`;
      log.appendChild(typing); scrollChat();
      await wait(600 + Math.min(800, line.target.length * 12));
      if (!alive()) return;
      typing.remove();
      cs.pos++;
      log.insertAdjacentHTML('beforeend', bubbleHTML(line, c.with)); scrollChat(); sfx.pop();
      const voice = voiceOf(line.who, c.with);
      if (hasAudio(line.target, voice)) await Promise.race([play(line.target, voice), wait(7000)]);
      else await wait(500 + line.target.length * 30);
      await wait(250);
    }
    if (alive()) {
      const m = cs.mistakes;
      answer(st, true, m ? t(m > 1 ? 'Conversation done — {n} slips, and that\'s how you learn!' : 'Conversation done — 1 slip, and that\'s how you learn!', { n: m }) : t('Perfect conversation! 🎉'));
    }
  }
  function showChoices(cs, line) {
    const opts = shuffle([{ target: line.target, en: line.en, ok: true }, ...line.wrong.map((x) => ({ ...x, ok: false }))]);
    cs.options = opts;
    const box = document.getElementById('choices');
    box.innerHTML = `<div class="choices-h">${t('Your turn — what do you say?')}</div>${opts.map((o, i) => `<button class="choice" data-act="choice" data-i="${i}"><b>${esc(o.target)}</b><small>${esc(o.en)}</small></button>`).join('')}<div class="why" id="why"></div>`;
    box.classList.remove('slide-up'); void box.offsetWidth; box.classList.add('slide-up');
    scrollChat();
  }
  function chooseChat(i, el) {
    const cs = L.chat, st = L.steps[L.idx];
    const o = cs && cs.options && cs.options[i];
    if (!o) return;
    const line = st.chat.lines[cs.pos];
    if (o.ok) {
      cs.options = null; cs.pos++;
      document.getElementById('choices').innerHTML = '';
      document.getElementById('chatlog').insertAdjacentHTML('beforeend', bubbleHTML(line, st.chat.with));
      scrollChat(); sfx.ok();
      L.combo++; L.bestCombo = Math.max(L.bestCombo, L.combo);
      const voice = voiceOf('me', st.chat.with);
      const go = () => { if (L && L.chat === cs) runChat(cs); };
      if (hasAudio(line.target, voice)) Promise.race([play(line.target, voice), wait(7000)]).then(() => wait(200)).then(go);
      else wait(500).then(go);
    } else {
      cs.mistakes++; L.mistakes++; L.combo = 0; sfx.bad();
      noteMistake({ item: null, right: line.target, sub: line.en, yours: o.target, why: o.why });
      app.querySelector('.combo')?.classList.remove('show');
      el.classList.add('wrong', 'shake'); el.disabled = true;
      const why = document.getElementById('why');
      why.innerHTML = `${mascot('sad', 'why-sun')}<span>${esc(o.why)}</span>`;
      why.classList.remove('show'); void why.offsetWidth; why.classList.add('show');
      scrollChat();
    }
  }
  function scrollChat() { const ex = document.getElementById('ex'); if (ex) requestAnimationFrame(() => ex.scrollTo({ top: ex.scrollHeight, behavior: 'smooth' })); }

  // ---------- mistakes, for the review at the end ----------
  // right: the correct text in the language being learned · sub: its meaning · yours: what you answered.
  function noteMistake(m) {
    if (!L) return;
    const key = norm(m.right);
    if (L.wrong.some((x) => norm(x.right) === key)) return;
    L.wrong.push(m);
  }
  function yourAnswer(st) {
    if (st.t === 'mc') return st.dir === 'toTarget' ? st.options[L.sel].target : st.options[L.sel].en;
    if (st.t === 'listen' || st.t === 'register') return st.options[L.sel].target;
    if (st.t === 'gap') return st.words.map((w, i) => (i === st.gi ? w.replace(st.answer, st.options[L.sel]) : w)).join(' ');
    if (st.t === 'build' || st.t === 'pbuild') return L.built.map((i) => st.tiles[i]).join(' ');
    if (st.t === 'type') { const el = document.getElementById('typein'); return el ? el.value.trim() : ''; }
    return '';
  }
  function rightTarget(st) {
    if (st.t === 'register') return st.item.pair[st.answer];
    if (st.t === 'pbuild') return st.item.pair.polite;
    return st.item.target;
  }

  // ---------- checking ----------
  function gradeTyped(item, input) {
    const n = norm(input);
    const answers = [item.target, ...(item.alt || [])].map(norm);
    if (answers.includes(n)) return { ok: true };
    for (const a of answers) {
      const tol = a.length >= 12 ? 2 : a.length >= 5 ? 1 : 0;
      if (lev(a, n) <= tol) return { ok: true, typo: true };
    }
    return { ok: false };
  }
  function check() {
    const st = L.steps[L.idx];
    if (L.answered || !canCheck(st)) return;
    let ok = false, note = '';
    if (st.t === 'mc' || st.t === 'listen' || st.t === 'register' || st.t === 'gap') {
      const btns = app.querySelectorAll('.opt');
      let right;
      if (st.t === 'register') { ok = st.options[L.sel].kind === st.answer; right = st.options.findIndex((o) => o.kind === st.answer); }
      else if (st.t === 'gap') {
        ok = st.options[L.sel] === st.answer; right = st.options.indexOf(st.answer);
        const slot = document.getElementById('gapslot');
        if (slot) { slot.textContent = st.answer; slot.classList.add(ok ? 'right' : 'wrong'); }
      }
      else { ok = st.options[L.sel] === st.item; right = st.options.indexOf(st.item); }
      btns[L.sel].classList.remove('sel');
      btns[L.sel].classList.add(ok ? 'right' : 'wrong');
      if (!ok) btns[right].classList.add('right');
      if (st.t === 'register') {
        const p = C.cast[st.person];
        note = REG.why(st.answer, esc(p.name), esc(p.role), st.item.pair.polite);
      }
      if (st.t === 'listen' || (st.t === 'mc' && st.item.isSentence)) note = `<b>${esc(st.item.target)}</b> = ${esc(st.item.en)}`;
    } else if (st.t === 'build' || st.t === 'pbuild') {
      ok = st.accepted.includes(norm(L.built.map((i) => st.tiles[i]).join(' ')));
      if (st.t === 'pbuild' && ok) note = esc(REG.buildDone);
    } else if (st.t === 'type') {
      const el = document.getElementById('typein');
      const r = gradeTyped(st.item, el.value);
      ok = r.ok;
      if (r.typo) note = t('Watch the spelling: {x}', { x: `<b>${esc(st.item.target)}</b>` });
      el.blur(); el.readOnly = true;
    }
    if (!ok) noteMistake({ item: st.item, right: rightTarget(st), sub: st.item.en, yours: yourAnswer(st) });
    answer(st, ok, note);
  }
  function correctAnswerOf(st) {
    const it = st.item;
    if ((st.t === 'mc' || st.t === 'build') && st.dir === 'toEn') return it.en;
    if (st.t === 'register') return it.pair[st.answer];
    if (st.t === 'pbuild') return it.pair.polite;
    return it.target;
  }

  function answer(st, ok, note) {
    L.answered = true;
    const ex = document.getElementById('ex'); if (ex) ex.classList.add('locked');
    if (st.item) L.res[st.item.id] = (L.res[st.item.id] !== false) && ok;
    if (ok) { L.correct++; L.combo++; L.bestCombo = Math.max(L.bestCombo, L.combo); L.progress++; if (st.t !== 'chat') sfx.ok(); }
    else { L.mistakes++; L.combo = 0; const again = regen(st, L.pool); if (again) L.steps.push(again); sfx.bad(); }
    const [praise, sub] = ok ? pick(PRAISE) : pick(OOPS);
    const bar = app.querySelector('.bar-fill'); if (bar) bar.style.width = progressPct() + '%';
    const combo = app.querySelector('.combo'); if (combo) { combo.textContent = '🔥' + L.combo; combo.classList.toggle('show', L.combo >= 3); }
    let body = '';
    if (!ok) {
      const ans = correctAnswerOf(st);
      const audioText = (st.t === 'mc' || st.t === 'build') && st.dir === 'toEn' ? itemText(st.item) : (ans === st.item.target ? itemText(st.item) : ans);
      body = `<div class="fb-sub">${t('Correct answer:')}</div><div class="fb-ans">${esc(ans)} ${spk(audioText, 'f', 'mini')}</div>`;
      if (note) body += `<div class="fb-sub">${note}</div>`;
    } else if (note) body = `<div class="fb-sub">${note}</div>`;
    if (ok && L.combo >= 5 && L.combo % 5 === 0) body += `<div class="fb-sub">🔥 ${t('{n} in a row!', { n: L.combo })}</div>`;
    document.getElementById('footer').innerHTML = `<div class="fb ${ok ? 'ok' : 'bad'} slide-up">
      <div class="fb-row">${mascot(ok ? 'happy' : 'sad', 'fb-sun')}<div class="fb-msg"><div class="fb-title">${praise} <small>${sub}</small></div>${body}</div></div>
      <button class="btn ${ok ? 'green' : 'red'} wide" data-act="next" id="nextBtn">${ok ? t('Continue') : t('Got it')}</button>
    </div>`;
    if (!ok && (st.t === 'build' || st.t === 'pbuild')) app.querySelector('.answer-line')?.classList.add('shake');
    // After a correct answer, hear it once more in the language being learned.
    if (ok && st.item && ['build', 'pbuild', 'type', 'register', 'gap'].includes(st.t)) {
      const text = st.t === 'register' ? st.item.pair[st.answer] : st.t === 'pbuild' ? st.item.pair.polite : (st.dir === 'toEn' ? null : itemText(st.item));
      if (text) autoplay(text);
    }
  }

  function next() {
    const st = L.steps[L.idx];
    if (st.t === 'intro') L.progress++;
    L.idx++;
    L.answered = false; L.sel = null; L.built = []; L.mSel = null; L.matched = new Set(); L.chat = null;
    if (L.idx >= L.steps.length) return finishSession();
    stopVoice();
    renderLesson();
  }

  function tapMatch(side, i) {
    const st = L.steps[L.idx];
    const it = (side === 'l' ? st.left : st.right)[i];
    if (L.matched.has(it.id)) return;
    if (side === 'l') play(itemText(it));
    if (!L.mSel || L.mSel.side === side) { L.mSel = { side, i }; sfx.tap(); }
    else {
      const other = (L.mSel.side === 'l' ? st.left : st.right)[L.mSel.i];
      if (other === it) {
        L.matched.add(it.id); L.mSel = null; sfx.pair();
        if (L.matched.size === st.items.length) {
          document.getElementById('ex').innerHTML = stepHTML(st);
          return setTimeout(() => answer(st, true, ''), 250);
        }
      } else {
        L.mistakes++; L.combo = 0; L.res[it.id] = false; L.res[other.id] = false; sfx.bad();
        const lt = side === 'l' ? it : other, rt = side === 'l' ? other : it;   // the word you picked and the meaning you paired it with
        noteMistake({ item: lt, right: lt.target, sub: lt.en, yours: `${lt.target} = ${rt.en}` });
        const prev = L.mSel; L.mSel = null;
        document.getElementById('ex').innerHTML = stepHTML(st);
        const cols = app.querySelectorAll('.match .col');
        const a = cols[prev.side === 'l' ? 0 : 1].children[prev.i], b = cols[side === 'l' ? 0 : 1].children[i];
        [a, b].forEach((el) => el && el.classList.add('wrong', 'shake'));
        setTimeout(() => [a, b].forEach((el) => el && el.classList.remove('wrong', 'shake')), 500);
        return;
      }
    }
    document.getElementById('ex').innerHTML = stepHTML(st);
  }

  // ---------- result ----------
  // The mistakes of this lesson: what you answered, the right answer and its meaning.
  function reviewHTML() {
    if (!R.wrong.length) return `<div class="no-mistakes">🎯 ${t('No mistakes — every answer was right!')}</div>`;
    const items = R.wrong.filter((m) => m.item);
    return `<div class="review">
      <div class="learned-h">${t('Your mistakes · {n}', { n: R.wrong.length })}</div>
      <div class="card list">${R.wrong.map((m) => `<div class="rv-row">
        ${spk(m.item ? (m.right === m.item.target ? itemText(m.item) : m.right) : m.right, 'f', 'mini')}
        <div class="rv-txt"><b>${esc(m.right)}</b><span>${esc(m.sub)}</span>
          ${m.yours ? `<small class="rv-yours"><em>${t('You:')}</em> <s>${esc(m.yours)}</s></small>` : ''}
          ${m.why ? `<small class="rv-why">${esc(m.why)}</small>` : ''}</div>
      </div>`).join('')}</div>
      ${items.length ? `<button class="btn ghost wide rv-btn" data-act="practice-mistakes">🔁 ${t('Practice these again')}</button>` : ''}
    </div>`;
  }
  function renderResult() {
    const mm = Math.floor(R.secs / 60), ss = String(R.secs % 60).padStart(2, '0');
    const title = R.mode === 'lesson' || R.mode === 'replay' ? t('Lesson complete!') : t('Practice complete!');
    const msg = R.acc === 100 ? LANG.ui.perfect : R.acc >= 80 ? LANG.ui.good : LANG.ui.keepGoing;
    const nl = nextLesson();
    app.innerHTML = `<div class="screen result" style="${R.lesson ? grad(R.lesson.chapter) : '--g1:#DFEBFA;--g2:#5A88CF'}">
      <div class="result-body">
                ${mascot('wow', 'result-sun')}
        <h1>${title}</h1>
        <p class="result-msg">${esc(msg)}</p>
        <div class="result-stats">
          <div class="rs"><div class="rs-h">${t('XP')}</div><div class="rs-v">⚡ ${R.xp}</div></div>
          <div class="rs"><div class="rs-h">${t('Accuracy')}</div><div class="rs-v">🎯 ${R.acc}%</div></div>
          <div class="rs"><div class="rs-h">${t('Time')}</div><div class="rs-v">⏱ ${mm}:${ss}</div></div>
        </div>
        ${R.firstToday ? `<div class="streak-up"><span class="big-flame">🔥</span><div><b>${t(R.streak === 1 ? '1 day streak!' : '{n} day streak!', { n: R.streak })}</b><br><small>${R.streak === 1 ? t('Come back tomorrow to keep it going.') : t('Keep it up — see you tomorrow!')}</small></div></div>` : ''}
        ${R.goalReached ? `<div class="streak-up"><span class="big-flame">🎉</span><div><b>${t('Daily goal reached!')}</b><br><small>${esc(LANG.ui.goalThanks)}</small></div></div>` : ''}
        ${reviewHTML()}
        ${R.learned.length ? `<div class="learned"><div class="learned-h">${t('New words — tap to hear')}</div><div class="chips">${R.learned.map((i) => `<button class="chip" data-act="play" data-text="${esc(itemText(i))}" data-voice="f">${esc(i.target)}</button>`).join('')}</div></div>` : ''}
      </div>
      <footer class="footer result-foot">
        ${nl && R.mode === 'lesson' ? `<button class="btn primary wide" data-act="start" data-l="${nl.index}">${t('Next lesson')}</button><button class="btn ghost wide" data-act="home">${t('Back')}</button>` : `<button class="btn primary wide" data-act="home">${t('Continue')}</button>`}
      </footer>
    </div>`;
  }

  function confetti() {
    const cv = document.createElement('canvas');
    cv.className = 'confetti'; document.body.appendChild(cv);
    const dpr = window.devicePixelRatio || 1;
    const W = cv.width = window.innerWidth * dpr, H = cv.height = window.innerHeight * dpr;
    const g = cv.getContext('2d');
    const colors = ['#FFD36B', '#F4A99B', '#F2B8D4', '#A9C9F2', '#A8DDB8', '#C7BDF2'];
    const parts = Array.from({ length: 160 }, () => ({
      x: W / 2 + (Math.random() - 0.5) * W * 0.4, y: H * 0.3, vx: (Math.random() - 0.5) * 18 * dpr, vy: (-Math.random() * 17 - 6) * dpr,
      s: (Math.random() * 7 + 5) * dpr, r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3, c: pick(colors), round: Math.random() < 0.3
    }));
    const t0 = performance.now();
    (function frame(t) {
      g.clearRect(0, 0, W, H);
      parts.forEach((p) => {
        p.vy += 0.45 * dpr; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c;
        if (p.round) { g.beginPath(); g.arc(0, 0, p.s / 2.5, 0, 7); g.fill(); } else g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        g.restore();
      });
      if (t - t0 < 2800) requestAnimationFrame(frame); else cv.remove();
    })(t0);
  }

  // ---------- sheets ----------
  function sheet(html, style = '') {
    closeSheet();
    const el = document.createElement('div');
    el.className = 'sheet-backdrop';
    el.innerHTML = `<div class="sheet" role="dialog" style="${style}"><div class="grabber"></div>${html}</div>`;
    el.addEventListener('click', (e) => { if (e.target === el) closeSheet(); });
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add('open'));
    sheetOpen = true; queueSync();
  }
  function toast(msg) {
    document.querySelectorAll('.toast').forEach((t) => t.remove());
    const t = document.createElement('div');
    t.className = 'toast'; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.classList.add('out'), 2200);
    setTimeout(() => t.remove(), 2600);
  }
  function closeSheet() {
    sheetOpen = false; queueSync();
    document.querySelectorAll('.sheet-backdrop').forEach((el) => { el.classList.remove('open'); setTimeout(() => el.remove(), 240); });
  }
  function lessonSheet(l) {
    const done = isDone(l), cur = nextLesson() === l;
    const words = l.items.filter((i) => !i.isSentence);
    const sents = l.items.filter((i) => i.isSentence);
    const sv = savedFor(l);
    let btns;
    if (sv) btns = `<button class="btn primary wide" data-act="start" data-l="${l.index}">${t('Continue · {n}% done', { n: savedPct(sv) })}</button>
      <button class="btn ghost wide" data-act="restart" data-l="${l.index}">${t('Start over')}</button>`;
    else if (done) btns = `<button class="btn primary wide" data-act="start" data-l="${l.index}">${t('Practice again · +12 XP')}</button>`;
    else if (cur || levelOf(l.chapter) < myPlan().level) btns = `<button class="btn primary wide" data-act="start" data-l="${l.index}">${t('Start lesson · +20 XP')}</button>`;
    else btns = `<p class="fine center">${t('Lessons build on each other, but you can jump ahead if you already know some {lang}.', { lang: esc(LANG.name) })}</p>
      <button class="btn primary wide" data-act="start" data-l="${l.index}">${t('Jump ahead')}</button>`;
    sheet(`<div class="sheet-head"><div class="sheet-emoji">${l.chapter.emoji}</div><div><div class="eyebrow">${esc(l.chapter.title)} · ${t('Lesson {n}', { n: l.num })}</div><h3>${esc(l.title)}</h3></div></div>
      ${words.length ? `<div class="sheet-label">${t('Words · tap to hear')}</div><div class="chips">${words.map((w) => `<button class="chip" data-act="play" data-text="${esc(itemText(w))}" data-voice="f">${esc(w.target)}</button>`).join('')}</div>` : ''}
      ${sents.length ? `<div class="sheet-label">${t('Phrases')}</div><div class="chips">${sents.slice(0, 5).map((w) => `<button class="chip soft" data-act="play" data-text="${esc(itemText(w))}" data-voice="f">${esc(w.target)}</button>`).join('')}</div>` : ''}
      ${l.chat ? `<div class="sheet-chat">${avatar(l.chat.with, 'sm')}<span>${t('Ends with a conversation:')} <b>${esc(l.chat.title)}</b></span></div>` : ''}
      ${btns}`, grad(l.chapter));
  }
  function tipsSheet(title, tips, ch) {
    sheet(`<div class="sheet-head"><div class="sheet-emoji">${ch ? ch.emoji : '🗣️'}</div><div><div class="eyebrow">${t('Guide')}</div><h3>${esc(title)}</h3></div></div>
      <div class="tips">${tips.map((t) => `<div class="tip"><b>${esc(t.h)}</b><p>${esc(t.p)}</p></div>`).join('')}</div>
      <button class="btn primary wide" data-act="close-sheet">${t('Got it')}</button>`, ch ? grad(ch) : '--g1:#DFEBFA;--g2:#5A88CF');
  }
  function wordSheet(it) {
    const r = P.items[it.id];
    const say = itemText(it);
    sheet(`<div class="word-detail">
        <div class="big-tl">${esc(it.target)}</div><div class="big-en">${esc(it.en)}</div>
        ${hasAudio(say) ? `<div class="audio-row">${spk(say, 'f', 'big')}${slowBtn(say)}</div>` : ''}
        ${it.pair ? pairCard(it) : ''}
        ${it.alt ? `<div class="fine">${t('Also:')} ${it.alt.map(esc).join(', ')}</div>` : ''}
        ${it.note ? `<div class="note"><span>💡</span><span>${esc(it.note)}</span></div>` : ''}
        <div class="fine">${esc(it.lesson.chapter.title)} · ${esc(it.lesson.title)}${r ? ` · ${t('correct {n}×', { n: r.c })}` : ''}</div>
      </div>
      <button class="btn primary wide" data-act="close-sheet">${t('Close')}</button>`, grad(it.lesson.chapter));
    autoplay(say);
  }
  function confirmSheet(title, text, okLabel, okAct, danger) {
    sheet(`<div class="sheet-head"><div><h3>${esc(title)}</h3></div></div><p class="sheet-p">${esc(text)}</p>
      <button class="btn ${danger ? 'red' : 'primary'} wide" data-act="${okAct}">${esc(okLabel)}</button>
      <button class="btn ghost wide" data-act="close-sheet">${t('Cancel')}</button>`);
  }

  // ---------- backup & offline audio ----------
  const backupCode = () => btoa(unescape(encodeURIComponent(JSON.stringify(S))));
  function doBackup() {
    const code = backupCode();
    const done = () => sheet(`<div class="sheet-head"><div><h3>${t('Backup copied')}</h3></div></div><p class="sheet-p">${t('Your backup code is on the clipboard. Paste it somewhere safe (like Notes). To restore, use “Restore from backup”.')}</p><button class="btn primary wide" data-act="close-sheet">OK</button>`);
    const fallback = () => sheet(`<div class="sheet-head"><div><h3>${t('Your backup code')}</h3></div></div><p class="sheet-p">${t('Select all and copy it somewhere safe:')}</p><textarea class="typein code" readonly>${esc(code)}</textarea><button class="btn primary wide" data-act="close-sheet">${t('Done')}</button>`);
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, fallback); else fallback();
  }
  function restoreSheet() {
    sheet(`<div class="sheet-head"><div><h3>${t('Restore from backup')}</h3></div></div><p class="sheet-p">${t('Paste your backup code. This replaces the progress on this device.')}</p>
      <textarea id="restorein" class="typein code" placeholder="${t('Paste code here')}" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea><div id="restoreErr" class="err"></div>
      <button class="btn primary wide" data-act="do-restore">${t('Restore')}</button><button class="btn ghost wide" data-act="close-sheet">${t('Cancel')}</button>`);
  }
  function doRestore() {
    try {
      const data = JSON.parse(decodeURIComponent(escape(atob(document.getElementById('restorein').value.trim()))));
      if (data && data.v === 3) S = tidy(data);
      else if (data && data.v === 2) {   // a backup from an older version: it only holds Tagalog progress
        const old = fromV2(data);
        S.settings = old.settings; S.langs.tl = old.langs.tl;
      } else throw new Error('bad');
      openLang(); save(); closeSheet(); render();
    } catch (e) { document.getElementById('restoreErr').textContent = t('That code doesn’t look right. Make sure you pasted all of it.'); }
  }
  async function saveAudio(btn) {
    const ids = Array.from(new Set(Object.values(AIDX)));
    const q = ids.slice(); let n = 0;
    const label = btn.querySelector('span');
    btn.disabled = true;
    await Promise.all(Array.from({ length: 6 }, async () => {
      while (q.length) {
        const id = q.pop();
        try { await fetch(`${BASE}audio/${id}.mp3`); } catch (e) { /* offline */ }
        n++; if (n % 10 === 0) label.textContent = '📥 ' + t('Saving voice… {n}%', { n: Math.round((n / ids.length) * 100) });
      }
    }));
    P.audioSaved = true; save();
    label.textContent = '📥 ' + t('Voice saved for offline ✓'); btn.disabled = false;
  }

  // ---------- events ----------
  document.addEventListener('click', (e) => {
    unlockAudio();
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const act = el.dataset.act;
    switch (act) {
      case 'tab': tab = el.dataset.tab; view = 'home'; render(); document.getElementById('scroll')?.scrollTo(0, 0); break;
      case 'chapter': chapterIdx = +el.dataset.c; view = 'chapter'; render(); sfx.tap(); break;
      case 'back': view = 'home'; render(); break;
      case 'lesson': lessonSheet(LESSONS[+el.dataset.l]); sfx.tap(); break;
      case 'start': startSession('lesson', LESSONS[+el.dataset.l]); break;
      case 'restart': startSession('lesson', LESSONS[+el.dataset.l], true); break;
      case 'practice': startSession('practice'); break;
      case 'practice-mistakes': if (R) startSession('mistakes', R.wrong.filter((m) => m.item).map((m) => m.item)); break;
      case 'polite': startSession('polite'); break;
      case 'listen': startSession('listen'); break;
      case 'tips': { const ch = CHAPTERS[+el.dataset.c]; tipsSheet(`${ch.title} — ${ch.en}`, ch.tips, ch); break; }
      case 'guide': tipsSheet(C.guide.title, C.guide.tips); break;
      case 'close-sheet': closeSheet(); break;
      case 'play': e.stopPropagation(); play(el.dataset.text, el.dataset.voice || 'f', el.dataset.slow === '1'); break;
      case 'reveal': el.querySelector('small')?.classList.toggle('blur'); break;
      case 'quit':
        quitLesson();
        break;
      case 'confirm-quit': closeSheet(); L = null; view = lastView; render(); break;
      case 'opt': {
        if (!L || L.answered) return;
        L.sel = +el.dataset.i; sfx.tap();
        app.querySelectorAll('.opt').forEach((b, i) => b.classList.toggle('sel', i === L.sel));
        refreshCheck();
        const st = L.steps[L.idx];
        if (st.t === 'register') play(st.options[L.sel].target);
        if (st.t === 'gap') { const slot = document.getElementById('gapslot'); if (slot) { slot.textContent = st.options[L.sel]; slot.classList.add('filled'); } }
        break;
      }
      case 'tile': case 'untile': {
        if (!L || L.answered) return;
        const st = L.steps[L.idx];
        if (act === 'tile') L.built.push(+el.dataset.i); else L.built.splice(+el.dataset.p, 1);
        sfx.tap();
        document.getElementById('answer').innerHTML = buildAnswerHTML(st);
        const bank = document.getElementById('bank'); bank.classList.remove('fresh'); bank.innerHTML = buildBankHTML(st);
        refreshCheck();
        break;
      }
      case 'mt': if (L && !L.answered) tapMatch(el.dataset.side, +el.dataset.i); break;
      case 'choice': if (L) chooseChat(+el.dataset.i, el); break;
      case 'check': check(); break;
      case 'next': next(); break;
      case 'home': view = lastView; R = null; render(); break;
      case 'install': doInstall(); break;
      case 'dismiss-install': S.installDismissed = true; save(); rerender(); break;
      case 'pfilter': phraseFilter.all = el.dataset.all === '1'; rerender(); break;
      case 'word': wordSheet(ITEMS[el.dataset.id]); break;
      case 'goal': S.settings.goal = +el.dataset.g; save(); rerender(); break;
      case 'save-audio': saveAudio(el); break;
      case 'backup': doBackup(); break;
      case 'restore': restoreSheet(); break;
      case 'do-restore': doRestore(); break;
      case 'reset': confirmSheet(t('Reset {lang} progress?', { lang: LANG.name }), t('This deletes your {lang} streak, XP and learned words on this device. It can’t be undone (unless you have a backup code).', { lang: LANG.name }), t('Reset'), 'confirm-reset', true); break;
      case 'confirm-reset': S.langs[LANG.id] = langDefaults(); openLang(); save(); closeSheet(); tab = 'home'; openSetup('level'); break;
      case 'ui-lang':
        if (el.dataset.ui === T.ui) break;
        S.settings.ui = el.dataset.ui; save();
        try { sessionStorage.setItem('tara-setup', view === 'setup' ? setupStep : 'tab:' + tab); } catch (e) { /* blocked */ }
        reloadTo(location.pathname + (new URLSearchParams(location.search).get('lang') ? `?lang=${LANG.id}` : ''));
        break;
      case 'theme': S.settings.theme = el.dataset.t; save(); applyTheme(); rerender(); break;
      case 'languages': openSetup('language'); break;
      case 'edit-plan': openSetup('level'); break;
      case 'toggle-known': showKnown = !showKnown; rerender(); break;
      case 'setup-back': setupStep = SETUP_STEPS[Math.max(0, SETUP_STEPS.indexOf(setupStep) - 1)]; setupFrom = Math.min(setupFrom, SETUP_STEPS.indexOf(setupStep)); render(); break;
      case 'setup-close': if (P.plan) { view = 'home'; render(); } break;
      case 'pick-lang':
        if (el.dataset.id === LANG.id) { setupStep = 'level'; render(); }
        else { S.active = el.dataset.id; save(); try { sessionStorage.setItem('tara-picked', '1'); } catch (e) { /* blocked */ } reloadTo(location.pathname); }
        break;
      case 'pick-level':
        draft.level = +el.dataset.n; sfx.tap();
        app.querySelectorAll('[data-act=pick-level]').forEach((b) => { const on = b === el; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
        break;
      case 'setup-next': if (!hasLevel(draft.level)) draft.level = LEVELS.find((lv) => hasLevel(lv.n)).n; setupStep = 'focus'; render(); break;
      case 'pick-focus': {
        const id = el.dataset.id, i = draft.focus.indexOf(id);
        if (i < 0) draft.focus.push(id); else draft.focus.splice(i, 1);
        el.classList.toggle('on', i < 0); el.setAttribute('aria-pressed', i < 0); sfx.tap();
        document.getElementById('setupDone').textContent = doneLabel();
        break;
      }
      case 'setup-done':
        P.plan = fixPlan({ level: draft.level, focus: draft.focus });
        save(); view = 'home'; tab = 'home'; showKnown = false; render();
        document.getElementById('scroll')?.scrollTo(0, 0);
        sfx.win(); confetti(); toast(P.plan.focus.length ? t('Your plan is ready ✨') : t('All set ✨ Add goals any time in Me'));
        break;
    }
  });

  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el.dataset && el.dataset.set) { S.settings[el.dataset.set] = el.checked; save(); }
  });

  // Keyboard (handy on a Mac): 1–4 pick, Enter checks / continues.
  document.addEventListener('keydown', (e) => {
    if (view !== 'lesson' || !L || document.querySelector('.sheet-backdrop')) return;
    if (e.target && e.target.id === 'typein') return;
    const st = L.steps[L.idx];
    if (e.key === 'Enter') { e.preventDefault(); if (L.answered || st.t === 'intro') next(); else check(); }
    else if (['mc', 'listen', 'register', 'gap'].includes(st.t) && !L.answered && /^[1-4]$/.test(e.key) && +e.key <= st.options.length) {
      L.sel = +e.key - 1;
      app.querySelectorAll('.opt').forEach((b, i) => b.classList.toggle('sel', i === L.sel));
      if (st.t === 'gap') { const slot = document.getElementById('gapslot'); if (slot) { slot.textContent = st.options[L.sel]; slot.classList.add('filled'); } }
      refreshCheck();
    }
  });

  // ---------- start ----------
  document.body.insertAdjacentHTML('afterbegin', SVG_DEFS);
  document.title = t('Tara! Learn {lang}', { lang: LANG.name });
  // A new language goes straight to its level step when it was just picked, or when another language is set up already.
  let picked = false;
  try { picked = !!sessionStorage.getItem('tara-picked'); sessionStorage.removeItem('tara-picked'); } catch (e) { /* blocked */ }
  let reopen = null;   // switching between English and German reloads the app; go back to the same setup step or tab
  try { reopen = sessionStorage.getItem('tara-setup'); sessionStorage.removeItem('tara-setup'); } catch (e) { /* blocked */ }
  if (reopen && SETUP_STEPS.includes(reopen)) openSetup(reopen);
  else if (reopen && P.plan && /^tab:(home|practice|phrases|me)$/.test(reopen)) { tab = reopen.slice(4); render(); }
  else if (P.plan) render(); else openSetup(picked || Object.keys(S.langs).some((id) => S.langs[id].plan) ? 'level' : 'language');

  if ('serviceWorker' in navigator && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }

  // for tools/playtest.js
  window.__tara = { get state() { return S; }, get progress() { return P; }, get session() { return L; }, savedFor, ITEMS, LESSONS, CHAPTERS, C, LANG, missing: MISSING };
})();
