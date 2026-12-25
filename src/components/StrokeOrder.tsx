import { useEffect, useRef, useState } from 'react'

type StrokeMap = Record<string, string[]>
let cache: StrokeMap | null = null
let pending: Promise<StrokeMap> | null = null

/** Loads the KanjiVG stroke paths once, on first use (kept out of the main bundle). */
export function loadStrokes(): Promise<StrokeMap> {
  if (cache) return Promise.resolve(cache)
  pending ??= import('@/content/strokes.json').then((m) => (cache = (m.default as { strokes: StrokeMap }).strokes))
  return pending
}

export function useStrokes(): StrokeMap | null {
  const [map, setMap] = useState<StrokeMap | null>(cache)
  useEffect(() => {
    if (!map) loadStrokes().then(setMap).catch(() => setMap({}))
  }, [map])
  return map
}

const startOf = (d: string) => {
  const m = /^M\s*([\d.]+)[ ,]([\d.]+)/.exec(d)
  return m ? { x: Number(m[1]), y: Number(m[2]) } : { x: 0, y: 0 }
}

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/**
 * Animated stroke order for one or more characters (kana or kanji), from KanjiVG.
 * Step through stroke by stroke, or watch it draw. Numbers mark where each stroke starts.
 */
export function StrokeOrder({ text, size = 180 }: { text: string; size?: number }) {
  const map = useStrokes()
  const chars = [...text]
  const total = map ? chars.reduce((n, c) => n + (map[c]?.length ?? 0), 0) : 0
  const [shown, setShown] = useState(total)
  const [run, setRun] = useState(0)
  const [numbers, setNumbers] = useState(true)
  /** The newest stroke is highlighted only while the learner is playing or stepping through. */
  const [active, setActive] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    setShown(total)
    setActive(false)
    return () => window.clearInterval(timer.current)
  }, [text, total])

  if (!map) return <div style={{ width: size, height: size }} className="grid place-items-center border border-line text-xs text-soft">Loading strokes…</div>
  const missing = chars.filter((c) => !map[c])
  if (missing.length === chars.length) return <p className="text-sm text-soft">No stroke data for {text}.</p>

  const play = () => {
    window.clearInterval(timer.current)
    if (reducedMotion()) return setShown(total)
    setActive(true)
    setShown(0)
    setRun((r) => r + 1)
    let n = 0
    timer.current = window.setInterval(() => {
      n += 1
      setShown(n)
      if (n >= total) window.clearInterval(timer.current)
    }, 650)
  }

  let index = 0
  return (
    <figure className="w-fit">
      <div className="flex gap-1" role="img" aria-label={`Stroke order of ${text}: ${total} strokes. Showing ${Math.min(shown, total)}.`}>
        {chars.map((c, ci) => {
          const paths = map[c] ?? []
          return (
            <svg key={`${c}-${ci}`} viewBox="0 0 109 109" width={size} height={size} className="border border-line bg-paper text-ink">
              <line x1="54.5" y1="0" x2="54.5" y2="109" className="stroke-line" strokeDasharray="2 3" strokeWidth="0.6" />
              <line x1="0" y1="54.5" x2="109" y2="54.5" className="stroke-line" strokeDasharray="2 3" strokeWidth="0.6" />
              {paths.map((d, i) => <path key={`g${i}`} d={d} fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />)}
              {paths.map((d, i) => {
                const n = index++
                if (n >= shown) return null
                const latest = active && n === shown - 1
                return (
                  <path
                    key={`s${i}-${run}`}
                    d={d}
                    pathLength={1}
                    fill="none"
                    stroke={latest ? 'var(--red)' : 'currentColor'}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={run ? 'kvg-draw' : undefined}
                  />
                )
              })}
              {numbers &&
                paths.map((d, i) => {
                  const p = startOf(d)
                  return (
                    <text key={`n${i}`} x={Math.max(4, p.x - 4)} y={Math.max(9, p.y - 2)} fontSize="8" className="fill-blue font-sans" aria-hidden>
                      {i + 1}
                    </text>
                  )
                })}
            </svg>
          )
        })}
      </div>
      <figcaption className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
        <button type="button" className="label min-h-11 border-b border-ink" onClick={play}>▶ Play</button>
        <button type="button" className="label min-h-11 border-b border-ink" onClick={() => { setActive(true); setShown((s) => (s >= total ? 1 : s + 1)) }}>Next stroke</button>
        <button type="button" className="label min-h-11 border-b border-ink" aria-pressed={numbers} onClick={() => setNumbers(!numbers)}>Numbers: {numbers ? 'on' : 'off'}</button>
        <span className="text-xs text-soft" aria-live="polite">{Math.min(shown, total)} / {total} strokes</span>
      </figcaption>
    </figure>
  )
}

