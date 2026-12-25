export interface KanjiEntry {
  char: string
  meaning: string
  on: string[]
  kun: string[]
  strokes: number
  radical: string
  compounds: [word: string, reading: string, meaning: string][]
  example: [jp: string, en: string]
}

/**
 * Beginner kanji (about the N5 range) (commonly taught first; the JLPT publishes no official kanji list).
 * Readings listed are the common ones, not exhaustive. Original example sentences.
 * Stroke-order paths come from KanjiVG (see src/content/strokes.json and NOTICE.md).
 */
const k = (char: string, meaning: string, on: string, kun: string, strokes: number, radical: string, compounds: KanjiEntry['compounds'], example: KanjiEntry['example']): KanjiEntry => ({
  char, meaning, on: on ? on.split('・') : [], kun: kun ? kun.split('・') : [], strokes, radical, compounds, example,
})

export const KANJI: KanjiEntry[] = [
  k('日', 'day, sun', 'ニチ・ジツ', 'ひ・か', 4, '日', [['日本', 'にほん', 'Japan'], ['毎日', 'まいにち', 'every day'], ['日曜日', 'にちようび', 'Sunday']], ['{今日|きょう}は {日曜日|にちようび}です。', 'Today is Sunday.']),
  k('月', 'moon, month', 'ゲツ・ガツ', 'つき', 4, '月', [['月曜日', 'げつようび', 'Monday'], ['一月', 'いちがつ', 'January'], ['今月', 'こんげつ', 'this month']], ['{月|つき}が きれいですね。', 'The moon is beautiful.']),
  k('火', 'fire', 'カ', 'ひ', 4, '火', [['火曜日', 'かようび', 'Tuesday'], ['火事', 'かじ', 'a fire']], ['{火曜日|かようび}に {会|あ}いましょう。', 'Let’s meet on Tuesday.']),
  k('水', 'water', 'スイ', 'みず', 4, '水', [['水曜日', 'すいようび', 'Wednesday'], ['水', 'みず', 'water']], ['{水|みず}を ください。', 'Water, please.']),
  k('木', 'tree, wood', 'モク・ボク', 'き', 4, '木', [['木曜日', 'もくようび', 'Thursday'], ['木', 'き', 'tree']], ['{公園|こうえん}に {大|おお}きい {木|き}が あります。', 'There is a big tree in the park.']),
  k('金', 'gold, money', 'キン・コン', 'かね', 8, '金', [['金曜日', 'きんようび', 'Friday'], ['お金', 'おかね', 'money']], ['お{金|かね}が ありません。', 'I have no money.']),
  k('土', 'earth, soil', 'ド・ト', 'つち', 3, '土', [['土曜日', 'どようび', 'Saturday'], ['土地', 'とち', 'land']], ['{土曜日|どようび}は {休|やす}みです。', 'Saturday is a day off.']),
  k('人', 'person', 'ジン・ニン', 'ひと', 2, '人', [['日本人', 'にほんじん', 'Japanese person'], ['三人', 'さんにん', 'three people'], ['人', 'ひと', 'person']], ['あの {人|ひと}は {先生|せんせい}です。', 'That person is a teacher.']),
  k('山', 'mountain', 'サン', 'やま', 3, '山', [['山', 'やま', 'mountain'], ['富士山', 'ふじさん', 'Mount Fuji']], ['{山|やま}に {登|のぼ}ります。', 'I climb mountains.']),
  k('川', 'river', 'セン', 'かわ', 3, '川', [['川', 'かわ', 'river']], ['{川|かわ}で {泳|およ}ぎます。', 'I swim in the river.']),
  k('大', 'big', 'ダイ・タイ', 'おお(きい)', 3, '大', [['大学', 'だいがく', 'university'], ['大きい', 'おおきい', 'big'], ['大切', 'たいせつ', 'important']], ['{大|おお}きい かばんですね。', 'That is a big bag.']),
  k('小', 'small', 'ショウ', 'ちい(さい)・こ', 3, '小', [['小さい', 'ちいさい', 'small'], ['小学校', 'しょうがっこう', 'primary school']], ['{小|ちい}さい {犬|いぬ}が います。', 'There is a small dog.']),
  k('中', 'middle, inside', 'チュウ', 'なか', 4, '丨', [['中', 'なか', 'inside'], ['中国', 'ちゅうごく', 'China']], ['かばんの {中|なか}に {本|ほん}が あります。', 'There is a book in the bag.']),
  k('上', 'above, up', 'ジョウ', 'うえ・あ(がる)', 3, '一', [['上', 'うえ', 'on, above'], ['上手', 'じょうず', 'skilful']], ['つくえの {上|うえ}に あります。', 'It is on the desk.']),
  k('下', 'below, down', 'カ・ゲ', 'した・さ(がる)', 3, '一', [['下', 'した', 'under'], ['地下鉄', 'ちかてつ', 'underground railway'], ['下手', 'へた', 'unskilful']], ['いすの {下|した}に ねこが います。', 'There is a cat under the chair.']),
  k('本', 'book, origin', 'ホン', 'もと', 5, '木', [['本', 'ほん', 'book'], ['日本', 'にほん', 'Japan']], ['この {本|ほん}は おもしろいです。', 'This book is interesting.']),
  k('学', 'study', 'ガク', 'まな(ぶ)', 8, '子', [['学生', 'がくせい', 'student'], ['学校', 'がっこう', 'school'], ['大学', 'だいがく', 'university']], ['わたしは {学生|がくせい}です。', 'I am a student.']),
  k('生', 'life, birth', 'セイ・ショウ', 'い(きる)・う(まれる)・なま', 5, '生', [['学生', 'がくせい', 'student'], ['先生', 'せんせい', 'teacher'], ['生まれる', 'うまれる', 'to be born']], ['{東京|とうきょう}で {生|う}まれました。', 'I was born in Tokyo.']),
  k('先', 'ahead, previous', 'セン', 'さき', 6, '儿', [['先生', 'せんせい', 'teacher'], ['先月', 'せんげつ', 'last month']], ['{先月|せんげつ} {日本|にほん}に {来|き}ました。', 'I came to Japan last month.']),
  k('年', 'year', 'ネン', 'とし', 6, '干', [['今年', 'ことし', 'this year'], ['来年', 'らいねん', 'next year'], ['一年', 'いちねん', 'one year']], ['{来年|らいねん} {日本|にほん}へ {行|い}きます。', 'I will go to Japan next year.']),
  k('時', 'time, hour', 'ジ', 'とき', 10, '日', [['時間', 'じかん', 'time'], ['一時', 'いちじ', 'one o’clock'], ['時々', 'ときどき', 'sometimes']], ['{時間|じかん}が ありません。', 'I have no time.']),
  k('語', 'language, word', 'ゴ', 'かた(る)', 14, '言', [['日本語', 'にほんご', 'Japanese language'], ['英語', 'えいご', 'English language']], ['{日本語|にほんご}を {勉強|べんきょう}して います。', 'I am studying Japanese.']),
  k('食', 'eat, food', 'ショク', 'た(べる)', 9, '食', [['食べる', 'たべる', 'to eat'], ['食事', 'しょくじ', 'meal']], ['{朝|あさ}ごはんを {食|た}べました。', 'I ate breakfast.']),
  k('見', 'see', 'ケン', 'み(る)', 7, '見', [['見る', 'みる', 'to see'], ['見せる', 'みせる', 'to show'], ['意見', 'いけん', 'opinion']], ['{映画|えいが}を {見|み}ます。', 'I watch films.']),
  k('行', 'go, carry out', 'コウ・ギョウ', 'い(く)・おこな(う)', 6, '行', [['行く', 'いく', 'to go'], ['銀行', 'ぎんこう', 'bank'], ['旅行', 'りょこう', 'travel']], ['{銀行|ぎんこう}に {行|い}きます。', 'I am going to the bank.']),
  k('来', 'come', 'ライ', 'く(る)', 7, '木', [['来る', 'くる', 'to come'], ['来週', 'らいしゅう', 'next week'], ['来年', 'らいねん', 'next year']], ['{来週|らいしゅう} また {来|き}ます。', 'I will come again next week.']),
  k('言', 'say, word', 'ゲン・ゴン', 'い(う)・こと', 7, '言', [['言う', 'いう', 'to say'], ['言葉', 'ことば', 'word, language']], ['もう {一度|いちど} {言|い}って ください。', 'Please say it once more.']),
  k('話', 'talk, story', 'ワ', 'はな(す)・はなし', 13, '言', [['話す', 'はなす', 'to speak'], ['電話', 'でんわ', 'telephone'], ['会話', 'かいわ', 'conversation']], ['{日本語|にほんご}で {話|はな}しましょう。', 'Let’s talk in Japanese.']),
  k('読', 'read', 'ドク', 'よ(む)', 14, '言', [['読む', 'よむ', 'to read'], ['読書', 'どくしょ', 'reading (books)']], ['{毎晩|まいばん} {本|ほん}を {読|よ}みます。', 'I read every evening.']),
  k('書', 'write', 'ショ', 'か(く)', 10, '日', [['書く', 'かく', 'to write'], ['辞書', 'じしょ', 'dictionary'], ['図書館', 'としょかん', 'library']], ['{名前|なまえ}を {書|か}いて ください。', 'Please write your name.']),
  // Numbers and money
  k('一', 'one', 'イチ・イツ', 'ひと(つ)', 1, '一', [['一つ', 'ひとつ', 'one (thing)'], ['一人', 'ひとり', 'one person; alone'], ['一月', 'いちがつ', 'January']], ['りんごを {一|ひと}つ ください。', 'One apple, please.']),
  k('二', 'two', 'ニ', 'ふた(つ)', 2, '二', [['二つ', 'ふたつ', 'two (things)'], ['二人', 'ふたり', 'two people'], ['二月', 'にがつ', 'February']], ['{二人|ふたり}で {行|い}きます。', 'The two of us will go.']),
  k('三', 'three', 'サン', 'み・みっ(つ)', 3, '一', [['三つ', 'みっつ', 'three (things)'], ['三月', 'さんがつ', 'March'], ['三人', 'さんにん', 'three people']], ['{三時|さんじ}に {会|あ}いましょう。', 'Let’s meet at three.']),
  k('四', 'four', 'シ', 'よ・よっ(つ)・よん', 5, '囗', [['四つ', 'よっつ', 'four (things)'], ['四月', 'しがつ', 'April'], ['四人', 'よにん', 'four people']], ['{四月|しがつ}に {日本|にほん}へ {行|い}きます。', 'I am going to Japan in April.']),
  k('五', 'five', 'ゴ', 'いつ(つ)', 4, '二', [['五つ', 'いつつ', 'five (things)'], ['五月', 'ごがつ', 'May'], ['五分', 'ごふん', 'five minutes']], ['{五分|ごふん} {待|ま}って ください。', 'Please wait five minutes.']),
  k('六', 'six', 'ロク', 'む・むっ(つ)・むい', 4, '八', [['六つ', 'むっつ', 'six (things)'], ['六月', 'ろくがつ', 'June'], ['六百', 'ろっぴゃく', 'six hundred']], ['{六時|ろくじ}に {起|お}きます。', 'I get up at six.']),
  k('七', 'seven', 'シチ', 'なな・なな(つ)・なの', 2, '一', [['七つ', 'ななつ', 'seven (things)'], ['七月', 'しちがつ', 'July'], ['七日', 'なのか', 'the seventh (day); seven days']], ['{七時|しちじ}に {晩|ばん}ごはんを {食|た}べます。', 'I eat dinner at seven.']),
  k('八', 'eight', 'ハチ', 'や・やっ(つ)・よう', 2, '八', [['八つ', 'やっつ', 'eight (things)'], ['八月', 'はちがつ', 'August'], ['八日', 'ようか', 'the eighth (day); eight days']], ['{八時|はちじ}の {電車|でんしゃ}に {乗|の}ります。', 'I take the eight o’clock train.']),
  k('九', 'nine', 'キュウ・ク', 'ここの・ここの(つ)', 2, '乙', [['九つ', 'ここのつ', 'nine (things)'], ['九月', 'くがつ', 'September'], ['九時', 'くじ', 'nine o’clock']], ['{九時|くじ}から {仕事|しごと}です。', 'Work starts at nine.']),
  k('十', 'ten', 'ジュウ・ジッ', 'とお・と', 2, '十', [['十', 'とお', 'ten (things)'], ['十月', 'じゅうがつ', 'October'], ['十分', 'じゅっぷん', 'ten minutes']], ['{十時|じゅうじ}に {寝|ね}ます。', 'I go to bed at ten.']),
  k('百', 'hundred', 'ヒャク', '', 6, '白', [['百', 'ひゃく', 'hundred'], ['三百', 'さんびゃく', 'three hundred'], ['百円', 'ひゃくえん', '100 yen']], ['これは {百円|ひゃくえん}です。', 'This is 100 yen.']),
  k('千', 'thousand', 'セン', 'ち', 3, '十', [['千', 'せん', 'thousand'], ['三千', 'さんぜん', 'three thousand'], ['千円', 'せんえん', '1,000 yen']], ['{千円|せんえん}で {買|か}いました。', 'I bought it for 1,000 yen.']),
  k('万', 'ten thousand', 'マン・バン', '', 3, '一', [['一万', 'いちまん', 'ten thousand'], ['一万円', 'いちまんえん', '10,000 yen']], ['この かばんは {一万円|いちまんえん}です。', 'This bag is 10,000 yen.']),
  k('円', 'yen; circle', 'エン', 'まる(い)', 4, '冂', [['円', 'えん', 'yen'], ['百円', 'ひゃくえん', '100 yen'], ['円い', 'まるい', 'round']], ['ぜんぶで {五百円|ごひゃくえん}です。', 'That is 500 yen altogether.']),
  // The body
  k('口', 'mouth; opening', 'コウ・ク', 'くち', 3, '口', [['口', 'くち', 'mouth'], ['入口', 'いりぐち', 'entrance'], ['出口', 'でぐち', 'exit']], ['{出口|でぐち}は どこですか。', 'Where is the exit?']),
  k('目', 'eye', 'モク', 'め', 5, '目', [['目', 'め', 'eye'], ['一つ目', 'ひとつめ', 'the first (one)']], ['{目|め}が いたいです。', 'My eyes hurt.']),
  k('耳', 'ear', 'ジ', 'みみ', 6, '耳', [['耳', 'みみ', 'ear']], ['{耳|みみ}が いいですね。', 'You have good hearing.']),
  k('手', 'hand', 'シュ', 'て', 4, '手', [['手', 'て', 'hand'], ['上手', 'じょうず', 'skilful'], ['切手', 'きって', 'postage stamp']], ['{手|て}を {洗|あら}って ください。', 'Please wash your hands.']),
  k('足', 'foot, leg; be enough', 'ソク', 'あし・た(りる)', 7, '足', [['足', 'あし', 'foot, leg'], ['足りる', 'たりる', 'to be enough']], ['{足|あし}が いたいです。', 'My leg hurts.']),
  // People
  k('父', 'father', 'フ', 'ちち', 4, '父', [['父', 'ちち', '(my) father'], ['お父さん', 'おとうさん', '(someone’s) father'], ['父母', 'ふぼ', 'parents']], ['{父|ちち}は {会社員|かいしゃいん}です。', 'My father is a company employee.']),
  k('母', 'mother', 'ボ', 'はは', 5, '毋', [['母', 'はは', '(my) mother'], ['お母さん', 'おかあさん', '(someone’s) mother']], ['{母|はは}は {料理|りょうり}が {上手|じょうず}です。', 'My mother is good at cooking.']),
  k('子', 'child', 'シ・ス', 'こ', 3, '子', [['子ども', 'こども', 'child'], ['女の子', 'おんなのこ', 'girl'], ['男の子', 'おとこのこ', 'boy']], ['{子|こ}どもが {二人|ふたり} います。', 'I have two children.']),
  k('女', 'woman', 'ジョ・ニョ', 'おんな', 3, '女', [['女の人', 'おんなのひと', 'woman'], ['女性', 'じょせい', 'woman (formal)'], ['彼女', 'かのじょ', 'she; girlfriend']], ['あの {女|おんな}の{人|ひと}は だれですか。', 'Who is that woman?']),
  k('男', 'man', 'ダン・ナン', 'おとこ', 7, '田', [['男の人', 'おとこのひと', 'man'], ['男性', 'だんせい', 'man (formal)']], ['{男|おとこ}の{子|こ}が {走|はし}って います。', 'A boy is running.']),
  k('友', 'friend', 'ユウ', 'とも', 4, '又', [['友だち', 'ともだち', 'friend'], ['友人', 'ゆうじん', 'friend (formal)']], ['{友|とも}だちと {映画|えいが}を {見|み}ます。', 'I watch a film with a friend.']),
  k('名', 'name', 'メイ・ミョウ', 'な', 6, '口', [['名前', 'なまえ', 'name'], ['有名', 'ゆうめい', 'famous']], ['お{名前|なまえ}は {何|なん}ですか。', 'What is your name?']),
  // Time
  k('前', 'before; in front', 'ゼン', 'まえ', 9, '刀', [['前', 'まえ', 'front; before'], ['午前', 'ごぜん', 'a.m., morning'], ['名前', 'なまえ', 'name']], ['{駅|えき}の {前|まえ}で {待|ま}って います。', 'I am waiting in front of the station.']),
  k('後', 'after; behind', 'ゴ・コウ', 'うし(ろ)・あと・のち', 9, '彳', [['後ろ', 'うしろ', 'behind'], ['午後', 'ごご', 'p.m., afternoon'], ['後で', 'あとで', 'later']], ['{後|あと}で {電話|でんわ}します。', 'I will call you later.']),
  k('午', 'noon', 'ゴ', '', 4, '十', [['午前', 'ごぜん', 'a.m.'], ['午後', 'ごご', 'p.m.']], ['{午後|ごご} {三時|さんじ}に {来|き}て ください。', 'Please come at 3 p.m.']),
  k('今', 'now', 'コン・キン', 'いま', 4, '人', [['今', 'いま', 'now'], ['今日', 'きょう', 'today'], ['今週', 'こんしゅう', 'this week']], ['{今|いま} {何時|なんじ}ですか。', 'What time is it now?']),
  k('毎', 'every', 'マイ', '', 6, '毋', [['毎日', 'まいにち', 'every day'], ['毎朝', 'まいあさ', 'every morning'], ['毎週', 'まいしゅう', 'every week']], ['{毎朝|まいあさ} コーヒーを {飲|の}みます。', 'I drink coffee every morning.']),
  k('週', 'week', 'シュウ', '', 11, '辵', [['今週', 'こんしゅう', 'this week'], ['来週', 'らいしゅう', 'next week'], ['週末', 'しゅうまつ', 'weekend']], ['{来週|らいしゅう} テストが あります。', 'There is a test next week.']),
  k('何', 'what', 'カ', 'なに・なん', 7, '人', [['何', 'なに', 'what'], ['何時', 'なんじ', 'what time'], ['何人', 'なんにん', 'how many people']], ['これは {何|なん}ですか。', 'What is this?']),
  k('半', 'half', 'ハン', 'なか(ば)', 5, '十', [['半分', 'はんぶん', 'half'], ['三時半', 'さんじはん', 'half past three']], ['{七時半|しちじはん}に {起|お}きます。', 'I get up at half past seven.']),
  k('分', 'minute; part; understand', 'ブン・フン・ブ', 'わ(かる)・わ(ける)', 4, '刀', [['五分', 'ごふん', 'five minutes'], ['自分', 'じぶん', 'oneself'], ['分かる', 'わかる', 'to understand']], ['{日本語|にほんご}が {少|すこ}し {分|わ}かります。', 'I understand a little Japanese.']),
  k('間', 'interval; between', 'カン・ケン', 'あいだ・ま', 12, '門', [['時間', 'じかん', 'time'], ['人間', 'にんげん', 'human being'], ['間', 'あいだ', 'between']], ['{銀行|ぎんこう}と {本屋|ほんや}の {間|あいだ}に あります。', 'It is between the bank and the bookshop.']),
  // Directions and places
  k('東', 'east', 'トウ', 'ひがし', 8, '木', [['東', 'ひがし', 'east'], ['東京', 'とうきょう', 'Tokyo']], ['{東京|とうきょう}に {住|す}んで います。', 'I live in Tokyo.']),
  k('西', 'west', 'セイ・サイ', 'にし', 6, '襾', [['西', 'にし', 'west'], ['西口', 'にしぐち', 'west exit']], ['{西口|にしぐち}で {会|あ}いましょう。', 'Let’s meet at the west exit.']),
  k('南', 'south', 'ナン', 'みなみ', 9, '十', [['南', 'みなみ', 'south'], ['南口', 'みなみぐち', 'south exit']], ['{南口|みなみぐち}は あちらです。', 'The south exit is over there.']),
  k('北', 'north', 'ホク', 'きた', 5, '匕', [['北', 'きた', 'north'], ['北口', 'きたぐち', 'north exit'], ['東北', 'とうほく', 'Tōhoku (north-east Japan)']], ['{北口|きたぐち}を {出|で}て ください。', 'Please leave by the north exit.']),
  k('外', 'outside', 'ガイ・ゲ', 'そと・ほか', 5, '夕', [['外', 'そと', 'outside'], ['外国', 'がいこく', 'foreign country'], ['外国人', 'がいこくじん', 'foreigner']], ['{外|そと}は {寒|さむ}いです。', 'It is cold outside.']),
  k('右', 'right', 'ウ・ユウ', 'みぎ', 5, '口', [['右', 'みぎ', 'right'], ['右手', 'みぎて', 'right hand']], ['{次|つぎ}の {角|かど}を {右|みぎ}に {曲|ま}がって ください。', 'Please turn right at the next corner.']),
  k('左', 'left', 'サ', 'ひだり', 5, '工', [['左', 'ひだり', 'left'], ['左手', 'ひだりて', 'left hand']], ['{左|ひだり}に {駅|えき}が あります。', 'The station is on the left.']),
  k('国', 'country', 'コク', 'くに', 8, '囗', [['国', 'くに', 'country'], ['外国', 'がいこく', 'foreign country'], ['中国', 'ちゅうごく', 'China']], ['お{国|くに}は どちらですか。', 'Which country are you from?']),
  k('校', 'school', 'コウ', '', 10, '木', [['学校', 'がっこう', 'school'], ['高校', 'こうこう', 'high school']], ['{学校|がっこう}は {八時半|はちじはん}からです。', 'School starts at half past eight.']),
  k('店', 'shop', 'テン', 'みせ', 8, '广', [['店', 'みせ', 'shop'], ['店員', 'てんいん', 'shop assistant']], ['あの {店|みせ}で {買|か}いました。', 'I bought it at that shop.']),
  k('駅', 'station', 'エキ', '', 14, '馬', [['駅', 'えき', 'station'], ['駅員', 'えきいん', 'station staff']], ['{駅|えき}まで {歩|ある}いて {十分|じゅっぷん}です。', 'It is a ten-minute walk to the station.']),
  k('道', 'road, way', 'ドウ', 'みち', 12, '辵', [['道', 'みち', 'road, way'], ['書道', 'しょどう', 'calligraphy'], ['北海道', 'ほっかいどう', 'Hokkaidō']], ['この {道|みち}を まっすぐ {行|い}って ください。', 'Please go straight along this road.']),
  // Descriptions
  k('白', 'white', 'ハク・ビャク', 'しろ・しろ(い)', 5, '白', [['白い', 'しろい', 'white'], ['白', 'しろ', 'white (the colour)']], ['{白|しろ}い シャツを {買|か}いました。', 'I bought a white shirt.']),
  k('長', 'long; chief', 'チョウ', 'なが(い)', 8, '長', [['長い', 'ながい', 'long'], ['社長', 'しゃちょう', 'company president']], ['{長|なが}い {休|やす}みが ほしいです。', 'I want a long holiday.']),
  k('高', 'tall; expensive', 'コウ', 'たか(い)', 10, '高', [['高い', 'たかい', 'tall; expensive'], ['高校', 'こうこう', 'high school']], ['この {時計|とけい}は {高|たか}いです。', 'This watch is expensive.']),
  k('安', 'cheap; peaceful', 'アン', 'やす(い)', 6, '宀', [['安い', 'やすい', 'cheap'], ['安心', 'あんしん', 'relief, peace of mind']], ['この {店|みせ}は {安|やす}いです。', 'This shop is cheap.']),
  k('新', 'new', 'シン', 'あたら(しい)', 13, '斤', [['新しい', 'あたらしい', 'new'], ['新聞', 'しんぶん', 'newspaper']], ['{新|あたら}しい {車|くるま}を {買|か}いました。', 'I bought a new car.']),
  k('古', 'old', 'コ', 'ふる(い)', 5, '口', [['古い', 'ふるい', 'old (things)'], ['中古', 'ちゅうこ', 'second-hand']], ['これは {古|ふる}い {写真|しゃしん}です。', 'This is an old photo.']),
  // Weather and things
  k('天', 'heaven, sky', 'テン', 'あめ・あま', 4, '大', [['天気', 'てんき', 'weather'], ['天ぷら', 'てんぷら', 'tempura']], ['{今日|きょう}は いい {天気|てんき}ですね。', 'Nice weather today, isn’t it?']),
  k('気', 'spirit, energy', 'キ・ケ', '', 6, '气', [['元気', 'げんき', 'well, energetic'], ['天気', 'てんき', 'weather'], ['気分', 'きぶん', 'mood, feeling']], ['お{元気|げんき}ですか。', 'How are you?']),
  k('雨', 'rain', 'ウ', 'あめ・あま', 8, '雨', [['雨', 'あめ', 'rain'], ['大雨', 'おおあめ', 'heavy rain']], ['{明日|あした}は {雨|あめ}です。', 'It will rain tomorrow.']),
  k('電', 'electricity', 'デン', '', 13, '雨', [['電車', 'でんしゃ', 'train'], ['電話', 'でんわ', 'telephone'], ['電気', 'でんき', 'electricity; light']], ['{電気|でんき}を {消|け}して ください。', 'Please turn off the light.']),
  k('車', 'car, vehicle', 'シャ', 'くるま', 7, '車', [['車', 'くるま', 'car'], ['電車', 'でんしゃ', 'train'], ['自転車', 'じてんしゃ', 'bicycle']], ['{車|くるま}で {来|き}ました。', 'I came by car.']),
  // Actions
  k('聞', 'hear; ask', 'ブン', 'き(く)', 14, '耳', [['聞く', 'きく', 'to listen; to ask'], ['新聞', 'しんぶん', 'newspaper']], ['{音楽|おんがく}を {聞|き}きます。', 'I listen to music.']),
  k('休', 'rest', 'キュウ', 'やす(む)', 6, '人', [['休む', 'やすむ', 'to rest; to take time off'], ['休み', 'やすみ', 'holiday, break'], ['夏休み', 'なつやすみ', 'summer holiday']], ['{明日|あした}は {休|やす}みます。', 'I will take tomorrow off.']),
  k('出', 'go out; put out', 'シュツ', 'で(る)・だ(す)', 5, '凵', [['出口', 'でぐち', 'exit'], ['出る', 'でる', 'to leave, go out'], ['出す', 'だす', 'to put out, submit']], ['{八時|はちじ}に {家|いえ}を {出|で}ます。', 'I leave home at eight.']),
  k('入', 'enter; put in', 'ニュウ', 'はい(る)・い(れる)', 2, '入', [['入口', 'いりぐち', 'entrance'], ['入る', 'はいる', 'to enter'], ['入れる', 'いれる', 'to put in']], ['{部屋|へや}に {入|はい}って ください。', 'Please come into the room.']),
  k('会', 'meet', 'カイ・エ', 'あ(う)', 6, '人', [['会う', 'あう', 'to meet'], ['会社', 'かいしゃ', 'company'], ['会話', 'かいわ', 'conversation']], ['{友|とも}だちに {会|あ}います。', 'I am meeting a friend.']),
  k('買', 'buy', 'バイ', 'か(う)', 12, '貝', [['買う', 'かう', 'to buy'], ['買い物', 'かいもの', 'shopping']], ['{駅|えき}の {近|ちか}くで パンを {買|か}いました。', 'I bought bread near the station.']),
  k('飲', 'drink', 'イン', 'の(む)', 12, '食', [['飲む', 'のむ', 'to drink'], ['飲み物', 'のみもの', 'a drink']], ['{何|なに}を {飲|の}みますか。', 'What will you drink?']),
  k('立', 'stand', 'リツ', 'た(つ)', 5, '立', [['立つ', 'たつ', 'to stand'], ['国立', 'こくりつ', 'national (run by the state)']], ['{立|た}って ください。', 'Please stand up.']),
]

