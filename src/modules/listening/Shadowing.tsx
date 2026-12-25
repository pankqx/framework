import { useEffect, useRef, useState } from 'react'
import { JP, plain } from '@/components/JP'
import { useTts } from '@/components/AudioButton'
import { SCENARIOS, SHADOWING_LINES } from '@/content/japan'
import { bestMatch } from '@/lib/match'
import { listenOnce, recognitionConstructor, speak } from '@/lib/speech'
import { newId } from '@/lib/id'
import { useUpdateLearner } from '@/modules/learner/hooks'

const recorderSupported = () => typeof window !== 'undefined' && 'MediaRecorder' in window && !!navigator.mediaDevices?.getUserMedia
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

/**
 * Shadowing: hear a line, say it with the voice or straight after it, then compare your own
 * recording with the model. Recordings stay in this tab's memory and are never uploaded.
 */
export function Shadowing() {
  const tts = useTts()
  const update = useUpdateLearner()
  const [scenario, setScenario] = useState('all')
  const lines = SHADOWING_LINES.filter((l) => scenario === 'all' || l.scenario === scenario)
  const [i, setI] = useState(0)
  const [rate, setRate] = useState(0.8)
  const [busy, setBusy] = useState<string | null>(null)
  const [clip, setClip] = useState<string | null>(null)
  const [check, setCheck] = useState<string | null>(null)
  const [reps, setReps] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const stopRef = useRef<(() => void) | null>(null)
  const item = lines[Math.min(i, lines.length - 1)]!
  const text = plain(item.line[0])

  useEffect(() => {
    setClip((old) => { if (old) URL.revokeObjectURL(old); return null })
    setCheck(null)
    setError(null)
  }, [i, scenario])
  useEffect(() => () => stopRef.current?.(), [])

  const loop = async (times: number) => {
    setBusy('loop')
    for (let n = 0; n < times; n++) {
      if (!(await speak(text, rate))) break
      await wait(900)
    }
    setBusy(null)
  }

  /** Records the microphone while `during` runs, plus a tail so the learner can finish. */
  const record = async (kind: 'shadow' | 'repeat') => {
    setError(null)
    let stream: MediaStream
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    } catch {
      setError('The microphone is blocked or unavailable. Allow it for this site to record yourself.')
      return
    }
    setBusy(kind)
    const rec = new MediaRecorder(stream)
    const chunks: Blob[] = []
    rec.ondataavailable = (e) => chunks.push(e.data)
    const done = new Promise<void>((resolve) => { rec.onstop = () => resolve() })
    stopRef.current = () => { if (rec.state !== 'inactive') rec.stop(); stream.getTracks().forEach((t) => t.stop()) }
    if (kind === 'repeat') await speak(text, rate)
    rec.start()
    if (kind === 'shadow') await speak(text, rate)
    else await wait(Math.max(2500, [...text].length * 220))
    await wait(kind === 'shadow' ? 1200 : 300)
    stopRef.current()
    await done
    stopRef.current = null
    setClip((old) => { if (old) URL.revokeObjectURL(old); return URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' })) })
    setReps((r) => r + 1)
    setBusy(null)
  }

  const recognise = async () => {
    setBusy('check')
    const r = await listenOnce()
    setBusy(null)
    if (!r.ok) return setCheck(r.reason === 'denied' ? 'Microphone access was refused.' : r.reason === 'no-speech' ? 'No speech was heard. Try again.' : 'Speech recognition is not available in this browser.')
    const m = bestMatch(r.transcript, [item.line[0]])
    setCheck(`Heard “${r.transcript}”. ${m.level === 'match' ? 'Recognised as the line.' : m.level === 'close' ? 'Close: most of it was recognised.' : 'Not recognised as this line yet.'}`)
    update.mutate((s) => void s.attempts.push({ id: newId(), exerciseKey: `shadow:${text}`, conceptKey: `speaking.shadow.${text}`, conceptLabel: `Shadowing: ${text}`, skill: 'speaking', level: 'n5', response: r.transcript, isCorrect: m.level !== 'different', attemptedAt: new Date().toISOString() }))
  }

  return (
    <section className="mt-8">
      <p className="border-l-2 border-blue pl-3 text-sm leading-relaxed text-soft">
        Shadowing means speaking along with a voice, matching its rhythm and melody. Start slow, with the text visible; finish at full speed without it. Use headphones for “Speak along” so the recording catches only you. Recordings stay in this browser tab and are never uploaded.
      </p>
      {tts !== 'ready' && <p className="mt-3 border-l-2 border-red pl-3 text-sm text-soft">No Japanese voice on this device, so there is nothing to shadow here. Add a Japanese voice in your system settings.</p>}

      <div className="mt-6 flex flex-wrap items-end gap-4">
        <label className="label text-soft">Situation
          <select className="mt-1 block min-h-11 border border-line bg-paper px-3 font-sans text-base normal-case tracking-normal text-ink" value={scenario} onChange={(e) => { setScenario(e.target.value); setI(0) }}>
            <option value="all">All situations ({SHADOWING_LINES.length} lines)</option>
            {SCENARIOS.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
          </select>
        </label>
        <fieldset className="flex border border-ink">
          <legend className="label mb-1 text-soft">Speed</legend>
          {[0.6, 0.8, 1].map((r) => (
            <button key={r} type="button" aria-pressed={rate === r} onClick={() => setRate(r)} className={`label min-h-11 px-3 ${rate === r ? 'bg-ink text-paper' : ''}`}>{r === 1 ? 'Natural' : `${r}×`}</button>
          ))}
        </fieldset>
      </div>

      <div className="mt-6 border-t border-ink pt-4">
        <p className="label text-soft">Line {Math.min(i, lines.length - 1) + 1} / {lines.length} · repetitions this session: {reps}</p>
        <p className="mt-4 text-3xl leading-[2.1]"><JP text={item.line[0]} /></p>
        <p className="text-soft">{item.line[1]}</p>

        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" className="btn" disabled={tts !== 'ready' || !!busy} onClick={() => void speak(text, rate)}>▶ Listen</button>
          <button type="button" className="btn" disabled={tts !== 'ready' || !!busy} onClick={() => loop(3)}>{busy === 'loop' ? 'Playing…' : '▶ ×3'}</button>
          <button type="button" className="btn btn-solid" disabled={tts !== 'ready' || !recorderSupported() || !!busy} onClick={() => record('shadow')}>{busy === 'shadow' ? '● Recording…' : '● Speak along'}</button>
          <button type="button" className="btn" disabled={tts !== 'ready' || !recorderSupported() || !!busy} onClick={() => record('repeat')}>{busy === 'repeat' ? '● Your turn…' : '● Repeat after'}</button>
          {recognitionConstructor() && <button type="button" className="btn" disabled={!!busy} onClick={recognise}>{busy === 'check' ? '● Listening…' : 'Check with recogniser'}</button>}
        </div>
        {!recorderSupported() && <p className="mt-3 text-sm text-soft">This browser cannot record audio, so you can listen and repeat but not play yourself back.</p>}
        {error && <p className="mt-3 border-l-2 border-red pl-3 text-sm" role="alert">{error}</p>}
        {clip && (
          <div className="mt-5 border-l-4 border-blue bg-muted p-4">
            <p className="label">Compare</p>
            <div className="mt-2 flex flex-wrap items-center gap-4">
              <button type="button" className="label min-h-11 border-b border-ink" onClick={() => void speak(text, rate)}>▶ Model</button>
              <audio controls src={clip} className="max-w-full" aria-label="Your recording" />
            </div>
            <p className="mt-2 text-sm text-soft">Listen for the length of long vowels and small っ, and where the voice rises and falls.</p>
          </div>
        )}
        {check && <p className="mt-4 border-l-4 border-red bg-muted p-4" role="status">{check}</p>}

        <div className="mt-6 flex gap-3">
          <button type="button" className="btn" disabled={i === 0} onClick={() => setI(i - 1)}>← Previous</button>
          <button type="button" className="btn" disabled={i >= lines.length - 1} onClick={() => setI(i + 1)}>Next →</button>
        </div>
      </div>
    </section>
  )
}
