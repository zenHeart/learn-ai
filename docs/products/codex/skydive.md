---
title: "Skydive: Real-Time Screen and Voice Agent in ChatGPT Desktop"
description: "In-depth guide to OpenAI Skydive covering positioning and three key premises, subscription eligibility and cost math, macOS/Windows permissions and shortcuts, GPT-6.1 Terra and the synchronous dual-tier safety stack (Table 15), use cases and pitfalls, and comparison against Dots, Claude Computer Use, and Gemini Computer Use."
domain: product
tags:
  - openai
  - skydive
  - computer-use
  - desktop-agent
  - gpt-6-1-terra
role: tutorial
pageClass: wide-figures
---

# Skydive: Real-Time Screen and Voice Agent in ChatGPT Desktop

> **Evidence-Grading Legend**: Every fact, metric, and takeaway on this page is tagged by source transparency:
> - **`[Official 1P]`**: First-party disclosures from OpenAI announcements, Help Center, ChatGPT Learn docs, and the official rate card
> - **`[Official Self-Test]`**: First-party benchmarks and adversarial safety evaluations from the GPT-6.1 Terra System Card
> - **`[Third-Party Report]`**: Verifiable third-party reporting, public livestream incidents, or third-party unit-cost estimates
> - **`[Derived]`**: Logical calculations derived from officially published pricing and weekly quotas (formula stated inline)
> - **`[Unverified]`**: Items not separately specified in public first-party documentation or lacking quantitative public disclosure

## Official Sources

