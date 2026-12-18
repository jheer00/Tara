# Tara! — Learn Tagalog

A web app for learning everyday, spoken Tagalog (English → Tagalog), with real Filipino voices, po & opo practice and short conversations with family and locals. It works offline and can be added to the iPhone Home Screen, where it opens full screen like a normal app.

The app is built so more languages can be added later (Serbian and Albanian are planned). The learning engine knows nothing about any one language; each language is a folder of settings, lessons and voice recordings.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page |
| `boot.js` | Start-up: picks the language and loads its files, then the app |
| `app.js` | The engine and screens: lessons, exercises, conversations, streaks, review, progress, audio playback |
| `styles.css` | The look |
| `languages/registry.js` | The list of languages |
| `languages/kit.js` | Shared helpers for writing courses, and the rules for ids and voice file names |
| `languages/tl/language.js` | Tagalog settings: voices, po & opo rules, greetings and other little phrases |
| `languages/tl/course.js` | **All the Tagalog lessons**: stages, chapters, lessons, words, conversations, tips |
| `languages/tl/audio/` | Tagalog voice recordings (`*.mp3`) and `index.js`, which maps each phrase to its file |
| `tools/build_audio.mjs` | Makes the voice recordings for a language |
| `tools/check_course.mjs` | Checks a language before publishing |
| `tools/playtest.js` | Plays every lesson automatically in the browser, for testing |
| `sw.js` | Offline support |
| `manifest.webmanifest`, `icons/` | Home Screen name and icon |

## Run it on the Mac

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765. Offline support is switched off on `localhost`; open http://tara.localhost:8765 to test it.

## Course structure

`course.js` → `stages` (4) → `chapters` (17) → `lessons` (40). Each chapter has an `id`, a title, emoji, two colours (`c`), a goal, tips and its lessons.

Lesson items (the helpers come from `languages/kit.js`):

- `w('Salamat', 'Thank you')` adds a word or short phrase.
- `s('Kain na tayo!', "Let's eat!")` adds a sentence (used in word-tile exercises).
- Extras: `polite` / `casual` (the other version, for formal-vs-casual practice), `alt` (other accepted spellings), `enAlt` (other accepted English), `note` (a tip), `say` (different text for the voice).
- `chat('lola', 'Title', [say('lola', text, en), you(text, en, [wrongText, wrongEn, why]), ...])` adds a conversation at the end of a lesson. The cast (`C.cast`) lists who you can talk to.

Progress for a word is stored under an id made from its text (`kit.itemId`), so editing the text of a word starts that word afresh.

## Voices

Tagalog uses Microsoft's Filipino neural voices (Blessica and Angelo) through the free `edge-tts` tool. Voices are set in `language.js` → `tts`. After changing any Tagalog text, regenerate them:

```bash
python3 -m venv tools/.venv && tools/.venv/bin/pip install edge-tts
```

```bash
node tools/build_audio.mjs tl
```

It only records new phrases and removes recordings that are no longer used. Add `--dry` to see what it would do without changing anything.

If the voice says a word wrong, add a respelling to `tts.respell` in `language.js` (for example `Oo` is recorded as "Oh-oh" so it sounds like "OH-oh"). Only the recording changes; the app still shows the normal spelling. Then run the build again.

## Adding a language

Use Tagalog as the example to copy. For a language with the id `sr` (Serbian):

1. **Content** — create `languages/sr/course.js`. Copy the top of `languages/tl/course.js` (it takes the helpers from `Tara.kit`), then write the cast, the pronunciation guide (`C.guide`) and the stages. End with `window.Tara.course = C;`.
2. **Language settings** — create `languages/sr/language.js` from the Tagalog one:
   - `id`, `name` (used in "Say this in Serbian") and `locale` (`sr-RS`)
   - `tts`: the provider, the two voices (`f` and `m`), the slow speed, the voice credit, and `respell` for words the voice gets wrong
   - `register`: formal vs. casual speech. Serbian *ti / Vi* and Albanian *ti / ju* fit the same exercises as Tagalog po & opo: give items a `polite` or `casual` version and list who expects formal speech. Leave `register` out if the course doesn't use it.
   - `ui`: praise and "oops" words, the time-of-day greetings, the result messages
   - `guides`: extra guides on the Practice tab, each pointing at a chapter's tips
3. **Register it** — add `{ id: 'sr', name: 'Serbian', native: 'Srpski', flag: '🇷🇸', status: 'hidden' }` to `languages/registry.js`. While it is `hidden`, it only opens with `?lang=sr` in the address, so you can test it before anyone sees it.
4. **Audio** — run `node tools/build_audio.mjs sr --dry` to check the voices exist, then `node tools/build_audio.mjs sr`. Listen to the recordings, add respellings where needed, and run it again.
5. **Check** — run `node tools/check_course.mjs sr` until it reports no errors, and play the lessons with `tools/playtest.js` (instructions at the top of that file). Have a native speaker check the content.
6. **Publish** — set the status to `available`, bump `CACHE` in `sw.js` and push.

Progress needs no setup: each language gets its own record the first time it is opened, and never touches another language's progress.

Text is compared ignoring case, accents and punctuation, in any alphabet. Serbian is planned in the Latin alphabet, so *čaša* typed as *casa* still counts as right.

Still to come (not built yet): the language picker (it appears once a second language is available), speaking practice and picture exercises.

## Publishing changes

Push to GitHub and the site updates within a minute. The app loads the newest version whenever it's opened with internet, so the Home Screen icon never needs to be re-added. Bump `CACHE` in `sw.js` with each release so old saved files are cleaned up.

Before publishing, run `node tools/check_course.mjs tl` and a full play-through with `tools/playtest.js`.

## Progress

Progress is stored on the device (localStorage, key `tara-v3`): app settings (daily goal, sound) are shared, and each language has its own XP, streak, lessons, word strength, review schedule and unfinished lesson. The daily goal counts XP from all languages. Progress from older versions (`tara-v2`) is copied over automatically on first start, and the old record is kept as a fallback.

Safari and the Home Screen app keep **separate** progress, so install it first. Use **Me → Copy backup code** to move progress to another device; backup codes from older versions still work.

On iPhone, audio can go silent after you leave the app and come back. The app handles this by starting fresh audio on the next tap, so it never needs to reload.
