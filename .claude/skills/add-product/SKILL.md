---
name: add-product
description: learn-ai 仓的产品加入全流程：按 ingest-products 规范写账本，按 doc-research 规范写教程，更新侧边栏，再跑 build-hub 生成投影。触发词：利用内部技能完成 xx 产品添加、按规范加产品、给 learn-ai 加产品手册、add product with handbook。
---

# 产品加入全流程（add-product）

把一个产品加进 learn-ai，必须走完两套已有技能，不要另起炉灶。

- **账本**：走 [`ingest-products`](../ingest-products/SKILL.md)。只写 `data/products/products/<id>.json`，不手改 `product-hub.js`。
- **教程**：走 [`doc-research`](../doc-research/SKILL.md)。按 Diataxis 写 `docs/products/<slug>/` 与 `docs/zh/products/<slug>/`。
- **侧边栏**：改 `docs/.vitepress/sidebars/products.mjs` 或 `ai-coding.mjs`，按已有家族模式挂。
- **投影**：`node scripts/products/build-hub.mjs` 生成，然后 `--check`。

## 何时用

用户说「利用内部技能完成 xx 产品添加」「按规范给 learn-ai 加产品」「加手册并上架」时。

## 步骤（顺序执行）

### 1. 核实官网与首次发布日

按 `ingest-products` 的 Step 2：

- 抓一次官网，确认不是 404。403 记 `notes`，不算核实通过。
- 首次公开可用日必须有官方博客 / 公告 / GitHub 仓库创建日等一级来源。只知年月用当月 1 日，`date_precision: month`。
- 无一级来源不建档。

### 2. 写账本

复制 `references/product-entry-template.json` → `data/products/products/<id>.json`。

- `id` 与文件名一致，kebab。
- `vendor_id` 必须已在 `data/products/vendors.json`。没有就先加厂商。
- `category` 从 `taxonomy.json` 选。Herdr 这类终端基础设施选 `supporting-tools`。
- `handbook.status`：本轮写教程 → `written` + 双语 `route`；值得写但本轮不写 → `candidate`；其余 `none`。
- 文案走 `reader-voice.md`：一条一个形状，不要全部「先痛后解」。

### 3. 写教程（若 handbook = written）

按 `doc-research`：

```
docs/products/<slug>/
├── index.md          # 学习地图
└── <slug>.md         # Tutorial
docs/zh/products/<slug>/   # 同构
```

只写官方页能找到原文的命令与配置。找不到的标 TODO。

### 4. 挂侧边栏

在 `products.mjs` 的 `workspaceFamilies` 或 `remoteFamilies` 里挂，或按产品家族挂到 `ai-coding.mjs`。中英都要有。

### 5. 门禁

```bash
node scripts/products/validate-products.mjs
node scripts/products/build-hub.mjs
node scripts/products/build-hub.mjs --check
```

全绿才提交。`product-hub.js` 只能由脚本生成，禁止手改。

### 6. 交付

按 `ingest-products` 的交付报告模板出。教程路由、侧边栏位置、门禁结果一并写。

## 红线

1. 不臆造日期与官网。
2. 不手改 `product-hub.js`。
3. 不删历史条目；改名用 `status` + `superseded_by`。
4. 公开文案不出现「账本 / 检查点 / 窗口」等内部词。
