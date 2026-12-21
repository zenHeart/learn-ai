---
title: Herdr 教程
description: 安装 Herdr、启动持久 Agent 会话、通过 SSH 连接远程机器、理解 Agent 状态，并能够后续恢复工作。
---

# Herdr 教程

Herdr 是为编程 Agent（Claude Code、Codex、Antigravity 等）设计的终端多路复用器。它运行一个后台服务器，保持真实终端面板存活，显示 Agent 状态（working / blocked / idle / done），并允许你从任意机器通过 SSH 连接。

本页面完整自包含。按步骤操作一次，你（或 Agent）就可以完成安装、多机器配置和会话恢复，无需其他说明。

## 核心概念

| 术语 | 含义 |
|------|------|
| Session | 一个命名的面板集合，断开后仍然存活。类似 tmux session。 |
| Workspace | 附着在会话上的工作目录上下文。 |
| Pane / Tab | 单个终端面板。 |
| Machine | 通过 SSH 添加的远程主机，会出现在侧边栏。 |
| Agent 状态 | 自动识别：**working**（正在调用工具）、**blocked**（等待输入）、**idle**、**done**。 |

## 1. 安装

**macOS / Linux（推荐）**

```bash
curl -fsSL https://herdr.dev/install.sh | sh
```

**Homebrew**

```bash
brew install herdr
```

验证：

```bash
herdr --version
```

## 2. 第一个本地会话

```bash
herdr
```

- 创建新会话（默认名称或自定义名称）。
- 在面板中启动 Agent：`claude`、`codex` 或 `antigravity`。
- 分离：`Ctrl+b` 然后 `q`（或配置的退出键）。
- 之后重新连接：直接再运行 `herdr`。会话仍然存在。

## 3. 添加远程机器

在本地 Mac 上执行：

```bash
herdr machine add user@remote-host --label "Build box"
```

或使用 SSH config 别名：

```bash
herdr machine add workbox --label "Workbox"
```

查看已添加的机器：

```bash
herdr machine list
```

## 4. 连接到远程会话

```bash
herdr --remote workbox --session agents
```

或者正常启动 `herdr`，从侧边栏选择机器。远程会话会和本地会话一起显示，可以用键盘或鼠标切换。

## 5. Agent 集成（可选，但推荐）

Herdr 可以向 Agent CLI 注入辅助命令，让状态识别更准确：

```bash
herdr integration install claude
herdr integration install codex
# 其他已支持的 Agent 同理
```

## 6. 持久与恢复

- 会话生活在后台服务器中。关闭终端或笔记本休眠不会终止它们。
- 任何能够 SSH 到目标主机的机器都可以重新连接。
- Agent 的会话记录（`.jsonl`）仍然保存在远程机器的常规位置。需要深度搜索时可以用 `rg` 或 Agent 自带的 resume 参数（如 `claude --resume`）。

## 验收检查清单

- [ ] 本地机器能启动 `herdr` 并看到 TUI。
- [ ] 在面板中启动 Agent，分离后关闭终端，再次连接仍能看到同一个面板还在运行。
- [ ] `herdr machine add` 成功，机器出现在侧边栏。
- [ ] 从本地 Mac 能连接到远程机器上运行的会话。
- [ ] Agent 运行时状态指示（working / blocked / idle）会实时更新。

## 相关

- 官方文档：[herdr.dev/tui/docs](https://herdr.dev/tui/docs/)
- 如需跨多个会话搜索记录，可结合 `ccfullsearch` 或直接用 `rg` 搜索 `.jsonl` 文件。
