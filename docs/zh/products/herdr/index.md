---
title: Herdr
description: 面向编程 Agent 的终端多路复用器，用于在本地和远程机器上运行并管理 Claude Code、Codex、Antigravity 等 Agent。
domain: product
tags:
  - coding-agent
  - terminal
  - remote-access
  - session-manager
---

# Herdr

Herdr 是为编程 Agent 设计的终端原生多路复用器。它在后台服务器中保持真实终端面板存活（类似 tmux），自动识别 Agent 状态（working / blocked / idle / done），并允许你从本地 Mac 通过 SSH 连接其他机器上的会话。

**适合场景**：你希望先使用纯终端、会话持久稳定、单窗口查看多台机器，并能后续搜索和恢复 Agent 会话。

## 学习路线

| 目标 | 页面 |
|------|------|
| 安装、首个会话、多机器连接、恢复 | [教程](./herdr) |
| 官方文档 | [herdr.dev/tui/docs](https://herdr.dev/tui/docs/) |

## 快速开始（单机）

```bash
# 安装（macOS / Linux）
curl -fsSL https://herdr.dev/install.sh | sh

# 或 Homebrew
brew install herdr

# 启动
herdr
```

在面板中运行 `claude`（或 `codex` / `antigravity`）。使用 `Ctrl+b q` 分离。之后再次运行 `herdr` 即可重新连接。

完整教程请查看下一页，包含远程机器、Agent 状态和验收检查。
