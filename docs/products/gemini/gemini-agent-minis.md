---
title: Gemini agent + minis
description: "Google's enterprise agent for business (global rollout 2026-12-09) with specialised coworker agents called minis: Workspace-native execution, multi-model choice (Gemini 4 + Claude + OpenAI), MCP partner plugins, Geminiforce — and the US-headquarters hard limit that contradicts the 'global' headline."
domain: product
tags:
  - agent
role: tutorial
---

# Gemini agent + minis

> Google's universal agent for work, first announced 2026-10-08 at Gemini at Work, expanded globally 2026-12-09 with specialised coworker agents called "minis". Runs inside Google Workspace (Gmail AI Inbox, Docs/Sheets/Slides canvases, Drive as memory) and as a standalone agent on web and mobile; a native desktop app follows. Optimised for Gemini 4 Neon.
>
> Sources (first-hand, read in full 2026-12-09): [CEO announcement](https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/), [Workspace blog](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace), [Cloud blog (Thomas Kurian)](https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent), [Geminiforce announcement](https://www.salesforce.com/news/stories/geminiforce-announcement/), [admin limitations doc](https://knowledge.workspace.google.com/admin/ai-and-agents/agent-management/custom-agent-limitations-and-known-issues). Fleet nodes verified the governance whitepaper, partner-plugins blog, pricing pages and help docs the same night; no route in our fleet could do a live hands-on test, so nothing here claims first-hand use.

## What it is — and is not

- **Enterprise, not consumer**: requires a Workspace subscription. The consumer personal agent experience is only "coming soon" — **not** launched in this announcement.
- **Two agent types**: the universal Gemini agent (runs under your own identity) plus **minis** — specialised coworker agents for repeatable work (onboarding, weekly pipeline reports, launch readiness), created in plain language with no code. Personal minis extend your own workflow; team minis collaborate across a team.
- **Team minis have their own identity**: a dedicated Workspace account, `name@agents.yourcompany.com` email, Drive, Calendar and cloud computer, starting with **zero default access** — you share only what the role needs. Rollout starts with team minis in preview; personal minis and multi-user collaboration follow in waves over the coming weeks (Workspace blog). The Cloud blog says both kinds are in preview now and roll out over the next 10 days — the two blogs disagree; both wordings are kept.
- **Not in mainland China**: no official statement on availability or timeline. Worse, the admin limitations doc states a hard regional limit — "Organizations must be headquartered in the United States. Admins and users must be physically located in the U.S." (international subdivisions of eligible US organisations excepted, but provisioning and testing must happen in the US). This directly contradicts the "expands globally" headline, and none of the three launch blogs mentions it.
- **Rollout**: new self-service Business Standard/Plus customers (in Workspace apps + standalone), Business Starter (standalone only); existing eligible Business/Enterprise customers phase in over the coming weeks or can join the Gemini Beta program. Explicitly excluded: Enterprise Starter, Workspace for Education, personal Google One accounts.

## What it can do

| Capability | How it works | Scope / limit |
|---|---|---|
| One-click delegation from Gmail AI Inbox | AI Inbox surfaces priority mail; one click hands multi-step work to Gemini (draft replies from Drive timelines, build Sheets budget trackers, Slides exec summaries) | US only, English only; expands to more regions/languages in 2027; no attachments, delegated inboxes or encrypted mail; write actions need explicit confirmation with a 60-second undo window |
| Creation canvases (Docs/Sheets/Slides) + Drive memory | Agents build proposals, trackers and decks co-edited live; Drive stores all artifacts as personal and institutional memory | Slides one-prompt deck editing added in December (desktop, English, Business Standard/Plus, Enterprise Standard/Plus, Google AI Pro/Ultra) |
| @mention minis in Chat and Docs | Team minis answer in Chat spaces and propose edits in Docs comments under their own attributable identity, tracked in version history | Docs comments support coworker agents + Gemini only — personal minis not yet; the admin limitations doc says coworker agents in Chat work in 1:1 DMs only, **not** spaces — contradicting the launch blog |
| Cross-org coordination with human approval | Drafts outreach, pauses at a confirmation gate, tracks replies, finds meeting times, confirms again before sending invites | Approval cards offer Allow once / Allow for this task / Allow always / Deny; replying "yes" / "go ahead" in chat is **not** authorisation |
| Multi-model choice | Tuned for Gemini 4 Neon, dynamically routes across Neon/Argon/Hydrogen; admin opt-in to Anthropic Claude Opus 5.5 / Sonnet 5.5 today, OpenAI models in preview next week | Claude is pay-as-you-go only (Opus 5.5 $4/$20, Sonnet 5.5 $2/$10 per 1M tokens); opt-in lives in the Cloud console, not the Workspace admin console; whether Carbon appears in the model picker is unstated |
| Grounded in enterprise data | Knowledge Catalog enabled by default in preview (Google's own benchmarks: ~4x more accurate, up to 33% lower latency, up to 75% fewer tokens); natural-language queries against Databricks and Snowflake in preview | Benchmark figures are Google's own, not independently verified |
| MCP partner plugins | 20+ validated partner plugins + 300+ MCP connectors; the Cloud blog names 27 products (Airtable, Box, monday.com, Slack, Smartsheet, Atlassian, Datadog, GitHub, Linear, Lovable, Adobe, Dun & Bradstreet, HubSpot, Pendo, Quantum Metric, Salesforce, Supermetrics, Zendesk, ZoomInfo, Oracle NetSuite, ServiceNow, Stripe, Workday, MongoDB, Neo4j, Oracle AI Database, S&P Global) | Which 20 constitute the first batch is unstated; no single-page list of the 300+ connectors |
| Geminiforce (Salesforce) | Salesforce in Gemini (Beta now), Slack in Gemini (now), Gemini in Slack (coming soon), Tableau in Gemini (now); every Salesforce update approved by the employee before saving | Pricing, GA date and data-source scope unstated; KPMG is strategic design partner with 20+ use cases identified |

Governance is the real design story: a **dual-agent model** (personal agents inside your identity boundary; team minis with their own verified corporate identity), a three-layer defence in the [governance whitepaper](https://services.google.com/fh/files/misc/gemini_agent_governance_whitepaper.pdf) (ephemeral unprivileged micro-VM sandboxes, SPIFFE identity per agent, forced human-in-the-loop, system-level bans on permanent hard delete and external login for non-Google data), and a unified admin console at `gemini.admin.google.com`. Team-mini creation is off by default for enterprise organisations.

**Officially disclosed audit blind spots** (beta/limitations docs — worth knowing before deploying): Google Vault does **not** cover agents; agent conversations are absent from Admin console Data Export / Takeout; Workspace DLP does **not** scan agent prompts, memory, outputs or connector data; Context-Aware Access does not constrain agent background actions; most edit/copy actions check only sharing rules, bypassing original-item data-access and sensitive-data checks.

## Pricing and quotas

- Workspace annual (USD/user/month, fleet-verified from the pricing page): Starter $7, Standard $14, Plus $22; monthly $8.40/$16.80/$26.40; Enterprise by quote. Promo: 50% off for three months, 2026-12-23 to 2027-03-23 (first 20 users, 12 months).
- **The Gemini agent is included in the Workspace plan — no separate charge**; minis have no separate price item (unstated).
- Non-Workspace route: Team Standard (30-day free trial, up to 5 seats) and Team Premium (5x more usage); Enterprise and pay-as-you-go ($0 seat fee). Gemini Enterprise monthly quotas: Standard USD 30/seat/month, Plus USD 50/seat/month (pooled, non-rollover; seat prices unpublished).
- Quotas (admin limitations doc): max 8 coworker agents and 25 personal agents per user; 10 concurrent tasks per agent; auto-approval rules capped at 500 (expire after 90 days); activity log retained 7 days. Org-wide coworker-agent cap and per-agent token/request quotas are unstated.
- AI Expanded Access is the only Workspace-side AI add-on (raises model and agent limits); price unpublished.

## How it compares

| Dimension | Gemini agent + minis | ChatGPT + Dots | Claude (Code / Team) | Microsoft Copilot | Grok |
|---|---|---|---|---|---|
| Positioning | Outcome-driven agent inside Workspace; minis as specialised collaborators | Always-on personal assistant inside the ChatGPT ecosystem | Local coding agent + enterprise team collaboration | Copilot embedded in M365 + low-code agent builder | Personal AI agent deeply integrated with X |
| Model support | **Only genuinely multi-model platform**: Gemini 4 + Claude Opus/Sonnet 5.5 + OpenAI (preview next week) | OpenAI models only | Claude family only | Mainly OpenAI (incl. GPT-4.1); Foundry multi-model | Grok models only |
| Price | Included in Workspace (Starter $7/user/mo); Claude pay-as-you-go extra | Plus $20/mo, Pro $200/mo | Pro $17–20/mo, Max $100/mo, Ultra $200/mo; Team $20–25/user/mo | M365 Copilot $30/user/mo (industry consensus; official pricing page blocked during verification) | Inside X Premium |
| Openness | Open MCP standards (20+ plugins, 300+ connectors, Geminiforce) | Closed ecosystem | API open, model calls closed | Foundry open, model layer mainly OpenAI-bound | Closed ecosystem |
| Data privacy | Enterprise data not used for training; DLP/IRM/CSE — but with officially disclosed agent blind spots (see above) | Official security commitments; community raised SSL-interception questions | Enterprise data not used for training; SSO, audit logs | Enterprise data not used for training by default; SOC 2 | User-reported permission confusion (bank details mis-sent — see below) |

**Takeaway: Google differentiates on "multi-model + included in the Workspace subscription + open MCP + team minis with their own identity". Its weak side is evidence** — minis have only official descriptions so far, no community-verified track record, while OpenAI Dots is the only active agent with verified community results. Conversely, none of ChatGPT, Claude or Grok offers team minis with an independent Workspace account, email and Drive starting from zero access.

Related: [Gemini Tasks](./gemini-tasks.md) (the consumer agent launched 2026-11-17 — free in six countries, phone calls, Google Pay via AP2) is the consumer counterpart; the enterprise agent and Tasks share the "delegate multi-step work" shape but differ in audience, pricing and governance.

## Community reality check, launch night (2026-12-09)

- **Zero X reactions collected this round**: our grok CLI login had expired and the device-code confirmation went unanswered, so 0 traceable first-hand posts. The items below are second-hand excerpts (Hacker News / press) collected by a fleet node, not individually re-opened.
- **Dots' track record (OpenAI)**: autonomous mathematical discovery A(32,12,15)≥633 with no user prompt, 2026-12-05 ([echo.ls](https://echo.ls/dots-cwc/), HN 817 points / 436 comments); 300k+ tokens burned in a day with no prompt, 2026-10-14 ([The Register](https://www.theregister.com/ai-and-ml/2026/10/13/openais-dot-assistant-burned-300k-tokens-in-a-day-without-a-single-prompt/5302913)). Autonomy cuts both ways — discovery and runaway spend in the same product.
- **Verified accidents**: Grok Bot posted a user's bank details to a company Slack ([Business Insider, 2026-10-10](https://www.businessinsider.com/personal-ai-agent-grok-bot-posted-bank-details-company-slack-2026-10)); Microsoft Copilot had a public zero-click vulnerability, EchoLeak ([Fortune, 2025-06-13](https://fortune.com/2025/06/11/microsoft-copilot-vulnerability-ai-agents-echoleak-hacking/)). Google's governance whitepaper (SPIFFE identity, micro-VM sandboxes, forced human approval) reads as a direct answer to exactly these failure modes — but its promises have not yet been community-tested.
- **OpenAI Dots** is a product line inside ChatGPT, not a standalone product.

## Open questions (not facts)

Mainland-China availability and timeline; consumer personal-agent shape and timeline; OpenAI model IDs, pricing and preview quotas; the full 300+ connector list; which 20 plugins are the first batch; Geminiforce pricing/GA/data-source scope; AI Expanded Access price; Team Premium per-seat price; Gemini Enterprise seat prices; org-wide team-mini cap; per-agent token/request quotas; audit-log retention; whether Gemini 4 Argon is deprecated inside the agent at the same time as its announced 2026-12-15 API deprecation (the 12-09 blog still routes across Argon); M365 Copilot $30/user/month from the official pricing page (blocked during verification). Three official-statement conflicts are preserved, not resolved: minis rollout order (team-first per Workspace blog vs both-in-preview per Cloud blog); Business Standard availability ("available now" per pricing page/Workspace blog vs "coming soon" per admin edition comparison and a 2026-12-07 Beta-panel row listing only Business Plus / Enterprise Plus); coworker agents in Chat spaces (supported per launch blog vs 1:1 DMs only per admin limitations doc).

*Companion tutorial (Chinese, X Article draft, awaiting human publish authorisation): `content-home/workflows/x-article-operations/projects/x-article-2026-12-09-gemini-agent-minis/`.*
