import { Link } from 'react-router-dom'
import { SCENARIOS } from '@/content/japan'
import { useLearner } from '@/modules/learner/hooks'

/** Hub for real-life role-plays: one card per situation, with the learner's best result. */
export default function JapanPage() {
  const { data } = useLearner()
  const done = (slug: string) => {
    const a = (data?.attempts ?? []).filter((x) => x.conceptKey.startsWith(`scenario.${slug}.`))
    if (!a.length) return null
    const steps = new Set(a.map((x) => x.conceptKey))
    const right = new Set(a.filter((x) => x.isCorrect).map((x) => x.conceptKey))
    return { tried: steps.size, right: right.size }
  }
  return (
    <div className="px-5 py-8 md:px-10 md:py-12">
      <p lang="ja" className="font-jp-serif text-7xl font-black md:text-8xl">日本で</p>
      <h1 className="mt-3 font-display text-4xl tracking-tight">Live in Japan</h1>
      <p className="mt-2 max-w-2xl text-soft">
        Role-play the conversations of your first weeks in Japan. Listen to the other person, then choose or say your reply. Every answer is explained, and the cultural notes tell you what the phrasebook leaves out.
      </p>
      <ol className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-3">
        {SCENARIOS.map((s, i) => {
          const r = done(s.slug)
          return (
            <li key={s.slug}>
              <Link to={`/app/japan/${s.slug}`} className="group flex h-full min-h-44 flex-col justify-between gap-4 bg-paper p-5 hover:bg-muted">
                <div className="flex items-start justify-between gap-3">
                  <span className="label text-soft">{String(i + 1).padStart(2, '0')} · {s.role}</span>
                  <span lang="ja" className="font-jp-serif text-3xl font-black text-red">{s.jp}</span>
                </div>
                <div>
                  <h2 className="font-display text-2xl tracking-tight group-hover:text-red">{s.title}</h2>
                  <p className="mt-1 text-sm text-soft">{s.steps.length} exchanges{r ? ` · ${r.right}/${s.steps.length} answered well` : ''}</p>
                </div>
              </Link>
            </li>
          )
        })}
      </ol>
      <p className="mt-6 border-l-2 border-blue pl-3 text-sm leading-relaxed text-soft">
        Voices are your device’s speech synthesis, not native recordings. Speaking checks use your browser’s speech recogniser: they show whether you were understood, not a pronunciation score.
      </p>
    </div>
  )
}
