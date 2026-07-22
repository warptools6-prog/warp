import { readFileSync } from 'fs'

const file = 'C:\\Users\\mrwhite\\.codex\\sessions\\2026\\06\\07\\rollout-2026-06-07T18-25-51-019ea3fa-50e7-7892-9ae4-d969cdf47bf2.jsonl'
const content = readFileSync(file, 'utf-8')
const lines = content.split('\n')

let found = 0
for (let i = 0; i < lines.length; i++) {
  const line = lines[i]
  if (line.includes('write')) {
    console.log(`Line ${i}: length ${line.length}`)
    // find index of "write"
    let idx = 0
    while (true) {
      idx = line.indexOf('write', idx)
      if (idx === -1) break
      console.log(`  Occur at char ${idx}: "${line.slice(Math.max(0, idx - 50), Math.min(line.length, idx + 100))}"`)
      idx += 5
    }
    found++
    if (found > 10) break
  }
}
