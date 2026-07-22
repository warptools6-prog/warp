import { readFileSync } from 'fs'

const file = 'C:\\Users\\mrwhite\\.codex\\sessions\\2026\\06\\07\\rollout-2026-06-07T18-25-51-019ea3fa-50e7-7892-9ae4-d969cdf47bf2.jsonl'
const content = readFileSync(file, 'utf-8')
const lines = content.split('\n')

for (const line of lines) {
  if (!line.trim()) continue
  try {
    const entry = JSON.parse(line)
    if (entry.type === 'response_item' && entry.payload && entry.payload.role === 'assistant') {
      const text = entry.payload.content?.[0]?.text || ''
      if (text.length > 500) {
        console.log(`Assistant Message of length ${text.length}:`)
        console.log(text.slice(0, 1500))
        break
      }
    }
  } catch (e) {}
}
