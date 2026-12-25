import { plain } from '@/components/JP'

/** Katakana → hiragana, full-width/half-width unified, spaces and punctuation removed. */
export function normaliseJa(s: string): string {
  return s
    .normalize('NFKC')
    .replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .replace(/[\s、。，．,.!?！？「」『』・…〜~]/g, '')
    .toLowerCase()
}

/** Length of the longest common subsequence of two strings (by character). */
function lcs(a: string, b: string): number {
  const A = [...a]
  const B = [...b]
  let prev = new Array(B.length + 1).fill(0)
  for (let i = 1; i <= A.length; i++) {
    const cur = new Array(B.length + 1).fill(0)
    for (let j = 1; j <= B.length; j++) cur[j] = A[i - 1] === B[j - 1] ? prev[j - 1] + 1 : Math.max(prev[j], cur[j - 1])
    prev = cur
  }
  return prev[B.length]
}

/** Similarity 0–1 between two Japanese strings after normalising (Dice-style ratio on the LCS). */
export function similarity(a: string, b: string): number {
  const x = normaliseJa(a)
  const y = normaliseJa(b)
  if (!x.length && !y.length) return 1
  if (!x.length || !y.length) return 0
  return (2 * lcs(x, y)) / ([...x].length + [...y].length)
}

export type MatchLevel = 'match' | 'close' | 'different'

/**
 * How close a recogniser transcript is to any acceptable target. Targets may carry {漢字|かな} marks;
 * both the kanji form and the kana reading are tried, because recognisers return either.
 */
export function bestMatch(transcript: string, targets: string[]): { score: number; level: MatchLevel; target: string } {
  let best = { score: 0, target: targets[0] ?? '' }
  for (const t of targets)
    for (const form of [plain(t, 'kanji'), plain(t, 'kana')]) {
      const score = similarity(transcript, form)
      if (score > best.score) best = { score, target: t }
    }
  return { ...best, level: best.score >= 0.85 ? 'match' : best.score >= 0.6 ? 'close' : 'different' }
}
