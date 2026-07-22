import { readFileSync } from 'fs'

const file = 'C:\\Users\\mrwhite\\.codex\\sessions\\2026\\06\\07\\rollout-2026-06-07T18-25-51-019ea3fa-50e7-7892-9ae4-d969cdf47bf2.jsonl'
const content = readFileSync(file, 'utf-8')
const lines = content.split('\n')

const contentTypes = new Set()
for (const line of lines) {
  if (!line.trim()) continue
  try {
    const entry = JSON.parse(line)
    if (entry.type === 'response_item' && entry.payload && entry.payload.content) {
      for (const item of entry.payload.content) {
        contentTypes.add(item.type)
      }
    }
  } catch (e) {}
}

console.log('Unique content types:', Array.from(contentTypes))
