# learn-ai 结构审计与修复报告 · 2026-11-28

范围：全仓 1160 个 Markdown。方法：脚本扫描 + 逐类人工核验，只修结构、不改任何正文观点。
执行分支：`feat/learn-ai-structure-20261128`。扫描口径为 **VitePress 语义**（站点根 = `docs/`，
锚点用 VitePress slugify、支持 `{#custom-id}`、嵌套代码围栏按长度解析）——仓库是 VitePress 站，
用 GitHub 口径扫会产生数百个假阳性（首轮粗扫 846 条，按 VitePress 口径复核后真实基线为 166 条）。

---

## 一、内链 / 锚点修复

- 基线（VitePress 口径）：失效 **166** 条（文件 53 + 锚点 113），检查链接 6391 条、锚点 848 条。
- 修复后复扫：失效 **33** 条（文件 18 + 锚点 15）。共修复 122 处（133 个链接），54 个文件，
  diff 抽查确认只改链接目标、链接文字与正文零改动。
- 未验证门：`pnpm docs:build` 未跑（本机无 node_modules，夜间未做 pnpm install）；
  仓库自带 products validator 已跑且 PASS（见第二节）。
- 修复类别：
  - GitHub 风格锚点 → VitePress slug（`/` 产生的 `--`、数字开头 `_` 前缀、`.` 处理差异等）；
  - 链接写漏章节序号的锚点（与目标标题唯一对应时补全为 VitePress slug）；
  - 目标已改名/移位且新位置唯一确定：`pi-coding-agent` → `pi-agent`、`/products/ai-coding/<tool>/`
    → `/products/<tool>/`、hunyuan/feishu/todo 等相对路径纠偏。

### 残余 33 条（不自动修，原因如下）

**目标文件不存在（18）**

| # | 位置 | 目标 | 原因 |
|---|---|---|---|
| 1 | README.md | CONTRIBUTING.md | 全仓无此文件，建文件或删链接属作者决定 |
| 2–3 | products/hunyuan/index.md（en/zh） | ../ai-coding/ | products 下无 ai-coding 分区；真实结构是各产品独立目录 + othertools 索引，指向需作者定 |
| 4–5 | projects/beginner/ai-chatbot.md（en/zh） | integration/apis/openai.md | apis/ 下只有 huggingface、index、streaming，目标页不存在 |
| 6 | zh practice/agent-handbook/case-human-ai-pipeline.md | /zh/practice/agent-delivery-pipeline | practice 下无此页或近名文件 |
| 7–12 | zh products/prompt/token-counting-embedding-basics.md（6 条） | /docs/en/... | 实为 Anthropic 官方文档站路径被写成站内绝对链接；建议改成 `https://docs.claude.com` 外链，属语义改动未自动执行 |
| 13–14 | openclaw/source-code/agents.md | ./system-prompt.md、./compaction.md | vendored 文档树内无此两文件，内容疑似已并入 agents.md / sessions.md，需人工确认 |
| 15–18 | .claude/agents/{deep-search-optimizer,doc-quality-auditor}.md（4 条） | ../../skills/doc-research/...（应为 ../skills/） | 本仓 `.claude/agents` 是 Jue 从 `../ai-assets/presets/content` 生成的文件，AGENTS.md 明令不手改；正确修法是改 ai-assets 源头再 `jue apply`，不在本仓直接改（本报告初版曾误改，已回退） |

**目标锚点不存在（15）**

| # | 位置 | 目标 | 原因 |
|---|---|---|---|
| 19–26 | zh products/claude/index.md（8 条） | claude-code / claude-code-cookbook 中不存在的章节 | 链接按旧版结构写：模型参考与思维控制、工具调度机制、权限与安全边界、长会话与压缩管理、复杂多工具调试、evals 与自动化验证 ×2、prompt-caching 机制。最近候选：prompt-caching 机制 ≈ 现「3. Prompt Caching 机制与 4 断点优化」；长会话与压缩管理 ≈「4. Context Compaction 自动压缩与上下文治理」——均为判断性映射，未自动改 |
| 27–33 | zh products/openclaw/{feishu,wecom,source-code/agents,source-code/sessions}.md（7 条） | zh openclaw/index.md 的编号深节 | zh 索引只有 5 个标题（学习地图 / 写给谁 / 产品全景 / 快速决策 / 学习路径），被引的 3.2 / 3.3 / 3.5、6 配置详解、7 工具、8.7 安全实践在 zh 与 en 索引中都不存在，属翻译缺节 / 旧结构引用 |

