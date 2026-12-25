import { useMemo, useState } from 'react'
import { AudioButton } from '@/components/AudioButton'
import { StrokeOrder, TracePad, useStrokes } from '@/components/StrokeOrder'
import { groupItems, kanaConcept, kanaDrill, kanaGroups, type KanaItem } from '@/content/kana'
import { ExerciseRunner, type RunSummary } from '@/modules/exercises/ExerciseRunner'
import type { Exercise } from '@/modules/exercises/types'
import { useLearner } from '@/modules/learner/hooks'
import type { Attempt } from '@/modules/learner/types'

type Script = 'hiragana' | 'katakana'

/** Recent accuracy per concept: strong after 3+ attempts at ≥80%, weak below 60%. */
function strengthMap(attempts: Attempt[]) {
  const by = new Map<string, boolean[]>()
  for (const a of attempts) if (a.skill === 'kana') by.set(a.conceptKey, [...(by.get(a.conceptKey) ?? []), a.isCorrect].slice(-6))
  const out = new Map<string, 'strong' | 'weak' | 'learning'>()
  for (const [k, r] of by) {
    const acc = r.filter(Boolean).length / r.length
    out.set(k, r.length >= 3 && acc >= 0.8 ? 'strong' : acc < 0.6 ? 'weak' : 'learning')
  }
  return out
}

