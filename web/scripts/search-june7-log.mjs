import { readFileSync } from 'fs'

const files = [
  'C:\\Users\\mrwhite\\.codex\\sessions\\2026\\06\\07\\rollout-2026-06-07T18-25-51-019ea3fa-50e7-7892-9ae4-d969cdf47bf2.jsonl',
  'C:\\Users\\mrwhite\\.codex\\sessions\\2026\\06\\07\\rollout-2026-06-07T18-50-06-019ea410-7288-7d11-8bee-60045d0aa14d.jsonl'
]

const targets = ['cvo', 'cursos', 'supabase', 'processar', 'gerar', 'inserir', 'python', 'products']

for (const file of files) {
  try {
    const content = readFileSync(file, 'utf-8')
    const lines = content.split('\n')
    console.log(`\nSearching ${file.split('\\').pop()} (${lines.length} lines)...`)
    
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
        // Only print lines that look like a write or command or python execution or code write
        const isCodeWriteOrCmd = line.includes('function_call') || line.includes('custom_tool_call') || line.includes('shell_command') || line.includes('python') || line.includes('.py')
        if (isCodeWriteOrCmd) {
          try {
            const entry = JSON.parse(line)
            console.log(`  [Line ${i}] Type: ${entry.type}`)
            if (entry.payload) {
              console.log(`    Role: ${entry.payload.role || 'none'}`)
              console.log(`    Payload type: ${entry.payload.type || 'none'}`)
              if (entry.payload.name) {
                console.log(`    Name: ${entry.payload.name}`)
              }
            }
            console.log(`    Snippet: ${line.slice(0, 300)}...`)
            count++
            if (count > 30) {
              console.log('    Too many matches, truncating file...')
              break
            }
          } catch (e) {
            console.log(`  [Line ${i}] JSON parse error. Snippet: ${line.slice(0, 250)}...`)
          }
        }
      }
    }
  } catch (err) {
    console.error(`Error reading ${file}:`, err.message)
  }
}
