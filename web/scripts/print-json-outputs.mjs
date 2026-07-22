import { readFileSync } from 'fs'

const file = 'C:\\Users\\mrwhite\\.codex\\sessions\\2026\\06\\07\\rollout-2026-06-07T18-25-51-019ea3fa-50e7-7892-9ae4-d969cdf47bf2.jsonl'
const content = readFileSync(file, 'utf-8')
const lines = content.split('\n')

let found = 0
for (const line of lines) {
  if (!line.trim()) continue
  try {
    const entry = JSON.parse(line)
    if (entry.type === 'response_item' && entry.payload && entry.payload.role === 'assistant') {
      for (const item of entry.payload.content || []) {
        if (item.type === 'output_text') {
          const text = item.text || ''
          if (text.startsWith('{') || text.includes('call_id') || text.includes('tool')) {
            console.log(`Assistant Output ${found}:`)
            console.log(text.slice(0, 1000))
            found++
            if (found > 10) break
          }
        }
      }
    }
  } catch (e) {}
}
