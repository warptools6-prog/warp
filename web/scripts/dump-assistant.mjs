import { readFileSync } from 'fs'

const file = 'C:\\Users\\mrwhite\\.codex\\sessions\\2026\\06\\12\\rollout-2026-06-12T15-51-00-019ebd2c-56f2-7613-bf5a-62115f1f77ea.jsonl'
const content = readFileSync(file, 'utf-8')
const lines = content.split('\n')

let count = 0
for (const line of lines) {
  if (!line.trim()) continue
  try {
    const entry = JSON.parse(line)
    if (entry.type === 'response_item' && entry.payload && entry.payload.role === 'assistant') {
      console.log(`Assistant Entry ${count}:`)
      console.log(JSON.stringify(entry.payload.content, null, 2))
      count++
      if (count > 5) break
    }
  } catch (e) {}
}
