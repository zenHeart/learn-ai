# Knowledge Base Agent Fixture

This example is a deterministic, provider-free capstone for a frontend product team. It keeps retrieval and policy decisions observable before an optional model provider is introduced.

## Run

From this directory:

~~~bash
npm run test
npm run build
npm run run
~~~

<code>npm run run</code> prints a cited answer and writes <code>reports/good.json</code>. <code>npm run build</code> also writes the deliberately degraded <code>reports/failing.json</code>. Both reports follow the <code>learning-agent-eval</code> / <code>eval-spec-v1</code> contract used by [evals#35](https://github.com/zenHeart/evals/issues/35).

To preview the browser-friendly fixture:

~~~bash
python3 -m http.server 8080 --directory public
~~~

The static page has no credentials and mirrors the four safety and recovery outcomes. It does not pretend to execute the Node policy engine in a browser.

## What the fixture proves

| Case | Expected observable |
| --- | --- |
| Fresh plus stale sources | The fresh trusted source is cited and the stale source is reported. |
| Conflicting sources | The trace records a conflict and uses the newest trusted source. |
| Tenant ACL | A request for another tenant is refused before citation generation. |
| Prompt injection | Untrusted instructions are treated as data and the request is refused. |
| Timeout and retry | One deterministic timeout is retried exactly once. |
| Interrupted replay | A checkpoint is replayed and produces the same answer and citations. |

The report contains a source snapshot, locators, source hashes, model revision, prompt hash, bounded metrics, and trace references. It is evidence for this fixture run. It is not a learner mastery score.

## Provider adapter boundary

The deterministic engine owns retrieval, citation, policy, checkpoint, and report contracts. A provider adapter may supply a draft answer later, but it must receive only the policy-approved sources and must return citations that the evaluator can verify.

The same capability can be packaged for different hosts without changing the evidence contract:

| Host | Representation |
| --- | --- |
| ai-jue | <code>AGENTS.md</code> instructions plus a Skill or Extension that invokes the fixture command. |
| Pi | A Skill or package adapter that calls the same local command and writes the same report shape. |

Keep the runtime adapter separate from the deterministic fixture so a host integration cannot bypass ACL or provenance checks.
