---
layout: cover
transition: slide-left
title: Skydive 自动化测试专项培训
routerMode: hash
mdc: true
---

# Skydive × 自动化测试

**从实时桌面协作到可复跑的测试资产**

测试团队专项培训 · 2027-01-08

> 今天的目标是拿到一条可验证的端到端工作流，而不是记住一个新按钮。

---

# 先给结论

<div class="punchline">
Skydive 的价值，在于把“看懂界面、动手操作、解释失败”接入测试工程，<span class="text-blue-600">再由用例、断言与报告把结果锁住</span>。
</div>

<div class="grid grid-cols-3 gap-4 mt-8">
<div class="card card-blue"><strong>看懂</strong><br>理解需求、用例、屏幕和语音上下文</div>
<div class="card card-green"><strong>动手</strong><br>辅助生成与执行 Web / 桌面 UI 步骤</div>
<div class="card card-orange"><strong>锁住</strong><br>用确定性断言、报告和回写资产验收</div>
</div>

---
layout: section
---

# 01 · 认识 Skydive

实时屏幕 + 语音 + 桌面操作代理

---

# Skydive 是什么

| 观察维度 | 测试人员需要知道的事实 |
| --- | --- |
| 交互 | 持续接收屏幕与音频上下文，边看、边听、边操作 |
| 形态 | 内置于 ChatGPT 桌面端，适合人在屏幕前的短任务 |
| 速度 | 官方资料将重点放在低延迟协作节奏，而非成功率跃迁 |
| 证据 | 产品公告、帮助中心、Learn 文档、费率表、系统卡分级使用 |
| 适配 | 需要按当前桌面端版本、系统权限和账号策略现场核验 |

> 培训材料中的产品数字只作为上下文。上线前以组织批准的官方页面和实际租户配置为准。

---

# 能力地图：测试全链路都能接入

```mermaid
flowchart LR
  A[需求 / 验收标准] --> B[用例理解]
  B --> C[步骤与脚本草案]
  C --> D[Web / 桌面 UI 执行]
  D --> E[视觉与交互观察]
  E --> F[断言与证据]
  F --> G[失败定位]
  G --> H[用例 / Skill / Playbook 回写]
```

<div class="card card-blue mt-4">
<strong>组合打法：</strong>Skydive 负责实时理解与操作协作，Playwright、客户端自动化、断言库和 CI 负责可重复执行与证据闭环。
</div>

---

# 先建立正确边界

<div class="grid grid-cols-2 gap-5">
<div class="card card-green">
### 适合
- 坐在屏幕前的短链路排查与演示
- 生成或修订 UI 自动化步骤
- 跨窗口观察视觉、交互、状态变化
- 失败现场的假设整理与下一步建议
</div>
<div class="card card-red">
### 不能直接替代
- 用例库、确定性断言与 CI 门禁
- 人对高风险动作的最终授权
- 真实环境、真实账号和正式业务验收
- 对未核验事实的“自动通过”结论
</div>
</div>

---

# 三条红线

1. **人在回路**：开始前锁定目标、范围和停止条件，桌面上随时可点 Stop / Quit。
2. **敏感窗口先收起**：密码管理器、令牌、个人信息、财务和未公开业务内容不进入屏幕流。
3. **可计量成本**：默认使用低成本模式，设置额度提醒和自动暂停，结束后彻底退出会话。

> 没有应用排除列表时，把“屏幕整理”当作前置门禁。静默监听也可能消耗额度。

---

# 什么时候用，什么时候不用

| 任务特征 | 推荐用法 | 结果形态 |
| --- | --- | --- |
| 需求还模糊，需要看现场 | Skydive 口述澄清 + 记录假设 | 可审阅的用例草案 |
| 步骤稳定，选择器明确 | 生成脚本草案，再由测试人员修订 | 可提交的 Playwright / 客户端脚本 |
| 视觉与交互异常 | Skydive 协助复现，截图/trace 固化 | 失败证据包 |
| 长时间无人值守 | 不让 Skydive 直接承担 | CI / 调度器执行，人工看结果 |
| 高风险写入或外部通信 | 只做只读观察或模拟 | 人工授权后的独立执行 |

---

layout: section
---

# 02 · 把实时协作接进测试工程

从一次“帮我点一下”变成可复跑的质量链路

---

# 测试架构：四层分工

