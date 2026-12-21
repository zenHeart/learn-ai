---
title: Herdr Tutorial
description: Install Herdr, start persistent agent sessions, attach to remote machines over SSH, understand agent states, and resume work later.
---

# Herdr Tutorial

Herdr is a terminal multiplexer designed for coding agents (Claude Code, Codex, Antigravity, etc.). It runs a background server that keeps real terminal panes alive, shows agent state (working / blocked / idle / done), and lets you attach from any machine over SSH.

This page is self-contained. Follow it once and you (or an agent) can install, configure multi-machine access, and resume sessions without further guidance.

## Concepts

| Term | Meaning |
|------|---------|
| Session | A named collection of panes that survives disconnect. Like a tmux session. |
| Workspace | A directory context attached to a session. |
| Pane / Tab | An individual terminal. |
| Machine | A remote host added via SSH. Appears in the sidebar. |
| Agent state | Detected automatically: **working** (running tool), **blocked** (waiting for input), **idle**, **done**. |

## 1. Install

**macOS / Linux (recommended)**

```bash
curl -fsSL https://herdr.dev/install.sh | sh
```

**Homebrew**

```bash
brew install herdr
```

Verify:

```bash
herdr --version
```

## 2. First local session

```bash
herdr
```

- Create a new session (default name or type a name).
- In a pane start your agent: `claude`, `codex`, or `antigravity`.
- Detach: `Ctrl+b` then `q` (or the configured quit key).
- Reattach later: just run `herdr` again. The session is still there.

## 3. Add a remote machine

From your local Mac:

```bash
herdr machine add user@remote-host --label "Build box"
```

Or with a custom SSH config alias:

```bash
herdr machine add workbox --label "Workbox"
```

List machines:

```bash
herdr machine list
```

## 4. Attach to a remote session

```bash
herdr --remote workbox --session agents
```

Or start Herdr normally and pick the machine from the sidebar. The remote session appears alongside local ones. You can switch with keyboard or mouse.

## 5. Agent integrations (optional but recommended)

Herdr can inject helper commands into agent CLIs so state detection is more accurate:

```bash
herdr integration install claude
herdr integration install codex
# others as supported
```

## 6. Persistence & resume

- Sessions live in the background server. Closing the terminal or laptop sleep does not kill them.
- Reconnect from any machine that can SSH to the host.
- Agent transcripts (`.jsonl`) remain on the remote machine in the usual Claude Code / Codex locations. Use `rg` or agent-specific resume flags (`claude --resume`) when you need deep search.

## Acceptance checklist

- [ ] `herdr` starts and shows the TUI on the local machine.
- [ ] Start an agent in a pane, detach, close the terminal, then reattach and see the same pane still running.
- [ ] `herdr machine add` succeeds and the machine appears in the sidebar.
- [ ] From local Mac you can attach to a session running on the remote machine.
- [ ] Agent state indicators (working / blocked / idle) update while the agent runs.

## Related

- Official docs: [herdr.dev/tui/docs](https://herdr.dev/tui/docs/)
- For transcript search across many sessions, combine with tools such as `ccfullsearch` or plain `rg` on the `.jsonl` files.
