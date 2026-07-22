import { readFileSync } from 'fs'

const file = 'c:\\Users\\mrwhite\\Documents\\PROJETOS-SAAS\\Acervoaki\\web\\scripts\\extracted-history.md'

function main() {
  try {
    const content = readFileSync(file, 'utf-8')
    const lines = content.split('\n')

    console.log('--- CLEAN CHAT LOGS ---')
    let skipMode = false

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i]

      // Filter out long instructions
      if (line.includes('<permissions instructions>') || line.includes('<app-context>') || line.includes('<collaboration_mode>') || line.includes('<skills_instructions>') || line.includes('<plugins_instructions>')) {
        skipMode = true
        continue
      }
      if (line.includes('</permissions instructions>') || line.includes('</app-context>') || line.includes('</collaboration_mode>') || line.includes('</skills_instructions>') || line.includes('</plugins_instructions>')) {
        skipMode = false
        continue
      }

      if (skipMode) continue

      // Filter out raw tool calls, but keep the core dialogue
      if (line.startsWith('**User**:') || line.startsWith('**Agent**:')) {
        console.log(`\n${line}`)
        // Print next lines until another speaker
        let j = i + 1
        while (j < lines.length && !lines[j].startsWith('**User**:') && !lines[j].startsWith('**Agent**:') && !lines[j].includes('## Session:')) {
          const subline = lines[j]
          if (!subline.includes('<permissions instructions>') && !subline.includes('</permissions instructions>') && !subline.includes('<environment_context>') && !subline.includes('</environment_context>')) {
            console.log(subline)
          }
          j++
        }
        i = j - 1
      } else if (line.startsWith('## Session:') || line.startsWith('# Conversation History')) {
        console.log(`\n${line}`)
      }
    }
  } catch (error) {
    console.error('Error:', error)
  }
}

main()
