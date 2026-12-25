# Third-party data and licences

KOTOBA's own code and teaching content (lessons, explanations, example sentences, exercises, scenarios) are original work by the project owner. No licence has been chosen for them yet, so all rights are reserved until one is added.

## Bundled data

| Data | Where | Source | Licence |
| --- | --- | --- | --- |
| Stroke-order paths for kana and kanji | `src/content/strokes.json` (built by `scripts/build-strokes.mjs`) | [KanjiVG](https://kanjivg.tagaini.net), © Ulrich Apel and contributors, obtained through the npm packaging `@madcat/kanjivg` 5.0.0 | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). `strokes.json` is an adaptation (stroke paths only) and is shared under the same licence. |

Kanji meanings, readings, stroke counts and radicals in `src/content/kanji.ts` were written for KOTOBA, and every stroke count is checked automatically against KanjiVG when `strokes.json` is rebuilt.

## Fonts

Fonts are loaded at runtime (Fraunces, Inter, Noto Sans JP, Noto Serif JP), all under the SIL Open Font License 1.1.

## Not affiliated

KOTOBA is not affiliated with the Japan Foundation, JEES or the JLPT. Level labels (N5–N1) follow common teaching convention; the JLPT publishes no official vocabulary, kanji or grammar lists.