---

## 二、docs/products 产品笔记模板一致性

- 仓库自带校验 `node scripts/products/validate-products.mjs`：**PASS**（670 products · 204 vendors ·
  12 categories · 10 use-cases · 47 handbooks linked）——数据层（data/products）一致，本节查的是笔记层。
- 笔记层共 389 篇（en + zh 两棵树），全部有 frontmatter。按 `role` 分组的字段基线高度一致：

| role | 篇数 | 基线字段 | 偏离 |
|---|---|---|---|
| tutorial | 147 | title, description, domain, tags, role | 14 篇多 pageClass、2 篇多 topicId、1 篇多 outline（均为尾部扩展，顺序合规）；1 篇键序颠倒（已对齐，见下） |
| map | 62 | 同上 | 无 |
| cheatsheet | 38 | 同上 | 无（文件名 *-cheatsheet 另有 14 篇标 reference，属作者标注差异，未动） |
| glossary | 34 | 同上 | 无（另有 14 篇 *-glossary 标 explanation，同上） |
| cookbook | 30 | 同上 | 无 |
| reference | 17 | 同上 | 1 篇多 outline/navOrder/llm/prev/next 导航扩展 |
| explanation | 14 | 同上 | 无 |
| deep-dive | 7 | 基线 + source_revision, pageClass | zh rea/index.md 缺 pageClass |
| how-to | 2 | 同上 | 无 |
| （无 role） | 38 | — | 见下 |

- **无 role 的 38 篇是成建制的局部惯例，不是随机缺失**：zh openclaw 子树用 `status` 代替 role（10 篇）；
  prompt 集合页用 navOrder/prev/next 等导航字段（4 篇；另 en system-prompts-collection 同带这组字段，
  但它有 role: reference、已计入 reference 行）；products/index.md 两棵树是带 layout 的
  hub 页（2 篇）；zh frameworks（6 篇）、providers（en 2 + zh 3 篇）等早期子树只有四基线字段。
  role 取值需按内容判定（同名文件在不同篇目分别标 cheatsheet/reference、glossary/explanation），
  **不可机械推断，未自动补**。
- **已做的机械对齐（1 处）**：`docs/zh/products/pi-coding-agent.md` 的 frontmatter 键序颠倒
  （domain, tags, role, title, description, outline）→ 规范序（title, description, domain, tags, role,
  outline）；脚本断言前后行多重集完全一致，零内容变化。
- **未对齐**：zh rea/index.md 缺 pageClass——该字段全仓统一取值 `wide-figures`，但它是按页版式
  选择，是否为宽图页需看页面本身，不机械补。
- **章节（H2）结构**：是松散惯例而非模板——tutorial 常见「Prerequisites / 先决条件」「Common pitfalls /
  常见陷阱」「下一步」「Related pages」等复现小节（各覆盖约 1/5 篇），首个 H2 无强势众数；
  cheatsheet 普遍带「高质量信息源 / High-quality sources」，map 普遍带「学习路径 / Learning path」。
  未做强制对齐（会改动正文结构，超出机械范围）。

---

## 三、代码示例登记册

- 产物：`data/code-examples.json`——全仓 **3319** 个围栏代码块逐条登记
  （文件、行号、语言、行数、内容 sha256 前 10 位、占位符标记、可独立运行候选标记）。
- 统计：带占位符（`...`、`<placeholder>`、TODO 等）865 个；按启发式判为「可独立运行候选」752 个
  （语言属可执行集、无占位符、≥2 行——仅为启发式，未实际执行任何代码）。
- 语言分布前五：bash 794、无标注 650、typescript 358、text 332、mermaid 254。
- 用途：为后续「示例可运行验证」提供清单与优先级（先跑 752 个候选）；本次只登记、不逐条跑，
  与计划口径一致。
