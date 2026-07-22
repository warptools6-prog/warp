import { readFileSync, readdirSync, statSync } from 'fs'
import { join } from 'path'

const sessionsDir = 'C:\\Users\\mrwhite\\.codex\\sessions'

function scanDir(dir) {
  let results = []
  const list = readdirSync(dir)
  for (const file of list) {
    const filePath = join(dir, file)
    const stat = statSync(filePath)
    if (stat.isDirectory()) {
      results = results.concat(scanDir(filePath))
    } else if (file.endsWith('.jsonl')) {
      results.push(filePath)
    }
  }
  return results
}

const files = scanDir(sessionsDir)
console.log(`Found ${files.length} session logs.`)

for (const f of files) {
  const content = readFileSync(f, 'utf-8')
  if (content.includes('write_to_file') && (content.includes('.py') || content.includes('.sql') || content.includes('.json') || content.includes('.mjs'))) {
    console.log(`Match in: ${f}`)
    const lines = content.split('\n')
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i]
      if (line.includes('write_to_file') && (line.includes('.py') || line.includes('supabase') || line.includes('insert') || line.includes('cvo') || line.includes('cursos'))) {
        console.log(`  Line ${i} length: ${line.length}`)
        try {
          const entry = JSON.parse(line)
          console.log(`    Parsed successfully! Keys:`, Object.keys(entry))
          // Find the tool call
          const tc = entry.tool_calls || (entry.payload && entry.payload.tool_calls) || []
          console.log(`    Tool calls:`, JSON.stringify(tc).slice(0, 500))
        } catch (e) {
          console.log(`    Could not parse JSON: ${e.message}`)
          console.log(`    Raw snippet: ${line.slice(0, 300)}...`)
        }
      }
    }
  }
}
