# Tara! — Learn Tagalog, Serbian and Albanian

A web app for learning everyday, spoken languages from English or German, with real voices, formal-vs-casual practice (Tagalog po & opo, Serbian ti & Vi, Albanian ti & ju) and short conversations with family and locals. It works offline and can be added to the Home Screen on iPhone and Android, where it opens full screen like a normal app.

| Language | Levels | Course |
| --- | --- | --- |
| Tagalog | 1–2 | 18 chapters, 42 lessons |
| Serbian (Latin alphabet) | 1 | 5 chapters, 9 lessons — the very basics |
| Albanian (standard) | 1–3 | 12 chapters, 21 lessons — from zero to simple conversations |

The learning engine knows nothing about any one language; each language is a folder of settings, lessons and voice recordings. Every phrase has been run past a translation model (see *Checking translations*); the Serbian and Albanian lessons have not yet been checked by a native speaker.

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
| `languages/tl/de.js` | The German for every English text of the Tagalog course |
| `languages/sr/`, `languages/sq/` | The same parts for Serbian and Albanian |
| `languages/de.js` | The app's own texts (buttons, menus, messages) in German |
| `tools/build_audio.mjs` | Makes the voice recordings for a language |
| `tools/check_course.mjs` | Checks a language before publishing |
| `tools/check_translations.py`, `tools/export_phrases.mjs` | Second opinion on every phrase from a translation model |
| `tools/translation-checks/` | The latest translation reports (`<id>.md`), with the review notes (`<id>-review.md`) |
| `tools/playtest.js` | Plays every lesson automatically in the browser, for testing |
| `sw.js` | Offline support |
| `manifest.webmanifest`, `icons/` | Home Screen name and icon |

## Run it on the Mac

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765. Offline support is switched off on `localhost`; open http://tara.localhost:8765 to test it.

## Course structure

`course.js` → `stages` → `chapters` → `lessons`. Each chapter has an `id`, a title, emoji, two colours (`c`), a `level`, `focus` areas, a goal, tips and its lessons. Stages only group chapters for authors; the app shows each learner's own plan.

## Level, learning goals and the plan

When someone starts a language they choose it, then where they are starting, then any number of learning goals (none is fine too). **Me → Level & learning goals** changes them later. Both lists live in `languages/kit.js` and are the same for every language.

The choice is saved per language as `plan: { level, focus }` in that language's progress: the level is a number (1–4) and the goals are ids, never the displayed text, so wording can change freely.

| Level | Shown as |
| --- | --- |
| 1 | I'm completely new |
| 2 | I know a few basics |
| 3 | I can have simple conversations |
| 4 | I can hold a conversation |

Chapters below the chosen level move under "Show what you probably know" — still open, never hidden or marked done. A level with no chapters in a course shows as "coming soon".

| Goal id | Shown as | What it changes |
| --- | --- | --- |
| `family` | ❤️ Family & relationships | Chapters tagged with it come first within each level |
| `everyday` | 💬 Everyday life | 〃 |
| `travel` | ✈️ Travel & holidays | 〃 |
| `food` | 🍽️ Food & culture | 〃 |
| `work` | 💼 Work & career | 〃 (Tagalog and Albanian have a work chapter; Serbian shows "lessons coming soon") |
| `skills` | 📚 Improve my language skills | More typing and sentence building in lessons and reviews; every sentence is built both ways |
| `refresh` | 🔄 Refresh what I already know | New lessons skip the new-word cards; when 5+ words are due, the home screen offers a review before the next lesson |

A course tags each chapter with the topic goals it serves (`focus`). A topic goal that no chapter in a course uses still shows, marked "Lessons coming soon for …", so nothing pretends to be personalised when it isn't. Goals are only a priority: no lesson is ever removed.

Plans saved by earlier versions are updated on load: `local` (Sound like a local) became `everyday`, and `listening` (Understand people) was dropped.

Lesson items (the helpers come from `languages/kit.js`):

