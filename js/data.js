// ============================================================
//  Japanese Learning App – Data
// ============================================================

const HIRAGANA = [
  // Vowels
  { char: 'あ', romaji: 'a' }, { char: 'い', romaji: 'i' }, { char: 'う', romaji: 'u' },
  { char: 'え', romaji: 'e' }, { char: 'お', romaji: 'o' },
  // K-row
  { char: 'か', romaji: 'ka' }, { char: 'き', romaji: 'ki' }, { char: 'く', romaji: 'ku' },
  { char: 'け', romaji: 'ke' }, { char: 'こ', romaji: 'ko' },
  // S-row
  { char: 'さ', romaji: 'sa' }, { char: 'し', romaji: 'shi' }, { char: 'す', romaji: 'su' },
  { char: 'せ', romaji: 'se' }, { char: 'そ', romaji: 'so' },
  // T-row
  { char: 'た', romaji: 'ta' }, { char: 'ち', romaji: 'chi' }, { char: 'つ', romaji: 'tsu' },
  { char: 'て', romaji: 'te' }, { char: 'と', romaji: 'to' },
  // N-row
  { char: 'な', romaji: 'na' }, { char: 'に', romaji: 'ni' }, { char: 'ぬ', romaji: 'nu' },
  { char: 'ね', romaji: 'ne' }, { char: 'の', romaji: 'no' },
  // H-row
  { char: 'は', romaji: 'ha' }, { char: 'ひ', romaji: 'hi' }, { char: 'ふ', romaji: 'fu' },
  { char: 'へ', romaji: 'he' }, { char: 'ほ', romaji: 'ho' },
  // M-row
  { char: 'ま', romaji: 'ma' }, { char: 'み', romaji: 'mi' }, { char: 'む', romaji: 'mu' },
  { char: 'め', romaji: 'me' }, { char: 'も', romaji: 'mo' },
  // Y-row
  { char: 'や', romaji: 'ya' }, { char: 'ゆ', romaji: 'yu' }, { char: 'よ', romaji: 'yo' },
  // R-row
  { char: 'ら', romaji: 'ra' }, { char: 'り', romaji: 'ri' }, { char: 'る', romaji: 'ru' },
  { char: 'れ', romaji: 're' }, { char: 'ろ', romaji: 'ro' },
  // W-row + N
  { char: 'わ', romaji: 'wa' }, { char: 'を', romaji: 'wo' }, { char: 'ん', romaji: 'n' },
  // Dakuten (voiced)
  { char: 'が', romaji: 'ga' }, { char: 'ぎ', romaji: 'gi' }, { char: 'ぐ', romaji: 'gu' },
  { char: 'げ', romaji: 'ge' }, { char: 'ご', romaji: 'go' },
  { char: 'ざ', romaji: 'za' }, { char: 'じ', romaji: 'ji' }, { char: 'ず', romaji: 'zu' },
  { char: 'ぜ', romaji: 'ze' }, { char: 'ぞ', romaji: 'zo' },
  { char: 'だ', romaji: 'da' }, { char: 'ぢ', romaji: 'di' }, { char: 'づ', romaji: 'du' },
  { char: 'で', romaji: 'de' }, { char: 'ど', romaji: 'do' },
  { char: 'ば', romaji: 'ba' }, { char: 'び', romaji: 'bi' }, { char: 'ぶ', romaji: 'bu' },
  { char: 'べ', romaji: 'be' }, { char: 'ぼ', romaji: 'bo' },
  // Handakuten (semi-voiced)
  { char: 'ぱ', romaji: 'pa' }, { char: 'ぴ', romaji: 'pi' }, { char: 'ぷ', romaji: 'pu' },
  { char: 'ぺ', romaji: 'pe' }, { char: 'ぽ', romaji: 'po' },
];

