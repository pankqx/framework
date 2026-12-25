import { describe, expect, it } from 'vitest'
import { bestMatch, normaliseJa, similarity } from '@/lib/match'
import { SCENARIOS, SHADOWING_LINES } from '@/content/japan'
import { plain } from '@/components/JP'

describe('speech matching', () => {
  it('normalises script, width and punctuation', () => {
    expect(normaliseJa('カードで、おねがいします。')).toBe('かーどでおねがいします')
    expect(similarity('えきは どこですか', 'エキハドコデスカ')).toBe(1)
  })
  it('accepts kanji or kana transcripts of a furigana target', () => {
    const t = ['すみません、{駅|えき}は どこですか。']
    expect(bestMatch('すみません駅はどこですか', t).level).toBe('match')
    expect(bestMatch('すみませんえきはどこですか', t).level).toBe('match')
    expect(bestMatch('今日はいい天気ですね', t).level).toBe('different')
  })
})

describe('Live in Japan scenarios', () => {
  it('every step has a model reply, three distinct wrong replies that are not acceptable, and furigana that parses', () => {
    expect(new Set(SCENARIOS.map((s) => s.slug)).size).toBe(SCENARIOS.length)
    for (const s of SCENARIOS) {
      expect(s.steps.length, s.slug).toBeGreaterThanOrEqual(4)
      for (const st of s.steps) {
        expect(st.reply.length).toBeGreaterThan(0)
        expect(st.them || st.situation, s.slug).toBeTruthy()
        const replies = st.reply.map((r) => normaliseJa(plain(r[0], 'kana')))
        const wrong = st.wrong.map((w) => normaliseJa(plain(w[0], 'kana')))
        expect(new Set(wrong).size).toBe(3)
        for (const w of wrong) expect(replies.includes(w), `${s.slug}: “${w}” is both right and wrong`).toBe(false)
        for (const line of [...(st.them ? [st.them] : []), ...st.reply]) {
          expect(line[0].includes('{') ? /\{[^|{}]+\|[^|{}]+\}/.test(line[0]) : true).toBe(true)
          expect(plain(line[0]).includes('|'), line[0]).toBe(false)
        }
      }
    }
    expect(SHADOWING_LINES.length).toBeGreaterThan(30)
  })
})
