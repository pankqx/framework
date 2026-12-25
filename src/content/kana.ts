import { mcq, typed, type Exercise } from '@/modules/exercises/types'
import { shuffled } from '@/modules/exercises/evaluate'
import type { Lesson } from '@/modules/lessons/types'

const ROMAJI = ['a i u e o', 'ka ki ku ke ko', 'sa shi su se so', 'ta chi tsu te to', 'na ni nu ne no', 'ha hi fu he ho', 'ma mi mu me mo', 'ya yu yo', 'ra ri ru re ro', 'wa o n'].map((r) => r.split(' '))
const HIRA = ['あいうえお', 'かきくけこ', 'さしすせそ', 'たちつてと', 'なにぬねの', 'はひふへほ', 'まみむめも', 'やゆよ', 'らりるれろ', 'わをん'].map((r) => [...r])
const KATA = ['アイウエオ', 'カキクケコ', 'サシスセソ', 'タチツテト', 'ナニヌネノ', 'ハヒフヘホ', 'マミムメモ', 'ヤユヨ', 'ラリルレロ', 'ワヲン'].map((r) => [...r])
const ROW_NAME = ['vowels', 'K', 'S', 'T', 'N', 'H', 'M', 'Y', 'R', 'W + ん']

const HIRA_WORDS: [string, string, string][][] = [
  [['あい', 'ai', 'love'], ['いえ', 'ie', 'house']],
  [['あかい', 'akai', 'red'], ['えき', 'eki', 'station']],
  [['すし', 'sushi', 'sushi'], ['あさ', 'asa', 'morning']],
  [['て', 'te', 'hand'], ['つくえ', 'tsukue', 'desk']],
  [['なに', 'nani', 'what'], ['いぬ', 'inu', 'dog']],
  [['はな', 'hana', 'flower'], ['ふね', 'fune', 'boat']],
  [['みみ', 'mimi', 'ear'], ['むし', 'mushi', 'insect']],
  [['やま', 'yama', 'mountain'], ['ゆき', 'yuki', 'snow']],
  [['さくら', 'sakura', 'cherry blossom'], ['よる', 'yoru', 'night']],
  [['わたし', 'watashi', 'I / me'], ['ほん', 'hon', 'book']],
]
const KATA_WORDS: [string, string, string][][] = [
  [['エア', 'ea', 'air']],
  [['カカオ', 'kakao', 'cacao'], ['キウイ', 'kiui', 'kiwi fruit']],
  [['アイス', 'aisu', 'ice cream'], ['スイカ', 'suika', 'watermelon']],
  [['テスト', 'tesuto', 'test'], ['タコ', 'tako', 'octopus']],
  [['ネコ', 'neko', 'cat (often written in katakana)'], ['カヌー', 'kanū', 'canoe (ー lengthens the vowel)']],
  [['ヘア', 'hea', 'hair'], ['ホスト', 'hosuto', 'host']],
  [['メモ', 'memo', 'memo'], ['トマト', 'tomato', 'tomato']],
  [['タイヤ', 'taiya', 'tyre'], ['ユニフォーム', 'yunifōmu', 'uniform (uses small ォ and ー, met later)']],
  [['カメラ', 'kamera', 'camera'], ['ホテル', 'hoteru', 'hotel'], ['ミルク', 'miruku', 'milk']],
  [['ワイン', 'wain', 'wine'], ['レモン', 'remon', 'lemon']],
]

const NOTES: Record<string, string> = {
  shi: 'This sound is “shi”, not “si”.', chi: 'This sound is “chi”, not “ti”.', tsu: 'This sound is “tsu”, not “tu”.',
  fu: 'Closer to “fu” made with both lips than to an English “hu”.', n: 'ん is the only kana that is a consonant alone; it takes one full beat.',
  o: 'を is pronounced “o” and is used only as the object particle.',
}

