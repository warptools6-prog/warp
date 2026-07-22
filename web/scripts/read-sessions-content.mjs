import { readFileSync } from 'fs'
import { join } from 'path'

const file = 'C:\\Users\\mrwhite\\.codex\\sessions\\2026\\06\\12\\rollout-2026-06-12T16-07-33-019ebd3b-7fe9-73d0-8bc6-1d10a1b5a49b.jsonl'

function main() {
  try {
    const content = readFileSync(file, 'utf-8')
    const lines = content.split('\n')

    for (const line of lines) {
      if (!line.trim()) continue
      try {
        const entry = JSON.parse(line)
        const type = entry.type
        const payload = entry.payload

        if (type === 'event_msg' && payload) {
          if (payload.type === 'user_message') {
            console.log(`\n=== USER ===\n${payload.message}`)
          } else if (payload.type === 'agent_message') {
            console.log(`\n=== AGENT ===\n${payload.message}`)
          }
        } else if (payload && payload.type === 'message' && payload.content) {
          const textContent = payload.content
            .filter(c => c.type === 'input_text' || c.type === 'output_text')
            .map(c => c.text)
            .join('\n')
          if (textContent.trim()) {
            const role = payload.role === 'user' ? 'USER' : 'AGENT'
            console.log(`\n=== ${role} (detailed) ===\n${textContent}\n`)
          }
        }
      } catch (e) {
        // ignore
      }
    }
  } catch (error) {
    console.error('Error reading session:', error)
  }
}

main()
