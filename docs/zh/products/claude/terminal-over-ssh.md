---
title: SSH 下的 Claude Code 终端输入
description: 处理本地终端、VS Code Remote SSH 或 tmux 截获 Shift+Enter 导致的多行输入问题。
domain: product
tags:
  - claude-code
  - terminal
---

# 修复 SSH 下 Claude Code 的多行输入

SSH 传递的是本地终端发出的字节。如果本地终端或编辑器把 Shift+Enter 映射成与 Enter 相同的回车字符，Claude Code 收到的就是提交动作而不是换行。应修复产生按键序列的那一层，然后重启受影响的终端或 Claude Code 会话。

## 快速兜底

- 按 <code>Ctrl+J</code> 插入换行。
- 输入反斜杠后按 Enter 插入换行。

根据 2026-11-30 核验的[官方终端配置指南](https://code.claude.com/docs/en/terminal-config)，两种方式都不需要终端配置。

## 使用支持的配置

在主机终端直接运行 <code>/terminal-setup</code>。不要在 tmux 或 screen 中运行，因为它需要写入主机终端配置。官方指南列出的情况如下：

| 环境 | Shift+Enter |
| --- | --- |
| Ghostty、Kitty、iTerm2、WezTerm、Warp、Windows Terminal 1.25+ | 无需配置 |
| 支持 kitty 键盘协议的 foot、Alacritty 0.16+，且 Claude Code 2.1.269+ | 可用 |
| VS Code、Cursor、Devin Desktop、Zed、旧版 Alacritty | 运行 <code>/terminal-setup</code> |
| gnome-terminal、JetBrains 终端、旧版 Windows Terminal | 使用 <code>Ctrl+J</code> 或反斜杠加 Enter |

## VS Code Remote SSH

修改本机 VS Code 用户 keybindings 文件，不要改远程机器。如果本地终端仍发出回车字符，可把 Shift+Enter 映射到 kitty 键盘协议序列：

~~~json
[
  {
    "key": "shift+enter",
    "command": "workbench.action.terminal.sendSequence",
    "args": { "text": "\\u001b[13;2u" },
    "when": "terminalFocus"
  }
]
~~~

修改后重启 VS Code，再重新连接 SSH。

## tmux

在远程用户的 <code>~/.tmux.conf</code> 中加入终端扩展设置：

~~~tmux
set -g allow-passthrough on
set -g focus-events on
set -s extended-keys on
set -as terminal-features 'xterm*:extkeys'
~~~

用 <code>tmux source-file ~/.tmux.conf</code> 应用，重新 detach 和 attach，再重启 Claude Code。要支持 Shift+Enter，保留最后两行。

## 验收

1. 沿日常使用的同一条 SSH 和 tmux 链路打开 Claude Code。
2. 用 <code>Ctrl+J</code> 输入两行，确认只提交一次。
3. 完成终端对应配置后再测试 Shift+Enter。
4. 对不支持 kitty 键盘协议的终端保留兜底操作。

本页记录终端行为和恢复路径，不把每一种 SSH 链路都声称为能传递独立的 Shift+Enter 事件。
