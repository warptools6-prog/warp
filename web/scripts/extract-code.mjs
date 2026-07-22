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

const targets = ['cvo', 'cursos', 'supabase', 'processar', 'gerar', 'inserir']

for (const f of files) {
  const size = statSync(f).size
  if (size < 100000) continue // Skip small files to make it fast

  try {
    const rawContent = readFileSync(f, 'utf-8')
    if (!rawContent.includes('gpt-5.4') && !rawContent.includes('gpt-5.5')) {
      continue
    }

    console.log(`Checking large assistant log: ${f.split('\\').pop()}`)
    const lines = rawContent.split('\n')
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i]
      if (!line.trim()) continue
      try {
        const entry = JSON.parse(line)
        if (entry.type === 'response_item' && entry.payload && entry.payload.content) {
          for (const item of entry.payload.content) {
            if (item.type === 'input_text' || item.type === 'output_text') {
              const text = item.text || ''
              
              // Look for python script blocks or SQL inserts or JSON dumps
              if (text.includes('def ') || text.includes('import ') || text.includes('const ') || text.includes('INSERT INTO')) {
                let foundKeyword = false
                for (const t of targets) {
                  if (text.toLowerCase().includes(t)) {
                    foundKeyword = true
                    break
                  }
                }
                
                if (foundKeyword) {
                  // Extract code blocks
                  const codeBlockRegex = /```(python|js|javascript|sql|json)?\s*([\s\S]*?)```/g
                  let match
                  while ((match = codeBlockRegex.exec(text)) !== null) {
                    const lang = match[1] || 'txt'
                    const code = match[2]
                    if (code.toLowerCase().includes('cvo') || code.toLowerCase().includes('curso') || code.toLowerCase().includes('supabase')) {
                      console.log(`  Found code block (${lang}) in line ${i} of size ${code.length}`)
                      const outName = `extracted_code_${f.split('\\').pop()}_line_${i}_${lang}.${lang === 'javascript' ? 'js' : lang}`
                      writeFileSync(outName, code)
                      console.log(`    Wrote code block to ${outName}`)
                    }
                  }
                }
              }
            }
          }
        }
      } catch (e) {
        // parse error
      }
    }
  } catch (e) {
    console.error(`Error reading ${f}:`, e.message)
  }
}
