# Tara! — Learn Tagalog

A web app for learning everyday, spoken Tagalog (English → Tagalog), with real Filipino voices, po & opo practice and short conversations with family and locals. It works offline and can be added to the iPhone Home Screen, where it opens full screen like a normal app.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The page |
| `app.js` | The app: lessons, exercises, conversations, streaks, review, audio playback |
| `course.js` | **All the Tagalog content**: stages, chapters, lessons, words, conversations, tips |
| `styles.css` | The look |
| `audio/` | Voice recordings (`*.mp3`) and `index.js`, which maps each phrase to its file |
| `tools/build_audio.mjs` | Makes the voice recordings |
| `sw.js` | Offline support |
| `manifest.webmanifest`, `icons/` | Home Screen name and icon |

## Run it on the Mac

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765.

## Course structure

`course.js` → `stages` (4) → `chapters` (17) → `lessons` (40). Each chapter has a title, emoji, two gradient colours (`c`), a goal, tips and its lessons.

Lesson items:

- `w('Salamat', 'Thank you')` adds a word or short phrase.
- `s('Kain na tayo!', "Let's eat!")` adds a sentence (used in word-tile exercises).
- Extras: `polite` / `casual` (the other version for po practice), `alt` (other accepted spellings), `enAlt` (other accepted English), `note` (a tip), `say` (different text for the voice).
- `chat('lola', 'Title', [say('lola', tl, en), you(tl, en, wrongTl, wrongEn, why), ...])` adds a conversation at the end of a lesson. The cast (`C.cast`) lists who you can talk to; elders expect po.

## Voices

The recordings use Microsoft's Filipino neural voices (Blessica and Angelo) through the free `edge-tts` tool. After changing any Tagalog text, regenerate them:

```bash
python3 -m venv tools/.venv && tools/.venv/bin/pip install edge-tts
```

```bash
node tools/build_audio.mjs
```

It only records new phrases and removes recordings that are no longer used.

## Publishing changes

After publishing a change, bump `CACHE` in `sw.js` (for example `tara-v3`) so phones pick it up.

## Progress

Progress is stored on the device (localStorage). Safari and the Home Screen app keep **separate** progress, so install it first. Use **Me → Copy backup code** to move progress to another device.
