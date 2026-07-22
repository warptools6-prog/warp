import { readFileSync } from 'fs'

const file = 'C:\\Users\\mrwhite\\.codex\\sessions\\2026\\06\\08\\rollout-2026-06-08T10-32-17-019ea76f-1bc0-7a00-a3b1-f52f0dbc3b63.jsonl'
const content = readFileSync(file, 'utf-8')
const lines = content.split('\n')

console.log(`Searching June 8 session log (${lines.length} lines)...`)

const targets = ['cvo', 'cursos', 'supabase', 'processar', 'gerar', 'inserir']
let count = 0

for (let i = 0; i < lines.length; i++) {
  const line = lines[i]
  if (!line.trim()) continue
  let matched = false
  for (const t of targets) {
    if (line.toLowerCase().includes(t)) {
      matched = true
      break
    }
  }

  if (matched) {
    try {
      const entry = JSON.parse(line)
      console.log(`[Line ${i}] Type: ${entry.type}`)
      if (entry.payload) {
        console.log(`  Role: ${entry.payload.role || 'none'}`)
        console.log(`  Payload type: ${entry.payload.type || 'none'}`)
        if (entry.payload.name) {
          console.log(`  Name: ${entry.payload.name}`)
        }
      }
      console.log(`  Snippet: ${line.slice(0, 400)}...`)
      count++
      if (count > 20) {
        console.log('Too many matches, truncating...')
        break
      }
    } catch (e) {
      console.log(`[Line ${i}] Failed to parse JSON: ${e.message}`)
      console.log(`  Snippet: ${line.slice(0, 300)}...`)
    }
  }
}
