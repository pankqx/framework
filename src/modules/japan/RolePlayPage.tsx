import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { JP, plain } from '@/components/JP'
import { useTts } from '@/components/AudioButton'
import { scenarioBySlug, type Line, type Scenario } from '@/content/japan'
import { shuffled } from '@/modules/exercises/evaluate'
import { bestMatch, type MatchLevel } from '@/lib/match'
import { listenOnce, recognitionConstructor, speak, type ListenResult } from '@/lib/speech'
import { newId } from '@/lib/id'
import { useLearner, useUpdateLearner } from '@/modules/learner/hooks'
import { newCard } from '@/modules/revision/srs'

type Mode = 'choose' | 'speak'
type Bubble = { who: 'them' | 'you' | 'situation'; line?: Line; text?: string }

export default function RolePlayPage() {
  const { slug } = useParams()
  const scenario = slug ? scenarioBySlug(slug) : undefined
  if (!scenario) return <Navigate to="/app/japan" replace />
  return <RolePlay key={scenario.slug} scenario={scenario} />
}

function RolePlay({ scenario }: { scenario: Scenario }) {
  const update = useUpdateLearner()
  const { data } = useLearner()
  const tts = useTts()
  const canListen = recognitionConstructor() !== null
  const [mode, setMode] = useState<Mode>('choose')
  const [hideText, setHideText] = useState(false)
  const [run, setRun] = useState(0)
  const [index, setIndex] = useState(0)
  const [log, setLog] = useState<Bubble[]>([])
  const [answered, setAnswered] = useState(false)
  const [picked, setPicked] = useState<string | null>(null)
  const [firstTry, setFirstTry] = useState<boolean[]>([])
  const missedThisStep = useRef(false)
  const startedAt = useRef(new Date())
  const [heard, setHeard] = useState<(ListenResult & { level?: MatchLevel; score?: number }) | null>(null)
  const [listening, setListening] = useState(false)
  const [showModel, setShowModel] = useState(false)
  const end = useRef<HTMLDivElement>(null)

  const step = scenario.steps[index]
  const finished = index >= scenario.steps.length
  const options = useMemo(
    () => (step ? shuffled([{ text: step.reply[0]![0], en: step.reply[0]![1], why: step.why, ok: true }, ...step.wrong.map(([text, en, why]) => ({ text, en, why, ok: false }))], `${scenario.slug}-${index}-${run}`) : []),
    [step, scenario.slug, index, run],
  )

  // Each new step: show the situation and the other person's line, and play it.
  useEffect(() => {
    if (!step) return
    const add: Bubble[] = []
    if (step.situation) add.push({ who: 'situation', text: step.situation })
    if (step.them) add.push({ who: 'them', line: step.them })
    setLog((l) => [...l, ...add])
    setAnswered(false)
    setPicked(null)
    setHeard(null)
    setShowModel(false)
    missedThisStep.current = false
    if (step.them && tts === 'ready') void speak(plain(step.them[0]))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, run])

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [log, answered, heard])

  const record = (ok: boolean, response: string) =>
    update.mutate((s) => {
      s.attempts.push({
        id: newId(), exerciseKey: `scenario:${scenario.slug}:${index}`, conceptKey: `scenario.${scenario.slug}.${index}`,
        conceptLabel: `${scenario.title}: ${plain(step!.reply[0]![0])}`, skill: mode === 'speak' ? 'speaking' : 'listening', level: 'n5',
        response, isCorrect: ok, attemptedAt: new Date().toISOString(),
      })
    })

  const accept = (line: Line) => {
    setLog((l) => [...l, { who: 'you', line }])
    setFirstTry((f) => [...f, !missedThisStep.current])
    setAnswered(true)
  }

  const choose = (o: (typeof options)[number]) => {
    if (answered) return
    setPicked(o.text)
    record(o.ok, o.text)
    if (o.ok) accept([o.text, o.en])
    else missedThisStep.current = true
  }

  const speakNow = async () => {
    setListening(true)
    setHeard(null)
    const r = await listenOnce()
    setListening(false)
    if (!r.ok) return setHeard(r)
    const m = bestMatch(r.transcript, step!.reply.map((x) => x[0]))
    setHeard({ ...r, level: m.level, score: m.score })
    record(m.level !== 'different', r.transcript)
    if (m.level === 'different') missedThisStep.current = true
    else accept(step!.reply.find((x) => x[0] === m.target) ?? step!.reply[0]!)
  }

  const next = () => {
    if (index + 1 >= scenario.steps.length)
      update.mutate((s) => void s.sessions.push({ id: newId(), kind: 'speaking', startedAt: startedAt.current.toISOString(), endedAt: new Date().toISOString() }))
    setIndex((i) => i + 1)
  }

  const restart = (m: Mode = mode) => {
    setMode(m)
    setLog([])
    setFirstTry([])
    setIndex(0)
    setRun((r) => r + 1)
    startedAt.current = new Date()
  }

  const phraseLines = scenario.steps.flatMap((s) => [...(s.them ? [s.them] : []), s.reply[0]!])
  const have = new Set((data?.cards ?? []).map((c) => c.conceptKey))
  const phraseKey = (l: Line) => `phrase:${plain(l[0])}`
  const missingCards = phraseLines.filter((l) => !have.has(phraseKey(l)))

  return (
    <div className="mx-auto max-w-3xl px-5 py-8 md:px-10 md:py-12">
      <Link to="/app/japan" className="label inline-flex min-h-11 items-center text-soft">← Live in Japan</Link>
      <header className="mt-2 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p lang="ja" className="font-jp-serif text-6xl font-black">{scenario.jp}</p>
          <h1 className="mt-2 font-display text-3xl tracking-tight">{scenario.title}</h1>
          <p className="text-sm text-soft">You are talking to: {scenario.role}</p>
        </div>
        <div className="flex border border-ink" role="group" aria-label="How you answer">
          {(['choose', 'speak'] as const).map((m) => (
            <button key={m} type="button" aria-pressed={mode === m} onClick={() => restart(m)} className={`label min-h-11 px-4 ${mode === m ? 'bg-ink text-paper' : ''}`}>{m === 'choose' ? 'Choose' : 'Speak'}</button>
          ))}
        </div>
      </header>

      <p className="mt-4 leading-relaxed">{scenario.intro}</p>
      <details className="mt-4 border-l-4 border-blue bg-muted p-4">
        <summary className="label cursor-pointer">Good to know in Japan</summary>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">{scenario.culture.map((c) => <li key={c}><JP text={c} className="!font-sans" /></li>)}</ul>
      </details>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
        <label className="label flex min-h-11 cursor-pointer items-center gap-2 text-soft"><input type="checkbox" checked={hideText} onChange={(e) => setHideText(e.target.checked)} /> Listening challenge: hide their words</label>
      </div>
      {tts !== 'ready' && <p className="mt-2 border-l-2 border-red pl-3 text-sm text-soft">No Japanese voice on this device, so lines cannot be played aloud. Read them instead.</p>}
      {mode === 'speak' && !canListen && <p className="mt-2 border-l-2 border-red pl-3 text-sm text-soft">This browser has no speech recognition (it works in Chrome, Edge and Safari). Say your reply aloud, then use “Show the model answer” to check yourself.</p>}

      <div className="mt-6 space-y-3" aria-live="polite">
        {log.map((b, i) => (
          <ChatBubble key={i} bubble={b} hideText={hideText && b.who === 'them'} canPlay={tts === 'ready'} />
        ))}
        <div ref={end} />
      </div>

      {!finished && step && (
        <section className="mt-6 border-t border-ink pt-4" aria-label="Your turn">
          <p className="label text-soft">Your turn · {index + 1} / {scenario.steps.length}</p>
          {mode === 'choose' && (
            <ul className="mt-3 grid gap-2">
              {options.map((o) => {
                const state = picked === o.text ? (o.ok ? 'right' : 'wrong') : answered && o.ok ? 'right' : null
                return (
                  <li key={o.text}>
                    <button type="button" disabled={answered} onClick={() => choose(o)} className={`w-full border p-3 text-left transition-colors ${state === 'right' ? 'border-blue bg-muted' : state === 'wrong' ? 'border-red' : 'border-line hover:border-ink'}`}>
                      <JP text={o.text} className="text-xl" />
                      {(state || answered) && <span className="mt-1 block text-sm text-soft">{o.en} — {o.why}</span>}
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
          {mode === 'speak' && !answered && (
            <div className="mt-3">
              <p>Say in Japanese: <strong>{step.reply[0]![1]}</strong></p>
              <div className="mt-3 flex flex-wrap gap-3">
                <button type="button" className="btn btn-solid" disabled={!canListen || listening} onClick={speakNow}>{listening ? '● Listening…' : '● Speak'}</button>
                <button type="button" className="btn" onClick={() => setShowModel(true)}>Show the model answer</button>
              </div>
              {showModel && (
                <div className="mt-4 border-l-4 border-blue bg-muted p-4">
                  <p><JP text={step.reply[0]![0]} className="text-2xl" /></p>
                  <p className="mt-1 text-sm text-soft">{step.why}</p>
                  <button type="button" className="label mt-3 min-h-11 border-b border-ink" onClick={() => { if (!missedThisStep.current) { missedThisStep.current = true; record(false, '(model answer shown)') } accept(step.reply[0]!) }}>I said it — continue</button>
                </div>
              )}
              {heard && (
                <div className="mt-4 border-l-4 border-red bg-muted p-4" role="status">
                  {heard.ok ? (
                    <>
                      <p>Heard: <span lang="ja" className="font-jp text-xl font-bold">{heard.transcript}</span></p>
                      <p className="mt-1 text-sm">{heard.level === 'different' ? 'That is not close to the expected reply yet. Listen to the model and try again.' : 'Close enough to be understood.'}</p>
                    </>
                  ) : (
                    <p>{heard.reason === 'denied' ? 'Microphone access was refused. Allow it for this site and try again.' : heard.reason === 'no-speech' ? 'No speech was heard. Try again a little closer to the microphone.' : 'Speech recognition is not available right now.'}</p>
                  )}
                </div>
              )}
            </div>
          )}
          {answered && (
            <div className="mt-4">
              {mode === 'speak' && heard?.ok && <p className="text-sm text-soft">{step.why}</p>}
              <button type="button" className="btn btn-solid mt-3" onClick={next}>{index + 1 >= scenario.steps.length ? 'Finish' : 'Next'} <span aria-hidden>→</span></button>
            </div>
          )}
        </section>
      )}

      {finished && (
        <section className="fade-up mt-8 border-t-4 border-red pt-4" aria-label="Result">
          <p className="font-display text-3xl tracking-tight">{firstTry.filter(Boolean).length} of {scenario.steps.length} on the first try</p>
          <p className="mt-1 text-soft">{firstTry.every(Boolean) ? 'Clean conversation. Try it in Speak mode, or with their words hidden.' : 'Run it again until every exchange feels automatic.'}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" className="btn btn-solid" onClick={() => restart()}>Again</button>
            {mode === 'choose' && <button type="button" className="btn" onClick={() => restart('speak')}>Again, speaking</button>}
            <button type="button" className="btn" disabled={!missingCards.length} onClick={() => update.mutate((s) => { const now = new Date(); const keys = new Set(s.cards.map((c) => c.conceptKey)); for (const l of phraseLines) if (!keys.has(phraseKey(l))) { keys.add(phraseKey(l)); s.cards.push(newCard('vocabulary', phraseKey(l), plain(l[0]), l[1], now, plain(l[0], 'kana') !== plain(l[0]) ? plain(l[0], 'kana') : undefined)) } })}>
              {missingCards.length ? `Add ${missingCards.length} phrases to revision` : 'Phrases in revision'}
            </button>
            <Link to="/app/listening?tab=shadow" className="btn">Shadow these lines</Link>
          </div>
        </section>
      )}
    </div>
  )
}

function ChatBubble({ bubble, hideText, canPlay }: { bubble: Bubble; hideText: boolean; canPlay: boolean }) {
  const [showEn, setShowEn] = useState(false)
  const [reveal, setReveal] = useState(false)
  if (bubble.who === 'situation') return <p className="text-center text-sm text-soft italic">{bubble.text}</p>
  const line = bubble.line!
  const mine = bubble.who === 'you'
  return (
    <div className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
      <div className={`fade-up max-w-[85%] border p-3 ${mine ? 'border-ink bg-ink text-paper' : 'border-line bg-muted'}`}>
        {hideText && !reveal ? (
          <button type="button" className="label min-h-11 border-b border-current" onClick={() => setReveal(true)}>Show what they said</button>
        ) : (
          <p className="text-xl leading-[2]"><JP text={line[0]} /></p>
        )}
        <div className="mt-1 flex flex-wrap items-center gap-3">
          {canPlay && <button type="button" className="label min-h-11" aria-label="Play this line" onClick={() => void speak(plain(line[0]))}>▶ Play</button>}
          <button type="button" className="label min-h-11" aria-pressed={showEn} onClick={() => setShowEn(!showEn)}>{showEn ? line[1] : 'English'}</button>
        </div>
      </div>
    </div>
  )
}
