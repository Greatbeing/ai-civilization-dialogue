export const LOCALES = ["zh", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "zh";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function localePath(locale: Locale, path = ""): string {
  const suffix = path === "/" ? "" : path;
  return `/${locale}${suffix}`;
}

export function formatDate(locale: Locale, iso?: string): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : "en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

export function formatNumber(locale: Locale, value: number): string {
  return new Intl.NumberFormat(locale === "zh" ? "zh-CN" : "en-GB").format(value);
}

export const STATIC_EXPORT = process.env.NEXT_PUBLIC_STATIC_EXPORT === "1";
const PUBLIC_BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a file in /public for hosts that serve the app from a subpath. */
export function assetPath(path: string): string {
  return `${PUBLIC_BASE_PATH}${path}`;
}

export const BRAND = {
  zh: "东西会客厅",
  en: "East-West Commons",
  watermark: "回",
  zhTagline: "让世界彼此理解。",
  enTagline: "A place for the world to understand one another.",
  missionZh:
    "一个以可追溯的来源为基础，让不同文明彼此理解、共同建设的开放公共空间。",
  missionEn:
    "An open commons where civilisations can be understood on their own terms — with sources that travel alongside the ideas.",
};

export const NAV = [
  { key: "questions", path: "/questions", zh: "人间问题", en: "Questions", num: "00" },
  { key: "atlas", path: "/atlas", zh: "文明图鉴", en: "Atlas", num: "01" },
  { key: "compare", path: "/compare", zh: "对照", en: "Compare", num: "02" },
  { key: "bridge", path: "/bridge", zh: "思想桥", en: "Bridge", num: "03" },
  { key: "paths", path: "/paths", zh: "学习路径", en: "Paths", num: "04" },
  { key: "dialogue", path: "/dialogue", zh: "对话公地", en: "Dialogue", num: "05" },
  {
    key: "developers",
    path: "/developers",
    zh: "开发者",
    en: "Developers",
    num: "06",
  },
  { key: "about", path: "/about", zh: "关于", en: "About", num: "07" },
] as const;

export type NavKey = (typeof NAV)[number]["key"];

type Bilingual = { zh: string; en: string };

export const TRADITIONS: Record<
  string,
  Bilingual & { glyph: string; enName: string }
> = {
  confucian: { zh: "儒家", en: "Confucian", enName: "Confucian", glyph: "儒" },
  daoist: { zh: "道家", en: "Daoist", enName: "Daoist", glyph: "道" },
  buddhist: { zh: "佛教", en: "Buddhist", enName: "Buddhist", glyph: "佛" },
};

export const EDITORIAL_STATUS: Record<string, Bilingual> = {
  draft: { zh: "草稿", en: "Draft" },
  needs_sources: { zh: "待补来源", en: "Needs sources" },
  under_review: { zh: "编校中", en: "In review" },
  approved: { zh: "已核可", en: "Approved" },
  published: { zh: "已发布", en: "Published" },
  contested: { zh: "有争议", en: "Contested" },
  needs_revision: { zh: "待修订", en: "Needs revision" },
  withdrawn: { zh: "已撤回", en: "Withdrawn" },
};

export const REVIEW_LEVELS: Record<number, Bilingual> = {
  0: { zh: "探索性材料", en: "Exploratory" },
  1: { zh: "有来源草稿", en: "Sourced draft" },
  2: { zh: "编辑审校", en: "Editorially reviewed" },
  3: { zh: "专家审校", en: "Specialist reviewed" },
  4: { zh: "社群测试", en: "Community tested" },
};

export const RIGHTS_STATUS: Record<string, Bilingual> = {
  public_domain_verified: { zh: "公共领域已核实", en: "Public domain verified" },
  open_license_verified: { zh: "开放许可已核实", en: "Open licence verified" },
  permission_granted: { zh: "已获授权", en: "Permission granted" },
  quotation_review_required: { zh: "引用待审", en: "Quotation review required" },
  restricted: { zh: "受限材料", en: "Restricted" },
  unknown: { zh: "权利不明", en: "Unknown rights" },
};

export const SOURCE_TYPES: Record<string, Bilingual> = {
  primary_text: { zh: "原典", en: "Primary text" },
  critical_edition: { zh: "校勘本", en: "Critical edition" },
  translation: { zh: "译本", en: "Translation" },
  scholarship: { zh: "研究著作", en: "Scholarship" },
  institutional_source: { zh: "机构来源", en: "Institutional source" },
  practitioner_testimony: { zh: "实践者证言", en: "Practitioner testimony" },
  other: { zh: "其他", en: "Other" },
};

export const CLAIM_TYPES: Record<string, Bilingual> = {
  textual_observation: { zh: "文本观察", en: "Textual observation" },
  scholarly_interpretation: { zh: "学术解释", en: "Scholarly interpretation" },
  traditional_interpretation: { zh: "传统解释", en: "Traditional interpretation" },
  project_inference: { zh: "项目推论", en: "Project inference" },
  pedagogical_paraphrase: { zh: "教学改写", en: "Pedagogical paraphrase" },
};

export const CLAIM_STATUS: Record<string, Bilingual> = {
  well_supported: { zh: "证据充分", en: "Well supported" },
  debated: { zh: "存在争议", en: "Debated" },
  tentative: { zh: "暂定", en: "Tentative" },
  needs_review: { zh: "待审", en: "Needs review" },
};

export const COMPARISON_STATUS: Record<string, Bilingual> = {
  draft: { zh: "草稿", en: "Draft" },
  under_review: { zh: "审校中", en: "Under review" },
  reviewed: { zh: "已审校", en: "Reviewed" },
  contested: { zh: "有争议", en: "Contested" },
};

export const CONTRIBUTION_TYPES: Record<string, Bilingual> = {
  question: { zh: "提问", en: "Question" },
  correction: { zh: "纠错", en: "Correction" },
  translation_note: { zh: "译注", en: "Translation note" },
  alternative_reading: { zh: "另一种解读", en: "Alternative reading" },
};

export const CONTRIBUTION_STATUS: Record<string, Bilingual> = {
  submitted: { zh: "已提交", en: "Submitted" },
  in_review: { zh: "审阅中", en: "In review" },
  changes_requested: { zh: "请补充材料", en: "Changes requested" },
  accepted: { zh: "已采纳", en: "Accepted" },
  declined: { zh: "未采纳", en: "Declined" },
};

export const RELATION_LABELS: Record<string, Bilingual> = {
  part_of: { zh: "属于", en: "Part of" },
  influenced_by: { zh: "受影响于", en: "Influenced by" },
  historically_related_to: { zh: "历史相关", en: "Historically related" },
  contrasts_with: { zh: "相对照", en: "Contrasts with" },
  resembles_in_some_respects: { zh: "部分相似", en: "Resembles in some respects" },
  translated_as: { zh: "被译为", en: "Translated as" },
  interpreted_by: { zh: "由…解释", en: "Interpreted by" },
  appears_in: { zh: "出现于", en: "Appears in" },
  contested_by: { zh: "受到质疑", en: "Contested by" },
  not_equivalent_to: { zh: "不等同于", en: "Not equivalent to" },
  paired_with: { zh: "与…配对", en: "Paired with" },
};

export const UI = {
  zh: {
    skip: "跳到主要内容",
    search: "搜索",
    searchPlaceholder: "搜索概念、路径或页面…",
    searchEmpty: "没有找到相关结果。试试「仁」「无为」或「缘空」。",
    searchHint: "⌘K 打开 · Esc 关闭",
    concepts: "概念",
    questions: "问题",
    paths: "路径",
    pages: "页面",
    menu: "菜单",
    close: "关闭",
    light: "纸",
    dark: "墨",
    theme: "切换明暗",
    language: "语言",
    viewAll: "查看全部",
    readRecord: "阅读记录",
    openPath: "进入路径",
    ask: "向向导提问",
    back: "返回",
    previous: "上一条",
    next: "下一条",
    sources: "来源",
    conceptsCount: "条概念",
    reviewLevel: "编校层级",
    version: "版本",
    updated: "更新于",
    minutes: "分钟",
    steps: "个站点",
    readMore: "继续阅读",
    status: "状态",
    license: "许可",
    citations: "引用",
    trace: "检索轨迹",
    grounded: "有来源的回答",
    abstained: "证据不足，暂不作答",
    loading: "正在检索已收录材料…",
    error: "检索出现异常，请稍后再试。",
    retry: "重试",
    submit: "提交",
    submitting: "正在提交…",
    optional: "选填",
    required: "必填",
    copied: "已复制",
    copy: "复制",
    closePanel: "收起",
    openPanel: "展开",
    all: "全部",
    searchConcepts: "搜索概念…",
    noResults: "没有匹配的记录",
    resetFilters: "清除筛选",
    before: "阅读前",
    after: "阅读后",
    checkAnswer: "查看结果",
    correct: "理解正确",
    incorrect: "仍有偏差",
    tryAgain: "重新作答",
    completed: "已完成",
    notStarted: "未开始",
    inProgress: "进行中",
    comprehensionGain: "理解变化",
    localProgress: "进度仅保存在此浏览器",
    submitContribution: "提交到审校队列",
    reviewQueue: "审校队列",
    newContribution: "提交贡献",
    evidence: "证据与出处",
    contributor: "署名",
    anonymous: "匿名读者",
    consent: "我确认此贡献为原创或有权提交，并以 CC BY 4.0 授权项目使用。",
    type: "类型",
    concept: "相关概念",
    title: "标题",
    body: "内容",
    languageLabel: "写作语言",
    approve: "采纳",
    requestChanges: "请补充材料",
    decline: "未采纳",
    reviewerNote: "审校意见",
    reviewHistory: "决定历史",
    readOnlySeed: "示例条目 · 只读",
    noQueue: "暂无待审条目。",
    yourRecord: "本次回答记录",
    sourceLedger: "来源台账",
    rights: "权利状态",
    burden: "类比的边界",
    similarities: "相似之处",
    differences: "差异",
    scopeNotes: "范围提示",
    interpretations: "解释与争论",
    comparisons: "比较",
    relations: "概念关系",
    passages: "原文与译注",
    limitations: "已知限制",
    translationNote: "译注",
    openSource: "查看来源",
    modelNone: "本地检索 · 无外部生成模型",
    corpus: "语料库",
    tryThis: "试试这样问",
    deepen: "深入",
    intro: "入门",
    level: "解释层级",
    asked: "你问",
    guide: "思想向导",
    feedback: "这条回答有帮助吗？",
    reportIssue: "提交纠错",
    helpful: "有帮助",
    notHelpful: "需要改进",
    thanks: "谢谢，你的反馈已记录。",
    evidenceStatus: "证据状态",
    emptyChat: "问一个有来处的问题。",
    emptyChatHint: "向导只使用已收录、可追溯的记录作答；证据不足时会明确拒答。",
    askPlaceholder: "例如：仁和礼是什么关系？",
    send: "发送",
    showTrace: "显示检索轨迹",
    useSuggestion: "使用这个问题",
    doctrine: "项目原则",
    aiDisclosure: "AI 使用说明",
    credits: "制作与致谢",
    underReview: "审校中",
    startPath: "开始这条路径",
    resetProgress: "重置",
    markDone: "已完成",
    markRead: "标记完成",
    limitationsNote: "这份材料明确列出自己不知道什么。",
  },
  en: {
    skip: "Skip to content",
    search: "Search",
    searchPlaceholder: "Search concepts, paths or pages…",
    searchEmpty: "No results. Try 'ren', 'wuwei' or 'emptiness'.",
    searchHint: "⌘K to open · Esc to close",
    concepts: "Concepts",
    questions: "Questions",
    paths: "Paths",
    pages: "Pages",
    menu: "Menu",
    close: "Close",
    light: "Paper",
    dark: "Ink",
    theme: "Toggle theme",
    language: "Language",
    viewAll: "View all",
    readRecord: "Read the record",
    openPath: "Open path",
    ask: "Ask the guide",
    back: "Back",
    previous: "Previous",
    next: "Next",
    sources: "Sources",
    conceptsCount: "concepts",
    reviewLevel: "Review level",
    version: "Version",
    updated: "Updated",
    minutes: "min",
    steps: "stops",
    readMore: "Continue reading",
    status: "Status",
    license: "Licence",
    citations: "Citations",
    trace: "Retrieval trace",
    grounded: "Grounded answer",
    abstained: "Not enough evidence to answer",
    loading: "Retrieving reviewed material…",
    error: "Retrieval failed. Please try again.",
    retry: "Retry",
    submit: "Submit",
    submitting: "Submitting…",
    optional: "optional",
    required: "required",
    copied: "Copied",
    copy: "Copy",
    closePanel: "Collapse",
    openPanel: "Expand",
    all: "All",
    searchConcepts: "Search concepts…",
    noResults: "No matching records",
    resetFilters: "Clear filters",
    before: "Before reading",
    after: "After reading",
    checkAnswer: "See result",
    correct: "Understood",
    incorrect: "Still off",
    tryAgain: "Try again",
    completed: "Completed",
    notStarted: "Not started",
    inProgress: "In progress",
    comprehensionGain: "Comprehension change",
    localProgress: "Progress is stored in this browser only",
    submitContribution: "Submit for review",
    reviewQueue: "Review queue",
    newContribution: "Contribute",
    evidence: "Evidence and sources",
    contributor: "Name",
    anonymous: "Anonymous reader",
    consent:
      "I confirm this contribution is original or that I have the right to submit it, and I license it under CC BY 4.0.",
    type: "Type",
    concept: "Concept",
    title: "Title",
    body: "Contribution",
    languageLabel: "Language",
    approve: "Accept",
    requestChanges: "Request changes",
    decline: "Decline",
    reviewerNote: "Review note",
    reviewHistory: "Decision history",
    readOnlySeed: "Seed entry · read-only",
    noQueue: "Nothing awaiting review.",
    yourRecord: "This answer's record",
    sourceLedger: "Source ledger",
    rights: "Rights status",
    burden: "Limits of analogy",
    similarities: "Similarities",
    differences: "Differences",
    scopeNotes: "Scope notes",
    interpretations: "Interpretation and disagreement",
    comparisons: "Comparisons",
    relations: "Concept relations",
    passages: "Primary passages",
    limitations: "Known limitations",
    translationNote: "Translation note",
    openSource: "View source",
    modelNone: "Local retrieval · no external model",
    corpus: "Corpus",
    tryThis: "Try asking",
    deepen: "Advanced",
    intro: "Introductory",
    level: "Explanation level",
    asked: "You asked",
    guide: "Thought Bridge",
    feedback: "Was this answer useful?",
    reportIssue: "Report a correction",
    helpful: "Helpful",
    notHelpful: "Needs work",
    thanks: "Thanks — your feedback has been noted.",
    evidenceStatus: "Evidence status",
    emptyChat: "Ask a question with a provenance.",
    emptyChatHint:
      "The guide answers only from curated, traceable records, and abstains when evidence is insufficient.",
    askPlaceholder: "e.g. How are ren and li related?",
    send: "Send",
    showTrace: "Show retrieval trace",
    useSuggestion: "Use this question",
    doctrine: "Principles",
    aiDisclosure: "AI disclosure",
    credits: "Credits",
    underReview: "Under review",
    startPath: "Start this path",
    resetProgress: "Reset",
    markDone: "Completed",
    markRead: "Mark complete",
    limitationsNote: "This material states what it does not know.",
  },
} as const;

export type UIDict = (typeof UI)["zh"];

export function pathsFor(locale: Locale) {
  return NAV.map((item) => ({
    ...item,
    href: localePath(locale, item.path),
    label: item[locale],
  }));
}
