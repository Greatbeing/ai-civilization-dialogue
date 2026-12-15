/**
 * Text normalisation and tokenisation for the grounded guide.
 *
 * The pilot corpus is bilingual. Retrieval must work for simplified Chinese
 * queries against records whose quoted passages are traditional Chinese, and for
 * English paraphrases of technical terms. No external NLP service is used.
 */

const TRAD_TO_SIMP: Record<string, string> = {
  無: "无", 為: "为", 禮: "礼", 義: "义", 學: "学", 樂: "乐", 與: "与", 於: "于",
  這: "这", 個: "个", 們: "们", 來: "来", 說: "说", 對: "对", 麼: "么", 實: "实",
  見: "见", 現: "现", 體: "体", 緣: "缘", 業: "业", 報: "报", 眾: "众", 滅: "灭",
  經: "经", 觀: "观", 識: "识", 蘊: "蕴", 薩: "萨", 讓: "让", 時: "时", 間: "间",
  關: "关", 係: "系", 種: "种", 應: "应", 該: "该", 覺: "觉", 淨: "净",
  華: "华", 處: "处", 虛: "虚", 師: "师", 傳: "传", 僅: "仅", 從: "从", 會: "会",
  後: "后", 問: "问", 題: "题", 東: "东", 西: "西", 兩: "两", 並: "并", 內: "内",
  容: "容", 讀: "读", 書: "书", 寫: "写", 語: "语", 言: "言", 釋: "释", 譯: "译",
  據: "据", 證: "证", 價: "价", 值: "值", 歷: "历", 史: "史", 認: "认",
};

const STOP_ZH = new Set(
  "的了著着吗嗎呢吧啊呀哦嗯是在和與与及或就都也很我你您他她它们這这那哪甚什么麼怎怎样樣為何如请求請告訴告诉想知个個些可以能会會要没沒过過把被让讓给給对對从從向於于其之而则則乃即又再還还只才已并並".split(
    "",
  ),
);

const STOP_EN = new Set([
  "a", "an", "the", "is", "are", "was", "were", "be", "been", "being", "am",
  "do", "does", "did", "done", "what", "whats", "which", "who", "whom", "whose",
  "how", "why", "when", "where", "whether", "tell", "me", "about", "of", "to",
  "in", "on", "at", "for", "from", "with", "without", "and", "or", "but", "if",
  "then", "than", "that", "this", "these", "those", "it", "its", "as", "by",
  "can", "could", "would", "should", "may", "might", "must", "i", "you", "we",
  "they", "he", "she", "them", "please", "explain", "meaning", "mean", "means",
  "define", "definition", "say", "says", "said", "same", "relate", "related",
  "relationship", "relation", "difference", "differences", "differ", "compare",
  "comparison", "versus", "vs", "more", "most", "very", "some", "any", "all",
  "not", "no", "yes", "there", "here", "also", "just", "only", "like", "use",
  "used", "using", "work", "works", "really", "actually", "between", "into",
  "over", "under", "again", "own", "other", "others", "such", "so", "much",
]);

/** Multi-word paraphrases mapped to a canonical retrieval term. */
const PHRASES: Array<[RegExp, string]> = [
  [/\bdependent origination\b/g, "yuanqi"],
  [/\bdependent arising\b/g, "yuanqi"],
  [/\bdependent co arising\b/g, "yuanqi"],
  [/\bpratityasamutpada\b/g, "yuanqi"],
  [/\bpaticcasamuppada\b/g, "yuanqi"],
  [/\bnon self\b/g, "wuwo"],
  [/\bnot self\b/g, "wuwo"],
  [/\bno self\b/g, "wuwo"],
  [/\banatta\b/g, "wuwo"],
  [/\banatman\b/g, "wuwo"],
  [/\bloving kindness\b/g, "cibei"],
  [/\bgolden rule\b/g, "shu"],
  [/\bway making\b/g, "dao"],
  [/\beffortless action\b/g, "wuwei"],
  [/\bnoncoercive action\b/g, "wuwei"],
  [/\bnon action\b/g, "wuwei"],
  [/\bwu wei\b/g, "wuwei"],
  [/\byou and wu\b/g, "you wu"],
  [/\bbeing and non being\b/g, "you wu"],
  [/\bhumaneness\b/g, "ren"],
  [/\bbenevolence\b/g, "ren"],
  [/\bco humanity\b/g, "ren"],
  [/\breciprocity\b/g, "shu"],
  [/\bexemplary person\b/g, "junzi"],
  [/\bnoble person\b/g, "junzi"],
  [/\britual propriety\b/g, "li"],
  [/\bself so\b/g, "ziran"],
  [/\bspontaneity\b/g, "ziran"],
  [/\bemptiness\b/g, "kong"],
  [/\bsunyata\b/g, "kong"],
  [/\bsunnata\b/g, "kong"],
  [/\bcompassion\b/g, "cibei"],
  [/\bkaruna\b/g, "cibei"],
  [/\bmaitri\b/g, "cibei"],
  [/\bconditionality\b/g, "yuanqi"],
  [/\bnothingness\b/g, "wu"],
  [/没有我/g, "无我"],
  [/萬物相連|万物相连/g, "缘起"],
  [/緣起|缘起/g, "缘起"],
];

export function normalizeText(input: string): string {
  let text = input.normalize("NFKC").toLowerCase();
  // Strip diacritics without touching Han characters.
  text = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  text = [...text].map((char) => TRAD_TO_SIMP[char] ?? char).join("");
  text = text.replace(/[’‘]/g, "'");
  text = text.replace(/[^\p{Script=Han}a-z0-9\s'/-]/gu, " ");
  text = text.replace(/[-/]/g, " ");
  text = text.replace(/\s+/g, " ").trim();
  for (const [pattern, replacement] of PHRASES) {
    text = text.replace(pattern, ` ${replacement} `);
  }
  return text.replace(/\s+/g, " ").trim();
}

function stem(word: string): string {
  if (word.length <= 3) return word;
  if (word.endsWith("ies")) return `${word.slice(0, -3)}y`;
  if (word.endsWith("ing")) return word.slice(0, -3);
  if (word.endsWith("ed")) return word.slice(0, -2);
  if (word.endsWith("es")) return word.slice(0, -2);
  if (word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}

/**
 * Tokenise into searchable terms: Latin words and Han unigrams plus bigrams.
 * Han stop characters split runs rather than being deleted, to avoid inventing
 * bigrams such as 无关 from 有和无.
 */
export function tokenize(input: string): string[] {
  const text = normalizeText(input);
  const tokens: string[] = [];

  for (const word of text.match(/[a-z][a-z0-9']*/g) ?? []) {
    if (word.length > 1 && !STOP_EN.has(word)) tokens.push(stem(word));
  }

  const stopClass = [...STOP_ZH].join("");
  for (const run of text.match(/[\u4e00-\u9fff]+/g) ?? []) {
    const segments = run.split(new RegExp(`[${stopClass}]`)).filter(Boolean);
    for (const segment of segments) {
      const chars = [...segment];
      for (const char of chars) tokens.push(char);
      for (let index = 0; index < chars.length - 1; index += 1) {
        const first = chars[index];
        const second = chars[index + 1];
        if (first && second) tokens.push(first + second);
      }
    }
  }

  return tokens;
}

export function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function isHan(value: string): boolean {
  return /[\u4e00-\u9fff]/.test(value);
}

export function unique<T>(values: T[]): T[] {
  return [...new Set(values)];
}
