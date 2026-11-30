---
title: Claude Code terminal input over SSH
description: Fix multiline prompt input when Shift+Enter is intercepted by the local terminal, VS Code Remote SSH, or tmux.
domain: product
tags:
  - claude-code
  - terminal
---

# Fix Claude Code multiline input over SSH

SSH carries the bytes emitted by the local terminal. If the local terminal or editor maps Shift+Enter to the same carriage return as Enter, Claude Code receives a submit action instead of a newline. Fix the layer that emits the key sequence, then restart the affected terminal or Claude Code session.

## Fast fallback

- Press <code>Ctrl+J</code> to insert a newline.
- Type a backslash and press Enter to insert a newline.

Both work without terminal setup according to the [official terminal configuration guide](https://code.claude.com/docs/en/terminal-config) checked on 2026-11-30.

## Use the supported setup

Run <code>/terminal-setup</code> directly in the host terminal. Do not run it inside tmux or screen because it writes the host terminal configuration. The official guide lists these cases:

| Environment | Shift+Enter |
| --- | --- |
| Ghostty, Kitty, iTerm2, WezTerm, Warp, Windows Terminal 1.25+ | Works without setup |
| foot and Alacritty 0.16+ with Claude Code 2.1.269+ | Works with kitty keyboard protocol support |
| VS Code, Cursor, Devin Desktop, Zed, older Alacritty | Run <code>/terminal-setup</code> |
| gnome-terminal, JetBrains terminals, older Windows Terminal | Use <code>Ctrl+J</code> or backslash plus Enter |

## VS Code Remote SSH

Edit the local VS Code user keybindings file, not the remote machine. If the local terminal still sends carriage return, map Shift+Enter to the kitty keyboard protocol sequence:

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

Restart VS Code and reconnect the SSH session after changing the binding.

## tmux

Add the terminal extension settings to the remote user’s <code>~/.tmux.conf</code>:

~~~tmux
set -g allow-passthrough on
set -g focus-events on
set -s extended-keys on
set -as terminal-features 'xterm*:extkeys'
~~~

Apply the file with <code>tmux source-file ~/.tmux.conf</code>, detach and attach again, then restart Claude Code. Keep the last two lines for Shift+Enter support.

## Acceptance check

1. Open Claude Code through the same SSH and tmux path used in daily work.
2. Enter two lines with <code>Ctrl+J</code> and verify the message is submitted once.
3. Test Shift+Enter after the terminal-specific setup.
4. Keep the fallback when a terminal does not support the kitty keyboard protocol.

This page records terminal behavior and recovery paths. It does not claim that Claude Code itself receives a distinct Shift+Enter event on every SSH stack.