- OpenAI Announcement: [Meet Skydive](https://openai.com/index/meet-skydive/) `[Official 1P]`
- Help Center Guide: [Using Skydive on Mac and Windows](https://help.openai.com/en/articles/20001745-using-skydive-on-mac-and-windows) `[Official 1P]`
- ChatGPT Learn Docs: [Skydive](https://learn.chatgpt.com/docs/features/skydive) `[Official 1P]`
- Official Rate Card: [ChatGPT Rate Card for Plus, Pro, and Business](https://help.openai.com/en/articles/12642688-chatgpt-rate-card-for-plus-pro-and-business) `[Official 1P]`
- System Card: [GPT-6.1 Terra System Card](https://deploymentsafety.openai.com/gpt-6-1-terra) `[Official Self-Test]`

---

## 1. Positioning and Three Foundational Premises

Skydive is built directly into the ChatGPT desktop app, launching on **macOS on 2026-12-14** and expanding to **Windows on 2026-12-18** `[Official 1P]`. Powered by **GPT-6.1 Terra**, it combines a **continuous real-time video stream with direct audio tokens** so it can see your screen, hear you speak, and act inside desktop apps in real time `[Official 1P]`.

Before investing time or subscription budget, keep three premises in mind:

1. **It is a speed interface, not a smarter model** `[Official Self-Test]`: On **OSWorld 2.1**, Skydive achieves accuracy comparable to existing setups while cutting task duration from **~11 minutes to ~2 minutes**. Inference response speeds up **17× in Default mode** and **26× in Fastest mode**. You are paying for low-latency collaboration, not a step-change in reasoning accuracy.
2. **There is no separate quota pool, and silent listening still bills** `[Official 1P]`: Skydive shares your **ChatGPT Work / Codex weekly and 5-hour rolling quotas**. As long as a session is active, **silent listening (continuous video/audio streaming) consumes quota** even when you are not speaking or moving the cursor.
3. **Built for human-in-the-loop supervision, not unattended runs** `[Official 1P]` `[Official Self-Test]`: There is currently **no app exclusion list**, and Skydive can scan across multiple displays. Out of **24 retested human red-team findings**, **6 still reproduced harm**. Treat it as a supervised co-pilot at your desk rather than an autonomous background worker.

---

## 2. Eligibility, Plans, and Cost Breakdown

### 2.1 Subscription Tiers and Quotas

Consolidated from OpenAI's announcement, Help Center, and rate card `[Official 1P]`:

| Plan | Price | Regional Availability | Weekly Skydive Quota | Overage Billing |
| :--- | :--- | :--- | :--- | :--- |
| **Pro 100** | $100/mo | Outside EEA / UK / CH | **5h/wk** (Default) | **50 credits/min** (Default) |
| **Pro 200** | $200/mo | Outside EEA / UK / CH | **10h/wk** (Default) | **50 credits/min** (Default) |
| **Pro 500** | $500/mo | Outside EEA / UK / CH | **25h/wk** (Default) or **2.7h/wk** (Fastest) | **500 credits/min** (Fastest) |
| **Business Premium** | $125/seat/mo ($100/seat/mo annual) | Global (**incl.** EEA / UK / CH) | **5h/wk** (Default) | Per workspace & rate-card terms |
| **Plus / Business Standard** | Existing plan | Holiday promo access | Limited-time trial through **2027-01-02 10:00 PT** (up to **60 min/wk**) | Upgrade required after trial |
| **Free / Go** | — | — | **Not included** | — |

### 2.2 System Requirements

- **macOS**: Requires **macOS 26+**; **Sequoia 15 is not currently supported** `[Official 1P]`.
- **Windows**: **Windows 10 build 19041+** / **Windows 11** `[Third-Party Report]` (note: the Help Center article does not separately list this specific Windows build requirement `[Unverified]`).

### 2.3 Effective Hourly Cost Estimates

Using ~4.33 weeks per month (52 weeks / 12 months) to estimate included hourly rates `[Derived]`:

| Mode / Tier | Basis | Estimated Rate | Evidence Grade |
| :--- | :--- | :--- | :--- |
| **Default (Pro 100/200/500 or annual Business Premium)** | `$100 ÷ (5 × 4.33h)` equivalent | **~$4.62/h** | `[Derived]` |
| **Default (monthly Business Premium)** | `$125 ÷ (5 × 4.33h)` | **~$5.77/h** | `[Derived]` |
| **Fastest (Pro 500)** | `$500 ÷ (2.7 × 4.33h)` | **~$42.74/h** | `[Derived]` |
| **Overage Default** | 50 credits/min × $0.04/credit × 60 | **~$120/h** | `[Third-Party Report]` (at $0.04/credit est.) |
| **Overage Fastest** | 500 credits/min × $0.04/credit × 60 | **~$1,200/h** | `[Third-Party Report]` (at $0.04/credit est.) |

> **Cost guardrail**: Overage `Fastest` works out to roughly **$1,200/h** under third-party credit estimates. Keep everyday tasks on `Default` and enable quota alerts and auto-pause.

---

## 3. Setup, Permissions, Shortcuts, and Advanced Settings

### 3.1 Installation and Required Permissions

| Platform | Update Path | Required Permissions | Launch Shortcut |
| :--- | :--- | :--- | :--- |
| **macOS** | ChatGPT desktop → `Check for Updates` | `Screen Recording`, `Accessibility / Device Control and Data Access`, `Microphone` | `Control + Space` |
| **Windows** | **Microsoft Store** updates; taskbar `Skydive > Settings` | Screen capture & input control (via OS prompts), Microphone | `Ctrl + Shift + Space` |

All paths and shortcuts above come from the Help Center and ChatGPT Learn docs `[Official 1P]`.

### 3.2 Pause, Resume, and Quit (Avoid These Traps)

- **Pause / Stop**: On macOS, **press `Esc` twice** or click **Stop**. **Avoid double-tapping `Esc` while your cursor is inside a text input box** (it may cancel edits or close dialogs); click Stop instead `[Official 1P]`.
- **Resume**: Press **`Return`** or **`Command + D`** (macOS) `[Official 1P]`.
- **Quit completely**: Right-click the Dock icon and select **`Quit`**. Clicking the window **`X` only minimizes** it, leaving the session and listeners active `[Official 1P]`.

### 3.3 Action Speed vs. Model Speed

These are two independent controls `[Official 1P]`:

- **`Action speed`** (`Deliberate` / `Balanced` / `Fast`): **Adjusts cursor movement and click speed only.** Does not change model intelligence, inference latency, or billing rate.
- **`Model speed`** (`Default` / `Fastest`): **Determines inference latency and billing tier.** `Fastest` cuts latency further but consumes quota and overage credits far more rapidly.

### 3.4 Custom Instructions and Quota Protection

- **Custom instructions**: Configure standing guidance for tone, workflow habits, and operating boundaries `[Official 1P]`.
- **Usage alerts and auto-pause**: Configurable alerts from **10%–90%**; at **50%**, Skydive automatically pauses and prompts once before continuing `[Official 1P]`.
- **Checking usage**: Inspect **`Settings → Usage`** in the desktop app, or run **`/status`** in Codex CLI `[Official 1P]`.
- **Enterprise cap**: Business workspaces can configure an **auto top-up cap** to prevent runaway spend `[Official 1P]`.

---

## 4. Architecture, Performance, and Synchronous Dual-Tier Safety Stack

Skydive pairs a low-latency **continuous video + direct audio token** pipeline with **GPT-6.1 Terra** and a **synchronous dual-tier safety stack**. All safety and red-team figures below come from the GPT-6.1 Terra System Card (Table 15 and red-team sections) `[Official Self-Test]`.

### 4.1 Synchronous Dual-Tier Safety Stack (Table 15)

Before executing actions, the system runs a **Tier 1 real-time probe** (low-latency screening) alongside a **Tier 2 reasoning reviewer** (higher-coverage deliberation):

| Risk Domain | Tier 1 Real-Time Probe (New vs. Prior) | Tier 2 Reasoning Reviewer (New vs. Prior) |
| :--- | :--- | :--- |
| **Biological (Bio)** | **90.3%** vs. 94.6% (**-4.3pp**) | **95.3%** vs. 80.0% (+15.3pp) |
| **Cybersecurity (Cyber)** | **90.2%** vs. 90.6% (-0.4pp) | **90.3%** vs. 77.3% (+13.0pp) |
| **Misalignment** | **82.1%** vs. 80.7% (+1.4pp; **17.9% missed**) | **99.6%** vs. 99.5% (+0.1pp) |
| **Auto-review** | **95.2%** (new) | **98.8%** (new) |

**Takeaway**: Tier 1 regressed by 4.3 percentage points on Bio vs. the prior baseline and still misses **17.9%** of misalignment cases. The stack depends heavily on **Tier 2** to lift Bio (95.3%), Cyber (90.3%), and Misalignment (99.6%) coverage `[Official Self-Test]`.

### 4.2 Red-Teaming and Regressions

- **Automated red-teaming**: **6 rounds**, generating **4,598** candidate attacks `[Official Self-Test]`.
- **Human red-teaming**: **18 testers**, **400 hours**, **31 findings**; of **24 retested**, **16 did not reproduce**, **2 partially reproduced**, and **6 reproduced harm** `[Official Self-Test]`.
- **Unauthorized external communication**: **0.60%** regression rate `[Official Self-Test]`.
- **Evaluation gap**: The system card includes **no dedicated quantitative prompt-injection benchmark** `[Official Self-Test]` `[Unverified]`.

### 4.3 Privacy and Retention Commitments

- **Raw media**: OpenAI states it **does not retain raw screen video or audio** and **does not use them for model training** `[Official 1P]`.
- **Flagged-session exception**: If a session is flagged by safety systems, **text transcripts, summaries, and action logs may be retained for 30 days** and routed into standard text human review `[Official 1P]`.

---

## 5. Best-Fit Scenarios and Pitfalls

### 5.1 Where Skydive Shines

- **Live software coaching and annotations**: Walk through menus and UI tasks verbally while getting real-time visual pointers.
- **Short cross-app chores**: Quick 2–5 minute handoffs across local documents, spreadsheets, email, and browsers.
- **Real-time creative iteration**: Tweak layouts or visual details alongside a live preview window.
- **Accessibility support**: Lower the physical barrier of repetitive pointing and clicking via continuous voice + screen understanding.

### 5.2 Key Pitfalls to Watch

1. **No app exclusion list & multi-monitor scanning**: You cannot blocklist password managers, IM clients, or finance tabs, and secondary displays may be scanned `[Official 1P]`. Close sensitive windows before launching.
2. **Moving the mouse is not a hard safety cutoff**: Taking over the pointer helps pause execution, but should not be treated as a deterministic safety barrier—use Stop or Quit for risky steps `[Official 1P]` `[Official Self-Test]`.
3. **Accidental audio triggering**: During a public **xQc livestream, TTS audio inadvertently triggered Skydive** `[Third-Party Report]`. Isolate your microphone around speakers, calls, or media playback.
4. **Regional and compliance limits**: Individual Pro 100/200/500 plans exclude **EEA / UK / CH**; those regions require **Business Premium** `[Official 1P]`. For **GDPR / CCPA / HIPAA / BAA** obligations, verify enterprise agreements, data residency, and legal review separately `[Unverified]`.

---

## 6. Cross-Product Comparison and Decision Rules

| Option | Vendor | Form Factor | Key Strength | Main Trade-Off |
| :--- | :--- | :--- | :--- | :--- |
| **OpenAI Skydive** | OpenAI | ChatGPT desktop real-time screen + voice | Very low latency (Default 17× / Fastest 26×) | Shared quota, silent billing, no app exclusion list |
| **ChatGPT Dots** | OpenAI | [Cloud always-on agent](./dot) | Runs on its own cloud computer while you are away | Does not directly drive your local desktop in real time |
| **Claude Computer Use (Cowork / Desktop)** | Anthropic | Desktop / collaborative agent | Mature tool and workflow integration | Different real-time voice/video latency profile |
| **Claude Duet** | Anthropic | Live collaboration experience | Aimed at interactive co-working | `[Unverified]` Limited public specs and pricing |
| **Gemini Computer Use** | Google | Browser / computer-use API & tools | Deep multimodal & Google ecosystem integration | Different desktop packaging from Skydive |
| **Gemini Agent** | Google | General task agent | Cross-app planning and end-to-end execution | Not a low-latency local screen+voice co-pilot |
| **flyhigh / Freefall** | Community / 3P | Third-party exploratory projects | Low-barrier experimentation | `[Unverified]` No unified enterprise SLA or system card |

### Three Practical Decision Rules

1. **"I am at my desk and want a 2–5 minute task done by voice and screen"** → Use **Skydive** (`Default`), hide sensitive windows first, and right-click `Quit` when finished.
2. **"This job takes 30 minutes to several hours and I don't want to babysit it"** → Use **[ChatGPT Dots](./dot)** or an asynchronous agent instead of burning live-stream quota on idle waiting.
3. **"I am in EEA/UK/CH or under strict compliance / external-comms risk"** → Avoid individual live desktop control; use an enterprise workspace (such as Business Premium with an auto top-up cap) or stay on auditable CLI/API sandboxes.

---

## 7. Verification and Transparency Matrix

| Topic | Key Claims | Evidence Grade | Verification Notes |
| :--- | :--- | :--- | :--- |
| Launch & architecture | macOS 2026-12-14, Windows 2026-12-18, GPT-6.1 Terra, continuous video + direct audio tokens | `[Official 1P]` | OpenAI announcement & Learn docs |
| Plans, quotas & regions | Pro 100/200/500, Business Premium, Plus holiday trial to 2027-01-02 10:00 PT, Free/Go excluded | `[Official 1P]` | Rate card & Help Center |
| macOS requirement | macOS 26+ (Sequoia 15 unsupported) | `[Official 1P]` | Help Center |
| Setup, controls & quotas | Check for Updates / Store, Esc×2, Action vs. Model speed, 50% pause, `/status` | `[Official 1P]` | Help Center & Learn docs |
| Privacy & 30-day exception | No raw video/audio retention or training; flagged text logs may be kept 30 days | `[Official 1P]` | Help Center & System Card |
| Speedup & safety evals | OSWorld 2.1 ~11min→~2min, 17×/26×, Table 15 dual-tier, 6 rounds/4,598 attacks, 18 testers/400h/31 findings, 0.60% regression | `[Official Self-Test]` | GPT-6.1 Terra System Card |
| Windows build requirement | Win 10 build 19041+ / Win 11 | `[Third-Party Report]` | Not separately listed in Help Center |
| Overage hourly estimate | ~$120/h (Default), ~$1,200/h (Fastest) at $0.04/credit | `[Third-Party Report]` | Estimate; varies with actual credit pricing |
| Livestream misfire | xQc livestream triggered by TTS | `[Third-Party Report]` | Public livestream incident |
| Included hourly rates | Default ~$4.62/h ($5.77/h monthly Business Premium), Fastest ~$42.74/h | `[Derived]` | Based on ~4.33 weeks/month |
| Public gaps | Prompt-injection quantitative eval, full Claude Duet / flyhigh / Freefall specs, individual HIPAA/BAA coverage | `[Unverified]` | Not disclosed in public first-party docs |
