#!/usr/bin/env python3
"""Second opinion on a course's translations, from Meta's NLLB-200 translation model (runs on this Mac).

    tools/.mtvenv/bin/python tools/check_translations.py sq      # or tl, sr

For every phrase in the course (words, sentences, formal/casual versions, conversation lines) it asks the model:
  - back:    the phrase → English. Does it mean what our English says?
  - forward: our English → the language. Does the model say it the same way?
Phrases where both disagree are listed first in tools/translation-checks/<id>.md, for a person to look at.
Machine translation makes mistakes too (slang, politeness, idioms), so a flag means "look at this", not "wrong".
Results are cached in tools/translation-checks/<id>.json, so only new or changed phrases are translated again.

Setup (once):  python3 -m venv tools/.mtvenv && tools/.mtvenv/bin/pip install torch transformers sentencepiece
The model (facebook/nllb-200-distilled-600M, about 2.5 GB) downloads on first use.
"""
import json, os, re, subprocess, sys, unicodedata
from difflib import SequenceMatcher

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, 'tools', 'translation-checks')
MODEL = 'facebook/nllb-200-distilled-600M'
# NLLB language codes. NLLB only knows Serbian in Cyrillic, so Serbian goes in as the voice's Cyrillic copy.
CODES = {'tl': 'tgl_Latn', 'sr': 'srp_Cyrl', 'sq': 'als_Latn'}

CYR2LAT = {'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'ђ': 'đ', 'е': 'e', 'ж': 'ž', 'з': 'z', 'и': 'i', 'ј': 'j',
           'к': 'k', 'л': 'l', 'љ': 'lj', 'м': 'm', 'н': 'n', 'њ': 'nj', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't',
           'ћ': 'ć', 'у': 'u', 'ф': 'f', 'х': 'h', 'ц': 'c', 'ч': 'č', 'џ': 'dž', 'ш': 'š'}

def to_latin(t):
    out = []
    for ch in t:
        lat = CYR2LAT.get(ch.lower())
        out.append(ch if lat is None else (lat.capitalize() if ch.isupper() else lat))
    return ''.join(out)

def strip_accents(t):
    return ''.join(c for c in unicodedata.normalize('NFD', t) if unicodedata.category(c) != 'Mn').replace('đ', 'd')

CONTRACTIONS = {"i'm": 'i am', "you're": 'you are', "it's": 'it is', "that's": 'that is', "don't": 'do not',
                "can't": 'can not', "cannot": 'can not', "i'll": 'i will', "we'll": 'we will', "let's": 'let us',
                "i've": 'i have', "isn't": 'is not', "doesn't": 'does not', "haven't": 'have not', "what's": 'what is',
                "where's": 'where is', "how's": 'how is', "who's": 'who is', "she's": 'she is', "he's": 'he is',
                "we're": 'we are', "they're": 'they are', "didn't": 'did not', "won't": 'will not', "i'd": 'i would'}
STOP = {'a', 'an', 'the', 'to', 'is', 'am', 'are', 'be', 'of', 'it', 'do', 'does', 'did', 'so', 'just', 'very', 'really', 'oh'}

def en_tokens(t):
    t = t.lower().replace('’', "'")
    t = re.sub(r'\([^)]*\)', ' ', t)
    for k, v in CONTRACTIONS.items():
        t = re.sub(r'\b' + re.escape(k) + r'\b', v, t)
    words = re.findall(r"[a-z]+", t)
    return [w[:-1] if len(w) > 3 and w.endswith('s') else w for w in words if w not in STOP]

def f1(a, b):
    a, b = set(a), set(b)
    if not a or not b:
        return 1.0 if a == b else 0.0
    common = len(a & b)
    if not common:
        return 0.0
    p, r = common / len(b), common / len(a)
    return 2 * p * r / (p + r)

def en_variants(p):
    out = [p['en']] + list(p.get('enAlt') or [])
    for v in list(out):
        out += [x for x in re.split(r'\s*/\s*', v) if x]
    return out

def target_norm(t):
    t = strip_accents(t.lower())
    return re.sub(r'\s+', ' ', re.sub(r"[^\w\s]", ' ', t)).strip()

def score(p, back, fwd):
    b = max(f1(en_tokens(v), en_tokens(back)) for v in en_variants(p))
    a, c = target_norm(p['text']), target_norm(fwd)
    f = max(SequenceMatcher(None, a, c).ratio(), f1(a.split(), c.split()))
    return round(b, 2), round(f, 2)

