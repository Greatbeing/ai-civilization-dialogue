<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="brand/logo-dark.svg">
    <img src="brand/logo-primary.svg" alt="东西会客厅 · East-West Commons" width="420">
  </picture>
</p>

<p align="center">
  <strong>让世界彼此理解。</strong><br>
  <sub>用 AI 拆掉两堵墙：语言的墙，和「一本书应该长成什么样」的墙。</sub><br>
  <sub><i>标记是一条连续的回廊，绕过共同的庭院，回到中心的一方朱砂——每一次解释最终都要回到的原文。</i></sub>
</p>

<p align="center">
  <strong>中文</strong> · <a href="README.md">English</a>
</p>

<p align="center">
  <a href="https://github.com/Greatbeing/ai-civilization-dialogue/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/Greatbeing/ai-civilization-dialogue/ci.yml?branch=main&label=verify&style=flat-square&labelColor=191712&color=4A6757" alt="CI"></a>
  <a href="https://github.com/Greatbeing/ai-civilization-dialogue/actions/workflows/pages.yml"><img src="https://img.shields.io/github/actions/workflow/status/Greatbeing/ai-civilization-dialogue/pages.yml?branch=main&label=pages&style=flat-square&labelColor=191712&color=A3342B" alt="Pages"></a>
  <img src="https://img.shields.io/badge/%E9%98%B6%E6%AE%B5-%E7%A0%94%E7%A9%B6%E9%A2%84%E8%A7%88%20%C2%B7%20L1-A3342B?style=flat-square&labelColor=191712" alt="阶段：研究预览，L1">
  <a href="LICENSES.md"><img src="https://img.shields.io/badge/%E8%AE%B8%E5%8F%AF-Apache--2.0%20%2B%20CC%20BY%204.0-4A6757?style=flat-square&labelColor=191712" alt="许可"></a>
</p>

---

## 这个项目始于一次谈话

几年前，我和一位受过良好教育的欧洲人聊起《论语》。他翻开了，又放下了。零散的短句，没有论证，没有体系——在他看来，这算不上哲学，孔子也配不上哲学家的名字。

他没有敌意。他只是没有入口：没有人告诉他，这本书是学生在他身后辑录的；它的体裁本来就不是论著；「仁」不是一个英文词能装下的；而「这算不算哲学」这个问题，取决于你先学会了哪一种哲学。

最后一个问题比看上去更尖锐。今天中文里的「哲学」，是日本学者西周为翻译 *philosophy* 造的词，1874 年首次印行——而他并不认为东方有哲学。这个类别被造出来的时候，边界已经画好了。

那场谈话里的失败，不是他的，也不是孔子的，而是**阅读条件的失败**：没有背景，译本悄悄丢掉了论证，也没有人告诉他这本书到底想做什么。

这个项目要做的，就是把这些条件重建起来。

## 两堵墙

理解的失败总是发生在两个地方，而翻译只能修好第一个。

**语言的墙。** 词与词并不一一对应。仁不是 benevolence，道不是 the Way，礼不是 ritual。一个流畅却悄悄出错的译文，比一个慢一点、肯露出接缝的译文更糟。

**预设的墙。** 一本书应该长成什么样；什么才算论证；一个思想家是否必须有一套体系；一个传统是否必须用另一个传统的词汇来为自己辩护。这些预设很少被说出来，于是几乎从不被检验——而它们在阅读开始之前，就已经替人下了判决。

AI 能帮上这两件事，但不是它通常的做法。你去问一个大模型《论语》讲了什么，它会给你一段流畅、笃定、圆滑的话——而「圆滑」恰恰是问题所在：它把结论递给你，把距离藏起来。我们的用法更窄，也没那么漂亮：从受控语料里检索，原文与平实译文并排，标出哪句是翻译、哪句是解释、哪里仍有争议，让来源跟着句子走；证据不够的时候，说不够，而不是猜。

## 一条不越的线

**我们不是来证明孔子伟大的。** 我们是来把判断的条件交还给你：原文、体裁、译不动的词、以及相反的读法，都摆在你面前，读完之后你自己定。

如果我们做出来的东西只能说服本来就同意的人，那它已经不是这个项目了。

同样的检验，反过来说也成立：一个中国人翻了十页《理想国》，认定柏拉图不过是在讲神秘主义——他同样值得被认真对待，也值得同样的一份帮助。

## 先读一篇

门口不是任何传统的辩护词。三篇读本，三个普通人真的会问的问题，每篇借两三个传统的眼睛，最后留下一个区分。