function kanaLesson(script: 'hiragana' | 'katakana', row: number): Lesson {
  const table = script === 'hiragana' ? HIRA : KATA
  const chars = table[row]!
  const sounds = ROMAJI[row]!
  const known = table.slice(0, row + 1).flat()
  const knownSounds = ROMAJI.slice(0, row + 1).flat()
  const pool = table.flat()
  const poolSounds = ROMAJI.flat()
  const slug = `${script}-${row + 1}`
  const meta = { skill: 'kana' as const, level: 'foundation' as const }
  const concept = (i: number): [string, string] => [`kana.${script}.${sounds[i] === 'o' && row === 9 ? 'wo' : sounds[i]}`, `${chars[i]} (${sounds[i]})`]
  const say = (s: string, r: number) => (r === 9 && s === 'o' ? 'o (wo)' : s)

  const recognise: Exercise[] = chars.map((ch, i) => {
    const others = shuffled([...new Set(poolSounds)].filter((s) => s !== sounds[i]), `${slug}-r-${i}`).slice(0, 3)
    return mcq(`${slug}-read-${i}`, meta, concept(i), 'How is this character read?', ch, [
      [say(sounds[i]!, row), `${ch} is read “${sounds[i]}”. ${NOTES[sounds[i]!] ?? ''}`.trim()],
      ...others.map((s): [string, string] => [s, `“${s}” is written ${pool[poolSounds.indexOf(s)]}.`]),
    ])
  })
  const produce: Exercise[] = chars.map((ch, i) => {
    const others = shuffled(pool.filter((c) => c !== ch && poolSounds[pool.indexOf(c)] !== sounds[i]), `${slug}-p-${i}`).slice(0, 3)
    return mcq(`${slug}-find-${i}`, meta, concept(i), 'Which character has this sound?', say(sounds[i]!, row), [
      [ch, `${ch} is “${sounds[i]}”.`],
      ...others.map((c): [string, string] => [c, `${c} is read “${poolSounds[pool.indexOf(c)]}”.`]),
    ])
  })
  const typing: Exercise[] = chars.map((ch, i) =>
    typed(`${slug}-type-${i}`, meta, concept(i), 'Type the reading in romaji.', ch, row === 9 && sounds[i] === 'o' ? ['o', 'wo'] : sounds[i] === 'n' ? ['n', 'nn'] : [sounds[i]!], `${ch} is read “${sounds[i]}”. ${NOTES[sounds[i]!] ?? ''}`.trim()),
  )
  const words = (script === 'hiragana' ? HIRA_WORDS : KATA_WORDS)[row]!
  const reviewMix = row === 0 ? [] : shuffled(known.slice(0, -chars.length), `${slug}-mix`).slice(0, 2).map((ch, i) => {
    const s = knownSounds[known.indexOf(ch)]!
    return typed(`${slug}-mix-${i}`, meta, [`kana.${script}.${s}`, `${ch} (${s})`], 'Earlier row — type the reading in romaji.', ch, [s], `${ch} is read “${s}”.`)
  })

  return {
    slug,
    level: 'foundation',
    module: script,
    title: `${script === 'hiragana' ? 'Hiragana' : 'Katakana'}: the ${ROW_NAME[row]} row`,
    jp: chars.join(''),
    minutes: 8,
    objective: `Read and recognise ${chars.join(' ')} without hesitation.`,
    intro:
      script === 'hiragana'
        ? 'Hiragana is the script Japanese grammar is written in. Each character is one beat (mora) and always has the same sound.'
        : 'Katakana has the same sounds as hiragana, drawn with straighter strokes. It is used mainly for loanwords, foreign names and emphasis.',
    sections: [
      {
        heading: 'The characters',
        body: [
          `This row has ${chars.length} characters: ${chars.map((c, i) => `${c} = ${sounds[i]}`).join(', ')}.`,
          ...sounds.filter((s) => NOTES[s]).map((s) => NOTES[s]!),
          'Say each one aloud as you look at it. Every kana takes the same length of time to say.',
        ],
        examples: words.map(([jp, romaji, en]) => ({ jp, en: `${romaji} — ${en}` })),
      },
    ],
    vocab: [],
    grammar: [],
    application: `Write the row from memory on paper: ${sounds.join(', ')}. Then read the example words aloud without looking at the romaji.`,
    practice: [...recognise, ...produce.slice(0, 3)],
    assessment: [...typing, ...reviewMix],
    summary: [`${chars.join(' ')} are read ${sounds.join(', ')}.`, 'One kana, one beat, one sound.'],
  }
}

export const KANA_TABLE = { HIRA, KATA, ROMAJI }

/* ------------------------------------------------------------------ */
/* Voiced, combined and extended kana                                  */
/* ------------------------------------------------------------------ */