export default function KanaPage() {
  const { data } = useLearner()
  const [script, setScript] = useState<Script>('hiragana')
  const groups = useMemo(() => kanaGroups(script), [script])
  const [selected, setSelected] = useState<KanaItem>(groups[0]!.rows[0]![0]!)
  const [chosen, setChosen] = useState<string[]>(['basic'])
  const [drill, setDrill] = useState<Exercise[] | null>(null)
  const [summary, setSummary] = useState<RunSummary | null>(null)
  const strokes = useStrokes()
  const strength = useMemo(() => strengthMap(data?.attempts ?? []), [data?.attempts])

  const switchScript = (s: Script) => {
    setScript(s)
    setSelected(kanaGroups(s)[0]!.rows[0]![0]!)
    setChosen(['basic'])
  }

  if (drill) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-8 md:px-10 md:py-12">
        <button type="button" className="label mb-6 min-h-11 text-soft" onClick={() => setDrill(null)}>← Kana Dojo</button>
        <ExerciseRunner exercises={drill} sessionKind="practice" onFinish={(s) => { setSummary(s); setDrill(null) }} />
      </div>
    )
  }

  const items = groupItems(groups.filter((g) => chosen.includes(g.id)))
  const single = [...selected[0]].length === 1
  const learned = groupItems(groups).filter((i) => strength.get(kanaConcept(script, i)) === 'strong').length

  return (
    <div className="px-5 py-8 md:px-10 md:py-12">
      <header className="flex flex-wrap items-end justify-between gap-4 pb-6">
        <div>
          <p lang="ja" className="font-jp-serif text-7xl font-black md:text-8xl">{script === 'hiragana' ? 'かな' : 'カナ'}</p>
          <h1 className="mt-3 font-display text-4xl tracking-tight">Kana Dojo</h1>
          <p className="mt-2 max-w-xl text-soft">Every hiragana and katakana with stroke order, sound and tracing. Drill the rows you choose; results feed your weak points and revision.</p>
        </div>
        <div className="flex border border-ink" role="group" aria-label="Script">
          {(['hiragana', 'katakana'] as const).map((s) => (
            <button key={s} type="button" aria-pressed={script === s} onClick={() => switchScript(s)} className={`min-h-11 px-4 font-jp text-lg font-bold ${script === s ? 'bg-ink text-paper' : ''}`}>
              {s === 'hiragana' ? 'ひらがな' : 'カタカナ'}
            </button>
          ))}
        </div>
      </header>
      {summary && <p className="mb-6 border-l-4 border-red bg-muted p-4" role="status">Drill: {summary.correct} of {summary.total} correct in {summary.seconds}s.{summary.missed.length ? ` Review: ${[...new Set(summary.missed.map((m) => m.prompt))].join('、')}` : ' Clean run.'}</p>}

      <div className="grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
        <div>
          <p className="label text-soft">{learned} of {groupItems(groups).length} strong · <span className="text-blue">underline</span> = strong, <span className="text-red">dot</span> = needs work</p>
          {groups.map((g) => (
            <section key={g.id} className="mt-6" aria-labelledby={`g-${g.id}`}>
              <div className="flex items-baseline justify-between border-t border-ink pt-2">
                <h2 id={`g-${g.id}`} className="label">{g.label}</h2>
                <label className="label flex min-h-11 cursor-pointer items-center gap-2 text-soft">
                  <input type="checkbox" checked={chosen.includes(g.id)} onChange={(e) => setChosen((c) => (e.target.checked ? [...c, g.id] : c.filter((x) => x !== g.id)))} /> In drill
                </label>
              </div>
              <div className="mt-2 grid gap-px border border-line bg-line" style={{ gridTemplateColumns: `repeat(${Math.max(...g.rows.map((r) => r.length))}, minmax(0, 1fr))` }}>
                {g.rows.flatMap((row, ri) => {
                  const width = Math.max(...g.rows.map((r) => r.length))
                  const cells = [...row, ...Array(width - row.length).fill(null)] as (KanaItem | null)[]
                  return cells.map((item, ci) => {
                    if (!item) return <span key={`${ri}-${ci}`} className="bg-paper" aria-hidden />
                    const st = strength.get(kanaConcept(script, item))
                    const isSel = item[0] === selected[0]
                    return (
                      <button
                        key={`${ri}-${ci}`}
                        type="button"
                        aria-pressed={isSel}
                        aria-label={`${item[0]}, ${item[1]}${st ? `, ${st}` : ''}`}
                        onClick={() => setSelected(item)}
                        className={`relative flex min-h-16 flex-col items-center justify-center py-2 ${isSel ? 'bg-red text-[#f4f0e7]' : 'bg-paper hover:bg-muted'}`}
                      >
                        <span lang="ja" className={`font-jp text-2xl font-bold ${st === 'strong' && !isSel ? 'underline decoration-blue decoration-2 underline-offset-4' : ''}`}>{item[0]}</span>
                        <span className={`text-[0.7rem] ${isSel ? '' : 'text-soft'}`}>{item[1]}</span>
                        {st === 'weak' && <span aria-hidden className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-red" />}
                      </button>
                    )
                  })
                })}
              </div>
            </section>
          ))}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button type="button" className="btn btn-solid" disabled={!items.length} onClick={() => { setSummary(null); setDrill(kanaDrill(script, items, String(Date.now()))) }}>
              Drill {items.length} kana <span aria-hidden>→</span>
            </button>
            <button type="button" className="btn" disabled={!items.length} onClick={() => {
              const weak = items.filter((i) => strength.get(kanaConcept(script, i)) !== 'strong')
              setSummary(null)
              setDrill(kanaDrill(script, weak.length ? weak : items, String(Date.now()), 16))
            }}>Drill what isn’t strong yet</button>
          </div>
        </div>

        <article className="fade-up h-fit lg:sticky lg:top-8" key={selected[0]}>
          <div className="flex items-end gap-6 border-t border-ink pt-4">
            <p lang="ja" className="font-jp-serif text-[8rem] leading-none font-black md:text-[10rem]">{selected[0]}</p>
            <div className="pb-4">
              <p className="label text-soft">Reading</p>
              <p className="font-display text-5xl tracking-tight">{selected[1]}</p>
              {selected[2] && <p className="mt-1 text-sm text-soft">Also typed: {selected[2].join(', ')}</p>}
            </div>
          </div>
          <div className="mt-4"><AudioButton text={selected[0]} label="Hear it" /></div>
          <section className="mt-6">
            <h2 className="label text-soft">Stroke order</h2>
            <div className="mt-3"><StrokeOrder text={selected[0]} size={single ? 200 : 150} /></div>
          </section>
          {single && strokes?.[selected[0]] && <TracePad char={selected[0]} strokes={strokes[selected[0]]!.length} />}
        </article>
      </div>
    </div>
  )
}
