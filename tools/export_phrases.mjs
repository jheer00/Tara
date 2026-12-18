// Prints every phrase of a language's course as JSON, for tools/check_translations.py:
//   node tools/export_phrases.mjs sq
// Each phrase: { where, text, en, enAlt, spoken } — spoken is the text as the voice reads it (tts.respell),
// e.g. the Cyrillic copy for Serbian.
import { loadLanguage } from './load_language.mjs';

const id = process.argv[2];
if (!id) { console.error('Usage: node tools/export_phrases.mjs <language id>'); process.exit(1); }
const { language: L, course: C } = loadLanguage(id);
const respell = (L.tts && L.tts.respell) || ((t) => t);
const out = [];
const seen = new Set();
const add = (where, text, en, enAlt = []) => {
  if (!text || !en) return;
  const key = text + '|' + en;
  if (seen.has(key)) return;
  seen.add(key);
  out.push({ where, text, en, enAlt, spoken: respell(text) });
};

for (const stage of C.stages) {
  for (const ch of stage.chapters) {
    for (const l of ch.lessons) {
      for (const it of l.items) {
        const en = it.en, alt = it.enAlt || [];
        add(`${l.id}`, it.target, en, alt);
        if (it.polite) add(`${l.id} (formal)`, it.polite, en, alt);
        // the English often says "(respectful)": that belongs to the formal version only
        if (it.casual) add(`${l.id} (casual)`, it.casual, en.replace(/\s*\((respectful|formal)[^)]*\)/i, ''), alt);
      }
      if (l.chat) {
        l.chat.lines.forEach((ln, i) => {
          add(`${l.id} chat ${i + 1}`, ln.target, ln.en);
          (ln.wrong || []).forEach((w) => add(`${l.id} chat ${i + 1} (wrong answer)`, w.target, w.en));
        });
      }
    }
  }
}
const ui = L.ui || {};
(ui.greetings || []).forEach((g) => add('greeting', g.text, g.en));
[...(ui.praise || []), ...(ui.oops || [])].forEach(([t, en]) => add('praise', t, en));

console.log(JSON.stringify({ id, name: L.name, phrases: out }));