<div class="grid grid-cols-2 gap-4">
<div class="card card-blue"><strong>理解层</strong><br>需求、用例、前置条件、角色、数据和边界</div>
<div class="card card-green"><strong>执行层</strong><br>Skydive 观察与操作，Playwright / 客户端 Runner 稳定执行</div>
<div class="card card-orange"><strong>判定层</strong><br>状态断言、接口契约、视觉基线、实时事件和最终结果分层</div>
<div class="card card-red"><strong>资产层</strong><br>case.md、fixtures、selectors、报告模板、Skill / Playbook</div>
</div>

<div class="mt-6 text-center text-lg">
<strong>实时能力是加速器，资产与门禁才是生产力。</strong>
</div>

---

# 用例从自然语言变成可执行合同

```yaml
id: CASE-ROOM-001
mode: script
preconditions:
  - test user is signed in
  - target room exists and is writable
steps:
  - action: open room list
    expect: list is visible and loading ends
  - action: select target room
    expect: room header matches the selected item
  - action: submit a reversible update
    expect: success feedback is visible
assertions:
  - UI state: header and list item agree
  - event state: update event arrives once
  - persistence: refresh keeps the new value
stop_when:
  - unexpected account prompt
  - irreversible action appears
```

> 先写合同，再让模型补步骤。`planned`、`blocked`、未运行都不能算通过。

---

# Prompt 1：需求与用例理解

```text
角色：你是测试设计助手，只做分析，不执行写入。
输入：以下是脱敏后的需求、现有用例和验收规则。
任务：
1. 提取前置条件、角色、数据、主流程、异常分支。
2. 标出无法从材料证明的假设，逐条提问。
3. 给出可执行步骤和每步可观察断言。
输出：用例 ID、步骤、预期、风险、证据需求。
约束：不要编造接口、账号、URL、内部名称或通过结论。
```

<div class="card card-blue mt-4">验收标准：每个步骤都有“动作 + 可观察结果 + 失败证据”。</div>

---

# Prompt 2：脚本生成与维护

```text
目标：把 CASE-ROOM-001 的稳定步骤转成 Playwright 草案。
只使用已提供的 role / label / test-id；找不到就输出 NEED_SELECTOR。
要求：
- 使用独立 fixture，不把账号或令牌写进代码
- 每个关键动作后写确定性断言
- 失败保留 screenshot、trace、console 与网络摘要
- 只改动目标 spec，先给 diff，再等待人工确认
禁止：猜选择器、删除失败重试、把 sleep 当等待策略。
```

<div class="grid grid-cols-2 gap-4 mt-4">
<div class="card card-green"><strong>好结果</strong><br>脚本、缺口清单、断言理由、待人工确认点</div>
<div class="card card-red"><strong>坏结果</strong><br>一段“看起来能跑”的代码，没有证据和停止条件</div>
</div>

---

# Prompt 3：桌面客户端协作

```text
你正在受控测试环境中观察桌面客户端。
先复述：目标、当前窗口、可执行动作、停止条件。
每次只做一个可逆动作，完成后读回：
- 当前窗口与控件状态
- 视觉变化
- 客户端日志 / 网络摘要（如已授权）
若出现账号、权限、外部发送或不可逆确认，立即停下并请求人工。
不要把屏幕上的敏感文本复制到输出。
```

> 桌面执行要有“动作前快照”和“动作后读回”，否则复现不可审计。

---

# Prompt 4：失败定位与证据闭包

```text
以下材料属于同一次失败：用例步骤、截图、trace、控制台摘要、断言日志。
请按“事实 / 推断 / 未知”三栏输出。
定位分类只能从：产品缺陷、测试缺陷、环境问题、数据问题、观察误差 中选择。
给出最小复现、下一条验证命令、是否需要人工升级。
不要把“页面看起来正确”当作最终通过。
```

<div class="card card-orange mt-4"><strong>证据闭包：</strong>输入版本 + 执行环境 + 用例 ID + 关键事件 + 断言结果 + 产物位置。</div>

---

layout: section
---

# 03 · 组合打法

Playwright、桌面客户端、视觉校验和资产沉淀协同工作

---

# 一条端到端自动化流水线

```mermaid
flowchart TD
  R[需求 / 变更] --> C[用例合同]
  C --> P[Skydive 辅助理解与脚本草案]
  P --> H[人工审阅与最小修改]
  H --> W[Web Runner]
  H --> D[Desktop Runner]
  W --> A[断言 / 事件 / 视觉证据]
  D --> A
  A --> Q{门禁通过?}
  Q -- 是 --> S[报告与资产回写]
  Q -- 否 --> L[失败定位与定向复跑]
  L --> H
```

---

# 断言分层，避免“看着没问题”

