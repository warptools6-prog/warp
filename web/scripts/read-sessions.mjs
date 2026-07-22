import { readFileSync, readdirSync } from 'fs'
import { join } from 'path'

const sessionsDir = 'C:\\Users\\mrwhite\\.codex\\sessions\\2026\\06\x5C12'

function main() {
  try {
    const files = readdirSync(sessionsDir).filter(f => f.endsWith('.jsonl'))
    console.log(`Found ${files.length} session files.`)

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
              console.log(`[USER] ${payload.message}`)
            } else if (payload.type === 'agent_message') {
              console.log(`[AGENT] ${payload.message}`)
            }
          } else if (payload && payload.type === 'message' && payload.content) {
            // Check for prompt/response text
            const textContent = payload.content
              .filter(c => c.type === 'input_text' || c.type === 'output_text')
              .map(c => c.text)
              .join('\n')
            if (textContent.trim()) {
              const role = payload.role === 'user' ? 'USER' : 'AGENT'
              console.log(`[${role}] (detailed):\n${textContent.slice(0, 1000)}...\n`)
            }
          }
        } catch (e) {
          // Ignore parse errors for malformed lines
        }
      }
    }
  } catch (error) {
    console.error('Error reading sessions:', error)
  }
}

main()