const KATAKANA = [
  // Vowels
  { char: 'ア', romaji: 'a' }, { char: 'イ', romaji: 'i' }, { char: 'ウ', romaji: 'u' },
  { char: 'エ', romaji: 'e' }, { char: 'オ', romaji: 'o' },
  // K-row
  { char: 'カ', romaji: 'ka' }, { char: 'キ', romaji: 'ki' }, { char: 'ク', romaji: 'ku' },
  { char: 'ケ', romaji: 'ke' }, { char: 'コ', romaji: 'ko' },
  // S-row
  { char: 'サ', romaji: 'sa' }, { char: 'シ', romaji: 'shi' }, { char: 'ス', romaji: 'su' },
  { char: 'セ', romaji: 'se' }, { char: 'ソ', romaji: 'so' },
  // T-row
  { char: 'タ', romaji: 'ta' }, { char: 'チ', romaji: 'chi' }, { char: 'ツ', romaji: 'tsu' },
  { char: 'テ', romaji: 'te' }, { char: 'ト', romaji: 'to' },
  // N-row
  { char: 'ナ', romaji: 'na' }, { char: 'ニ', romaji: 'ni' }, { char: 'ヌ', romaji: 'nu' },
  { char: 'ネ', romaji: 'ne' }, { char: 'ノ', romaji: 'no' },
  // H-row
  { char: 'ハ', romaji: 'ha' }, { char: 'ヒ', romaji: 'hi' }, { char: 'フ', romaji: 'fu' },
  { char: 'ヘ', romaji: 'he' }, { char: 'ホ', romaji: 'ho' },
  // M-row
  { char: 'マ', romaji: 'ma' }, { char: 'ミ', romaji: 'mi' }, { char: 'ム', romaji: 'mu' },
  { char: 'メ', romaji: 'me' }, { char: 'モ', romaji: 'mo' },
  // Y-row
  { char: 'ヤ', romaji: 'ya' }, { char: 'ユ', romaji: 'yu' }, { char: 'ヨ', romaji: 'yo' },
  // R-row
  { char: 'ラ', romaji: 'ra' }, { char: 'リ', romaji: 'ri' }, { char: 'ル', romaji: 'ru' },
  { char: 'レ', romaji: 're' }, { char: 'ロ', romaji: 'ro' },
  // W-row + N
  { char: 'ワ', romaji: 'wa' }, { char: 'ヲ', romaji: 'wo' }, { char: 'ン', romaji: 'n' },
  // Dakuten
  { char: 'ガ', romaji: 'ga' }, { char: 'ギ', romaji: 'gi' }, { char: 'グ', romaji: 'gu' },
  { char: 'ゲ', romaji: 'ge' }, { char: 'ゴ', romaji: 'go' },
  { char: 'ザ', romaji: 'za' }, { char: 'ジ', romaji: 'ji' }, { char: 'ズ', romaji: 'zu' },
  { char: 'ゼ', romaji: 'ze' }, { char: 'ゾ', romaji: 'zo' },
  { char: 'ダ', romaji: 'da' }, { char: 'ヂ', romaji: 'di' }, { char: 'ヅ', romaji: 'du' },
  { char: 'デ', romaji: 'de' }, { char: 'ド', romaji: 'do' },
  { char: 'バ', romaji: 'ba' }, { char: 'ビ', romaji: 'bi' }, { char: 'ブ', romaji: 'bu' },
  { char: 'ベ', romaji: 'be' }, { char: 'ボ', romaji: 'bo' },
  // Handakuten
  { char: 'パ', romaji: 'pa' }, { char: 'ピ', romaji: 'pi' }, { char: 'プ', romaji: 'pu' },
  { char: 'ペ', romaji: 'pe' }, { char: 'ポ', romaji: 'po' },
];

