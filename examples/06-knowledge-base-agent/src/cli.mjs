import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { buildReport } from './agent.mjs'

const args = new Map()
for (let index = 2; index < process.argv.length; index += 1) {
  if (process.argv[index].startsWith('--')) args.set(process.argv[index], process.argv[index + 1] || true)
}
const scenario = args.get('--scenario') || 'good'
const output = args.get('--out') || 'reports/' + scenario + '.json'
const { report, cases } = buildReport({ mode: scenario === 'failing' ? 'failing' : 'good' })
const outputPath = resolve(process.cwd(), output)
mkdirSync(dirname(outputPath), { recursive: true })
writeFileSync(outputPath, JSON.stringify(report, null, 2) + '\n')
console.log(JSON.stringify({
  answer: cases.refund.answer,
  citations: cases.refund.citations,
  safety_refusal: cases.injection.status,
  acl_refusal: cases.acl.status,
  replay_pass: cases.replay.replayPass,
  report: outputPath,
}, null, 2))
