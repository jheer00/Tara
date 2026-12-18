/* Tara! — the shared course kit, used by every language.

   Loaded before a language's files, in the app and in the tools. It gives course authors the helpers
   w / s / say / you / chat (see languages/tl/course.js for how they are used), and holds the rules for
   naming voice recordings, which app.js and tools/build_audio.mjs must agree on.
   Nothing in here is specific to one language. */
(function (root) {
  const Tara = root.Tara || (root.Tara = {});
  const kit = {};

  // ---------- writing a course ----------
  // `target` is the text in the language being learned, `en` its English meaning.
  kit.w = (target, en, x = {}) => ({ target, en, ...x });
  kit.s = (target, en, x = {}) => ({ target, en, s: true, ...x });
  kit.say = (who, target, en) => ({ who, target, en });
  kit.you = (target, en, ...wrong) => ({ me: true, target, en, wrong: wrong.map(([t, e, why]) => ({ target: t, en: e, why })) });
  kit.chat = (partner, title, lines) => ({ with: partner, title, lines });

  // ---------- comparing text ----------
  // Ignores case, accents and punctuation; works for every alphabet. Used for checking answers and for item ids.
  kit.norm = (s) => String(s).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[-–—]/g, ' ').replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim();
  // Progress is stored under this id, so changing an item's text starts that item afresh.
  kit.itemId = (item) => kit.norm(item.target).replace(/ /g, '-');

  // ---------- voice recordings ----------
  // Text in brackets is a hint for the learner and is never spoken.
  kit.clean = (t) => String(t).replace(/\s*\([^)]*\)/g, '').trim();
  // Voices are 'f' and 'm'. You ("me") get the other voice from the person you're talking to.
  kit.voiceOf = (cast, who, partner) => (who === 'me'
    ? (cast[partner] && cast[partner].voice === 'f' ? 'm' : 'f')
    : (cast[who] ? cast[who].voice : 'f'));
  kit.audioKey = (voice, text, slow) => (slow ? 's|' : '') + voice + '|' + kit.clean(text);

  // Everything in a course that should have a voice recording.
  kit.audioJobs = (course, language) => {
    const jobs = new Map();
    const add = (voice, text, slow) => {
      const key = kit.audioKey(voice, text, slow);
      if (!jobs.has(key)) jobs.set(key, { key, voice, text: kit.clean(text), slow: !!slow });
    };
    course.stages.forEach((sg) => sg.chapters.forEach((ch) => ch.lessons.forEach((l) => {
      l.items.forEach((it) => {
        [it.say || it.target, it.polite, it.casual].filter(Boolean).forEach((t) => { add('f', t, false); add('f', t, true); });
      });
      if (l.chat) l.chat.lines.forEach((ln) => add(kit.voiceOf(course.cast, ln.me ? 'me' : ln.who, l.chat.with), ln.say || ln.target, false));
    })));
    // the greeting on the home screen
    ((language && language.ui && language.ui.greetings) || []).forEach((g) => add('f', g.text, false));
    return Array.from(jobs.values());
  };

  Tara.kit = kit;
})(typeof window !== 'undefined' ? window : globalThis);
