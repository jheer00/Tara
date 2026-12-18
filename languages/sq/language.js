/* Albanian — language settings.
   Everything about Albanian that is not lesson content: voices, the ti & ju rules, and the little phrases
   the app uses around the lessons. The lessons themselves are in course.js. See README → "Adding a language".
   Tara! teaches standard Albanian. */
(window.Tara = window.Tara || {}).language = {
  id: 'sq',
  name: 'Albanian',
  locale: 'sq-AL',

  // Voice recordings, made ahead of time by tools/build_audio.mjs (the app only plays the files).
  tts: {
    provider: 'edge-tts',
    voices: { f: 'sq-AL-AnilaNeural', m: 'sq-AL-IlirNeural' },
    slowRate: '-35%',
    credit: 'Microsoft Albanian neural voices (Anila & Ilir)',
    short: 'real Albanian voices'
  },

  // Formal vs. casual "you" (ti & ju). Items with `polite` / `casual` versions get the
  // "Who are you talking to?" and "Make it formal" exercises.
  register: {
    name: 'Ti & ju',
    emoji: '🎩',
    formalPeople: ['shefi', 'besa', 'dritan', 'ilir'],  // from the cast in course.js
    casualPeople: ['gjyshja', 'gjyshi', 'tezja', 'arben', 'elira', 'genti', 'dren'],
    formalShare: 0.5,
    casualLabel: '😊 Ti (casual)',
    politeLabel: '🎩 Ju (formal)',
    politeBadge: '🎩 Use ju',
    casualBadge: '😊 Ti is fine',
    tag: '🎩 Ti or ju',
    drillTitle: 'Ti or ju?',
    drillSub: (n) => `${n} phrases · who gets ju?`,
    buildTitle: 'Make it formal 🎩',
    buildHint: 'use ju',
    buildDone: 'Nicely formal! 🎩',
    // The explanation after "Who are you talking to?". name and role arrive already HTML-escaped.
    why: (answer, name, role) => (answer === 'polite'
      ? `${name} is ${role} — use <b>ju</b> (verbs often end in <b>-ni</b>): polite with strangers, in shops and at work.`
      : `${name} is ${role} — <b>ti</b> is natural with family and friends.`)
  },

  // Short phrases around the lessons: a little Albanian, with the English.
  ui: {
    praise: [['Bravo!', 'Well done!'], ['Shumë mirë!', 'Very good!'], ['E saktë!', 'Correct!'], ['Shkëlqyeshëm!', 'Excellent!'], ['Të lumtë!', 'Nice one!']],
    oops: [['Pothuajse!', 'Almost!'], ["S'ka gjë!", "It's nothing!"], ['Provo prapë!', 'Try again!']],
    // Home-screen greeting, used until the given hour. These get voice recordings too.
    greetings: [
      { until: 11, text: 'Mirëmëngjes', en: 'Good morning' },
      { until: 18, text: 'Mirëdita', en: 'Good afternoon' },
      { until: 24, text: 'Mirëmbrëma', en: 'Good evening' }
    ],
    perfect: 'Përsosur! A perfect run.',
    good: "Të lumtë! You're doing great.",
    keepGoing: 'Vazhdo kështu! Keep going — practice makes it stick.',
    goalThanks: 'Faleminderit for showing up today.'
  },

  // Extra guides on the Practice tab, each opening a chapter's tips.
  guides: [
    { chapter: 'greet', emoji: '🎩', title: 'Ti or ju?', sub: 'Who gets the polite form' },
    { chapter: 'talk', emoji: '🕰️', title: 'The past tense', sub: 'shkova, bëra, isha' }
  ]
};
