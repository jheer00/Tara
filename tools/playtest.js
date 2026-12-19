/* Automatic play-through for testing Tara in a browser.
   Load it on the running app (for example from the browser console):

     const s = document.createElement('script'); s.src = 'tools/playtest.js'; document.body.appendChild(s);

   Then:
     await taraTest.playAll({ fast: true })            plays every lesson of the current language, quitting and resuming once in each
     await taraTest.playLesson(3, { stopAfter: 8 })    plays lesson 3 and quits after 8 steps (the lesson stays saved)
     await taraTest.playPractice()                     plays the three practice modes

   Each returns a report; `issues` is empty when everything worked. `fast: true` mutes the voice and skips waiting
   so a full run takes about a minute. Nothing here is used by the app itself. */
(function () {
  const T = () => window.__tara;
  const sleep = (ms) => new Promise((r) => (window.__taraRealTimeout || setTimeout)(r, ms));
  const click = (el) => el && el.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  const norm = (s) => String(s).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[-–—]/g, ' ')
    .replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim();
  const text = (it) => (it.target !== undefined ? it.target : it.tl);            // works before and after the field rename
  const toTarget = (st) => st.dir === 'toTarget' || st.dir === 'en2tl';
  const errors = [];
  window.addEventListener('error', (e) => errors.push(String(e.message)));
  window.addEventListener('unhandledrejection', (e) => errors.push('promise: ' + String(e.reason)));

  function act(name, data = {}) {
    const b = document.createElement('button');
    b.dataset.act = name; Object.assign(b.dataset, data);
    document.body.appendChild(b); click(b); b.remove();
  }

  // Answers the current step (or presses Continue). wrong: answer this step wrongly on purpose.
  async function solveStep(wrong) {
    const L = T().session; if (!L) return 'no-session';
    const st = L.steps[L.idx];
    if (L.answered) { click(document.querySelector('[data-act=next]')); return 'next'; }
    switch (st.t) {
      case 'intro': click(document.querySelector('[data-act=next]')); return 'intro';
      case 'mc': case 'listen': case 'register': {
        let i = st.t === 'register' ? st.options.findIndex((o) => o.kind === st.answer) : st.options.indexOf(st.item);
        if (wrong) i = (i + 1) % st.options.length;
        click(document.querySelectorAll('.opt')[i]); click(document.getElementById('checkBtn'));
        return st.t;
      }
      case 'gap': {
        let i = st.options.indexOf(st.answer);
        if (wrong) i = (i + 1) % st.options.length;
        click(document.querySelectorAll('.opt')[i]); click(document.getElementById('checkBtn'));
        if (!wrong && document.querySelector('.fb.bad')) return 'ERROR correct gap marked wrong: ' + text(st.item);
        return 'gap';
      }
      case 'build': case 'pbuild': {
        const target = st.t === 'pbuild' ? st.item.pair.polite : (toTarget(st) ? text(st.item) : st.item.en);
        const words = target.replace(/\s*\([^)]*\)/g, '').split(/\s+/).map(norm).filter(Boolean);
        const used = new Set();
        for (const w of wrong ? words.slice().reverse() : words) {
          const i = st.tiles.findIndex((t, k) => !used.has(k) && norm(t) === w);
          if (i < 0) return 'ERROR tile missing: ' + w;
          used.add(i); click(document.querySelector(`.tile[data-act=tile][data-i="${i}"]`));
        }
        click(document.getElementById('checkBtn'));
        if (!wrong && document.querySelector('.fb.bad')) return 'ERROR correct tiles marked wrong: ' + target;
        return st.t;
      }
      case 'type': {
        const el = document.getElementById('typein');
        el.value = wrong ? 'xyz' : text(st.item); el.dispatchEvent(new Event('input'));
        click(document.getElementById('checkBtn'));
        if (!wrong && document.querySelector('.fb.bad')) return 'ERROR correct typing marked wrong: ' + text(st.item);
        return 'type';
      }
      case 'match': {
        for (const it of st.items) {
          click(document.querySelector(`.mt[data-side=l][data-i="${st.left.indexOf(it)}"]`));
          click(document.querySelector(`.mt[data-side=r][data-i="${st.right.indexOf(it)}"]`));
        }
        await sleep(320); return 'match';
      }
      case 'chat': {
        for (let n = 0; n < 900; n++) {
          if (L.answered) return 'chat';
          const cs = L.chat;
          if (cs && cs.options) click(document.querySelectorAll('.choice')[cs.options.findIndex((o) => o.ok)]);
          await sleep(100);
        }
        return 'ERROR conversation did not finish';
      }
    }
    return 'ERROR unknown step type ' + st.t;
  }

  // Mute the voice and shorten waits, for quick runs.
  function fastMode(on) {
    if (on && !window.__taraRealTimeout) {
      window.__taraRealTimeout = window.setTimeout; window.__taraRealFetch = window.fetch;
      window.setTimeout = (f, ms, ...a) => window.__taraRealTimeout(f, Math.min(ms || 0, 20), ...a);
      window.fetch = (u, ...a) => (/\.mp3/.test(String(u)) ? Promise.reject(new Error('muted')) : window.__taraRealFetch(u, ...a));
    } else if (!on && window.__taraRealTimeout) {
      window.setTimeout = window.__taraRealTimeout; window.fetch = window.__taraRealFetch;
      delete window.__taraRealTimeout; delete window.__taraRealFetch;
    }
  }

  async function playLesson(i, { stopAfter = Infinity, wrongAt = [] } = {}) {
    const issues = [];
    if (T().session) click(document.querySelector('[data-act=quit]'));
    act('start', { l: i });
    let n = 0;
    while (T().session && n < 400) {
      if (n >= stopAfter && !T().session.answered) { click(document.querySelector('[data-act=quit]')); break; }
      const r = await solveStep(wrongAt.includes(n));
      n++;
      if (String(r).startsWith('ERROR')) { issues.push(`lesson ${i}: ${r}`); break; }
      await sleep(2);
    }
    if (T().session && stopAfter === Infinity) issues.push(`lesson ${i}: did not finish`);
    return { steps: n, issues };
  }

  async function playAll({ fast = true, resume = true } = {}) {
    fastMode(fast);
    const issues = [], lessons = T().LESSONS; let steps = 0;
    try {
      for (let i = 0; i < lessons.length; i++) {
        if (resume) {
          const k = 3 + Math.floor(Math.random() * 12);
          const a = await playLesson(i, { stopAfter: k });
          steps += a.steps; issues.push(...a.issues);
          const sv = T().savedFor ? T().savedFor(lessons[i]) : null;
          act('start', { l: i });
          const L = T().session;
          if (sv && (!L || L.idx !== sv.idx)) issues.push(`lesson ${i}: did not resume at step ${sv.idx + 1}`);
          click(document.querySelector('[data-act=quit]'));
        }
        const b = await playLesson(i);
        steps += b.steps; issues.push(...b.issues);
      }
    } finally { fastMode(false); }
    return { lessons: lessons.length, steps, issues, errors: errors.slice() };
  }

  async function playPractice({ fast = true } = {}) {
    fastMode(fast);
    const out = {}, issues = [];
    try {
      for (const mode of ['practice', 'polite', 'listen']) {
        act(mode);
        let n = 0;
        while (T().session && n++ < 200) {
          const r = await solveStep(); if (String(r).startsWith('ERROR')) { issues.push(`${mode}: ${r}`); break; }
          await sleep(2);
        }
        out[mode] = { steps: n, finished: !!document.querySelector('.result') };
        click(document.querySelector('[data-act=home]'));
      }
    } finally { fastMode(false); }
    return { modes: out, issues, errors: errors.slice() };
  }

  window.taraTest = { solveStep, playLesson, playAll, playPractice, fastMode, act, errors };
})();
