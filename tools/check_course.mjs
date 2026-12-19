// Checks one language's settings and course before publishing:
//   node tools/check_course.mjs tl
// Errors would break something in the app; warnings are worth a look. Exits with 1 when there are errors.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { loadLanguage } from './load_language.mjs';

const id = process.argv[2];
if (!id) { console.error('Usage: node tools/check_course.mjs <language id>'); process.exit(1); }

const errors = [], warnings = [];
const err = (m) => errors.push(m), warn = (m) => warnings.push(m);
const str = (v) => typeof v === 'string' && v.trim().length > 0;

let lang;
try { lang = loadLanguage(id, { withAudio: true, withGerman: true }); } catch (e) { console.error('Could not load:', e.message); process.exit(1); }
const { kit, language: L, course: C, audio, registry, dir } = lang;

// ---------- language.js ----------
if (!L) err('language.js does not set Tara.language');
else {
  if (L.id !== id) err(`language.js has id "${L.id}", but its folder is "${id}"`);
  ['name', 'locale'].forEach((k) => { if (!str(L[k])) err(`language.js: missing ${k}`); });
  if (!L.tts || !L.tts.voices || !str(L.tts.voices.f)) err('language.js: tts.voices.f (the main voice) is missing');
  if (L.tts && !str(L.tts.provider)) err('language.js: tts.provider is missing');
  if (L.tts && !str(L.tts.slowRate)) warn('language.js: tts.slowRate is missing (slow playback falls back to 80% speed)');
  ['credit', 'short'].forEach((k) => { if (!L.tts || !str(L.tts[k])) err(`language.js: tts.${k} is missing`); });
  const ui = L.ui || {};
  ['praise', 'oops'].forEach((k) => { if (!Array.isArray(ui[k]) || !ui[k].length || !ui[k].every((p) => str(p[0]) && str(p[1]))) err(`language.js: ui.${k} needs [phrase, English] pairs`); });
  ['perfect', 'good', 'keepGoing', 'goalThanks'].forEach((k) => { if (!str(ui[k])) err(`language.js: ui.${k} is missing`); });
  const g = ui.greetings;
  if (!Array.isArray(g) || !g.length) err('language.js: ui.greetings is missing');
  else {
    if (g.some((x, i) => !str(x.text) || !str(x.en) || typeof x.until !== 'number' || (i && x.until <= g[i - 1].until))) err('language.js: ui.greetings need text, en and increasing `until` hours');
    if (g[g.length - 1].until < 24) err('language.js: the last greeting should have until: 24');
  }
}
if (!registry || !registry.some((r) => r.id === id)) err(`languages/registry.js has no entry for "${id}"`);
else {
  const r = registry.find((x) => x.id === id);
  ['name', 'flag', 'status'].forEach((k) => { if (!str(r[k])) err(`registry.js: "${id}" is missing ${k}`); });
  if (!['available', 'soon', 'hidden'].includes(r.status)) err(`registry.js: status must be 'available', 'soon' or 'hidden'`);
}

// ---------- course.js ----------
if (!C) { report(); }
const cast = C.cast || {};
for (const [k, p] of Object.entries(cast)) {
  ['name', 'role', 'emoji'].forEach((f) => { if (!str(p[f])) err(`cast.${k}: missing ${f}`); });
  if (!L.tts.voices[p.voice]) err(`cast.${k}: voice "${p.voice}" is not in tts.voices`);
}
if (!C.guide || !str(C.guide.title) || !Array.isArray(C.guide.tips) || !C.guide.tips.length) err('course.js: guide (pronunciation guide) needs a title and tips');

const REG = L.register;
if (REG) {
  ['formalPeople', 'casualPeople'].forEach((k) => {
    if (!Array.isArray(REG[k]) || !REG[k].length) err(`register.${k} needs at least one person`);
    else REG[k].forEach((who) => { if (!cast[who]) err(`register.${k}: "${who}" is not in the cast`); });
  });
  if (!(REG.formalShare > 0 && REG.formalShare < 1)) err('register.formalShare must be between 0 and 1');
  ['name', 'emoji', 'casualLabel', 'politeLabel', 'politeBadge', 'casualBadge', 'tag', 'drillTitle', 'buildTitle', 'buildHint', 'buildDone']
    .forEach((k) => { if (!str(REG[k])) err(`register.${k} is missing`); });
  ['drillSub', 'why'].forEach((k) => { if (typeof REG[k] !== 'function') err(`register.${k} must be a function`); });
}

