/**
 * Builds src/content/strokes.json (stroke-order paths) from KanjiVG.
 *
 * KanjiVG is © Ulrich Apel, CC BY-SA 3.0 — https://kanjivg.tagaini.net
 * The generated file is an adaptation of KanjiVG and is shared under the same licence (see NOTICE.md).
 *
 * Usage: node scripts/build-strokes.mjs <path to KanjiVG svg folder>
 *   e.g. the `dist/main` folder of the npm package @madcat/kanjivg (a packaging of KanjiVG), or
 *   the `kanji` folder of a KanjiVG release.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const dir = process.argv[2]
if (!dir || !existsSync(dir)) {
  console.error('Give the KanjiVG svg folder as the first argument.')
  process.exit(1)
}

const kanjiSource = readFileSync(new URL('../src/content/kanji.ts', import.meta.url), 'utf8')
const kanji = [...kanjiSource.matchAll(/^\s*k\('(.)',.*?, (\d+), '/gm)].map((m) => ({ char: m[1], strokes: Number(m[2]) }))

const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => String.fromCodePoint(a + i))
// All hiragana (ぁ–ゖ) and katakana (ァ–ヺ) plus the long-vowel mark ー.
const chars = [...range(0x3041, 0x3096), ...range(0x30a1, 0x30fa), 'ー', ...kanji.map((k) => k.char)]

const out = {}
const missing = []
for (const ch of chars) {
  const file = join(dir, ch.codePointAt(0).toString(16).padStart(5, '0') + '.svg')
  if (!existsSync(file)) {
    missing.push(ch)
    continue
  }
  const svg = readFileSync(file, 'utf8')
  // Paths appear in stroke order; keep only the d attribute of each stroke path.
  const paths = [...svg.matchAll(/<path[^>]*?id="kvg:[0-9a-f]+-s\d+"[^>]*?\sd="([^"]+)"/g)].map((m) => m[1])
  if (!paths.length) missing.push(ch)
  else out[ch] = paths
}

const mismatched = kanji.filter((k) => out[k.char] && out[k.char].length !== k.strokes)
if (mismatched.length) {
  console.error('Stroke counts in kanji.ts differ from KanjiVG:', mismatched.map((k) => `${k.char} ${k.strokes}≠${out[k.char].length}`).join(', '))
  process.exitCode = 1
}

const payload = {
  source: 'KanjiVG (https://kanjivg.tagaini.net), © Ulrich Apel, CC BY-SA 3.0. Adapted: stroke paths only, viewBox 0 0 109 109.',
  strokes: out,
}
writeFileSync(new URL('../src/content/strokes.json', import.meta.url), JSON.stringify(payload))
console.log(`Wrote ${Object.keys(out).length} characters.${missing.length ? ` Not in KanjiVG: ${missing.join(' ')}` : ''}`)
