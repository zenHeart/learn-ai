---
title: Gemini agent (consumer)
description: "Google's free consumer Gemini agent (2026-12-14): one continuous Agent-tab conversation with proactive morning briefings, background task execution across Gmail/Calendar/Drive/Photos, Password Manager sign-in, Google Pay checkout and business calls (US), plus agentic Gemini Live globally. First batch US/Canada/Australia/South Korea; mainland China not named."
domain: product
tags:
  - agent
role: tutorial
---

# Gemini agent (consumer)

> Launched 2026-12-14T17:00:00Z — the "new personal agent experience to consumers soon" promised in the 2026-12-09 enterprise announcement, landed five days later. Free, first batch US/Canada/Australia/South Korea (18+, personal Google accounts; English in US/CA/AU, French in Canada, Korean in South Korea), Android/iOS/web/macOS/Windows, more countries early 2027 (unnamed). Same moment: Gemini Live becomes agentic globally (70+ languages, Gemini 4 Live), except EEA/UK/Switzerland/Nigeria per release notes.
>
> Sources (first-hand, read in full 2026-12-15): [launch post](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/), [Live post](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-live-agent/), [help page](https://support.google.com/gemini/answer/19051148), [release notes](https://gemini.google/release-notes/), [Privacy Hub](https://support.google.com/gemini/answer/13594961). No fleet route could do a live hands-on test (not in first-batch countries); independent user tests were 0 verifiable in the first half hour. Media details below are marked secondary.

## What it is — and is not

- **Third consumer-agent rebuild in seven months** (CNBC, secondary): Spark (May, Ultra beta) → renamed Tasks and made free (2026-11-17) → Agent tab continuous conversation, Chat/Task toggle removed. WSJ (secondary): Spark's wider rollout was delayed by engineering difficulties.
- **One continuous thread**: quick questions, ongoing plans and background errands in a single Agent-tab conversation synced across devices; separate focused chats remain; Google says Chat and Tasks will come together in ordinary chats over time. Tasks is still the execution/scheduling substrate — Agent does not replace it. Spark was renamed to Tasks earlier (help centre), not replaced by Agent.
- **Not the enterprise product**: no minis, no Claude/OpenAI model choice on the consumer side. Model is fixed: Gemini 4 Hydrogen with adaptive reasoning, no picker (help page). Live uses Gemini 4 Live.
- **Not in mainland China**: no official statement on mainland/HK/Macau/Taiwan availability; first batch excludes them, expansion countries unnamed. HK/Macau/Taiwan appear only in Gemini in Chrome / Messages region lists — do not transfer.
- **Setup gates**: 18+, personal account (work/school/supervised excluded), History on, Tasks on, Workspace connected via Personal Intelligence (off by default, per-app opt-in). Gmail/Calendar work "once you connect them" (release notes) — not default-on.

## What it can do

| Capability | How it works | Scope / limit |
|---|---|---|
| Proactive briefings | Morning rundown (priorities, schedule clashes, inbox/calendar updates); daytime background checks (flight delays, back-orders); commitment tracking up to 5 confirmed commitments, auto-stops when done/canceled; topics adjustable in plain language | Requires History + Tasks on; unattended proactive checks are strictly read-only — no sending, calendar edits, browsing or third-party apps without in-chat confirmation |
| Cross-app errands | Gmail draft replies, Calendar deadlines, Drive/Docs/Sheets creation, web research and price comparison in background; Activity view with live steps, stop/resume, browser takeover | Shares compute-based usage limits with Tasks; up to 15 concurrent tasks; higher AI plans = higher limits + more frequent proactive updates |
| Sign-in | Google Password Manager autofill with permission, passwords not exposed; or Sign in with Google; otherwise user takeover | Security post (2026-11-17) scopes autofill to web/Android/US — narrower than launch-post wording |
| Purchases | Deal monitoring + Google Pay checkout, card rewards kept, Wallet receipts; UCP checkout "soon" | Release notes: US only. Budget authorisation + agent payment tokens (CNBC, secondary); disputes currently user↔merchant |
| Business calls | Quote/availability/booking calls, summary back in chat; pre-call confirmation of shared info; no card/password/health info shared; recordings/transcripts not used for training | Release notes: US only. Launch footnote vs calling-guide wording conflict (CA/AU/NZ) unresolved — only US confirmed |
| Google Messages | Extract details, summarise chats, draft/send replies; full history stays private; manual connect in Settings | Android beta, "soon" — not fully rolled out; country scope unstated |
| Agentic Live | Parallel errands while talking, interrupt/redirect mid-sentence, camera/screen-share to action (shelf → Sheets inventory), continues after hang-up with notification | Android/iOS, free, 70+ languages; release notes exclude EEA/UK/Switzerland/Nigeria, 18+, "some features require setup or subscription" (which ones unstated); Chinese support unstated |

Permissions: Don't allow / Allow once / Always allow — Always allow applies to both agent chat and normal task threads; sending, purchasing, deleting, sharing sensitive info and sign-in always need confirmation; sensitive sharing pauses even under Always allow. Agent thread cannot create public share links. Deleting agent history deletes its schedules and background subtasks, but not Drive files or remote browser data (manual clear in Task settings).

## Competitive position (2026-12-15)

Form factor has converged across consumer personal agents: resident cloud VM + continuous conversation + proactive briefings + errands + approval gates. Differences are price, native ecosystem, regions, openness. Competitor figures are secondary, multi-source consistent.

| Dimension | Gemini agent (consumer) | Meta Muse | OpenAI Dots | xAI Grok Bot | Instinct |
|---|---|---|---|---|---|
| Price | **Free** (first-hand; limits apply) | Free / Power $20 / Maximum $100 | $20/mo and up (cut from Pro $100 on 2026-12-02) | $30/mo and up | Free, invite-only |
| Native ecosystem | **Gmail/Calendar/Drive/Photos/Password Manager/Google Pay in one account** (first-hand) | Connectors (Gmail, Calendar, Plaid…) | Connectors + Slack/Teams | Logs into your apps in cloud computer | Stripe/1Password/message platforms |
| Calls + payments | Both native (US; first-hand) | Both (Stripe Link; secondary, call status disputed) | Wallet; native calls unverified | Neither verified native | Both (secondary) |
| Regions | US/CA/AU/KR first batch; Live 70+ languages (first-hand, with exclusions) | 7 countries + EU (secondary) | Plus global incl. Europe (secondary) | Global rolling (secondary) | US-centric (secondary) |
| Openness | No consumer MCP/API/dev path announced; enterprise minis have MCP | Connector authorisation; MCP path unverified | Plugin ecosystem; Dots API unverified | MCP + Tailscale private access (secondary) | Agent-to-agent networking (secondary) |

Conclusions: (1) Google prices lowest — Dots cut to $20 on 12-02, Google went free on 12-14. (2) Google's real edge is zero-config native ecosystem; the cost is lock-in proportional to how much of your life is in Google. (3) Calls+payments closed loop remains scarce (Gemini/Muse/Instinct). (4) Agent regions narrowest, Live voice coverage widest. (5) Consumer openness weakest: a finished butler, not a programmable agent platform. (6) Mainland China: no official availability from any of the five.

Risks on record (secondary): merchant blocking (Amazon blocked Muse, United blocked agents; Woodward says Gemini self-identifies, no comment on agreements — WSJ/CNBC); agent-shopping fraud/double-payment benchmark (CNBC citing Barclays/BlockRun); ads not in Gemini app for now, may come (CNBC/Wired). Free-tier limits exist (WSJ); heavy-user paid tier reported by Semafor via relay, unconfirmed.

## Unverified

Launch-post footnotes full text; Personal Intelligence current eligibility; Live country list and Chinese support; which Live features need subscription; Agent-specific quota and whether proactive checks consume it; Messages beta countries/date; expansion list/date; CA/AU call availability; Mac computer-use merge; free duration/future pricing; official X launch posts; any independent hands-on results.