const seen = { stage: new Set(), chapter: new Set(), lesson: new Set() };
const byId = new Map();   // item id → text, to find different texts that would share progress
const HEX = /^#[0-9a-f]{6}$/i;
let nItems = 0, nChats = 0;
const once = (kind, v, where) => { if (!str(v)) err(`${where}: missing id`); else if (seen[kind].has(v)) err(`${where}: ${kind} id "${v}" is used twice`); else seen[kind].add(v); };
(C.stages || []).forEach((sg, si) => {
  once('stage', sg.id, `stage ${si + 1}`);
  ['title', 'en', 'about'].forEach((k) => { if (!str(sg[k])) err(`stage ${sg.id}: missing ${k}`); });
  (sg.chapters || []).forEach((ch) => {
    const at = `chapter ${ch.id}`;
    once('chapter', ch.id, at);
    ['title', 'en', 'emoji', 'goal'].forEach((k) => { if (!str(ch[k])) err(`${at}: missing ${k}`); });
    if (!Array.isArray(ch.c) || ch.c.length !== 2 || !ch.c.every((x) => HEX.test(x))) err(`${at}: c must be two colours like ['#FFE9D6', '#E0855A']`);
    if (!Array.isArray(ch.tips) || !ch.tips.length || !ch.tips.every((t) => str(t.h) && str(t.p))) err(`${at}: tips need h and p`);
    if (!(ch.lessons || []).length) err(`${at}: no lessons`);
    if (!kit.LEVELS.some((lv) => lv.n === ch.level)) err(`${at}: level must be 1, 2, 3 or 4`);
    const topics = kit.FOCUSES.filter((f) => !f.how).map((f) => f.id);
    if (!Array.isArray(ch.focus) || !ch.focus.length) warn(`${at}: no focus areas, so no focus choice puts it first`);
    else ch.focus.forEach((f) => { if (!topics.includes(f)) err(`${at}: unknown focus "${f}" (use ${topics.join(', ')})`); });
    (ch.lessons || []).forEach((l) => {
      const la = `lesson ${l.id}`;
      once('lesson', l.id, la);
      if (!str(l.title)) err(`${la}: missing title`);
      if (!(l.items || []).length) err(`${la}: no items`);
      (l.items || []).forEach((it) => {
        nItems++;
        const ia = `${la}: "${it.target}"`;
        if (!str(it.target) || !str(it.en)) { err(`${la}: an item is missing its text or English`); return; }
        const iid = kit.itemId(it);
        if (!iid) err(`${ia}: has no letters, so it gets no id`);
        else if (byId.has(iid) && byId.get(iid) !== it.target) err(`${ia}: shares its progress id with "${byId.get(iid)}" (they differ only in accents or punctuation)`);
        else byId.set(iid, it.target);
        if ((it.polite || it.casual) && !REG) err(`${ia}: has polite/casual, but language.js has no register`);
        if (it.polite && it.casual) err(`${ia}: give polite or casual, not both`);
        if (it.s && kit.clean(it.target).split(/\s+/).length < 2) warn(`${ia}: a sentence with one word makes an easy tile exercise — use w()`);
        ['alt', 'enAlt'].forEach((k) => { if (it[k] && !(Array.isArray(it[k]) && it[k].every(str))) err(`${ia}: ${k} must be a list of texts`); });
      });
      if (l.chat) {
        nChats++;
        const ca = `${la} conversation`;
        if (!cast[l.chat.with]) err(`${ca}: "${l.chat.with}" is not in the cast`);
        if (!str(l.chat.title)) err(`${ca}: missing title`);
        if (!(l.chat.lines || []).some((ln) => ln.me)) warn(`${ca}: you never get a turn`);
        (l.chat.lines || []).forEach((ln, i) => {
          if (!str(ln.target) || !str(ln.en)) err(`${ca}, line ${i + 1}: missing text or English`);
          if (!ln.me && !cast[ln.who]) err(`${ca}, line ${i + 1}: "${ln.who}" is not in the cast`);
          if (ln.me && (!ln.wrong || !ln.wrong.length)) err(`${ca}, line ${i + 1}: your turn needs at least one wrong answer`);
          if (ln.me) ln.wrong.forEach((w) => { if (!str(w.target) || !str(w.en) || !str(w.why)) err(`${ca}, line ${i + 1}: each wrong answer needs text, English and why`); });
        });
      }
    });
  });
});
(L.guides || []).forEach((gd) => {
  if (!seen.chapter.has(gd.chapter)) err(`language.js guides: no chapter "${gd.chapter}"`);
  ['emoji', 'title', 'sub'].forEach((k) => { if (!str(gd[k])) err(`language.js guides (${gd.chapter}): missing ${k}`); });
});

