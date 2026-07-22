import { readFileSync } from 'fs'

const file = 'C:\\Users\\mrwhite\\.codex\\sessions\\2026\\06\\12\\rollout-2026-06-12T15-51-00-019ebd2c-56f2-7613-bf5a-62115f1f77ea.jsonl'
const content = readFileSync(file, 'utf-8')
const lines = content.split('\n')

let count = 0
for (const line of lines) {
  if (!line.trim()) continue
  try {
    const entry = JSON.parse(line)
    if (line.includes('tool') || line.includes('call') || line.includes('write')) {
      console.log(`Type: ${entry.type}`)
      if (entry.payload) {
        console.log(`  Payload keys:`, Object.keys(entry.payload))
        if (entry.payload.type === 'message') {
          console.log(`    Role:`, entry.payload.role)
          if (entry.payload.content) {
            console.log(`    Content types:`, entry.payload.content.map(c => c.type))
            const call = entry.payload.content.find(c => c.type === 'tool_use' || c.type === 'tool_call' || c.type === 'call')
            if (call) {
              console.log(`    Tool Call Found:`, JSON.stringify(call))
            }
          }
        }
      }
      count++
      if (count > 10) break
    }
  } catch (e) {
    // ignore
  }
}