def translate(texts, src, tgt, tok, model, device):
    import torch
    out = []
    tok.src_lang = src
    for i in range(0, len(texts), 16):
        batch = texts[i:i + 16]
        enc = tok(batch, return_tensors='pt', padding=True, truncation=True, max_length=128).to(device)
        with torch.no_grad():
            gen = model.generate(**enc, forced_bos_token_id=tok.convert_tokens_to_ids(tgt), num_beams=4, max_length=128)
        out += tok.batch_decode(gen, skip_special_tokens=True)
        print(f'  {src}→{tgt}: {min(i + 16, len(texts))}/{len(texts)}', file=sys.stderr)
    return out

def esc(t):
    return str(t).replace('|', '\\|').replace('\n', ' ')

def main():
    if len(sys.argv) < 2 or sys.argv[1] not in CODES:
        sys.exit('Usage: tools/.mtvenv/bin/python tools/check_translations.py <' + '|'.join(CODES) + '>')
    lid = sys.argv[1]
    data = json.loads(subprocess.check_output(['node', os.path.join(ROOT, 'tools', 'export_phrases.mjs'), lid], cwd=ROOT))
    phrases, name, code = data['phrases'], data['name'], CODES[lid]
    os.makedirs(OUT_DIR, exist_ok=True)
    cache_file = os.path.join(OUT_DIR, f'{lid}.json')
    cache = json.load(open(cache_file)) if os.path.exists(cache_file) else {'model': MODEL, 'back': {}, 'forward': {}}
    src_of = lambda p: p['spoken'] if lid == 'sr' else p['text']

    need_back = sorted({src_of(p) for p in phrases} - set(cache['back']))
    need_fwd = sorted({p['en'] for p in phrases} - set(cache['forward']))
    if need_back or need_fwd:
        import torch
        from transformers import AutoTokenizer, AutoModelForSeq2SeqLM
        device = 'mps' if torch.backends.mps.is_available() else 'cpu'
        print(f'Loading {MODEL} on {device}…', file=sys.stderr)
        tok = AutoTokenizer.from_pretrained(MODEL)
        model = AutoModelForSeq2SeqLM.from_pretrained(MODEL).to(device).eval()
        # English with parentheses ("Yes (respectful)") confuses the model: translate the plain part.
        clean_en = lambda t: re.sub(r'\s*\([^)]*\)', '', t).split(' / ')[0].strip() or t
        for t, r in zip(need_back, translate(need_back, code, 'eng_Latn', tok, model, device)):
            cache['back'][t] = r
        for t, r in zip(need_fwd, translate([clean_en(t) for t in need_fwd], 'eng_Latn', code, tok, model, device)):
            cache['forward'][t] = to_latin(r) if lid == 'sr' else r
        json.dump(cache, open(cache_file, 'w'), ensure_ascii=False, indent=1)

    rows = []
    for p in phrases:
        back, fwd = cache['back'][src_of(p)], cache['forward'][p['en']]
        b, f = score(p, back, fwd)
        flag = 'check' if b < 0.5 and f < 0.6 else ('maybe' if b < 0.5 or f < 0.4 else 'ok')
        rows.append({**p, 'back': back, 'forward': fwd, 'b': b, 'f': f, 'flag': flag})
    order = {'check': 0, 'maybe': 1, 'ok': 2}
    rows.sort(key=lambda r: (order[r['flag']], r['b'] + r['f']))
    n = {k: sum(r['flag'] == k for r in rows) for k in order}

    md = [f'# {name}: translation check', '',
          f'Second opinion from Meta\'s NLLB-200 model ({MODEL}), made by `tools/check_translations.py {lid}`.', '',
          f'{len(rows)} phrases · **{n["check"]} to check** (the model disagrees both ways) · {n["maybe"]} maybe · {n["ok"]} agree', '',
          '- **Back**: the model\'s English for our phrase. **Model says**: how the model would say our English.',
          '- Scores 0–1: how close the back translation is to our English, and the model\'s phrase to ours.',
          '- The model also makes mistakes — slang, politeness, idioms and short words are often flagged although they are right.',
          '- A native speaker should still read the course.', '']
    review = os.path.join(OUT_DIR, f'{lid}-review.md')
    if os.path.exists(review):
        md += [open(review).read().strip(), '']
    md += ['## All phrases', '',
          '| | Where | Phrase | Our English | Back | Model says | Scores |', '| --- | --- | --- | --- | --- | --- | --- |']
    for r in rows:
        icon = {'check': '🔴', 'maybe': '🟡', 'ok': '🟢'}[r['flag']]
        md.append(f"| {icon} | {esc(r['where'])} | {esc(r['text'])} | {esc(r['en'])} | {esc(r['back'])} | {esc(r['forward'])} | {r['b']} / {r['f']} |")
    open(os.path.join(OUT_DIR, f'{lid}.md'), 'w').write('\n'.join(md) + '\n')
    print(f'{name}: {len(rows)} phrases — {n["check"]} to check, {n["maybe"]} maybe, {n["ok"]} agree → tools/translation-checks/{lid}.md')

if __name__ == '__main__':
    main()