// ---------- voice recordings ----------
const respell = (L.tts && L.tts.respell) || ((t) => t);
const jobs = kit.audioJobs(C, L);
const audioDir = path.join(dir, 'audio');
if (!audio) err('no voice recordings yet — run: node tools/build_audio.mjs ' + id);
else {
  let missing = 0, wrongFile = 0, noFile = 0;
  for (const j of jobs) {
    const spoken = respell(j.text);
    const want = crypto.createHash('md5').update(spoken === j.text ? j.key : j.key + '|' + spoken).digest('hex').slice(0, 12);
    if (!audio[j.key]) { missing++; if (missing <= 5) err(`no recording for "${j.key}"`); }
    else if (audio[j.key] !== want) { wrongFile++; if (wrongFile <= 5) err(`recording for "${j.key}" is out of date (respelling changed)`); }
    else if (!fs.existsSync(path.join(audioDir, want + '.mp3'))) { noFile++; if (noFile <= 5) err(`audio file ${want}.mp3 is missing for "${j.key}"`); }
  }
  if (missing > 5 || wrongFile > 5 || noFile > 5) err(`…in total ${missing} recordings missing, ${wrongFile} out of date, ${noFile} files missing — run: node tools/build_audio.mjs ${id}`);
  const used = new Set(Object.values(audio));
  const extra = fs.readdirSync(audioDir).filter((f) => f.endsWith('.mp3') && !used.has(f.slice(0, -4)));
  if (extra.length) warn(`${extra.length} audio files are no longer used — the next build removes them`);
}

// ---------- German (languages/<id>/de.js) ----------
// Every English text a learner sees should have a German version; without one it shows in English.
const DE = kit.de || {};
if (!fs.existsSync(path.join(dir, 'de.js'))) warn(`no German yet (languages/${id}/de.js) — with German chosen, this course shows in English`);
else {
  const texts = new Set();
  const add = (v) => { if (str(v)) texts.add(v); };
  Object.values(cast).forEach((p) => add(p.role));
  add(C.guide.title); C.guide.tips.forEach((x) => { add(x.h); add(x.p); });
  (C.stages || []).forEach((sg) => { add(sg.en); add(sg.about); sg.chapters.forEach((ch) => {
    add(ch.en); add(ch.goal); (ch.tips || []).forEach((x) => { add(x.h); add(x.p); });
    ch.lessons.forEach((l) => {
      add(l.title); l.items.forEach((it) => { add(it.en); add(it.note); });
      if (l.chat) { add(l.chat.title); l.chat.lines.forEach((ln) => { add(ln.en); (ln.wrong || []).forEach((w) => { add(w.en); add(w.why); }); }); }
    });
  }); });
  add(L.name); add(L.tts.credit);
  [...L.ui.praise, ...L.ui.oops].forEach((p) => add(p[1])); L.ui.greetings.forEach((g) => add(g.en));
  ['perfect', 'good', 'keepGoing', 'goalThanks'].forEach((k) => add(L.ui[k]));
  (L.guides || []).forEach((gd) => { add(gd.title); add(gd.sub); });
  if (REG) ['name', 'casualLabel', 'politeLabel', 'politeBadge', 'casualBadge', 'tag', 'drillTitle', 'buildTitle', 'buildHint', 'buildDone'].forEach((k) => add(REG[k]));
  const missing = [...texts].filter((x) => DE[x] === undefined);
  missing.slice(0, 10).forEach((x) => warn(`no German for "${x}"`));
  if (missing.length > 10) warn(`…in total ${missing.length} texts have no German`);
  for (const [k, v] of Object.entries(DE)) {
    if (Array.isArray(v) ? !v.length || !v.every(str) : !str(v)) err(`German for "${k}" is empty`);
  }
  if (REG && !(kit.deLanguage.register && kit.deLanguage.register.why)) warn('no German register.why in de.js — the formal/casual explanation shows in English');
}

// levels: a learner must be able to start somewhere
if (!(C.stages || []).some((sg) => sg.chapters.some((ch) => ch.level === 1))) err('no chapter has level 1, so beginners have nowhere to start');

report();

function report() {
  const nChapters = seen.chapter.size;
  console.log(`${L ? L.name : id}: ${seen.stage.size} stages, ${nChapters} chapters, ${seen.lesson.size} lessons, ${nItems} items (${byId.size} different), ${nChats} conversations, ${jobs ? jobs.length : 0} recordings`);
  warnings.forEach((m) => console.log('  warning:', m));
  errors.forEach((m) => console.log('  ERROR:', m));
  console.log(errors.length ? `${errors.length} errors, ${warnings.length} warnings` : `OK — ${warnings.length} warnings`);
  process.exit(errors.length ? 1 : 0);
}
