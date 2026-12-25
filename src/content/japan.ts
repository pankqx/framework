/**
 * “Live in Japan”: role-plays for the situations a newcomer meets in the first weeks.
 * Original dialogues written for KOTOBA in polite, standard Japanese. Furigana marks: {漢字|かんじ}.
 * Cultural notes are general guidance; rules and services vary by area, so check locally when it matters.
 */
export type Line = [jp: string, en: string]
export type Distractor = [jp: string, en: string, why: string]

export interface Step {
  /** What the other person says (spoken aloud by the device voice). */
  them?: Line
  /** What is happening, when you speak first or need context. */
  situation?: string
  /** Acceptable replies; the first is the model answer. */
  reply: Line[]
  /** Exactly three plausible but wrong replies, each with the reason. */
  wrong: [Distractor, Distractor, Distractor]
  why: string
}

export interface Scenario {
  slug: string
  title: string
  jp: string
  /** Who you are talking to. */
  role: string
  intro: string
  culture: string[]
  steps: Step[]
}

export const SCENARIOS: Scenario[] = [
  {
    slug: 'konbini', title: 'At the convenience store', jp: 'コンビニ', role: 'Shop assistant',
    intro: 'Convenience stores are everywhere in Japan, and checkout follows a fixed set of questions. Once you know them, it takes seconds.',
    culture: [
      'Staff say いらっしゃいませ (“welcome”) as you come in. You do not need to reply; a small nod is enough.',
      'Put money or your card on the small tray by the register rather than into the assistant’s hand.',
      'Plastic bags cost a few yen, so you will be asked whether you want one.',
    ],
    steps: [
      { them: ['ポイントカードは お{持|も}ちですか。', 'Do you have a point card?'], reply: [['いいえ、ありません。', 'No, I don’t.'], ['だいじょうぶです。', 'No thanks, I’m fine.']],
        wrong: [['はい、おねがいします。', 'Yes, please.', 'This accepts an offer; it does not say whether you have a card.'], ['いらっしゃいませ。', 'Welcome.', 'This is what staff say to customers.'], ['いただきます。', '(said before eating)', 'This is said before a meal.']],
        why: 'いいえ、ありません or だいじょうぶです politely says you have no card.' },
      { them: ['{袋|ふくろ}は ご{利用|りよう}ですか。', 'Would you like a bag?'], reply: [['はい、おねがいします。', 'Yes, please.'], ['いいえ、だいじょうぶです。', 'No, I’m fine.']],
        wrong: [['はい、ありません。', 'Yes, there isn’t.', 'はい and ありません contradict each other here.'], ['ふくろです。', 'It’s a bag.', 'This names a thing; it does not answer the offer.'], ['ごちそうさまでした。', 'Thank you for the meal.', 'This is said after eating.']],
        why: 'おねがいします accepts; だいじょうぶです declines politely.' },
      { them: ['お{弁当|べんとう}、{温|あたた}めますか。', 'Shall I heat up your boxed lunch?'], reply: [['はい、おねがいします。', 'Yes, please.'], ['いいえ、けっこうです。', 'No, thank you.']],
        wrong: [['あたたかいです。', 'It is warm.', 'This describes something; it does not answer the offer.'], ['はい、たべます。', 'Yes, I’ll eat.', 'This does not answer whether to heat it.'], ['いくらですか。', 'How much is it?', 'Heating is free; this asks a price instead of answering.']],
        why: 'Staff will microwave a boxed lunch for you. Accept with おねがいします, or decline with けっこうです.' },
      { them: ['お{支払|しはら}いは どう なさいますか。', 'How would you like to pay?'], reply: [['カードで おねがいします。', 'By card, please.'], ['げんきんで おねがいします。', 'In cash, please.']],
        wrong: [['カードを ください。', 'Please give me a card.', 'This asks for a card instead of saying how you will pay.'], ['はい、どうぞ。', 'Yes, here you are.', 'Said when handing something over; it does not say how you pay.'], ['カードが すきです。', 'I like cards.', 'This says what you like.']],
        why: 'Means + で: カードで (by card), げんきんで (in cash). Many shops also take IC transport cards.' },
    ],
  },
  {
    slug: 'restaurant', title: 'Eating out', jp: 'レストラン', role: 'Server',
    intro: 'From being seated to paying, a meal out follows a set pattern. Many restaurants bring free water or tea, and you often pay at the register by the door.',
    culture: [
      'To call staff, raise a hand and say すみません. Many places have a call button on the table.',
      'Tipping is not part of restaurant culture in Japan.',
      'Saying ごちそうさまでした to the staff as you leave is appreciated.',
    ],
    steps: [
      { them: ['いらっしゃいませ。{何名様|なんめいさま}ですか。', 'Welcome. How many people?'], reply: [['ふたりです。', 'Two.'], ['ひとりです。', 'Just one.']],
        wrong: [['ふたつです。', 'Two (things).', 'ふたつ counts things, not people.'], ['にじです。', 'Two o’clock.', 'This is a time.'], ['ににんです。', '(not a word)', 'Two people is ふたり.']],
        why: 'Answer with the counter for people: ひとり, ふたり, さんにん…' },
      { them: ['ご{注文|ちゅうもん}は お{決|き}まりですか。', 'Are you ready to order?'], reply: [['これを ください。', 'This one, please. (pointing at the menu)'], ['ラーメンを ひとつ おねがいします。', 'One ramen, please.'], ['もう すこし まって ください。', 'Please wait a little longer.']],
        wrong: [['これが すきです。', 'I like this.', 'This says what you like but does not order it.'], ['ごちそうさまでした。', 'Thank you for the meal.', 'This is said after eating.'], ['いいえ、ありません。', 'No, there isn’t.', 'This answers “is there…?”, not an order question.']],
        why: 'Pointing at the menu and saying これを ください always works.' },
      { them: ['お{飲|の}み{物|もの}は いかがですか。', 'Would you like something to drink?'], reply: [['ウーロンちゃを ください。', 'Oolong tea, please.'], ['だいじょうぶです。', 'I’m fine, thank you.']],
        wrong: [['のみます。', 'I drink.', 'This does not say what you want.'], ['おいしいです。', 'It is tasty.', 'You have not had it yet.'], ['いかがですか。', 'How about it?', 'This repeats the server’s question.']],
        why: 'Name the drink + を ください, or decline with だいじょうぶです.' },
      { situation: 'You have finished and want the bill. Call the server.', reply: [['すみません、お{会計|かいけい} おねがいします。', 'Excuse me, the bill, please.']],
        wrong: [['いただきます。', '(said before eating)', 'This is said before a meal.'], ['おかいけいですか。', 'Is it the bill?', 'This asks a question instead of requesting the bill.'], ['いらっしゃいませ。', 'Welcome.', 'Staff say this, not customers.']],
        why: 'すみません to get attention, then お会計 おねがいします.' },
      { them: ['ありがとうございました。', 'Thank you very much.'], reply: [['ごちそうさまでした。', 'Thank you for the meal.']],
        wrong: [['いただきます。', '(said before eating)', 'This is for the start of a meal.'], ['はじめまして。', 'Nice to meet you.', 'Only for first meetings.'], ['おやすみなさい。', 'Good night.', 'Said when going to bed.']],
        why: 'ごちそうさまでした thanks the staff for the meal as you leave.' },
    ],
  },
  {
    slug: 'train', title: 'At the station', jp: '駅', role: 'Station staff',
    intro: 'Trains are the backbone of daily life. Most big stations have English signs, but platforms, fares and transfers are easier when you can ask.',
    culture: [
      'Rechargeable IC cards work on most trains and buses and in many shops. Top them up at ticket machines.',
      'Phone calls on trains are considered rude; keep them for the platform.',
      'Station staff are used to questions. Start with すみません.',
    ],
    steps: [
      { situation: 'You want to know if this train goes to Shinjuku. Ask the staff.', reply: [['すみません、この {電車|でんしゃ}は {新宿|しんじゅく}に {行|い}きますか。', 'Excuse me, does this train go to Shinjuku?']],
        wrong: [['しんじゅくは どこですか。', 'Where is Shinjuku?', 'This asks where Shinjuku is, not whether this train goes there.'], ['しんじゅくに いきました。', 'I went to Shinjuku.', 'A statement in the past.'], ['しんじゅくの でんしゃです。', 'It is a Shinjuku train.', 'A statement, not a question.']],
        why: 'この でんしゃは [place] に いきますか is the question to ask.' },
      { them: ['いいえ、{次|つぎ}の {電車|でんしゃ}です。{三番線|さんばんせん}です。', 'No, it’s the next train. Platform 3.'], reply: [['さんばんせんですね。ありがとうございます。', 'Platform 3, right? Thank you.']],
        wrong: [['はい、いきます。', 'Yes, it goes.', 'The staff said no; this does not follow.'], ['さんじですね。', 'Three o’clock, right?', 'ばんせん means platform, not o’clock.'], ['いいえ、ちがいます。', 'No, that’s wrong.', 'This contradicts the staff instead of thanking them.']],
        why: 'Repeating the key information with ね checks you heard it right — a very natural habit in Japanese.' },
      { situation: 'You want to know the fare to Kyoto.', reply: [['{京都|きょうと}まで いくらですか。', 'How much is it to Kyoto?']],
        wrong: [['きょうとから いくらですか。', 'How much is it from Kyoto?', 'から means from; to a destination use まで.'], ['きょうとは いつですか。', 'When is Kyoto?', 'いつ asks when.'], ['きょうとですか。', 'Is it Kyoto?', 'This does not ask the price.']],
        why: '[place] まで いくらですか asks the fare to a place.' },
      { situation: 'The ticket gate stops you: your IC card is low. Ask where you can top it up.', reply: [['チャージは どこで できますか。', 'Where can I top up?']],
        wrong: [['チャージは いくらですか。', 'How much is a top-up?', 'You choose the amount; this does not ask where.'], ['チャージを たべます。', 'I eat a top-up.', 'たべます means to eat.'], ['カードが ありません。', 'I don’t have a card.', 'You do have a card; it just needs money.']],
        why: 'どこで できますか asks where something can be done.' },
    ],
  },
  {
    slug: 'directions', title: 'Asking the way', jp: '道', role: 'Passer-by',
    intro: 'Asking the way is one of the first real conversations most newcomers have. Asking is easy; understanding the answer is the skill to practise.',
    culture: [
      'People often walk you part of the way or draw a quick map instead of explaining.',
      'Japanese addresses number blocks rather than streets, so directions use landmarks: the station, a convenience store, traffic lights.',
      'Police boxes (こうばん) near stations also give directions.',
    ],
    steps: [
      { situation: 'You are looking for the station. Stop someone politely.', reply: [['すみません、{駅|えき}は どこですか。', 'Excuse me, where is the station?']],
        wrong: [['えきです。', 'It is the station.', 'A statement, not a question.'], ['えきに いきます。', 'I am going to the station.', 'This says your plan but does not ask the way.'], ['えきは だれですか。', 'Who is the station?', 'だれ asks who; use どこ for places.']],
        why: 'すみません + [place] は どこですか.' },
      { them: ['この {道|みち}を まっすぐ {行|い}って、{二|ふた}つ{目|め}の {角|かど}を {右|みぎ}に {曲|ま}がって ください。', 'Go straight along this road and turn right at the second corner.'], situation: 'It was fast and you only caught part of it.', reply: [['すみません、もう {一度|いちど} ゆっくり おねがいします。', 'Sorry, once more slowly, please.']],
        wrong: [['はい、わかりました。', 'Yes, I understood.', 'Only say this if you really did understand.'], ['いいえ、まがりません。', 'No, I won’t turn.', 'This refuses the directions.'], ['はやいですね。', 'That’s fast.', 'True, but it does not ask them to repeat.']],
        why: 'もう いちど (once more) and ゆっくり (slowly) are the two most useful words when you miss something.' },
      { them: ['まっすぐ {行|い}って、{二|ふた}つ{目|め}の {角|かど}を {右|みぎ}です。', 'Go straight, and right at the second corner.'], reply: [['{二|ふた}つ{目|め}の {角|かど}を {右|みぎ}ですね。', 'Right at the second corner, right?']],
        wrong: [['ひとつめの かどを みぎですね。', 'Right at the first corner?', 'They said the second corner (ふたつめ).'], ['ふたつめの かどを ひだりですね。', 'Left at the second corner?', 'みぎ is right; ひだり is left.'], ['みちを まっすぐ かえります。', 'I go straight home.', 'かえります means to go home.']],
        why: 'Check the key part back with ですね.' },
      { them: ['はい、そうです。{右|みぎ}に {駅|えき}が あります。', 'Yes. The station is on the right.'], reply: [['ありがとうございました。', 'Thank you very much.']],
        wrong: [['どういたしまして。', 'You’re welcome.', 'This replies to thanks; it does not give thanks.'], ['すみません、えきは どこですか。', 'Where is the station?', 'You have just been told.'], ['いってきます。', 'I’m off.', 'Said when leaving your own home.']],
        why: 'ありがとうございました (past) thanks someone for help that is finished.' },
    ],
  },
  {
    slug: 'hotel', title: 'Checking in', jp: 'ホテル', role: 'Front desk',
    intro: 'Hotel check-in is short and very polite. The staff use honorific Japanese; you can answer in simple polite Japanese.',
    culture: [
      'Hotels must see the passport of foreign guests who do not live in Japan.',
      'Floors count from the ground: 1かい is the ground floor, 2かい the one above it.',
      'Many hotels have set check-in times, often mid-afternoon; ask if you arrive early.',
    ],
    steps: [
      { situation: 'You reach the front desk. Say you want to check in.', reply: [['チェックインを おねがいします。', 'I’d like to check in, please.']],
        wrong: [['チェックアウトを おねがいします。', 'I’d like to check out.', 'That is for leaving.'], ['チェックインですか。', 'Is it check-in?', 'A question, not a request.'], ['ホテルが すきです。', 'I like hotels.', 'Not a request.']],
        why: '[thing] を おねがいします makes a polite request.' },
      { them: ['お{名前|なまえ}を お{願|ねが}いします。', 'Your name, please.'], situation: 'Your name is Smith.', reply: [['スミスです。', 'It’s Smith.']],
        wrong: [['スミスさんです。', 'I am Mr/Ms Smith.', 'Never add さん to your own name.'], ['なまえです。', 'It is a name.', 'This says nothing.'], ['はじめまして。', 'Nice to meet you.', 'Not needed at a hotel desk.']],
        why: 'Name + です. Never use さん for yourself.' },
      { them: ['パスポートを {見|み}せて ください。', 'Please show me your passport.'], reply: [['はい、どうぞ。', 'Yes, here you are.']],
        wrong: [['いいえ、どうぞ。', 'No, here you are.', 'いいえ contradicts handing it over.'], ['ありがとうございます。', 'Thank you.', 'You are the one giving, so thanks does not fit yet.'], ['パスポートが ほしいです。', 'I want a passport.', 'Not an answer.']],
        why: 'はい、どうぞ is said as you hand something over.' },
      { situation: 'Ask what time breakfast starts.', reply: [['{朝食|ちょうしょく}は {何時|なんじ}からですか。', 'What time does breakfast start?']],
        wrong: [['ちょうしょくは なんじまでですか。', 'Until what time is breakfast?', 'まで asks when it ends.'], ['ちょうしょくは どこですか。', 'Where is breakfast?', 'This asks where, not when.'], ['ちょうしょくを たべました。', 'I ate breakfast.', 'A statement about the past.']],
        why: 'なんじから = from what time.' },
      { them: ['{七時|しちじ}から {十時|じゅうじ}までです。{二階|にかい}の レストランです。', 'From seven until ten, in the restaurant on the second floor.'], reply: [['わかりました。ありがとうございます。', 'I see. Thank you.']],
        wrong: [['じゅうじからですね。', 'From ten, right?', 'It starts at seven (しちじ) and ends at ten.'], ['さんがいですね。', 'The third floor?', 'にかい is the second floor.'], ['いりません。', 'I don’t need it.', 'Abrupt, and not what you meant.']],
        why: 'わかりました shows you understood; then thank them.' },
    ],
  },
  {
    slug: 'clothes', title: 'Buying clothes', jp: '服', role: 'Shop assistant',
    intro: 'Clothes shops in Japan are attentive. These phrases let you browse, ask for colours and sizes, try things on and buy.',
    culture: [
      'Take your shoes off before stepping into a fitting room; there is usually a step or mat.',
      'Japanese sizes often run smaller than European or American ones, so ask for the next size up.',
    ],
    steps: [
      { them: ['いらっしゃいませ。{何|なに}か お{探|さが}しですか。', 'Welcome. Are you looking for something?'], reply: [['{見|み}て いるだけです。', 'I’m just looking.'], ['シャツを さがして います。', 'I’m looking for a shirt.']],
        wrong: [['いらっしゃいませ。', 'Welcome.', 'That is the staff’s line.'], ['はい、ありません。', 'Yes, there isn’t.', 'This contradicts itself.'], ['さがしましたか。', 'Did you look?', 'This asks the assistant a question that makes no sense here.']],
        why: 'みて いるだけです is the polite way to say you are browsing.' },
      { situation: 'You like a shirt but want another colour.', reply: [['ほかの {色|いろ}は ありますか。', 'Do you have other colours?']],
        wrong: [['この いろは なんですか。', 'What is this colour?', 'This asks the name of the colour.'], ['いろが すきです。', 'I like colours.', 'Not a question.'], ['ほかの みせは ありますか。', 'Is there another shop?', 'This asks about shops, not colours.']],
        why: 'ほかの [thing] は ありますか asks for alternatives.' },
      { situation: 'Ask if you may try it on.', reply: [['{試着|しちゃく}しても いいですか。', 'May I try it on?']],
        wrong: [['しちゃくしましたか。', 'Did you try it on?', 'This asks the assistant, in the past.'], ['しちゃくして ください。', 'Please try it on.', 'This tells the assistant to try it on.'], ['しちゃくが ほしいです。', 'I want a fitting.', 'Unnatural; ask permission instead.']],
        why: '～ても いいですか asks permission. It is an N4 pattern, worth learning as a phrase now.' },
      { situation: 'It is a little small. Ask for a bigger size.', reply: [['もう {少|すこ}し {大|おお}きい サイズは ありますか。', 'Do you have a slightly bigger size?']],
        wrong: [['もう すこし ちいさい サイズは ありますか。', 'A slightly smaller size?', 'You need bigger (おおきい).'], ['おおきいですね。', 'It’s big, isn’t it?', 'The opposite of the problem.'], ['サイズは いくらですか。', 'How much is the size?', 'This mixes up size and price.']],
        why: 'もう すこし + adjective = a little more…' },
      { situation: 'You decide to buy it.', reply: [['これを ください。', 'I’ll take this, please.']],
        wrong: [['これを みます。', 'I’ll look at this.', 'This does not say you will buy it.'], ['これは いりません。', 'I don’t need this.', 'The opposite.'], ['これは だれですか。', 'Who is this?', 'だれ asks who.']],
        why: 'これを ください works for buying as well as ordering.' },
    ],
  },
  {
    slug: 'pharmacy', title: 'At the pharmacy', jp: '薬局', role: 'Pharmacist',
    intro: 'Drugstores sell everyday medicine, and a pharmacist can help you choose. For anything serious, or if you feel worse, see a doctor.',
    culture: [
      'Medicines you know from home may have different names or strengths in Japan, so describe your symptoms.',
      'Doses are often written as 1日3回 (three times a day) and 食後 (after meals).',
      'Some medicines that are common abroad are restricted in Japan. If you take regular medication, check the rules before you travel.',
    ],
    steps: [
      { situation: 'Tell the pharmacist you have a fever.', reply: [['{熱|ねつ}が あります。', 'I have a fever.']],
        wrong: [['ねつが ありません。', 'I don’t have a fever.', 'The opposite.'], ['ねつが すきです。', 'I like fever.', 'すき means like.'], ['ねつは どこですか。', 'Where is the fever?', 'This asks a location.']],
        why: '[symptom] が あります: ねつが あります (I have a fever).' },
      { situation: 'Say your head hurts too.', reply: [['{頭|あたま}も {痛|いた}いです。', 'My head hurts too.']],
        wrong: [['あたまが いいです。', 'I am clever.', 'あたまが いい means smart!'], ['あたまを いたいです。', '(wrong particle)', 'The body part takes が or も, not を.'], ['あたまは どこですか。', 'Where is my head?', 'Not a symptom.']],
        why: '[body part] が／も いたいです = it hurts.' },
      { them: ['アレルギーは ありますか。', 'Do you have any allergies?'], reply: [['いいえ、ありません。', 'No, I don’t.'], ['はい、ペニシリンの アレルギーが あります。', 'Yes, I’m allergic to penicillin.']],
        wrong: [['はい、ください。', 'Yes, please give me some.', 'Allergies are not something you ask for.'], ['アレルギーです。', 'It’s an allergy.', 'This does not answer yes or no.'], ['いいえ、いります。', 'No, I need it.', 'This contradicts itself.']],
        why: 'Answer truthfully. Learn to say your own allergies in Japanese before you need them.' },
      { them: ['{一日|いちにち} {三回|さんかい}、{食後|しょくご}に {飲|の}んで ください。', 'Take it three times a day, after meals.'], reply: [['いちにち さんかい、しょくごですね。', 'Three times a day after meals, right?']],
        wrong: [['いちにち いっかいですね。', 'Once a day, right?', 'They said さんかい, three times.'], ['しょくぜんですね。', 'Before meals, right?', 'しょくご is after meals; しょくぜん is before.'], ['さんにちですね。', 'Three days, right?', 'さんかい is three times, not three days.']],
        why: 'Repeat dosage instructions back to be sure.' },
    ],
  },
  {
    slug: 'emergency', title: 'Calling for help', jp: '緊急', role: 'Emergency operator (119)',
    intro: 'In Japan, call 110 for the police and 119 for fire or an ambulance. Calls are free. Many areas can connect an interpreter, but a few Japanese words save time.',
    culture: [
      'The 119 operator first asks whether it is a fire or a medical emergency: 火事ですか、救急ですか.',
      'Next they ask for the address (住所). Know your address in Japanese, or name a nearby landmark.',
      'Some areas have a separate line for non-urgent medical advice (for example #7119). Check what your area offers.',
    ],
    steps: [
      { them: ['{火事|かじ}ですか、{救急|きゅうきゅう}ですか。', 'Is it a fire, or a medical emergency?'], situation: 'Someone near you has collapsed.', reply: [['{救急|きゅうきゅう}です。', 'A medical emergency.']],
        wrong: [['かじです。', 'A fire.', 'There is no fire; someone has collapsed.'], ['けいさつです。', 'Police.', 'For the police you would call 110.'], ['だいじょうぶです。', 'I’m fine.', 'This tells them there is no emergency.']],
        why: '救急 means a medical emergency (an ambulance).' },
      { them: ['{住所|じゅうしょ}を {教|おし}えて ください。', 'Please tell me the address.'], situation: 'You do not know the address, but you are at the convenience store in front of the station.', reply: [['{駅|えき}の {前|まえ}の コンビニです。', 'The convenience store in front of the station.']],
        wrong: [['わかりません。さようなら。', 'I don’t know. Goodbye.', 'Never hang up; give a landmark instead.'], ['じゅうしょは ありません。', 'There is no address.', 'Give a landmark the ambulance can find.'], ['きゅうきゅうです。', 'It’s a medical emergency.', 'You have said that already; now they need the place.']],
        why: 'Give the address, or a clear landmark near you.' },
      { them: ['どう しましたか。', 'What happened?'], reply: [['{人|ひと}が {倒|たお}れました。', 'Someone has collapsed.']],
        wrong: [['ひとが たべました。', 'Someone ate.', 'たべました means ate.'], ['ひとが いません。', 'There is nobody.', 'This contradicts the emergency.'], ['たおれますか。', 'Will they collapse?', 'A question, not a report.']],
        why: 'たおれました = collapsed.' },
      { situation: 'You do not understand the next question. Ask whether they can speak English.', reply: [['{英語|えいご}は できますか。', 'Can you speak English?']],
        wrong: [['えいごが すきです。', 'I like English.', 'This does not ask for help.'], ['えいごを べんきょうします。', 'I study English.', 'Not a request.'], ['えいごは だめです。', 'English is no good.', 'The opposite of what you need.']],
        why: '[language] は できますか asks if someone can speak it.' },
    ],
  },
  {
    slug: 'rescue', title: 'When you don’t understand', jp: '困った', role: 'Colleague',
    intro: 'Phrases for when your Japanese runs out: asking someone to repeat, slow down, explain a word or write it down. They keep a conversation going instead of ending it.',
    culture: [
      'Saying you did not understand is far better than nodding along: misunderstandings about times and places are common.',
      'Many people will gladly write a word down, and kanji on paper can be easier to look up than speech.',
    ],
    steps: [
      { them: ['{明日|あした}の {会議|かいぎ}は {十時半|じゅうじはん}からに {変更|へんこう}に なりました。', 'Tomorrow’s meeting has been moved to 10:30.'], situation: 'You caught “tomorrow”, but not the rest.', reply: [['すみません、もう {一度|いちど} おねがいします。', 'Sorry, once more, please.']],
        wrong: [['はい、そうですね。', 'Yes, that’s right.', 'Agreeing to something you did not understand can cause problems.'], ['いいえ、ちがいます。', 'No, that’s wrong.', 'You do not know whether it is wrong.'], ['さようなら。', 'Goodbye.', 'This ends the conversation.']],
        why: 'もう いちど おねがいします asks for a repeat.' },
      { them: ['{明日|あした}の {会議|かいぎ}は {十時半|じゅうじはん}からに {変更|へんこう}に なりました。', '(The same sentence, just as fast.)'], reply: [['もう {少|すこ}し ゆっくり おねがいします。', 'A little more slowly, please.']],
        wrong: [['もう すこし はやく おねがいします。', 'A little faster, please.', 'You need slower.'], ['ゆっくり やすんで ください。', 'Please have a good rest.', 'A different meaning.'], ['もう いいです。', 'That’s enough.', 'This sounds as if you are giving up or annoyed.']],
        why: 'ゆっくり = slowly. もう すこし makes it softer.' },
      { situation: 'Now you catch 十時半, but not the word へんこう. Ask what it means.', reply: [['「へんこう」は どういう {意味|いみ}ですか。', 'What does “henkō” mean?']],
        wrong: [['へんこうは どこですか。', 'Where is henkō?', 'This asks a place.'], ['へんこうが すきです。', 'I like henkō.', 'Not a question.'], ['へんこうを ください。', 'Please give me henkō.', 'This does not ask about meaning.']],
        why: '「word」は どういう いみですか asks what a word means.' },
      { them: ['「へんこう」は「かわる」です。{時間|じかん}が かわりました。', '“Henkō” means change. The time has changed.'], reply: [['あ、わかりました。{十時半|じゅうじはん}ですね。', 'Ah, I see. 10:30, right?']],
        wrong: [['じゅうじですね。', 'Ten o’clock, right?', 'It is 10:30 (じゅうじはん).'], ['わかりません。', 'I don’t understand.', 'You just did!'], ['じかんが ありません。', 'I have no time.', 'A different meaning.']],
        why: 'Confirm the key fact back with ですね.' },
      { situation: 'Ask them to write it down for you.', reply: [['ここに {書|か}いて ください。', 'Please write it here.']],
        wrong: [['ここで かいます。', 'I’ll buy it here.', 'かいます (to buy) sounds like かきます (to write).'], ['ここに います。', 'I am here.', 'Not a request.'], ['かいて いません。', 'I am not writing.', 'Not a request.']],
        why: '～て ください asks someone to do something.' },
    ],
  },
]

export const scenarioBySlug = (slug: string) => SCENARIOS.find((s) => s.slug === slug)

/** Every line spoken in the role-plays, for shadowing practice. */
export const SHADOWING_LINES: { scenario: string; line: Line }[] = SCENARIOS.flatMap((s) =>
  s.steps.flatMap((st) => [...(st.them ? [st.them] : []), st.reply[0]!]).filter((l, i, a) => a.findIndex((x) => x[0] === l[0]) === i).map((line) => ({ scenario: s.slug, line })),
)