const VOCABULARY = [
  // Greetings
  { japanese: 'こんにちは', romaji: 'konnichiwa', english: 'Hello / Good afternoon', category: 'greetings' },
  { japanese: 'おはようございます', romaji: 'ohayou gozaimasu', english: 'Good morning', category: 'greetings' },
  { japanese: 'こんばんは', romaji: 'konbanwa', english: 'Good evening', category: 'greetings' },
  { japanese: 'さようなら', romaji: 'sayounara', english: 'Goodbye', category: 'greetings' },
  { japanese: 'ありがとう', romaji: 'arigatou', english: 'Thank you', category: 'greetings' },
  { japanese: 'すみません', romaji: 'sumimasen', english: 'Excuse me / Sorry', category: 'greetings' },
  { japanese: 'はい', romaji: 'hai', english: 'Yes', category: 'greetings' },
  { japanese: 'いいえ', romaji: 'iie', english: 'No', category: 'greetings' },
  // Numbers
  { japanese: 'いち', romaji: 'ichi', english: 'One (1)', category: 'numbers' },
  { japanese: 'に', romaji: 'ni', english: 'Two (2)', category: 'numbers' },
  { japanese: 'さん', romaji: 'san', english: 'Three (3)', category: 'numbers' },
  { japanese: 'し / よん', romaji: 'shi / yon', english: 'Four (4)', category: 'numbers' },
  { japanese: 'ご', romaji: 'go', english: 'Five (5)', category: 'numbers' },
  { japanese: 'ろく', romaji: 'roku', english: 'Six (6)', category: 'numbers' },
  { japanese: 'なな / しち', romaji: 'nana / shichi', english: 'Seven (7)', category: 'numbers' },
  { japanese: 'はち', romaji: 'hachi', english: 'Eight (8)', category: 'numbers' },
  { japanese: 'きゅう / く', romaji: 'kyuu / ku', english: 'Nine (9)', category: 'numbers' },
  { japanese: 'じゅう', romaji: 'juu', english: 'Ten (10)', category: 'numbers' },
  // Colors
  { japanese: 'あか', romaji: 'aka', english: 'Red', category: 'colors' },
  { japanese: 'あお', romaji: 'ao', english: 'Blue', category: 'colors' },
  { japanese: 'きいろ', romaji: 'kiiro', english: 'Yellow', category: 'colors' },
  { japanese: 'みどり', romaji: 'midori', english: 'Green', category: 'colors' },
  { japanese: 'しろ', romaji: 'shiro', english: 'White', category: 'colors' },
  { japanese: 'くろ', romaji: 'kuro', english: 'Black', category: 'colors' },
  // Common words
  { japanese: 'みず', romaji: 'mizu', english: 'Water', category: 'daily' },
  { japanese: 'たべもの', romaji: 'tabemono', english: 'Food', category: 'daily' },
  { japanese: 'いえ', romaji: 'ie', english: 'House / Home', category: 'daily' },
  { japanese: 'がっこう', romaji: 'gakkou', english: 'School', category: 'daily' },
  { japanese: 'でんしゃ', romaji: 'densha', english: 'Train', category: 'daily' },
  { japanese: 'ほん', romaji: 'hon', english: 'Book', category: 'daily' },
  { japanese: 'ねこ', romaji: 'neko', english: 'Cat', category: 'daily' },
  { japanese: 'いぬ', romaji: 'inu', english: 'Dog', category: 'daily' },
  { japanese: 'くるま', romaji: 'kuruma', english: 'Car', category: 'daily' },
  { japanese: 'てんき', romaji: 'tenki', english: 'Weather', category: 'daily' },
  // Verbs
  { japanese: 'たべる', romaji: 'taberu', english: 'To eat', category: 'verbs' },
  { japanese: 'のむ', romaji: 'nomu', english: 'To drink', category: 'verbs' },
  { japanese: 'みる', romaji: 'miru', english: 'To see / watch', category: 'verbs' },
  { japanese: 'いく', romaji: 'iku', english: 'To go', category: 'verbs' },
  { japanese: 'くる', romaji: 'kuru', english: 'To come', category: 'verbs' },
  { japanese: 'する', romaji: 'suru', english: 'To do', category: 'verbs' },
  { japanese: 'かく', romaji: 'kaku', english: 'To write', category: 'verbs' },
  { japanese: 'よむ', romaji: 'yomu', english: 'To read', category: 'verbs' },
  { japanese: 'はなす', romaji: 'hanasu', english: 'To speak', category: 'verbs' },
  { japanese: 'きく', romaji: 'kiku', english: 'To listen / ask', category: 'verbs' },
];

