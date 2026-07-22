import { readFileSync, readdirSync } from 'fs'
import { join } from 'path'

const sessionsDir = 'C:\\Users\\mrwhite\\.codex\\sessions\\2026\\06\\12'

function main() {
  try {
    const files = readdirSync(sessionsDir).filter(f => f.endsWith('.jsonl')).sort()

    for (const file of files) {
      console.log(`\n========================================`)
      console.log(`SESSION: ${file}`)
      console.log(`========================================`)
      const content = readFileSync(join(sessionsDir, file), 'utf-8')
      const lines = content.split('\n')

      for (const line of lines) {
        if (!line.trim()) continue
        try {
          const entry = JSON.parse(line)
          const type = entry.type
          const payload = entry.payload

          if (type === 'event_msg' && payload) {
            if (payload.type === 'user_message') {
              console.log(`\n[USER] -> ${payload.message}`)
            } else if (payload.type === 'agent_message') {
              console.log(`\n[AGENT] -> ${payload.message}`)
            }
          }
        } catch (e) {
          // ignore
        }
      }
    }
  } catch (error) {
    console.error('Error reading sessions:', error)
  }
}

main()
