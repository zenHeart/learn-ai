---
title: Google AI Ultra 订阅接入第三方编码 agent（试点）
description: "Google's 30-day pilot (2026-12-09 to 2027-01-09) letting personal Google AI Ultra subscribers run Gemini 4 models inside seven third-party coding agents on a separate shared monthly allowance — the first cross-vendor subscription-to-model access, and how it compares with Claude Code, Codex, open BYOK agents, Antigravity and the plain Gemini API key path."
domain: product
tags:
  - agent
  - gemini
  - subscription
  - coding-agent
role: comparison
---

# Google AI Ultra 订阅接入第三方编码 agent（试点）

> Google 于 2026-12-09 官方公告的 30 天试点：个人 Google AI Ultra 订阅用户可用单独月度额度，在 Amp、fx from Vercel、Hermes Agent、omp、OpenClaw、OpenCode、Pi 内直接用 Gemini 4 模型（Neon / Carbon / Hydrogen + 3.5 Flash-Lite），无需另配 API key；试点至 2027-01-09，到期后是否延期、新增合作方待定。
>
> Sources (first-hand, read in full 2026-12-10): [announcement](https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/), [AI Studio user guide](https://aistudio.google.com/docs/google-ai-plan-in-other-apps), [AI Studio plans](https://aistudio.google.com/docs/google-ai-plans), [AI Studio pricing](https://aistudio.google.com/docs/pricing), [Ultra country list](https://support.google.com/googleone/answer/16476748), [Gemini API regions](https://aistudio.google.com/docs/available-regions). Tool-side access details verified by a fleet node against each tool's official docs; competitor prices are second-hand (third-party articles that re-checked the vendors' own pricing pages) and marked as such. No route in our fleet could do a live hands-on test, so nothing here claims first-hand use.

## What it is — and what it is not

- **A pilot, not a launch**: fixed 30 days, through 2027-01-09. Google says what it learns "will guide what comes next, including potential plans to extend the pilot and add more eligible partners" — extension and new partners are possibilities, not commitments.
- **Subscription access, not API access**: the connection grants inference-only permission on the Ultra plan. It does not grant access to Gmail, Drive, Chat, Gemini app chats, Cloud Billing, or Gemini API keys. The consent screen shows the eligible app's own name and logo, never Antigravity's.
- **One shared monthly pool**: all four models and all seven connected apps draw from one monthly third-party quota allowance; larger reasoning models consume it faster; switching models does not reset it. The allowance size is **not published**; Logan Kilpatrick called it a "small monthly bucket" (via minutesofai verbatim quote, second-hand). A usage meter is "coming soon" — there is currently no way to see remaining quota.
- **Not in mainland China**: the Ultra country list includes Hong Kong, Macau and Taiwan but not mainland China; the Gemini API region list includes Taiwan but not mainland China, Hong Kong or Macau. The pilot requires both lists, so mainland China is out and Hong Kong/Macau are effectively out despite being on the Ultra list — a direct conflict with the announcement's "available globally" wording.
- **Claude Code / Codex are absent**: the announcement and the user guide never mention them by name and give no reason. "Excluded" is an inference from the eligible list, not an official statement.

## Comparison: subscription-to-model access, six ways

| | Ultra pilot → 7 third-party agents | Claude Code (subscription login) | Codex (ChatGPT subscription) | OpenCode etc. (BYOK) | Antigravity (Ultra home) | Gemini API key |
|---|---|---|---|---|---|---|
| **Positioning** | Cross-vendor subscription access; try Gemini 4 in your own terminal agent | Single-vendor agent + subscription | Subscription-bundled agent | Free client; you bring the model | Google's own agentic IDE; primary home for Ultra | Pay-as-you-go API access anywhere |
| **Models** | Gemini 4 Neon / Carbon / Hydrogen + 3.5 Flash-Lite only | Anthropic Opus / Sonnet / Haiku (Fable via credits) | OpenAI GPT-6 family only | 75+ / 200+ providers, local models, ChatGPT/Copilot login | Gemini 4 + Claude opt-in (Opus/Sonnet 5.5), OpenAI next | Any Gemini model incl. Argon (until 2026-12-15 deprecation) |
| **Price (personal)** | Ultra subscription; no extra Google charge during pilot (Ultra 5x $99.99/mo, 20x $199.99/mo per 9to5Google, second-hand) | Pro $20/mo, Max $100/mo, Ultra $200/mo (second-hand) | Free $0, Go $8/mo, Plus $20/mo, Pro $100/$200/$500/mo (second-hand) | Client $0 (MIT); model at provider rates or OpenCode Go $10/mo (second-hand) | Included in Ultra | Per-token: Neon $3/$15, Carbon $4/$20, Hydrogen $1.50/$7.50, Flash-Lite $0.30/$2.50 per 1M tokens |
| **Metering** | Shared monthly pool, size unpublished; 429 when exhausted; 1-min burst limit (wait 15–60s) | 5-hour + weekly limits; `/usage` shows bars | Plus/Business Standard 5-hour windows; Pro weekly only | Provider billing; Go has 5-hour/weekly/monthly shares | Highest weekly limits (no absolute numbers published) | Per-token billing; spend caps available |
| **Openness** | Closed list: 7 named apps only; unlisted apps/plugins/proxies may cost permanent loss of access | Anthropic-only models; ACP-wrapped harnesses allowed | OpenAI-only models; Codex clients + Sign in with ChatGPT apps | Fully open: any provider, any host | Google-only runtime; reuse of its login outside the runtime violates ToS §6 | Fully open: any tool, any model; supports grounding, Deep Research, File Search, image gen, TTS (pilot does not) |
| **Data terms** | Gemini API **Unpaid Services** terms: prompts/code/tool calls/responses may be logged and used to improve models (incl. human review); do not send confidential enterprise code | Anthropic commercial terms; Console API billing separate | OpenAI terms; Business/Enterprise no training by default | Depends on the provider you choose | Paid/Workspace terms inside Antigravity | **Paid Services** terms: content not used to improve products |
| **Expiry** | 2027-01-09; no commitment | Ongoing subscription | Ongoing subscription | None | Ongoing subscription | None; Ultra monthly API credits ($40/mo 5x, $100/mo 20x, $10/mo Pro) can offset |

## Why this pilot matters (judgment)

1. **First cross-vendor subscription access.** Until now, subscription login only worked inside the vendor's own tool (Claude Code ← Claude subscription, Codex ← ChatGPT subscription, Antigravity ← Ultra subscription). Google is the first to let a subscription unlock models inside third-party agents — and it picked seven lightweight terminal/CLI agents, not IDEs and not the two headliners (Claude Code, Codex). The shape of the list is the story: Google is testing demand without handing its best models to its strongest competitors.
2. **The quota design says "taste, don't live here".** A small, unpublished, shared monthly pool with no meter, plus Logan's own framing ("the most Neon for your buck is still Antigravity"), positions the pilot as a trial funnel into Antigravity, not as a second home. The API-credits fallback ($40/$100 per month for Ultra) is the real continuation path — and it is also the path that moves the user from Unpaid to Paid terms.
3. **The region gate is two lists, not one.** "Available globally" in the announcement means "where both Ultra and the Gemini API are supported". The two lists disagree on Hong Kong and Macau (Ultra yes, API no), which makes them effectively unavailable. Any future Google announcement that says "global" needs the same two-list check before it is repeated.
4. **Friction is deliberate, not accidental.** 7-day re-auth, machine-bound credentials, no silent fallback to API-key billing (OpenClaw), quota exhaustion pausing all plan models (omp) — the pilot is designed so the subscription cannot leak into a general-purpose API key. The same design also means it is a poor fit for CI, shared machines, or long-running unattended agents.
5. **Data terms are the hidden price.** Unpaid Services terms (logging for model improvement, incl. human review) apply to the pilot, while Paid Services terms (no training use) apply to the API key path. For personal side projects that is a fair trade; for enterprise code it is a hard no, and Google says so explicitly.

## Open questions (not verified)

- Exact monthly allowance size; reset calendar date; usage-meter launch date; 1-minute burst threshold.
- Whether Ultra trial users qualify; Amp minimum supported version; why Claude Code / Codex are absent (no official statement).
- Whether the pilot extends past 2027-01-09 or adds partners; whether the seven tools' docs will state the 2027-01-09 cutoff (none did at launch).
- Whether Hong Kong/Macau exclusion from the Gemini API list is intentional or a list lag.
- Any independent hands-on test (zero at launch +1h); community reaction to the Claude Code/Codex absence (zero at launch +1h).

## Related notes

- [Gemini agent + minis](./gemini-agent-minis.md) — the enterprise agent announced the same day (2026-12-09), a different product: Workspace-native, multi-model, minis as coworker agents.
- [Gemini Tasks](./gemini-tasks.md) — the consumer agent (2026-11-17) whose free tier expanded to 190 countries on 2026-12-02.
- [Antigravity](./antigravity.md) — Google's own agentic IDE, the Ultra plan's primary home for coding.
- [AI Studio](./ai-studio.md) — Google AI Studio plans, credits and regions.
- [Antigravity](./antigravity.md) — Google's own agentic IDE, the Ultra plan's primary home for coding.

*Companion tutorial (Chinese, X Article draft, awaiting human publish authorisation): `content-home/workflows/x-article-operations/projects/x-article-2026-12-10-gemini-ultra-coding-agents/`.*