const KANJI = [
  { kanji: '日', reading: 'にち / ひ', meaning: 'Sun / Day', stroke_count: 4, level: 'N5' },
  { kanji: '月', reading: 'げつ / つき', meaning: 'Moon / Month', stroke_count: 4, level: 'N5' },
  { kanji: '火', reading: 'か / ひ', meaning: 'Fire / Tuesday', stroke_count: 4, level: 'N5' },
  { kanji: '水', reading: 'すい / みず', meaning: 'Water / Wednesday', stroke_count: 4, level: 'N5' },
  { kanji: '木', reading: 'もく / き', meaning: 'Tree / Thursday', stroke_count: 4, level: 'N5' },
  { kanji: '金', reading: 'きん / かね', meaning: 'Gold / Friday / Money', stroke_count: 8, level: 'N5' },
  { kanji: '土', reading: 'ど / つち', meaning: 'Earth / Saturday', stroke_count: 3, level: 'N5' },
  { kanji: '一', reading: 'いち / ひと', meaning: 'One', stroke_count: 1, level: 'N5' },
  { kanji: '二', reading: 'に / ふた', meaning: 'Two', stroke_count: 2, level: 'N5' },
  { kanji: '三', reading: 'さん / み', meaning: 'Three', stroke_count: 3, level: 'N5' },
  { kanji: '四', reading: 'し / よん', meaning: 'Four', stroke_count: 5, level: 'N5' },
  { kanji: '五', reading: 'ご / いつ', meaning: 'Five', stroke_count: 4, level: 'N5' },
  { kanji: '六', reading: 'ろく / む', meaning: 'Six', stroke_count: 4, level: 'N5' },
  { kanji: '七', reading: 'しち / なな', meaning: 'Seven', stroke_count: 2, level: 'N5' },
  { kanji: '八', reading: 'はち / や', meaning: 'Eight', stroke_count: 2, level: 'N5' },
  { kanji: '九', reading: 'きゅう / ここの', meaning: 'Nine', stroke_count: 2, level: 'N5' },
  { kanji: '十', reading: 'じゅう / とお', meaning: 'Ten', stroke_count: 2, level: 'N5' },
  { kanji: '百', reading: 'ひゃく', meaning: 'Hundred', stroke_count: 6, level: 'N5' },
  { kanji: '千', reading: 'せん / ち', meaning: 'Thousand', stroke_count: 3, level: 'N5' },
  { kanji: '万', reading: 'まん / ばん', meaning: 'Ten thousand', stroke_count: 3, level: 'N5' },
  { kanji: '人', reading: 'じん / ひと', meaning: 'Person', stroke_count: 2, level: 'N5' },
  { kanji: '大', reading: 'だい / おお', meaning: 'Big / Great', stroke_count: 3, level: 'N5' },
  { kanji: '小', reading: 'しょう / ちい', meaning: 'Small / Little', stroke_count: 3, level: 'N5' },
  { kanji: '山', reading: 'さん / やま', meaning: 'Mountain', stroke_count: 3, level: 'N5' },
  { kanji: '川', reading: 'かわ / せん', meaning: 'River', stroke_count: 3, level: 'N5' },
  { kanji: '田', reading: 'た / でん', meaning: 'Rice field', stroke_count: 5, level: 'N5' },
  { kanji: '力', reading: 'りょく / ちから', meaning: 'Power / Strength', stroke_count: 2, level: 'N5' },
  { kanji: '子', reading: 'し / こ', meaning: 'Child', stroke_count: 3, level: 'N5' },
  { kanji: '女', reading: 'じょ / おんな', meaning: 'Woman / Female', stroke_count: 3, level: 'N5' },
  { kanji: '男', reading: 'だん / おとこ', meaning: 'Man / Male', stroke_count: 7, level: 'N5' },
  { kanji: '上', reading: 'じょう / うえ', meaning: 'Up / Above', stroke_count: 3, level: 'N5' },
  { kanji: '下', reading: 'か / した', meaning: 'Down / Below', stroke_count: 3, level: 'N5' },
  { kanji: '中', reading: 'ちゅう / なか', meaning: 'Middle / Inside', stroke_count: 4, level: 'N5' },
  { kanji: '本', reading: 'ほん / もと', meaning: 'Book / Origin', stroke_count: 5, level: 'N5' },
  { kanji: '年', reading: 'ねん / とし', meaning: 'Year', stroke_count: 6, level: 'N5' },
];

const PHRASES = [
  { japanese: 'おなまえはなんですか', romaji: 'onamae wa nan desu ka', english: 'What is your name?' },
  { japanese: 'わたしのなまえは〜です', romaji: 'watashi no namae wa ~ desu', english: 'My name is ~' },
  { japanese: 'にほんごをはなせますか', romaji: 'nihongo wo hanasemasu ka', english: 'Can you speak Japanese?' },
  { japanese: 'すこしだけわかります', romaji: 'sukoshi dake wakarimasu', english: 'I understand only a little' },
  { japanese: 'もういちどいってください', romaji: 'mou ichido itte kudasai', english: 'Please say it one more time' },
  { japanese: 'えいごをはなせますか', romaji: 'eigo wo hanasemasu ka', english: 'Can you speak English?' },
  { japanese: 'トイレはどこですか', romaji: 'toire wa doko desu ka', english: 'Where is the restroom?' },
  { japanese: 'いくらですか', romaji: 'ikura desu ka', english: 'How much is it?' },
  { japanese: 'これをください', romaji: 'kore wo kudasai', english: 'Please give me this' },
  { japanese: 'おいしいです', romaji: 'oishii desu', english: 'It is delicious' },
];