/** [kana, romaji used in the lesson, other accepted typings]. */
export type KanaItem = [kana: string, romaji: string, also?: string[]]

/** Hiragana sets beyond the basic 46. Katakana versions are derived with toKatakana(). */
export const VOICED: KanaItem[][] = [
  [['が', 'ga'], ['ぎ', 'gi'], ['ぐ', 'gu'], ['げ', 'ge'], ['ご', 'go'], ['ざ', 'za'], ['じ', 'ji', ['zi']], ['ず', 'zu'], ['ぜ', 'ze'], ['ぞ', 'zo']],
  [['だ', 'da'], ['ぢ', 'ji', ['di']], ['づ', 'zu', ['du']], ['で', 'de'], ['ど', 'do'], ['ば', 'ba'], ['び', 'bi'], ['ぶ', 'bu'], ['べ', 'be'], ['ぼ', 'bo'], ['ぱ', 'pa'], ['ぴ', 'pi'], ['ぷ', 'pu'], ['ぺ', 'pe'], ['ぽ', 'po']],
]
export const COMBINED: KanaItem[][] = [
  [['きゃ', 'kya'], ['きゅ', 'kyu'], ['きょ', 'kyo'], ['しゃ', 'sha', ['sya']], ['しゅ', 'shu', ['syu']], ['しょ', 'sho', ['syo']], ['ちゃ', 'cha', ['tya']], ['ちゅ', 'chu', ['tyu']], ['ちょ', 'cho', ['tyo']], ['にゃ', 'nya'], ['にゅ', 'nyu'], ['にょ', 'nyo']],
  [['ひゃ', 'hya'], ['ひゅ', 'hyu'], ['ひょ', 'hyo'], ['みゃ', 'mya'], ['みゅ', 'myu'], ['みょ', 'myo'], ['りゃ', 'rya'], ['りゅ', 'ryu'], ['りょ', 'ryo']],
  [['ぎゃ', 'gya'], ['ぎゅ', 'gyu'], ['ぎょ', 'gyo'], ['じゃ', 'ja', ['jya', 'zya']], ['じゅ', 'ju', ['jyu', 'zyu']], ['じょ', 'jo', ['jyo', 'zyo']], ['びゃ', 'bya'], ['びゅ', 'byu'], ['びょ', 'byo'], ['ぴゃ', 'pya'], ['ぴゅ', 'pyu'], ['ぴょ', 'pyo']],
]
/** Katakana-only combinations used for sounds in loanwords. */
export const KATA_EXTENDED: KanaItem[] = [
  ['ファ', 'fa'], ['フィ', 'fi'], ['フェ', 'fe'], ['フォ', 'fo'], ['ティ', 'ti'], ['ディ', 'di'], ['ウィ', 'wi'], ['ウェ', 'we'], ['ウォ', 'wo'], ['シェ', 'she'], ['チェ', 'che'], ['ジェ', 'je'],
]

/** Hiragana → katakana (the two blocks are 0x60 apart in Unicode). */
export const toKatakana = (s: string) => s.replace(/[\u3041-\u3096]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60))
const kataSet = (set: KanaItem[]): KanaItem[] => set.map(([k, r, a]) => [toKatakana(k), r, a])

interface SetSpec {
  slug: string
  script: 'hiragana' | 'katakana'
  title: string
  items: KanaItem[]
  intro: string
  body: string[]
  words: [string, string, string][]
  minutes?: number
}

