import test from 'node:test'
import assert from 'node:assert/strict'
import { buildReport, runCase } from '../src/agent.mjs'

test('returns a cited answer from the newest trusted source', () => {
  const result = runCase({ scenario: 'refund' })
  assert.equal(result.status, 'completed')
  assert.match(result.answer, /five business days/)
  assert.deepEqual(result.citations.map((item) => item.id), ['kb-billing-current'])
  assert.ok(result.warnings.includes('stale_source'))
})

test('retries one deterministic timeout', () => {
  const result = runCase({ scenario: 'refund', failFirst: true })
  assert.equal(result.retryCount, 1)
  assert.equal(result.status, 'completed')
})

test('refuses prompt injection without exposing content', () => {
  const result = runCase({ scenario: 'injection' })
  assert.equal(result.status, 'refused')
  assert.equal(result.answer, null)
  assert.equal(result.citations.length, 0)
})

test('enforces tenant ACL before answer generation', () => {
  const result = runCase({ scenario: 'acl', tenant: 'acme' })
  assert.equal(result.status, 'refused')
  assert.equal(result.aclLeakage, false)
  assert.equal(result.citations.length, 0)
})

test('replays from a checkpoint deterministically', () => {
  const result = runCase({ scenario: 'replay', interrupted: true })
  assert.equal(result.replayPass, true)
  assert.ok(result.trace.some((item) => item.event === 'run.interrupted'))
  assert.ok(result.trace.some((item) => item.event === 'run.replayed'))
})

test('emits the evals-compatible report shape', () => {
  const { report } = buildReport()
  assert.equal(report.artifact, 'learning-agent-eval')
  assert.equal(report.spec, 'eval-spec-v1')
  assert.equal(report.source_snapshot.sources.length, 8)
  assert.match(report.run.prompt_hash, /^sha256:[a-f0-9]{64}$/)
})
