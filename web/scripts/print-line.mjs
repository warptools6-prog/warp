import { readFileSync } from 'fs'

const file = 'C:\\Users\\mrwhite\\.codex\\sessions\\2026\\06\\07\\rollout-2026-06-07T18-25-51-019ea3fa-50e7-7892-9ae4-d969cdf47bf2.jsonl'
const content = readFileSync(file, 'utf-8')
const lines = content.split('\n')

console.log('Line 62 content:')
console.log(JSON.stringify(JSON.parse(lines[62]), null, 2))
