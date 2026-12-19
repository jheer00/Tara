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

  // ---------- levels and learning goals ----------
  // The same in every language. A learner's plan stores the level number (1–4) and goal ids, never the text.
  // Each chapter in a course says its `level` and the goals it serves (`focus`). A level with no chapters
  // shows as "coming soon" for that language.
  kit.LEVELS = [
    { n: 1, title: "I'm completely new", sub: "I don't know the language yet." },
    { n: 2, title: 'I know a few basics', sub: 'I know some words and simple phrases.' },
    { n: 3, title: 'I can have simple conversations', sub: 'I can talk about familiar topics, but I still struggle.' },
    { n: 4, title: 'I can hold a conversation', sub: 'I can communicate in most everyday situations.' }
  ];
  // Topic goals put the chapters tagged with them first. `how` goals change how learning works instead,
  // so they apply to every course without tags.
  kit.FOCUSES = [
    { id: 'family', emoji: '❤️', title: 'Family & relationships', sub: 'Connect with family, relatives, partners and friends.' },
    { id: 'everyday', emoji: '💬', title: 'Everyday life', sub: 'Chat, make friends, run errands and handle daily situations.' },
    { id: 'travel', emoji: '✈️', title: 'Travel & holidays', sub: 'Get around, ask questions, book places and communicate abroad.' },
    { id: 'food', emoji: '🍽️', title: 'Food & culture', sub: 'Order food, understand traditions and enjoy social gatherings.' },
    { id: 'work', emoji: '💼', title: 'Work & career', sub: 'Communicate with colleagues, customers and professional contacts.' },
    { id: 'skills', emoji: '📚', title: 'Improve my language skills', sub: 'Build vocabulary, grammar and confidence across different situations.', how: true },
    { id: 'refresh', emoji: '🔄', title: 'Refresh what I already know', sub: 'Revisit forgotten words, phrases and grammar.', how: true }
  ];
  // Goal ids used by earlier versions of Tara, and what they became ('listening' was dropped).
  kit.OLD_FOCUS = { local: 'everyday' };

  // ---------- learning from German ----------
  // The courses are written in English. languages/de.js (the app's own words) and languages/<id>/de.js (a
  // course's meanings, tips and conversations) give the German for each English text, keyed by the English.
  // A value can be a list: the first entry is shown, the others are also accepted when you build the sentence.
  // `language` holds German versions of the language settings that are functions (register.why, drillSub).
  kit.de = {};
  kit.deLanguage = {};
  kit.addGerman = (texts, language) => {
    Object.assign(kit.de, texts);
    if (language) for (const k in language) kit.deLanguage[k] = Object.assign(kit.deLanguage[k] || {}, language[k]);
  };

  // ---------- comparing text ----------
  // Ignores case, accents and punctuation; works for every alphabet. Used for checking answers and for item ids.
  kit.norm = (s) => String(s).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/đ/g, 'd').replace(/[-–—]/g, ' ').replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim();   // đ has no accent to strip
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
