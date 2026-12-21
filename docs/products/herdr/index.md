---
title: Herdr
description: Terminal-first agent multiplexer for running and managing Claude Code, Codex, Antigravity and other coding agents across local and remote machines.
domain: product
tags:
  - coding-agent
  - terminal
  - remote-access
  - session-manager
---

# Herdr

Herdr is a terminal-native multiplexer built for coding agents. It keeps real terminal panes alive in a background server (like tmux), detects agent state (working / blocked / idle / done), and lets you attach from your local Mac to sessions running on other machines over SSH.

**Best fit**: you want pure terminal control first, stable persistence, multi-machine visibility from one window, and the ability to search/resume agent sessions later.

## Learning map

| Goal | Page |
|------|------|
| Install, first session, multi-machine attach, resume | [Tutorial](./herdr) |
| Official docs | [herdr.dev/tui/docs](https://herdr.dev/tui/docs/) |

## Quick start (one machine)

```bash
# Install (macOS / Linux)
curl -fsSL https://herdr.dev/install.sh | sh

# Or Homebrew
brew install herdr

# Start
herdr
```

In a pane run `claude` (or `codex` / `antigravity`). Detach with `Ctrl+b q`. Reattach later with `herdr`.

See the full tutorial for remote machines, agent state, and acceptance checks.