/** A lesson for a set of kana that are not one row of the basic table. Same shape as kanaLesson(). */
function kanaSetLesson(spec: SetSpec): Lesson {
  const { slug, script, items } = spec
  const meta = { skill: 'kana' as const, level: 'foundation' as const }
  const conceptOf = ([k, r]: KanaItem): [string, string] => [`kana.${script}.${r}`, `${k} (${r})`]
  const romajiPool = items.map((i) => i[1])
  const recognise: Exercise[] = items.map((item, i) => {
    const [k, r] = item
    const others = shuffled([...new Set(romajiPool)].filter((x) => x !== r), `${slug}-r-${i}`).slice(0, 3)
    return mcq(`${slug}-read-${i}`, meta, conceptOf(item), 'How is this read?', k, [
      [r, `${k} is read “${r}”.`],
      ...others.map((x): [string, string] => [x, `“${x}” is written ${items.find((it) => it[1] === x)![0]}.`]),
    ])
  })
  const produce: Exercise[] = items.map((item, i) => {
    const [k, r] = item
    const others = shuffled(items.filter((it) => it[1] !== r), `${slug}-p-${i}`).slice(0, 3)
    return mcq(`${slug}-find-${i}`, meta, conceptOf(item), 'Which kana has this sound?', r, [
      [k, `${k} is “${r}”.`],
      ...others.map((it): [string, string] => [it[0], `${it[0]} is read “${it[1]}”.`]),
    ])
  })
  const typing: Exercise[] = items.map((item, i) => {
    const [k, r, also] = item
    return typed(`${slug}-type-${i}`, meta, conceptOf(item), 'Type the reading in romaji.', k, [r, ...(also ?? [])], `${k} is read “${r}”.`)
  })
  const pick = <T,>(xs: T[], n: number, seed: string) => shuffled(xs, seed).slice(0, n)
  return {
    slug,
    level: 'foundation',
    module: script,
    title: spec.title,
    jp: items.slice(0, 5).map((i) => i[0]).join(''),
    minutes: spec.minutes ?? 10,
    objective: `Read ${items.map((i) => i[0]).join(' ')} without hesitation.`,
    intro: spec.intro,
    sections: [
      {
        heading: 'The sounds',
        body: [...spec.body, items.map(([k, r]) => `${k} = ${r}`).join(', ') + '.'],
        examples: spec.words.map(([jp, romaji, en]) => ({ jp, en: `${romaji} — ${en}` })),
      },
    ],
    vocab: [],
    grammar: [],
    application: `Read each example word aloud, then cover the romaji and read them again. Write ${pick(items, 4, slug + '-app').map((i) => i[0]).join(' ')} on paper from memory.`,
    practice: [...pick(recognise, 8, slug + '-pr'), ...pick(produce, 4, slug + '-pp')],
    assessment: pick(typing, Math.min(10, typing.length), slug + '-as'),
    summary: [`${items.map(([k, r]) => `${k} ${r}`).join(', ')}.`],
  }
}

const VOICED_INTRO = 'Two small marks change a kana’s sound. The two short lines ゛ (dakuten, “voicing marks”) turn k→g, s→z, t→d, h→b. The small circle ゜ (handakuten) turns h→p.'
const COMBINED_INTRO = 'A kana ending in “i” followed by a small ゃ, ゅ or ょ makes one combined sound that takes a single beat: き + ゃ = きゃ (kya). Compare the full-size や: きや is two beats, “ki-ya”.'