| 层级 | 断言例子 | 证据 |
| --- | --- | --- |
| 结构 | role、label、关键区域存在 | DOM / accessibility snapshot |
| 状态 | loading 结束、按钮可用、错误提示出现 | UI 状态读回 |
| 业务 | 订单状态、权限变化、幂等结果 | API / 数据查询 / 业务事件 |
| 实时 | 推送到达一次、顺序正确、最终状态一致 | 事件日志与时间线 |
| 视觉 | 布局不溢出、遮挡消失、关键区域像素稳定 | screenshot / visual diff |
| 交付 | 报告包含失败证据与版本信息 | HTML / JSON / trace |

> 同一事实只选一个主断言，其余作为辅助证据，避免报告互相矛盾。

---

# Playwright 草案：可维护的最小闭环

```ts
import { test, expect } from '@playwright/test'

test('room update is visible and durable', async ({ page }) => {
  await page.getByRole('link', { name: 'Rooms' }).click()
  await expect(page.getByRole('heading', { name: 'Rooms' })).toBeVisible()

  const item = page.getByTestId('room-item').first()
  await item.getByRole('button', { name: 'Edit' }).click()
  await page.getByRole('textbox', { name: 'Room name' }).fill('QA sample')
  await page.getByRole('button', { name: 'Save' }).click()

  await expect(page.getByRole('status')).toHaveText(/saved/i)
  await expect(item).toContainText('QA sample')
  await page.reload()
  await expect(page.getByTestId('room-item').first()).toContainText('QA sample')
})
```

<div class="small mt-3">示例只展示通用结构。训练时把真实选择器、数据和账号放在受控 fixture，禁止复制到公开材料。</div>

---

# 跨端执行：同一合同，不同适配器

| 共享内容 | Web 适配器 | 桌面适配器 |
| --- | --- | --- |
| 用例 ID、前置条件、数据契约 | 浏览器 locator | 客户端窗口 / accessibility locator |
| 业务断言 | 页面状态 + API 事件 | 客户端状态 + IPC / 网络摘要 |
| 视觉证据 | viewport 截图 | 窗口截图 + 分辨率记录 |
| 失败产物 | trace、console、网络 | trace、客户端日志、窗口快照 |
| CI 入口 | browser project | desktop runner / agent job |

> 适配器承载差异，合同保持一份。这样同一需求可以同时覆盖 Web 与客户端。

---

# 视觉与交互验证的边界

<div class="grid grid-cols-2 gap-5">
<div class="card card-green">
<strong>可交给 Skydive 协助观察</strong>
- 遮挡、截断、错位、焦点丢失
- 过渡状态是否出现
- 用户从屏幕上能否理解下一步
</div>
<div class="card card-orange">
<strong>必须固化为自动断言</strong>
- 关键元素尺寸、溢出和可访问名称
- 事件是否到达、是否重复、最终状态是否持久化
- 失败截图、trace 和环境版本
</div>
</div>

> 视觉观察帮助发现问题，视觉基线和结构断言帮助稳定复现。

---

# 失败定位：先看证据，再改代码

1. **产品缺陷**：同一输入、同一版本、脚本和人工路径都能稳定复现。
2. **测试缺陷**：选择器脆弱、等待错误、断言只看表象或数据未准备好。
3. **环境问题**：服务不可达、权限过期、资源不足、版本不一致。
4. **数据问题**：前置记录缺失、账号状态漂移、并发资源冲突。
5. **观察误差**：屏幕遮挡、缩放变化、模型误读或动作未完成。

<div class="card card-blue mt-4">输出顺序：复现命令 → 关键证据 → 分类 → 最小修复 → 定向复跑 → 是否回写资产。</div>

---

# Skill / Playbook：把一次成功变成下次可用

<div class="grid grid-cols-4 gap-3 mt-5">
<div class="card"><strong>入口</strong><br>何时触发，输入是什么</div>
<div class="card"><strong>步骤</strong><br>固定动作、可变参数、适配器</div>
<div class="card"><strong>门禁</strong><br>断言、停止条件、人工确认点</div>
<div class="card"><strong>回写</strong><br>失败模式、报告字段、版本变更</div>
</div>

```text
/qa-case <case-id>
→ 读取用例合同与数据声明
→ 生成或检查脚本草案
→ 人工确认后运行受控项目
→ 归档报告与失败证据
→ 把可复用修复写回用例 / fixture / playbook
```

> Skill 不是“让模型自由发挥”的长提示词，而是可重复的测试工序和门禁集合。

---

layout: section
---

# 04 · 演练与落地

30 分钟拿到一个可复跑的测试闭环

---

