import { shuffled } from '@/modules/exercises/evaluate'
import { mcq, type Exercise } from '@/modules/exercises/types'

/**
 * Themed N5 vocabulary decks: [written form, kana reading, English meaning].
 * Written forms use kanji where Japanese adults normally write them, and kana where kana is usual.
 * The JLPT publishes no official word list; this selection follows common beginner teaching.
 */
export type Word = [written: string, kana: string, meaning: string]
export interface Deck { slug: string; title: string; jp: string; words: Word[] }

export const DECKS: Deck[] = [
  { slug: 'people', title: 'People and family', jp: '人', words: [
    ['私', 'わたし', 'I, me'], ['人', 'ひと', 'person'], ['友だち', 'ともだち', 'friend'], ['家族', 'かぞく', 'family'],
    ['父', 'ちち', '(my) father'], ['母', 'はは', '(my) mother'], ['兄', 'あに', '(my) older brother'], ['姉', 'あね', '(my) older sister'],
    ['弟', 'おとうと', 'younger brother'], ['妹', 'いもうと', 'younger sister'], ['子ども', 'こども', 'child'], ['男の人', 'おとこのひと', 'man'],
    ['女の人', 'おんなのひと', 'woman'], ['先生', 'せんせい', 'teacher'], ['学生', 'がくせい', 'student'], ['会社員', 'かいしゃいん', 'company employee'],
  ] },
  { slug: 'food', title: 'Food and drink', jp: '食', words: [
    ['ご飯', 'ごはん', 'cooked rice; a meal'], ['パン', 'パン', 'bread'], ['水', 'みず', 'water'], ['お茶', 'おちゃ', 'green tea'],
    ['コーヒー', 'コーヒー', 'coffee'], ['牛乳', 'ぎゅうにゅう', 'milk'], ['卵', 'たまご', 'egg'], ['肉', 'にく', 'meat'],
    ['魚', 'さかな', 'fish'], ['野菜', 'やさい', 'vegetables'], ['果物', 'くだもの', 'fruit'], ['朝ご飯', 'あさごはん', 'breakfast'],
    ['昼ご飯', 'ひるごはん', 'lunch'], ['晩ご飯', 'ばんごはん', 'dinner'], ['お酒', 'おさけ', 'alcohol; sake'], ['お弁当', 'おべんとう', 'boxed lunch'],
  ] },
  { slug: 'town', title: 'Places in town', jp: '町', words: [
    ['駅', 'えき', 'station'], ['銀行', 'ぎんこう', 'bank'], ['病院', 'びょういん', 'hospital'], ['郵便局', 'ゆうびんきょく', 'post office'],
    ['店', 'みせ', 'shop'], ['スーパー', 'スーパー', 'supermarket'], ['コンビニ', 'コンビニ', 'convenience store'], ['レストラン', 'レストラン', 'restaurant'],
    ['公園', 'こうえん', 'park'], ['学校', 'がっこう', 'school'], ['図書館', 'としょかん', 'library'], ['空港', 'くうこう', 'airport'],
    ['トイレ', 'トイレ', 'toilet'], ['家', 'いえ', 'house, home'], ['会社', 'かいしゃ', 'company, office'],
  ] },
  { slug: 'transport', title: 'Getting around', jp: '交通', words: [
    ['電車', 'でんしゃ', 'train'], ['地下鉄', 'ちかてつ', 'underground, subway'], ['バス', 'バス', 'bus'], ['タクシー', 'タクシー', 'taxi'],
    ['車', 'くるま', 'car'], ['自転車', 'じてんしゃ', 'bicycle'], ['飛行機', 'ひこうき', 'aeroplane'], ['切符', 'きっぷ', 'ticket'],
    ['道', 'みち', 'road, way'], ['右', 'みぎ', 'right'], ['左', 'ひだり', 'left'], ['まっすぐ', 'まっすぐ', 'straight ahead'],
    ['近い', 'ちかい', 'near'], ['遠い', 'とおい', 'far'], ['北', 'きた', 'north'], ['南', 'みなみ', 'south'],
  ] },
  { slug: 'time', title: 'Time words', jp: '時', words: [
    ['今日', 'きょう', 'today'], ['明日', 'あした', 'tomorrow'], ['昨日', 'きのう', 'yesterday'], ['朝', 'あさ', 'morning'],
    ['昼', 'ひる', 'midday, daytime'], ['夜', 'よる', 'night'], ['今', 'いま', 'now'], ['毎日', 'まいにち', 'every day'],
    ['今週', 'こんしゅう', 'this week'], ['来週', 'らいしゅう', 'next week'], ['先週', 'せんしゅう', 'last week'], ['今年', 'ことし', 'this year'],
    ['来年', 'らいねん', 'next year'], ['去年', 'きょねん', 'last year'], ['時間', 'じかん', 'time; hours'], ['週末', 'しゅうまつ', 'weekend'],
  ] },
  { slug: 'verbs', title: 'Everyday verbs', jp: '動詞', words: [
    ['行く', 'いく', 'to go'], ['来る', 'くる', 'to come'], ['帰る', 'かえる', 'to go home, return'], ['食べる', 'たべる', 'to eat'],
    ['飲む', 'のむ', 'to drink'], ['見る', 'みる', 'to see, watch'], ['聞く', 'きく', 'to listen; to ask'], ['読む', 'よむ', 'to read'],
    ['書く', 'かく', 'to write'], ['話す', 'はなす', 'to speak'], ['買う', 'かう', 'to buy'], ['寝る', 'ねる', 'to sleep, go to bed'],
    ['起きる', 'おきる', 'to get up'], ['働く', 'はたらく', 'to work'], ['休む', 'やすむ', 'to rest, take time off'], ['勉強する', 'べんきょうする', 'to study'],
    ['会う', 'あう', 'to meet'], ['待つ', 'まつ', 'to wait'], ['分かる', 'わかる', 'to understand'], ['ある', 'ある', 'to exist (things)'],
  ] },
  { slug: 'adjectives', title: 'Describing words', jp: '形容詞', words: [
    ['大きい', 'おおきい', 'big'], ['小さい', 'ちいさい', 'small'], ['高い', 'たかい', 'expensive; tall'], ['安い', 'やすい', 'cheap'],
    ['新しい', 'あたらしい', 'new'], ['古い', 'ふるい', 'old (things)'], ['暑い', 'あつい', 'hot (weather)'], ['寒い', 'さむい', 'cold (weather)'],
    ['おいしい', 'おいしい', 'tasty'], ['いい', 'いい', 'good'], ['悪い', 'わるい', 'bad'], ['楽しい', 'たのしい', 'fun, enjoyable'],
    ['難しい', 'むずかしい', 'difficult'], ['優しい', 'やさしい', 'kind, gentle'], ['静か', 'しずか', 'quiet (な)'], ['にぎやか', 'にぎやか', 'lively (な)'],
    ['元気', 'げんき', 'well, energetic (な)'], ['きれい', 'きれい', 'pretty; clean (な)'], ['有名', 'ゆうめい', 'famous (な)'], ['便利', 'べんり', 'convenient (な)'],
  ] },
  { slug: 'shopping', title: 'Shopping and clothes', jp: '買物', words: [
    ['お金', 'おかね', 'money'], ['財布', 'さいふ', 'wallet, purse'], ['買い物', 'かいもの', 'shopping'], ['服', 'ふく', 'clothes'],
    ['靴', 'くつ', 'shoes'], ['かばん', 'かばん', 'bag'], ['時計', 'とけい', 'watch, clock'], ['傘', 'かさ', 'umbrella'],
    ['シャツ', 'シャツ', 'shirt'], ['帽子', 'ぼうし', 'hat, cap'], ['眼鏡', 'めがね', 'glasses'], ['袋', 'ふくろ', 'bag (plastic or paper)'],
  ] },
  { slug: 'home', title: 'At home', jp: '家', words: [
    ['部屋', 'へや', 'room'], ['机', 'つくえ', 'desk'], ['いす', 'いす', 'chair'], ['ドア', 'ドア', 'door'],
    ['窓', 'まど', 'window'], ['テレビ', 'テレビ', 'television'], ['電話', 'でんわ', 'telephone'], ['本', 'ほん', 'book'],
    ['新聞', 'しんぶん', 'newspaper'], ['鉛筆', 'えんぴつ', 'pencil'], ['鍵', 'かぎ', 'key'], ['ベッド', 'ベッド', 'bed'],
    ['冷蔵庫', 'れいぞうこ', 'refrigerator'], ['お風呂', 'おふろ', 'bath'],
  ] },
  { slug: 'health', title: 'Body and health', jp: '体', words: [
    ['頭', 'あたま', 'head'], ['目', 'め', 'eye'], ['耳', 'みみ', 'ear'], ['口', 'くち', 'mouth'],
    ['歯', 'は', 'tooth'], ['手', 'て', 'hand, arm'], ['足', 'あし', 'foot, leg'], ['おなか', 'おなか', 'stomach, belly'],
    ['病気', 'びょうき', 'illness'], ['薬', 'くすり', 'medicine'], ['痛い', 'いたい', 'painful, sore'], ['風邪', 'かぜ', 'a cold'],
    ['医者', 'いしゃ', 'doctor'], ['熱', 'ねつ', 'fever; heat'],
  ] },
  { slug: 'weather', title: 'Weather and nature', jp: '天気', words: [
    ['天気', 'てんき', 'weather'], ['雨', 'あめ', 'rain'], ['雪', 'ゆき', 'snow'], ['晴れ', 'はれ', 'sunny weather'],
    ['曇り', 'くもり', 'cloudy weather'], ['風', 'かぜ', 'wind'], ['空', 'そら', 'sky'], ['山', 'やま', 'mountain'],
    ['川', 'かわ', 'river'], ['海', 'うみ', 'sea'], ['花', 'はな', 'flower'], ['木', 'き', 'tree'],
  ] },
]

export const ALL_WORDS: Word[] = DECKS.flatMap((d) => d.words)
export const vocabKey = (w: Word) => `vocab:${w[0]}`

/** Meaning quiz for a deck. Wrong options come from the whole word list, never sharing the right meaning. */
export function deckQuiz(deck: Deck, seed: string, n = 10): Exercise[] {
  return shuffled(deck.words, seed).slice(0, n).map((word, i) => {
    const [written, kana, meaning] = word
    const wrong = shuffled(ALL_WORDS.filter((x) => x[2] !== meaning), `${seed}-${i}`).filter((x, j, a) => a.findIndex((y) => y[2] === x[2]) === j).slice(0, 3)
    return mcq(`vocab-${deck.slug}-${seed}-${i}`, { skill: 'vocabulary', level: 'n5' }, [vocabKey(word), `${written}（${kana}）`], 'What does this mean?', written === kana ? written : `{${written}|${kana}}`, [
      [meaning, `${written}（${kana}）means “${meaning}”.`],
      ...wrong.map((x): [string, string] => [x[2], `“${x[2]}” is ${x[0]}（${x[1]}）.`]),
    ])
  })
}