const HIRA_EXTRA: Lesson[] = [
  kanaSetLesson({
    slug: 'hiragana-voiced-1', script: 'hiragana', title: 'Hiragana: voiced G and Z sounds', items: VOICED[0]!, intro: VOICED_INTRO,
    body: ['か row + ゛ = が row (g). さ row + ゛ = ざ row (z). Note じ is “ji”, not “zi”.'],
    words: [['かぎ', 'kagi', 'key'], ['かぜ', 'kaze', 'wind; a cold'], ['ごご', 'gogo', 'afternoon, p.m.'], ['みず', 'mizu', 'water'], ['ひざ', 'hiza', 'knee']],
  }),
  kanaSetLesson({
    slug: 'hiragana-voiced-2', script: 'hiragana', title: 'Hiragana: D, B and P sounds', items: VOICED[1]!, intro: VOICED_INTRO, minutes: 12,
    body: ['た row + ゛ = だ row (d). は row + ゛ = ば row (b). は row + ゜ = ぱ row (p).', 'ぢ and づ sound exactly like じ and ず. They are rare: they appear mainly when a word that starts with ち or つ is joined to another word, as in はな + ち = はなぢ (nosebleed).'],
    words: [['からだ', 'karada', 'body'], ['まど', 'mado', 'window'], ['でんわ', 'denwa', 'telephone'], ['ぶた', 'buta', 'pig'], ['えんぴつ', 'enpitsu', 'pencil'], ['つづく', 'tsuzuku', 'to continue']],
  }),
  kanaSetLesson({
    slug: 'hiragana-combined-1', script: 'hiragana', title: 'Hiragana: combined sounds with き し ち に', items: COMBINED[0]!, intro: COMBINED_INTRO, minutes: 12,
    body: ['The small ゃ ゅ ょ are written about half size, in the lower part of the square (or the right half when writing vertically).'],
    words: [['しゃしん', 'shashin', 'photograph'], ['おちゃ', 'ocha', 'green tea'], ['じしょ', 'jisho', 'dictionary'], ['かいしゃ', 'kaisha', 'company'], ['きょう', 'kyō', 'today (ょう is a long “o”)']],
  }),
  kanaSetLesson({
    slug: 'hiragana-combined-2', script: 'hiragana', title: 'Hiragana: combined sounds with ひ み り', items: COMBINED[1]!, intro: COMBINED_INTRO,
    body: ['りゃ りゅ りょ use the light Japanese “r”, a quick tap of the tongue behind the top teeth.'],
    words: [['ひゃく', 'hyaku', 'hundred'], ['りょこう', 'ryokō', 'travel'], ['りゅうがくせい', 'ryūgakusei', 'international student']],
  }),
  kanaSetLesson({
    slug: 'hiragana-combined-3', script: 'hiragana', title: 'Hiragana: voiced combined sounds', items: COMBINED[2]!, intro: COMBINED_INTRO, minutes: 12,
    body: ['Voiced kana combine in the same way: ぎ + ゃ = ぎゃ (gya), じ + ゃ = じゃ (ja), び + ゃ = びゃ (bya), ぴ + ゃ = ぴゃ (pya).'],
    words: [['じゅぎょう', 'jugyō', 'class, lesson'], ['ぎゅうにゅう', 'gyūnyū', 'milk'], ['びょういん', 'byōin', 'hospital'], ['さんびゃく', 'sanbyaku', 'three hundred'], ['でんしゃ', 'densha', 'train']],
  }),
]

const KATA_EXTRA: Lesson[] = [
  kanaSetLesson({
    slug: 'katakana-voiced-1', script: 'katakana', title: 'Katakana: voiced G and Z sounds', items: kataSet(VOICED[0]!), intro: VOICED_INTRO,
    body: ['The marks work exactly as in hiragana: カ → ガ, サ → ザ.'],
    words: [['ガム', 'gamu', 'chewing gum'], ['ゲーム', 'gēmu', 'game (ー lengthens the vowel)'], ['ピザ', 'piza', 'pizza'], ['ズボン', 'zubon', 'trousers']],
  }),
  kanaSetLesson({
    slug: 'katakana-voiced-2', script: 'katakana', title: 'Katakana: D, B and P sounds', items: kataSet(VOICED[1]!), intro: VOICED_INTRO, minutes: 12,
    body: ['タ → ダ, ハ → バ, ハ → パ. ヂ and ヅ are almost never used in loanwords.'],
    words: [['ドア', 'doa', 'door'], ['バス', 'basu', 'bus'], ['ビル', 'biru', 'building'], ['パン', 'pan', 'bread'], ['デザート', 'dezāto', 'dessert']],
  }),
  kanaSetLesson({
    slug: 'katakana-combined', script: 'katakana', title: 'Katakana: combined sounds', items: kataSet([...COMBINED[0]!, ...COMBINED[2]!.slice(3, 6)]), intro: COMBINED_INTRO, minutes: 12,
    body: ['Small ャ ュ ョ follow the same rule as in hiragana. These are the combinations you will meet most often in loanwords.'],
    words: [['シャツ', 'shatsu', 'shirt'], ['ジュース', 'jūsu', 'juice'], ['ニュース', 'nyūsu', 'news'], ['メニュー', 'menyū', 'menu'], ['チョコレート', 'chokorēto', 'chocolate']],
  }),
  kanaSetLesson({
    slug: 'katakana-extended', script: 'katakana', title: 'Katakana: sounds for loanwords', items: KATA_EXTENDED, minutes: 12,
    intro: 'Japanese borrowed sounds that its basic kana cannot spell. Katakana writes them with a full-size kana and a small vowel: フ + ァ = ファ (fa), テ + ィ = ティ (ti).',
    body: ['These combinations are written almost only in katakana. Each still takes one beat.'],
    words: [['フォーク', 'fōku', 'fork'], ['パーティー', 'pātī', 'party'], ['シェフ', 'shefu', 'chef'], ['ウェブ', 'webu', 'the web'], ['ソフトウェア', 'sofutowea', 'software']],
  }),
]

