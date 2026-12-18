/* Serbian — language settings.
   Everything about Serbian that is not lesson content: voices, the ti & Vi rules, and the little phrases
   the app uses around the lessons. The lessons themselves are in course.js. See README → "Adding a language".
   Tara! teaches Serbian in the Latin alphabet (latinica). */
(function () {
  // The voice reads Cyrillic most reliably, so recordings are made from a Cyrillic copy of the text.
  // Latin and Cyrillic Serbian match letter for letter (lj, nj and dž are single letters).
  const CYR = {
    a: 'а', b: 'б', c: 'ц', č: 'ч', ć: 'ћ', d: 'д', dž: 'џ', đ: 'ђ', e: 'е', f: 'ф', g: 'г', h: 'х', i: 'и', j: 'ј',
    k: 'к', l: 'л', lj: 'љ', m: 'м', n: 'н', nj: 'њ', o: 'о', p: 'п', r: 'р', s: 'с', š: 'ш', t: 'т', u: 'у',
    v: 'в', z: 'з', ž: 'ж'
  };
  const toCyrillic = (t) => String(t).replace(/d[žŽ]|D[žŽ]|[lLnN][jJ]|[a-zA-ZčćđšžČĆĐŠŽ]/g, (m) => {
    const c = CYR[m.toLowerCase()];
    if (!c) return m;
    return m[0] === m[0].toUpperCase() && m[0] !== m[0].toLowerCase() ? c.toUpperCase() : c;
  });

  (window.Tara = window.Tara || {}).language = {
    id: 'sr',
    name: 'Serbian',
    locale: 'sr-RS',

    // Voice recordings, made ahead of time by tools/build_audio.mjs (the app only plays the files).
    tts: {
      provider: 'edge-tts',
      voices: { f: 'sr-RS-SophieNeural', m: 'sr-RS-NicholasNeural' },
      slowRate: '-35%',
      credit: 'Microsoft Serbian neural voices (Sophie & Nicholas)',
      short: 'real Serbian voices',
      // Only the recording changes, never the text shown.
      respell: toCyrillic
    },

    // Formal vs. casual "you" (ti & Vi). Items with `polite` / `casual` versions get the
    // "Who are you talking to?" and "Make it formal" exercises.
    register: {
      name: 'Ti & Vi',
      emoji: '🎩',
      formalPeople: ['vesna', 'konobar', 'dragana'],   // from the cast in course.js
      casualPeople: ['baka', 'deda', 'marko', 'jelena'],
      formalShare: 0.5,
      casualLabel: '😊 Ti (casual)',
      politeLabel: '🎩 Vi (formal)',
      politeBadge: '🎩 Use Vi',
      casualBadge: '😊 Ti is fine',
      tag: '🎩 Ti or Vi',
      drillTitle: 'Ti or Vi?',
      drillSub: (n) => `${n} phrases · who gets Vi?`,
      buildTitle: 'Make it formal 🎩',
      buildHint: 'use Vi',
      buildDone: 'Nicely formal! 🎩',
      // The explanation after "Who are you talking to?". name and role arrive already HTML-escaped.
      why: (answer, name, role) => (answer === 'polite'
        ? `${name} is ${role} — use <b>Vi</b>, the polite form for strangers, people you don't know well, and at work.`
        : `${name} is ${role} — <b>ti</b> is natural. Family and friends say ti, even to grandparents.`)
    },

    // Short phrases around the lessons: a little Serbian, with the English.
    ui: {
      praise: [['Bravo!', 'Well done!'], ['Odlično!', 'Excellent!'], ['Tačno!', 'Correct!'], ['Super!', 'Great!'], ['Svaka čast!', 'Hats off!']],
      oops: [['Skoro!', 'Almost!'], ['Nema veze!', 'Never mind!'], ['Polako!', 'Easy does it!']],
      // Home-screen greeting, used until the given hour. These get voice recordings too.
      greetings: [
        { until: 10, text: 'Dobro jutro', en: 'Good morning' },
        { until: 18, text: 'Dobar dan', en: 'Good day' },
        { until: 24, text: 'Dobro veče', en: 'Good evening' }
      ],
      perfect: 'Savršeno! A perfect run.',
      good: "Odlično! You're doing great.",
      keepGoing: 'Samo napred! Keep going — practice makes it stick.',
      goalThanks: 'Hvala for showing up today.'
    },

    // Extra guides on the Practice tab, each opening a chapter's tips.
    guides: [
      { chapter: 'greet', emoji: '🎩', title: 'Ti or Vi?', sub: 'Who gets the polite form' }
    ]
  };
})();
