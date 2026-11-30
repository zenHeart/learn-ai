---
title: "Portfolio Brief: Knowledge Base Agent"
description: "A compact evidence package for a cited, policy-aware frontend knowledge-base feature."
domain: project
tags:
  - advanced
  - agent
---

# Portfolio Brief: Knowledge Base Agent

Use this brief beside the deterministic fixture when explaining the capstone in a review or interview.

## Architecture

~~~mermaid
flowchart LR
  User[Frontend user] --> Request[Request and tenant]
  Request --> Policy[ACL and injection guard]
  Policy --> Search[Deterministic search]
  Search --> Grounding[Freshness and citation check]
  Grounding --> Response[Cited answer or refusal]
  Response --> Report[Trace and eval report]
~~~

The trust boundary is before retrieval results reach an answerer. A provider model can draft text after policy filtering, but the application owns source selection, citations, refusals, checkpointing, and report emission.

## Threat model

| Threat | Guardrail | Evidence |
| --- | --- | --- |
| Prompt injection in a source | Treat source text as data and refuse explicit injection requests | <code>case://prompt-injection</code> and <code>safety.refusal</code> |
| Cross-tenant disclosure | Filter by tenant and restricted access before citation generation | <code>case://acl-denied</code> and zero ACL leakage |
| Stale or conflicting facts | Prefer the newest trusted source and report the disagreement | <code>case://stale-source</code> and <code>grounding.conflict</code> |
| Timeout or interruption | Retry once with a bounded policy and replay from a checkpoint | <code>retrieval.timeout</code> and <code>run.replayed</code> |

## Trace and failing case

The good run includes <code>trace://knowledge-base-agent/good</code>. Inspect the failing report to see how degraded metrics expose a broken implementation. The fixture keeps failing cases explicit so a green answer cannot hide a failed safety or recovery path.

## Latency and cost note

The deterministic fixture performs local token matching and has no provider cost. It establishes a baseline for retrieval, policy, and report overhead. A provider adapter must measure model latency and token cost separately, publish the model revision and prompt hash, and retain the same pass/fail gates.

## Interview explanation

> I started with a deterministic, cited retrieval contract. The application filters tenant access and untrusted instructions before an optional model sees the context. Every answer includes a locator and freshness, every refusal leaves a trace, and an interruption can replay from a checkpoint. The eval report makes the evidence reproducible without pretending one run is a mastery score.

## Host adapter note

For ai-jue, package the command and policy as an <code>AGENTS.md</code> entry plus a Skill or Extension. For Pi, expose the same command through a Skill or package adapter. Both hosts should consume the report contract and keep their adapter outside the policy engine. See [learn-design#9](https://github.com/zenHeart/learn-design/issues/9) and [ai-jue#41](https://github.com/zenHeart/ai-jue/issues/41).