- `w('Salamat', 'Thank you')` adds a word or short phrase.
- `s('Kain na tayo!', "Let's eat!")` adds a sentence (used in word-tile exercises).
- Extras: `polite` / `casual` (the other version, for formal-vs-casual practice), `alt` (other accepted spellings), `enAlt` (other accepted English), `note` (a tip), `say` (different text for the voice).
- `chat('lola', 'Title', [say('lola', text, en), you(text, en, [wrongText, wrongEn, why]), ...])` adds a conversation at the end of a lesson. The cast (`C.cast`) lists who you can talk to.

Progress for a word is stored under an id made from its text (`kit.itemId`), so editing the text of a word starts that word afresh.

## Voices

All voices are Microsoft neural voices, used through the free `edge-tts` tool: Filipino (Blessica and Angelo), Serbian (Sophie and Nicholas) and Albanian (Anila and Ilir). Voices are set in each `language.js` → `tts`. Serbian is recorded from a Cyrillic copy of the text (`respell`), which the voice reads most reliably; the app still shows Latin. After changing any text, regenerate the recordings:

```bash
python3 -m venv tools/.venv && tools/.venv/bin/pip install edge-tts
```

```bash
node tools/build_audio.mjs tl
```

It only records new phrases and removes recordings that are no longer used. Add `--dry` to see what it would do without changing anything.

If the voice says a word wrong, add a respelling to `tts.respell` in `language.js` (for example `Oo` is recorded as "Oh-oh" so it sounds like "OH-oh"). Only the recording changes; the app still shows the normal spelling. Then run the build again.

## Learning from German

Everyone chooses whether they learn from English or German: on the first screen of the setup, or later under **Me → Learn from**. A new install follows the phone's language; progress saved before this choice existed stays English. It is saved once for the whole app (`settings.ui`), and switching reloads the app on the same screen. For testing, `?ui=de` or `?ui=en` in the address overrides it.