| 读本 | 三双眼睛 | 留下的区分 |
| --- | --- | --- |
| **[我为什么总觉得自己不够？](https://greatbeing.github.io/ai-civilization-dialogue/zh/questions/not-enough)** | 君子 · 无为 · 空 | **改善 / 证明 / 执取** |
| **[别人冒犯我，我该不该反击？](https://greatbeing.github.io/ai-civilization-dialogue/zh/questions/when-someone-hurts-me)** | 恕 · 无为 · 慈悲 | **反击 / 设界 / 报复** |
| **[怎样才算好好生活？](https://greatbeing.github.io/ai-civilization-dialogue/zh/questions/a-good-life)** | 仁 · 道 · 自然 | **方向 / 模板 / 表演** |

每篇大约六分钟。读完，你应该能用自己的话把那个区分说出来，并且知道它从哪里来。如果说不出，是读本失败了——[请开一个 issue](https://github.com/Greatbeing/ai-civilization-dialogue/issues/new) 告诉我们。

<sub>线上版本由 `main` 构建；在分支上新增的页面，合并之后才会出现在线上。</sub>

## 现在能用的东西

一个真的能跑的双语切片。不是效果图，也不是生产服务。

- **00 · 人间问题** — 上面三篇读本，中英各一版。每一节都指向一个已经存在的概念记录和它的一段原文；为了好读而新编来源这件事，这里不做。
- **01 · 文明图鉴** — 十二个有出处的概念记录（儒家、道家、佛家）：定义、原文、翻译说明、数种解读、附有强制「类比限度」的对照、带权利状态的来源账本，以及明确的已知局限。「《论语》算不算哲学」这类问题，在这里是被真正论证的：把来源摊在桌上，而不是给一句态度。
- **02 · 对照** — 十四组对照读本，由记录本身派生。先并置本侧与对方，再谈相似、差异和限度；其中十三组直说对方在现有图鉴里还没有记录。
- **03 · 思想桥** — 只从受控语料作答的向导。检索与组织都是确定性的，没有外部生成模型，不需要 API key。回答带封闭引用与检索轨迹；证据不足时选择不作答。
- **04 · 学习路径** — 三条引导路线：一个开场判断题、四个阅读站点、一个收束问题。进度只留在浏览器里。
- **05 · 对话公地** — 一个投稿表单，加一张审校台。审校写入默认关闭（fail-closed），需要服务端配置操作员凭据。这是一张桌子的演示，不是运营中的审核系统。

读者的路线故意很短：**入口 → 问题 → 读本 → 概念 → 对照 → 思想桥**。

## 跑起来

需要 Node.js 20.9 或更新版本。不需要 API key、外部服务或任何付费资源。

```bash
npm install
npm run dev            # http://localhost:3000 —— /zh 或 /en
npm test               # 59 个测试：内容、读本、向导、引用、安全
npm run build          # 生产构建，87 条预渲染路由
npm run typecheck
npm run audit:content  # 内容清单与结构校验（发现结构错误时退出码非零）
```

审校写入默认关闭。若要在本机做单操作员演示，复制 `.env.example` 为 `.env.local`，设置 `EWC_REVIEW_TOKEN` 与 `EWC_REVIEWER_ID`；真实值永远不要提交。这是共享的操作员令牌，不是用户身份系统。

**静态版：** [greatbeing.github.io/ai-civilization-dialogue](https://greatbeing.github.io/ai-civilization-dialogue/) 由 `.github/workflows/pages.yml` 构建，只有 `main` 会部署。阅读、图鉴、对照、搜索、引用全部静态；思想桥在浏览器里跑同一套确定性逻辑；对话公地在静态版只读。静态构建与服务端是同一份源码——导出时只移除 `src/app/api` 与 `src/proxy.ts`。细节见[部署边界](docs/DEPLOYMENT.md)与[安全边界](docs/SECURITY_BOUNDARIES.md)。

## 它是怎么搭起来的

```
apps/web                  Next.js 16 · App Router · 双语路由 · 纸墨设计变量
packages/ai-core          检索 · 组织 · 引用封存 · 不作答 · 基准
packages/content-schema   TypeScript 类型 + Draft 2020-12 JSON Schema
content/                  12 个概念 · 14 组对照 · 3 篇读本 · 3 条路径 · 语料 0.2.0
docs/                     愿景 · 编辑标准 · 审计 · 决策记录 · 局限
tests/                    内容完整性、双语对齐、接地、安全
```

内容是数据，不是排版：记录有版本、受 schema 校验，由一些**无法凭空造出来源**的路由渲染。技术选型与接地决策一条条记在[决策记录](docs/DECISION_LOG.md)里。

## 我们不做的事

- **差异先于等同。** 相似不是相同。每组对照都带一块强制的「类比限度」面板。
- **来源随想法一起走。** 出处不是页脚装饰，而是记录的一部分。译文标注为工作译文，不冒充学术译本。
- **不制造虚假共识。** 传统在哪里不同意，读本就让它留在那里。被伤害的那一篇，第一句先把安全说清楚，再说别的。
- **AI 是助手，不是权威。** 向导只从语料里组织答案，答不了就不答；它不会先编一个流畅的答案，再指望没人追问。
- **普通人不是被简化的对象。** 语言要平实，不等于内容要浅。区分才是产品本身，学术是让它可信的那层地基。

它不是翻译引擎，不是无所不包的百科，不是为情绪设计的辩论场，也不是让一种文明替另一种文明发言的渠道。

## 诚实的进度

| 已在运行并验证 | 还没有 |
| --- | --- |
| 双语站点、三篇读本、十二个记录、十四组对照、三条路径、带引用的向导、引用导出、搜索、站点地图 | 读本的普通读者测试（这是唯一的北极星指标） |
| 59 个测试、结构错误会失败的内容审计、类型检查、87 条路由的生产构建、静态导出 | 有具名审校者、范围与日期的专家（L3）审校 |
| 默认关闭的审校写入、仅 main 部署、每个 PR 跑 CI | 账号、角色、持久化审核、可托管的服务端版本 |
| 390 / 1280 / 1440 px 的真实浏览器检查 | 由使用辅助技术的人完成的可用性审计；安全与版权审查 |

所有记录目前都是 **L1**、`under_review`。这里的内容不构成学术、法律、医疗或宗教权威。宁可小一点、可核查一点，也不做大而无法验证的东西。

## 一起做

这件事需要几种人，其中大多数不写代码：

- **读者** —— 读完三篇中的任意一篇，告诉我们你从哪里掉队了。这是目前这个项目最需要的贡献。
- **研究者与译者** —— 文言训诂、佛典术语、翻译说明、比较研究的双方来源。
- **教育者与学习设计者** —— 这个格式到底有没有教会人，以及怎么测出来。
- **工程师** —— 检索质量、无障碍、评测、投稿与审校流程。
- **审校者** —— 让一条记录离开 L1 的那一步。

可以从 [CONTRIBUTING.md](CONTRIBUTING.md)、[读本的编辑标准](docs/HUMAN_QUESTIONS.md)和[治理方式](docs/OPEN_SOURCE_GOVERNANCE.md)开始。第三方材料，请确认其权利允许所提议的使用与再分发之后，再提交。

<details>
<summary><strong>项目文档</strong></summary>

- [产品愿景与策略](docs/PRODUCT_VISION.md)
- [品牌与定位](docs/BRAND.md)
- [MVP 范围与验收标准](docs/MVP_SCOPE.md)
- [人间问题编辑标准](docs/HUMAN_QUESTIONS.md)
- [内容模型](docs/CONTENT_MODEL.md)
- [研究与编辑规范](docs/RESEARCH_STANDARDS.md)
- [内容审计（基线）](docs/CONTENT_AUDIT.md)
- [技术架构](docs/TECHNICAL_ARCHITECTURE.md)
- [部署边界](docs/DEPLOYMENT.md)
- [安全边界](docs/SECURITY_BOUNDARIES.md)
- [经过验证的项目状态](docs/PROJECT_STATUS.md)
- [路线图](docs/ROADMAP.md)
- [决策记录](docs/DECISION_LOG.md)
- [实施报告：人间问题](docs/IMPLEMENTATION_REPORT_QUESTIONS.md)
- [实施报告：验证与交付](docs/IMPLEMENTATION_REPORT.md)
- [开源治理](docs/OPEN_SOURCE_GOVERNANCE.md)

</details>

## 许可

软件与 schema 采用 [Apache-2.0](LICENSE)；原创文档与教育内容采用 [CC BY 4.0](LICENSE-CONTENT.md)。第三方材料与品牌资产除另有说明外不在授权范围内——见[许可地图](LICENSES.md)。

<p align="center"><sub>东西会客厅 · 回廊 —— 在公开处建造，也如实说明自己走到了哪里。</sub></p>