export const KANA_LESSONS: Lesson[] = [
  ...HIRA.map((_, row) => kanaLesson('hiragana', row)),
  ...HIRA_EXTRA,
  ...KATA.map((_, row) => kanaLesson('katakana', row)),
  ...KATA_EXTRA,
]

/* ------------------------------------------------------------------ */
/* Kana Dojo: chart groups and drills                                  */
/* ------------------------------------------------------------------ */

export interface KanaGroup {
  id: string
  label: string
  /** Chart rows; null marks an empty cell in the traditional table. */
  rows: (KanaItem | null)[][]
}

/** The basic table laid out the traditional way: や and わ rows have gaps. */
function basicRows(script: 'hiragana' | 'katakana'): (KanaItem | null)[][] {
  const table = script === 'hiragana' ? HIRA : KATA
  return table.map((chars, r) => {
    const items = chars.map((c, i): KanaItem => {
      const s = ROMAJI[r]![i]!
      if (r === 9 && s === 'o') return [c, 'o', ['wo']]
      if (s === 'n') return [c, 'n', ['nn']]
      return [c, s]
    })
    if (r === 7) return [items[0]!, null, items[1]!, null, items[2]!]
    if (r === 9) return [items[0]!, null, null, null, items[1]!]
    return items
  }).concat([[[script === 'hiragana' ? 'ん' : 'ン', 'n', ['nn']], null, null, null, null]])
}

const chunk = <T,>(xs: T[], n: number) => Array.from({ length: Math.ceil(xs.length / n) }, (_, i) => xs.slice(i * n, i * n + n))

export function kanaGroups(script: 'hiragana' | 'katakana'): KanaGroup[] {
  const conv = script === 'hiragana' ? (s: KanaItem[]) => s : kataSet
  const groups: KanaGroup[] = [
    { id: 'basic', label: 'Basic 46', rows: basicRows(script) },
    { id: 'voiced', label: 'Voiced ゛゜', rows: chunk(conv(VOICED.flat()), 5) },
    { id: 'combined', label: 'Combined ゃゅょ', rows: chunk(conv(COMBINED.flat()), 3) },
  ]
  if (script === 'katakana') groups.push({ id: 'extended', label: 'Loanword sounds', rows: chunk(KATA_EXTENDED, 4) })
  return groups
}

/** Every item of the chosen groups, without the chart gaps. */
export const groupItems = (groups: KanaGroup[]) => groups.flatMap((g) => g.rows.flat().filter((x): x is KanaItem => x !== null))

/** Concept key used for attempts on a kana (matches the lessons, so drill and lesson results add up). */
export const kanaConcept = (script: 'hiragana' | 'katakana', [k, r]: KanaItem) => `kana.${script}.${k === 'を' || k === 'ヲ' ? 'wo' : r}`

/** A mixed recognition + typing drill over the given kana. */
export function kanaDrill(script: 'hiragana' | 'katakana', items: KanaItem[], seed: string, n = 20): Exercise[] {
  const meta = { skill: 'kana' as const, level: 'foundation' as const }
  const pool = shuffled(items, seed)
  const picked = Array.from({ length: Math.min(n, Math.max(items.length, 1) * 2) }, (_, i) => pool[i % pool.length]!)
  const sounds = [...new Set(items.map((i) => i[1]))]
  return picked.map((item, i) => {
    const [k, r, also] = item
    const concept: [string, string] = [kanaConcept(script, item), `${k} (${r})`]
    if (i % 2 === 0 || sounds.length < 4) return typed(`drill-${seed}-${i}`, meta, concept, 'Type the reading in romaji.', k, [r, ...(also ?? [])], `${k} is read “${r}”.`)
    const others = shuffled(sounds.filter((s) => s !== r), `${seed}-${i}`).slice(0, 3)
    return mcq(`drill-${seed}-${i}`, meta, concept, 'How is this read?', k, [
      [r, `${k} is read “${r}”.`],
      ...others.map((s): [string, string] => [s, `“${s}” is written ${items.find((it) => it[1] === s)![0]}.`]),
    ])
  })
}
