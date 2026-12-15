<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="brand/logo-dark.svg">
    <img src="brand/logo-primary.svg" alt="东西会客厅 · East-West Commons" width="420">
  </picture>
</p>

<p align="center">
  <strong>让世界彼此理解。</strong><br>
  <sub>一个从普通人的问题开始、把来源一路带在身边的开放阅读空间。</sub><br>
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

跨文化的阅读，常常是以碎片的形式来到我们面前的：一句被抽离了语境的引文，一个在两种语言里其实装着两种意思的词，一个语气笃定、却没有出处的答案。

这个项目要做的是相反的事——**一小片可追溯的阅读**：从一个普通人真的会问的问题开始，借两三个传统的眼睛来看，最后留下一个区分，而不把分歧抹平。

**这个仓库里装着全部**：读本、它们指向的图鉴、呈现它们的应用，以及约束这一切的编辑标准。它目前是一个双语研究预览——没有经过专家审校，也没有经过普通读者测试，这一点在本页每一处都写明。

## 从这里开始

三篇读本，每篇大约六分钟。一个具体处境，两三个传统，一个值得带走的区分。

| 读本 | 三双眼睛 | 留下的区分 |
| --- | --- | --- |
| **[我为什么总觉得自己不够？](https://greatbeing.github.io/ai-civilization-dialogue/zh/questions/not-enough)** | 君子 · 无为 · 空 | **改善 / 证明 / 执取** |
| **[别人冒犯我，我该不该反击？](https://greatbeing.github.io/ai-civilization-dialogue/zh/questions/when-someone-hurts-me)** | 恕 · 无为 · 慈悲 | **反击 / 设界 / 报复** |
| **[怎样才算好好生活？](https://greatbeing.github.io/ai-civilization-dialogue/zh/questions/a-good-life)** | 仁 · 道 · 自然 | **方向 / 模板 / 表演** |

三篇结构相同：具体场景 → 两三种看法，不强行调和 → 一个真正的区分 → 一段短原典与平实翻译 → 「这并不意味着……」 → 一个可以带走的问题 → 折叠在最后的来源与限制。

读完五分钟，你应该能用自己的话把那个区分说出来，并且知道它从哪里来。如果说不出，是读本失败了——[请开一个 issue](https://github.com/Greatbeing/ai-civilization-dialogue/issues/new) 告诉我们。

<sub>线上版本由 `main` 构建；本分支新增的页面会在合并之后出现在线上。</sub>

## 现在能用的东西

一个真的能跑的双语切片——不是效果图，也不是生产服务。编号与站内导航一致。

- **00 · 人间问题** — 上面三篇读本，中英各一版。每一节都指向一个已经存在的概念记录和它的一段原文；为了好读而新编来源这件事，这里不做。
- **01 · 文明图鉴** — 十二个有出处的概念记录（儒家、道家、佛家）：定义、原文、翻译说明、数种解读、附有强制「类比限度」的对照、带权利状态的来源账本，以及明确的已知局限。
- **02 · 对照** — 十四组对照读本，全部由记录自身派生。先并置本侧与对方，再谈相似、差异和一块不可省略的限度面板；Chicago 与 BibTeX 引用、可长期引用的固定链接。
- **03 · 思想桥** — 一个只从既有语料作答的向导。检索与组织都是确定性的，没有外部生成模型，不需要任何 API key。每个回答带封闭引用与检索轨迹；证据不足、或问题要求给文明排名时，它选择不作答。
- **04 · 学习路径** — 三条引导路线，各有一个开场判断题、四个阅读站点、一个收束问题；进度只存在浏览器里。
- **05 · 对话公地** — 一个投稿表单，加一张审校台：投稿 → 审校 → 决定历史。**审校写入默认关闭**（fail-closed），需要服务端配置操作员凭据。这是一张桌子的演示，不是运营中的审核系统。

读者的路线故意很短：**入口 → 问题 → 读本 → 概念 → 对照 → 思想桥**。图鉴是更深的一层，不是另一个产品。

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

**静态版：** [greatbeing.github.io/ai-civilization-dialogue](https://greatbeing.github.io/ai-civilization-dialogue/) 由 `.github/workflows/pages.yml` 构建，只有 `main` 会部署。阅读、图鉴、对照、搜索、引用全部静态；思想桥在浏览器里跑同一套确定性逻辑；对话公地在静态版只读，因为 Pages 没有服务端。静态构建与服务端是同一份源码——导出时只移除 `src/app/api` 与 `src/proxy.ts`。细节见[部署边界](docs/DEPLOYMENT.md)与[安全边界](docs/SECURITY_BOUNDARIES.md)。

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

- **差异先于等同。** 相似不是相同。每组对照都带一块强制的「类比限度」面板；十四组里有十三组直说对方在现有图鉴中还没有记录。
- **来源随想法一起走。** 出处不是页脚装饰，而是记录的一部分。译文标注为工作译文，不冒充学术译本。
- **不制造虚假共识。** 传统在哪里不同意，读本就让它留在那里。涉及安全的问题（被伤害的那一篇），第一句先把安全说清楚，再说别的。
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

所有记录目前都是 **L1**、`under_review`。这里的内容不构成学术、法律、医疗或宗教权威。宁可小一点、可核查一点，也不做大而无法验证的东西：要撑起规模的是信任、有用和持续的参与，不是浏览量。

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
