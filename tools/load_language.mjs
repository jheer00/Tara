// Loads one language's files the way the app does (kit → language.js → course.js), for the tools.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function loadLanguage(id, { withAudio = false, withGerman = false } = {}) {
  const dir = path.join(ROOT, 'languages', id);
  if (!fs.existsSync(path.join(dir, 'course.js'))) throw new Error(`No course at languages/${id}/course.js`);
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  const files = ['languages/registry.js', 'languages/kit.js', `languages/${id}/language.js`, `languages/${id}/course.js`];
  if (withAudio && fs.existsSync(path.join(dir, 'audio/index.js'))) files.push(`languages/${id}/audio/index.js`);
  // German: the app's words and this course's (see languages/de.js)
  if (withGerman) ['languages/de.js', `languages/${id}/de.js`].forEach((f) => { if (fs.existsSync(path.join(ROOT, f))) files.push(f); });
  for (const f of files) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), sandbox, { filename: f });
  const T = sandbox.window.Tara;
  return { dir, kit: T.kit, language: T.language, course: T.course, audio: T.audio || null, registry: T.languages };
}
