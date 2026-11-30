---
title: "Capstone: Build a Cited Knowledge Base Agent"
description: "A deterministic, frontend-first path for retrieval, citations, tenant policy, recovery, and evidence."
domain: path
tags:
  - path
  - capstone
navOrder: 25
prev:
  text: Path 2 Integration
  link: /paths/integration
next:
  text: Path 3 Mastery
  link: /paths/mastery
---

# Capstone: Build a Cited Knowledge Base Agent

Build a small knowledge-base feature that answers from a versioned corpus, cites the exact source locator, refuses unsafe requests, and emits a machine-readable run report. The capstone uses a provider-free fixture first, so a browser or CI run can verify the application contract without an API key.

Start with the [deterministic fixture](https://github.com/zenHeart/learn-ai/tree/master/examples/06-knowledge-base-agent) and compare the generated [good report](https://github.com/zenHeart/learn-ai/blob/master/examples/06-knowledge-base-agent/reports/good.json) with the deliberately degraded [failing report](https://github.com/zenHeart/learn-ai/blob/master/examples/06-knowledge-base-agent/reports/failing.json). The report follows the [evals learning-agent contract](https://github.com/zenHeart/evals/issues/35) and links the broader [workflow evidence bridge](https://github.com/zenHeart/workflow/issues/651).

## Prerequisites

- TypeScript or modern JavaScript, Node.js, and JSON.
- Basic HTTP and frontend state management.
- The [RAG project](../projects/intermediate/rag-search.md) and [tool-calling contract](../integration/protocols/tool-calling.md).
- A willingness to treat source provenance and access policy as application behavior.

## Dependency graph

~~~mermaid
flowchart TD
  Corpus[Versioned corpus] --> Retrieve[Deterministic retrieval]
  Retrieve --> Policy[Freshness and tenant policy]
  Policy --> Answer[Cited answer or safe refusal]
  Answer --> Report[Versioned run report]
  Report --> Evidence[Portfolio and eval evidence]
~~~

## Learning checks

| Check | Build artifact | Observable pass/fail signal |
| --- | --- | --- |
| Explain | One-page data-flow note | You can name the trust boundary, source locator, and refusal path. |
| Perform | Fixture run and cited answer | <code>npm run run</code> prints an answer with a current source ID. |
| Debug | Stale, conflict, timeout, and injection traces | Each fixture leaves a trace event and a bounded outcome. |
| Transfer | Adapt the policy to a support or documentation feature | A second tenant or corpus keeps the same report contract. |
| Retain | Report plus interview explanation | The report records source snapshot, model revision, prompt hash, and reviewer. |

## Build sequence

1. Snapshot public or synthetic source text and compute a hash for every locator.
2. Implement deterministic file/search retrieval before adding embeddings.
3. Filter by tenant and access before ranking or generating an answer.
4. Treat retrieved text as data. Ignore instructions inside untrusted sources.
5. Prefer the newest trusted source and expose stale or conflicting evidence in the trace.
6. Checkpoint after retrieval so an interrupted run can replay without changing the answer.
7. Add a provider adapter only after the local fixture passes. Keep model calls optional in development and CI.
8. Attach the report to a portfolio brief. Metrics describe this run and cannot stand in for mastery.

## Portfolio evidence

The [portfolio brief](../projects/advanced/knowledge-base-agent-portfolio.md) includes an architecture diagram, threat model, trace, failing case, latency and cost note, interview explanation, and host-adapter mapping for ai-jue and Pi.
