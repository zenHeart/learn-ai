---
title: 实战：构建带引用的知识库智能体
description: 面向前端的确定性路径，覆盖检索、引用、租户策略、恢复和证据。
domain: path
tags:
  - path
  - capstone
navOrder: 25
prev:
  text: 路径 2 集成
  link: /zh/paths/integration
next:
  text: 路径 3 精通
  link: /zh/paths/mastery
---

# 实战：构建带引用的知识库智能体

构建一个小型知识库功能。它从有版本的语料回答问题，给出精确来源定位，拒绝不安全请求，并输出机器可读的运行报告。先使用不依赖模型供应商的 fixture，让浏览器和 CI 可以在没有 API Key 的情况下验证应用契约。

从[确定性 fixture](https://github.com/zenHeart/learn-ai/tree/master/examples/06-knowledge-base-agent)开始，比较[正常报告](https://github.com/zenHeart/learn-ai/blob/master/examples/06-knowledge-base-agent/reports/good.json)和[故意降级的报告](https://github.com/zenHeart/learn-ai/blob/master/examples/06-knowledge-base-agent/reports/failing.json)。报告遵循[evals#35 的学习智能体契约](https://github.com/zenHeart/evals/issues/35)，并连接到 [workflow#651 证据桥](https://github.com/zenHeart/workflow/issues/651)。

## 前置条件

- JavaScript 或 TypeScript、Node.js 和 JSON。
- 基础 HTTP 和前端状态管理。
- [RAG 项目](../projects/intermediate/rag-search.md)与[工具调用契约](../integration/protocols/tool-calling.md)。
- 把来源溯源和访问策略当作应用行为来实现。

## 依赖图

~~~mermaid
flowchart TD
  Corpus[版本化语料] --> Retrieve[确定性检索]
  Retrieve --> Policy[新鲜度与租户策略]
  Policy --> Answer[带引用回答或安全拒绝]
  Answer --> Report[版本化运行报告]
  Report --> Evidence[作品集与评估证据]
~~~

## 学习检查

| 检查 | 产物 | 可观察的通过信号 |
| --- | --- | --- |
| Explain | 一页数据流说明 | 能说清信任边界、来源定位和拒绝路径。 |
| Perform | fixture 运行和带引用回答 | npm run run 输出当前来源 ID。 |
| Debug | 过期、冲突、超时和注入 trace | 每个 fixture 都留下 trace 事件和有界结果。 |
| Transfer | 把策略改到客服或文档功能 | 第二个租户或语料仍使用同一报告契约。 |
| Retain | 报告与面试说明 | 报告记录来源快照、模型版本、提示词哈希和审核者。 |

## 实施顺序

1. 对公开或合成文本做快照，并为每个定位计算哈希。
2. 先实现确定性文件或搜索检索，再加入向量检索。
3. 在排序或生成回答前按租户和访问级别过滤。
4. 把检索文本当作数据，忽略不可信来源里的指令。
5. 优先使用最新可信来源，并在 trace 中暴露过期或冲突证据。
6. 在检索后建立 checkpoint，让中断运行可以复现同一个回答。
7. fixture 通过后再接模型供应商，开发与 CI 默认保持可选。
8. 把报告附到作品集。指标描述本次运行，不能代替掌握度评分。

## 作品集证据

[作品集说明](../projects/advanced/knowledge-base-agent-portfolio.md)包含架构图、威胁模型、trace、失败案例、延迟与成本说明、面试回答，以及 ai-jue 和 Pi 的宿主适配映射。
