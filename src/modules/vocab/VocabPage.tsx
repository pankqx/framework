import { useMemo, useState } from 'react'
import { useTts } from '@/components/AudioButton'
import { speak } from '@/lib/speech'
import { DECKS, deckQuiz, vocabKey, type Deck } from '@/content/vocab'
import { ExerciseRunner, type RunSummary } from '@/modules/exercises/ExerciseRunner'
import type { Exercise } from '@/modules/exercises/types'
import { useLearner, useUpdateLearner } from '@/modules/learner/hooks'
import { newCard } from '@/modules/revision/srs'

export default function VocabPage() {
  const { data } = useLearner()
  const update = useUpdateLearner()
  const tts = useTts()
  const [deck, setDeck] = useState<Deck>(DECKS[0]!)
  const [quiz, setQuiz] = useState<Exercise[] | null>(null)
  const [summary, setSummary] = useState<RunSummary | null>(null)
  const [hideMeaning, setHideMeaning] = useState(false)
  const have = useMemo(() => new Set((data?.cards ?? []).map((c) => c.conceptKey)), [data?.cards])
  const inDeck = deck.words.filter((w) => have.has(vocabKey(w))).length

  const addAll = () =>
    update.mutate((s) => {
      const now = new Date()
      const keys = new Set(s.cards.map((c) => c.conceptKey))
      for (const w of deck.words) if (!keys.has(vocabKey(w))) s.cards.push(newCard('vocabulary', vocabKey(w), w[0], w[2], now, w[0] !== w[1] ? w[1] : undefined))
    })

  if (quiz) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-8 md:px-10 md:py-12">
        <button type="button" className="label mb-6 min-h-11 text-soft" onClick={() => setQuiz(null)}>← Vocabulary</button>
        <ExerciseRunner exercises={quiz} sessionKind="practice" onFinish={(s) => { setSummary(s); setQuiz(null) }} />
      </div>
    )
  }

  return (
    <div className="px-5 py-8 md:px-10 md:py-12">
      <header className="pb-6">
        <p lang="ja" className="font-jp-serif text-7xl font-black md:text-8xl">語彙</p>
        <h1 className="mt-3 font-display text-4xl tracking-tight">Vocabulary</h1>
        <p className="mt-2 max-w-xl text-soft">{DECKS.reduce((n, d) => n + d.words.length, 0)} everyday N5 words in {DECKS.length} themed decks. Add a deck to revision and the spaced-repetition scheduler brings each word back just before you would forget it.</p>
      </header>
      {summary && <p className="mb-6 border-l-4 border-red bg-muted p-4" role="status">{deck.title}: {summary.correct} of {summary.total} correct.</p>}

      <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
        <nav aria-label="Decks">
          <ul className="border-t border-ink">
            {DECKS.map((d) => {
              const n = d.words.filter((w) => have.has(vocabKey(w))).length
              return (
                <li key={d.slug}>
                  <button type="button" aria-pressed={d === deck} onClick={() => { setDeck(d); setSummary(null) }} className={`flex min-h-12 w-full items-baseline gap-3 border-b border-line py-2 text-left ${d === deck ? 'text-red' : 'hover:text-red'}`}>
                    <span lang="ja" className="w-12 font-jp-serif text-xl font-black">{d.jp}</span>
                    <span className="flex-1">{d.title}</span>
                    <span className="text-xs text-soft">{n}/{d.words.length}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        <section aria-labelledby="deck-title" className="fade-up" key={deck.slug}>
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-ink pt-4">
            <div>
              <h2 id="deck-title" className="font-display text-3xl tracking-tight">{deck.title}</h2>
              <p className="text-sm text-soft">{deck.words.length} words · {inDeck} in your revision deck</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="button" className="btn" disabled={inDeck === deck.words.length} onClick={addAll}>{inDeck === deck.words.length ? 'All in revision' : 'Add deck to revision'}</button>
              <button type="button" className="btn btn-solid" onClick={() => { setSummary(null); setQuiz(deckQuiz(deck, String(Date.now()))) }}>Quiz (10) <span aria-hidden>→</span></button>
            </div>
          </div>
          <label className="label mt-4 flex min-h-11 cursor-pointer items-center gap-2 text-soft">
            <input type="checkbox" checked={hideMeaning} onChange={(e) => setHideMeaning(e.target.checked)} /> Hide meanings (test yourself)
          </label>
          <ul className="mt-2">
            {deck.words.map((w) => (
              <li key={w[0]} className="grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-line py-2.5 sm:grid-cols-[10rem_10rem_1fr_auto]">
                <span lang="ja" className="font-jp text-2xl font-bold">{w[0]}</span>
                <span lang="ja" className="hidden font-jp text-soft sm:block">{w[0] !== w[1] ? w[1] : ''}</span>
                <span className={hideMeaning ? 'blur-sm hover:blur-none focus:blur-none' : ''} tabIndex={hideMeaning ? 0 : undefined}>
                  <span lang="ja" className="mr-2 font-jp text-sm text-soft sm:hidden">{w[0] !== w[1] ? w[1] : ''}</span>
                  {w[2]}
                </span>
                {tts === 'ready' ? (
                  <button type="button" className="label min-h-11 min-w-11 text-soft hover:text-red" aria-label={`Hear ${w[1]}`} onClick={() => void speak(w[1])}>▶</button>
                ) : <span />}
              </li>
            ))}
          </ul>
          {tts !== 'ready' && <p className="mt-4 border-l-2 border-blue pl-3 text-sm text-soft">Audio needs a Japanese voice on this device.</p>}
        </section>
      </div>
    </div>
  )
}