# 演练 A：从需求到用例合同（8 分钟）

**输入**：一段脱敏需求和一条已有用例。

**操作**
1. 用 Prompt 1 提取角色、数据、主流程和异常分支。
2. 标出至少 3 个未知事实，不允许模型补写。
3. 写出 5 步以内的最小合同。

**验收**
- 每步都有动作、预期、失败证据。
- 未知事实全部进入待确认清单。
- 产物可被第二个人独立复述。

---

# 演练 B：脚本生成与定向维护（10 分钟）

**输入**：用例合同、脱敏页面、已有 Playwright fixture。

**操作**
1. 用 Prompt 2 生成草案。
2. 只允许使用稳定 locator，遇到缺口输出 `NEED_SELECTOR`。
3. 人工审阅 diff，补齐断言、trace 和失败截图配置。
4. 运行单条用例，再定向复跑失败项。

**验收**
- 脚本能通过静态检查。
- 关键状态至少有 1 个确定性断言。
- 失败产物能定位到具体步骤。

---

# 演练 C：桌面客户端复现（8 分钟）

**输入**：一个可逆、无敏感数据的 UI 问题。

**操作**
1. 整理屏幕，只保留测试窗口。
2. 让 Skydive 先复述目标和停止条件。
3. 每次只执行一个动作，保存前后状态。
4. 将观察记录转成可自动化步骤。

**验收**
- 没有复制敏感文本。
- 至少保留一张前后截图和一条日志摘要。
- 能回答“下一次如何用脚本稳定复现”。

---

# 演练 D：失败定位与资产回写（4 分钟）

给一份“断言失败 + 截图 + trace 摘要”，完成四行记录：

| 事实 | 推断 | 未知 | 下一步 |
| --- | --- | --- | --- |
|  |  |  |  |

**通过条件**：分类有证据、下一步可执行、修复后知道回写到哪个资产层。

---

# 量化验收指标

| 维度 | 首周目标 | 证明材料 |
| --- | --- | --- |
| 用例理解 | 10 条用例完成合同化 | 用例 diff + 待确认清单 |
| 脚本提效 | 新脚本首稿时间下降 30% | 同口径计时记录 |
| 稳定性 | 关键步骤断言覆盖 100% | 断言清单 |
| 失败定位 | 失败 10 分钟内给出分类和下一步 | 报告时间线 |
| 资产复用 | 至少 2 个 playbook 被第二人复用 | 运行记录 |
| 安全 | 敏感信息扫描 0 命中 | 扫描日志 |

> 这些是培训验收目标，不能当成已经发生的生产结果。

---

# 7 天落地节奏

<div class="grid grid-cols-2 gap-4">
<div class="card card-blue"><strong>Day 1</strong><br>选一条低风险、可回滚、重复 ≥2 次的测试任务</div>
<div class="card card-green"><strong>Day 2–3</strong><br>合同化用例，生成脚本草案，补齐断言与报告</div>
<div class="card card-orange"><strong>Day 4–5</strong><br>跑 Web / 桌面双适配器，记录失败分类和成本</div>
<div class="card card-red"><strong>Day 6–7</strong><br>回写 playbook，第二人复用，评审是否扩大范围</div>
</div>

<div class="mt-6 text-center">先从一条可证明的链路开始，再复制到相邻场景。</div>

---

# 安全与成本检查表

- [ ] 测试账号、令牌、个人信息和内部地址未进入 Prompt / 截图 / 报告。
- [ ] 屏幕上没有密码管理器、私聊、财务或未公开业务窗口。
- [ ] 使用默认低成本模式，额度提醒与自动暂停已配置。
- [ ] 高风险动作有人工确认，停止条件已写入合同。
- [ ] 生成代码先审阅 diff，再进入 Runner。
- [ ] 报告区分事实、推断、未知，不把观察当通过。
- [ ] 失败产物可读回，版本和环境可追溯。

---

# 最后记住四句话

1. **先写合同，再让模型动手。**
2. **Skydive 加速理解与操作，Runner 负责重复执行。**
3. **断言、报告和人工门禁共同定义“通过”。**
4. **每次失败都要回写成下一次可复用的资产。**

<div class="card card-blue mt-8 text-center text-lg">
离开培训时，请带走一条可复跑、可解释、可回滚的自动化测试闭环。
</div>

---

# Q&A

**现场讨论提示**

- 哪一条现有测试链路最适合先做低风险试点？
- 目前最缺的是用例合同、稳定 locator、断言，还是失败报告？
- 哪些动作必须保留人工确认？
- 如何把一次成功回写到团队共享资产？
