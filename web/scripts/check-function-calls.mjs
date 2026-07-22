import { readFileSync, readdirSync, statSync, writeFileSync } from 'fs'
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
console.log(`Scanning ${files.length} files...`)

const functionCalls = new Set()

for (const f of files) {
  const size = statSync(f).size
  if (size < 10000) continue
  
  try {
    const content = readFileSync(f, 'utf-8')
    const lines = content.split('\n')
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i]
      if (!line.trim()) continue
      try {
        const entry = JSON.parse(line)
        if (entry.type === 'response_item' && entry.payload && entry.payload.type === 'function_call') {
          const name = entry.payload.name
          const ns = entry.payload.namespace || 'none'
          functionCalls.add(`${ns}/${name}`)

          const argsStr = entry.payload.arguments || ''
          if (argsStr.toLowerCase().includes('cvo') || argsStr.toLowerCase().includes('curso') || argsStr.toLowerCase().includes('supabase')) {
            console.log(`Matched call in ${f.split('\\').pop()}:${i} -> ${ns}/${name}`)
            // Parse arguments
            let args = {}
            try {
              args = JSON.parse(argsStr)
            } catch (e) {
              args = argsStr
            }

            console.log(`  Args keys:`, Object.keys(args))
            // Check for code/script fields
            const possibleCode = args.code || args.content || args.command || args.text || args.CodeContent || args.ReplacementContent || argsStr
            if (typeof possibleCode === 'string' && possibleCode.length > 100) {
              console.log(`    Extracted code block length: ${possibleCode.length}`)
              const outName = `extracted_fn_${f.split('\\').pop()}_line_${i}.txt`
              writeFileSync(outName, possibleCode)
              console.log(`    Wrote content to ${outName}`)
            }
          }
        }
      } catch (e) {}
    }
  } catch (e) {}
}

console.log('All unique function calls:', Array.from(functionCalls))