/** Faint stroke paths used as a tracing guide behind a drawing pad. */
export function StrokeGuide({ char }: { char: string }) {
  const map = useStrokes()
  const paths = map?.[char]
  if (!paths) return <span lang="ja" aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center font-jp-serif text-[220px] leading-none font-black opacity-10">{char}</span>
  return (
    <svg viewBox="0 0 109 109" aria-hidden className="pointer-events-none absolute inset-0 h-full w-full text-ink opacity-20">
      {paths.map((d, i) => <path key={i} d={d} fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />)}
    </svg>
  )
}

/** Free-hand tracing over the KanjiVG guide. It counts strokes; it does not judge their shape. */
export function TracePad({ char, strokes }: { char: string; strokes: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const drawing = useRef(false)
  const [count, setCount] = useState(0)
  const [guide, setGuide] = useState(true)
  const clear = () => {
    const c = ref.current
    c?.getContext('2d')?.clearRect(0, 0, c.width, c.height)
    setCount(0)
  }
  useEffect(clear, [char])
  const pos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    return [((e.clientX - r.left) / r.width) * 300, ((e.clientY - r.top) / r.height) * 300] as const
  }
  return (
    <section className="mt-8">
      <h2 className="label text-soft">Writing practice</h2>
      <div className="relative mt-3 aspect-square w-full max-w-[300px] border border-ink bg-paper">
        {guide && <StrokeGuide char={char} />}
        <canvas
          ref={ref}
          width={300}
          height={300}
          className="absolute inset-0 h-full w-full touch-none text-ink"
          aria-label={`Drawing area for ${char}. Trace the character with your finger, pen or mouse.`}
          onPointerDown={(e) => {
            drawing.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
            const ctx = e.currentTarget.getContext('2d')!
            const [x, y] = pos(e)
            ctx.lineWidth = 10
            ctx.lineCap = 'round'
            ctx.lineJoin = 'round'
            ctx.strokeStyle = getComputedStyle(e.currentTarget).color
            ctx.beginPath()
            ctx.moveTo(x, y)
          }}
          onPointerMove={(e) => {
            if (!drawing.current) return
            const ctx = e.currentTarget.getContext('2d')!
            const [x, y] = pos(e)
            ctx.lineTo(x, y)
            ctx.stroke()
          }}
          onPointerUp={() => {
            if (drawing.current) {
              drawing.current = false
              setCount((n) => n + 1)
            }
          }}
        />
      </div>
      <p className="mt-2 text-sm" aria-live="polite">
        Strokes drawn: <strong>{count}</strong> / {strokes}
        {count === strokes ? ' — stroke count matches.' : count > strokes ? ' — too many strokes; clear and try again.' : ''}
      </p>
      <div className="mt-2 flex gap-4">
        <button type="button" className="label min-h-11 border-b border-ink" onClick={clear}>Clear</button>
        <button type="button" className="label min-h-11 border-b border-ink" aria-pressed={guide} onClick={() => setGuide(!guide)}>Guide: {guide ? 'on' : 'off'}</button>
      </div>
    </section>
  )
}