export const SIMILAR: { chars: [string, string, string][]; tip: string }[] = [
  { chars: [['人', 'ひと', 'person'], ['入', 'はい(る)', 'enter']], tip: 'In 人 the left stroke is the long one and the right stroke leans on it; in 入 the right stroke is the long one and starts at the top.' },
  { chars: [['土', 'つち', 'earth'], ['士', 'し', 'samurai, scholar']], tip: '土 has a long bottom line (the ground); 士 has a long top line.' },
  { chars: [['千', 'せん', 'thousand'], ['干', 'ほ(す)', 'dry']], tip: '千 begins with a stroke slanting down to the left; 干 begins with a flat horizontal line.' },
  { chars: [['大', 'おお(きい)', 'big'], ['犬', 'いぬ', 'dog'], ['太', 'ふと(い)', 'thick, fat']], tip: '犬 adds a dot at the upper right; 太 adds a dot at the bottom.' },
  { chars: [['日', 'ひ', 'day, sun'], ['目', 'め', 'eye']], tip: '日 has one line inside; 目 has two.' },
  { chars: [['木', 'き', 'tree'], ['本', 'ほん', 'book, origin']], tip: '本 is 木 with a short line across the base of the trunk — the “root”.' },
  { chars: [['未', 'み', 'not yet'], ['末', 'すえ', 'end']], tip: 'In 未 the top horizontal line is the shorter one; in 末 the top line is the longer one.' },
]
