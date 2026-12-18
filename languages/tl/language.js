/* Tagalog — language settings.
   Everything about Tagalog that is not lesson content: voices, the po & opo rules, and the little phrases
   the app uses around the lessons. The lessons themselves are in course.js. See README → "Adding a language". */
(window.Tara = window.Tara || {}).language = {
  id: 'tl',
  name: 'Tagalog',          // shown in "Say this in Tagalog", "Search English or Tagalog", …
  locale: 'fil-PH',

  // Voice recordings, made ahead of time by tools/build_audio.mjs (the app only plays the files).
  tts: {
    provider: 'edge-tts',
    voices: { f: 'fil-PH-BlessicaNeural', m: 'fil-PH-AngeloNeural' },
    slowRate: '-35%',
    credit: 'Microsoft Filipino neural voices (Blessica & Angelo)',
    short: 'real Filipino voices',
    // Spellings that help the voice say a word correctly. Only the recording changes, never the text shown.
    //   Oo  → the voice says a single short "o"; "Oh-oh" gives the real "OH-oh" with the little stop in between.
    //   Ate → on its own it is read like English "ate"; "A-te" gives "AH-teh". (In "Ate Liza" it is already fine.)
    respell: (t) => String(t)
      .replace(/\b([Oo])o\b/g, (m, o) => (o === 'O' ? 'Oh-oh' : 'oh-oh'))
      .replace(/^Ate([.!?]*)$/, 'A-te$1')
  },

  // Formal vs. casual speech (here: po & opo). Items with `polite` / `casual` versions get the
  // "Who are you talking to?" and "Make it respectful" exercises. Leave this out for a language without it.
  register: {
    name: 'Po & opo',
    emoji: '🙏',
    formalPeople: ['lola', 'lolo', 'tita', 'tito'],   // from the cast in course.js
    casualPeople: ['migs', 'bea'],
    formalShare: 0.72,                                 // how often the exercise picks someone formal
    casualLabel: '😎 Casual',
    politeLabel: '🙏 With elders',
    politeBadge: '🙏 Elder — use po',
    casualBadge: '😎 Casual is fine',
    tag: '🙏 Po practice',
    drillTitle: 'Po & opo drill',
    drillSub: (n) => `${n} phrases · who gets po?`,
    buildTitle: 'Make it respectful 🙏',
    buildHint: 'use po',
    buildDone: 'Po in the right place! 🙏',
    // The explanation after "Who are you talking to?". name and role arrive already HTML-escaped.
    why: (answer, name, role, polite) => (answer === 'polite'
      ? `${name} is ${role} — use <b>po</b>${/kayo|ninyo|inyo/.test(polite) ? ' and <b>kayo / ninyo</b>' : ''}.`
      : `${name} is ${role} — casual is natural. Po would sound too formal.`)
  },

  // Short phrases around the lessons: a little Tagalog, with the English.
  ui: {
    praise: [['Magaling!', 'Great job!'], ['Galing!', 'Nice!'], ['Tama!', 'Correct!'], ['Ayos!', 'Awesome!'], ['Husay!', 'Well done!'], ['Astig!', 'Cool!']],
    oops: [['Muntik na!', 'Almost!'], ['Okay lang!', "It's okay!"], ['Sayang!', 'Too bad!']],
    // Home-screen greeting, used until the given hour. These get voice recordings too.
    greetings: [
      { until: 11, text: 'Magandang umaga', en: 'Good morning' },
      { until: 13, text: 'Magandang tanghali', en: 'Good noon' },
      { until: 18, text: 'Magandang hapon', en: 'Good afternoon' },
      { until: 24, text: 'Magandang gabi', en: 'Good evening' }
    ],
    perfect: 'Perpekto! A perfect run.',
    good: "Ang galing mo! You're doing great.",
    keepGoing: "Kaya mo 'yan! You've got this — practice makes it stick.",
    goalThanks: 'Salamat for showing up today.'
  },

  // Extra guides on the Practice tab, each opening a chapter's tips.
  guides: [
    { chapter: 'respect', emoji: '🙏', title: 'Po & opo explained', sub: 'Who gets po, and where it goes' },
    { chapter: 'little', emoji: '✨', title: 'The little words', sub: 'na, pa, lang, naman, ba' }
  ]
};
