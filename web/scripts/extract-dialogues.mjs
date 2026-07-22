import { readFileSync, readdirSync, writeFileSync } from 'fs'
import { join } from 'path'

const sessionsDir = 'C:\\Users\\mrwhite\\.codex\\sessions\\2026\\06\\12'
const outputFile = 'C:\\Users\\mrwhite\\Documents\\PROJETOS-SAAS\\Acervoaki\\web\\scripts\\extracted-history-clean.md'

function main() {
  try {
    const files = readdirSync(sessionsDir).filter(f => f.endsWith('.jsonl')).sort()
    let markdown = '# Clean Conversation History with Codex\n\n'

    for (const file of files) {
      markdown += `## Session: ${file}\n\n`
      const content = readFileSync(join(sessionsDir, file), 'utf-8')
      const lines = content.split('\n')

      let count = 0
      for (const line of lines) {
        if (!line.trim()) continue
        try {
          const entry = JSON.parse(line)
          const type = entry.type
          const payload = entry.payload

          if (type === 'event_msg' && payload) {
            if (payload.type === 'user_message') {
              markdown += `**User**: ${payload.message}\n\n`
              count++
            } else if (payload.type === 'agent_message') {
              markdown += `**Agent**: ${payload.message}\n\n`
              count++
            }
          }
        } catch (e) {
          // ignore
        }
      }
      markdown += `*(Extracted ${count} dialogue entries)*\n\n---\n\n`
    }

    writeFileSync(outputFile, markdown, 'utf-8')
    console.log(`Saved clean history to ${outputFile}`)
  } catch (error) {
    console.error('Error:', error)
  }
}

main()