Courses are written in English. When German is chosen, `boot.js` also loads `languages/de.js` (the app's texts) and `languages/<id>/de.js` (that course), and the app swaps each English text for its German one. Each German file is a list of `"English text": "German text"`. A list gives other correct German answers too, which the word-tile exercise accepts: `"Thank you": ["Danke", "Dankeschön"]`. `register.why` and `register.drillSub` are functions, so their German versions go in the second argument of `addGerman`.

A text with no German stays English. `node tools/check_course.mjs <id>` lists the ones missing, and in the browser `__tara.missing` shows those used on screen. When you change or add an English text in a course, add its German too.

## Exercises

New words and phrases come with an introduction, then a mix of exercises: pick the meaning (both ways), listen and pick, build the sentence from word tiles (both ways), type it, fill in the missing word, match pairs, formal or casual, and a short conversation at the end of a lesson. Sentence lessons rotate through the exercise types, so no lesson is mostly one kind, at any level.

At the end of each lesson, **Your mistakes** lists every answer that was wrong, with the right answer, what you answered and why. **Practice these again** starts a short review of just those.

## Checking translations

`tools/check_translations.py` asks Meta's free NLLB-200 translation model (it runs on the Mac, no account needed) for a second opinion on every phrase of a course: words, sentences, formal and casual versions, conversation lines and wrong answers. It translates each phrase into English and our English back into the language, and lists the phrases where the model disagrees both ways first.

```bash
python3 -m venv tools/.mtvenv && tools/.mtvenv/bin/pip install torch transformers sentencepiece
```

```bash
tools/.mtvenv/bin/python tools/check_translations.py sq
```

The model (about 2.5 GB) downloads on first use. The report goes to `tools/translation-checks/sq.md`; results are cached, so a re-run only translates new or changed phrases. Write what you decided about the flags in `tools/translation-checks/sq-review.md` — it is copied into the top of the report.

A flag means "look at this", not "wrong": the model translates idioms, polite formulas and slang word by word (Albanian *Urdhëroni*, "here you go", came back as a swear phrase; Tagalog *Mano po* as "How many?"). Machine translations are never copied into the course for the same reason — they are often literal or unnatural. A native speaker remains the final check.

## Adding a language

Use Tagalog, Serbian or Albanian as the example to copy. For a language with the id `xx`:

1. **Content** — create `languages/xx/course.js`. Copy the top of `languages/tl/course.js` (it takes the helpers from `Tara.kit`), then write the cast, the pronunciation guide (`C.guide`) and the stages. End with `window.Tara.course = C;`.
2. **Language settings** — create `languages/xx/language.js` from the Tagalog one:
   - `id`, `name` (used in "Say this in …") and `locale`
   - `tts`: the provider, the two voices (`f` and `m`), the slow speed, the voice credit, and `respell` for words the voice gets wrong
   - `register`: formal vs. casual speech. Serbian *ti / Vi* and Albanian *ti / ju* fit the same exercises as Tagalog po & opo: give items a `polite` or `casual` version and list who expects formal speech. Leave `register` out if the course doesn't use it.
   - `ui`: praise and "oops" words, the time-of-day greetings, the result messages
   - `guides`: extra guides on the Practice tab, each pointing at a chapter's tips
   - in `course.js`, give every chapter a `level` (at least one chapter at level 1) and the topic goals it serves (`focus`)
   - in the cast, `formal: false` marks someone you speak to casually even though they're older (Serbian and Albanian grandparents get ti)
3. **Register it** — add it to `languages/registry.js` with `status: 'soon'` (shown greyed out as "coming soon") or `'hidden'` while writing: then it only opens with `?lang=xx` in the address, so you can test it before anyone sees it.
4. **Audio** — run `node tools/build_audio.mjs xx --dry` to check the voices exist, then `node tools/build_audio.mjs xx`. Listen to the recordings, add respellings where needed, and run it again.
5. **Check** — run `node tools/check_course.mjs xx` until it reports no errors, run `tools/check_translations.py xx` and go through its flags (add the language's NLLB code to `CODES` in that file), and play the lessons with `tools/playtest.js` (instructions at the top of that file). Have a native speaker check the content.
6. **Publish** — set the status to `available`, bump `CACHE` in `sw.js` and push.

Progress needs no setup: each language gets its own record the first time it is opened, and never touches another language's progress.

Text is compared ignoring case, accents and punctuation, in any alphabet, so Serbian *čaša* typed as *casa* or Albanian *përshëndetje* as *pershendetje* still counts as right.

Still to come (not built yet): speaking practice, picture exercises, more Serbian, and level 4 lessons.

## Publishing changes

Push to GitHub and the site updates within a minute. The app loads the newest version whenever it's opened with internet, so the Home Screen icon never needs to be re-added. Bump `CACHE` in `sw.js` with each release so old saved files are cleaned up.

Before publishing, run `node tools/check_course.mjs` for `tl`, `sr` and `sq`, and a full play-through with `tools/playtest.js`.

## Progress

Progress is stored on the device (localStorage, key `tara-v3`): app settings (daily goal, sound, light/dark) are shared, and each language has its own XP, streak, lessons, word strength, review schedule and unfinished lesson. The daily goal counts XP from all languages. Progress from older versions (`tara-v2`) is copied over automatically on first start, and the old record is kept as a fallback.

Safari and the Home Screen app keep **separate** progress, so install it first. Use **Me → Copy backup code** to move progress to another device; backup codes from older versions still work.

## iPhone and Android

- **Installing:** on Android the app shows an Install button (Chrome's own offer), or short steps if the browser gives none. On iPhone it shows the Safari steps, because Apple has no install button for web apps. Both disappear once the app is installed. On Android the installed app shares its progress with the browser that installed it.
- **Back button:** on Android, back closes the top layer (sheet, lesson, chapter, tab) and leaves the app from the Learn tab. See "the phone's back button" in `app.js`; a new full-screen view needs a line in `depth()` and `stepBack()`. iPhone doesn't use this.

On iPhone, audio can go silent after you leave the app and come back. The app handles this by starting fresh audio on the next tap, so it never needs to reload.
