---
title: Herdr
description: 在 Windows、macOS 和 Linux 上使用 Herdr 0.9.5 管理编程 Agent，连接 SSH 主机，分离终端并恢复会话。
domain: product
tags:
  - coding-agent
  - terminal
  - remote-access
  - session-manager
---

# Herdr

**Herdr 0.9.5** 能把多个真实终端放进一个窗口。后台服务器运行 Claude Code、Codex、Antigravity 等编程 Agent，客户端负责显示和输入。你可以关掉窗口，稍后重新连接，也可以在同一侧边栏切换本机和远程项目。

## 先在本机试一次

准备一个终端，按系统选一种安装方式。下面的官方脚本默认安装稳定版。已用 Homebrew、mise 或 Nix 安装的用户直接运行 `herdr`，以后也用原包管理器更新。

**Windows x64 · PowerShell**

```powershell
powershell -ExecutionPolicy Bypass -c "irm https://herdr.dev/install.ps1 | iex"
herdr
```

若安全软件拦截这条命令，参见教程中的 [Windows 命令提示符安装方式](./herdr#install)。

**macOS / Linux · Shell**

```bash
curl -fsSL https://herdr.dev/install.sh | sh
herdr
```

1. 右键点击面板，向右拆分。拖动分隔线调整宽度，点击面板切换输入焦点。
2. 在左侧运行已安装的 `claude` 或 `codex`，右侧留给测试。点击侧边栏里的 Agent 可回到对应面板。没有安装 Agent 也可以先试分屏和重连。
3. 关闭客户端窗口，或按 `Ctrl+b`，松开后按 `q`。再打开终端运行 `herdr status` 查看服务器状态，运行 `herdr` 回到原布局。

**要保留正在运行的任务，只分离客户端。** `herdr server stop` 会终止默认会话的面板进程。主机重启后，Herdr 按保存的布局重建面板，能否续接对话取决于 Agent 上报的会话信息。

查看侧边栏时，优先处理 `blocked`（需要回应）和 `done`（结果未读）。`working` 表示正在运行，`idle` 表示空闲。看到 `unknown` 时，打开面板核对实际进度。

## 按任务阅读

| 你想做什么 | 从哪里开始 |
| --- | --- |
| 从头配置，区分会话、工作区、标签页和面板 | [Herdr 教程](./herdr) |
| 查安装目录、配置路径、更新方式 | [选择平台和安装来源](./herdr#install) |
| 判断 Agent 在工作、等你确认，还是状态未知 | [读懂五种状态与配置集成](./herdr#agents) |
| 连接一台远端，或把多台机器放进一个窗口 | [选择 SSH 连接方式](./herdr#remote) · [添加机器前检查远端](./herdr#machines) |
| 重启后找回对话，或排查识别与键位问题 | [恢复会话](./herdr#restore) · [排错](./herdr#troubleshooting) |

## 相关

- [官方文档](https://herdr.dev/tui/docs/) · [Windows 支持范围](https://herdr.dev/tui/docs/windows-beta/)
