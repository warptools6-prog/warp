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

function main() {
  const jsonlFiles = scanDir(sessionsDir)
  console.log(`Scanning ${jsonlFiles.length} session logs...`)

  const targets = ['cvo', 'cursos', 'supabase', 'python', 'insert']

  for (const filePath of jsonlFiles) {
    try {
      const content = readFileSync(filePath, 'utf-8').toLowerCase()
      let found = false
      for (const target of targets) {
        if (content.includes(target.toLowerCase())) {
          console.log(`Found target "${target}" in: ${filePath}`)
          found = true
          break
        }
      }

      if (found) {
        const rawContent = readFileSync(filePath, 'utf-8')
        const lines = rawContent.split('\n')
        for (let i = 0; i < lines.length; i++) {
          const line = lines[i]
          if (!line.trim()) continue
          try {
            const entry = JSON.parse(line)
            const type = entry.type
            
            // Check if this entry is a tool call or an agent message or has content
            const lineStr = JSON.stringify(entry).toLowerCase()
            let matched = false
            for (const target of targets) {
              if (lineStr.includes(target.toLowerCase())) {
                matched = true
                break
              }
            }

            if (matched) {
              // We found a line. Let's see if it's writing a file or executing a command
              if (entry.tool_calls) {
                for (const tc of entry.tool_calls) {
                  const name = tc.name
                  if (name === 'write_to_file' || name === 'replace_file_content' || name === 'run_command' || name === 'default_api:run_command' || name === 'default_api:write_to_file') {
                    console.log(`  [File ${filePath.split('\\').pop()}:${i}] Tool: ${name}`)
                    if (tc.arguments) {
                      const args = typeof tc.arguments === 'string' ? JSON.parse(tc.arguments) : tc.arguments
                      if (args.TargetFile) {
                        console.log(`    TargetFile: ${args.TargetFile}`)
                      }
                      if (args.CommandLine) {
                        console.log(`    CommandLine: ${args.CommandLine}`)
                      }
                      if (args.CodeContent) {
                        console.log(`    CodeContent length: ${args.CodeContent.length}`)
                        if (args.CodeContent.includes('cvo') || args.CodeContent.includes('CVO') || args.CodeContent.includes('cursos') || args.CodeContent.includes('supabase')) {
                          console.log(`    CodeContent matches! Preview:\n${args.CodeContent.slice(0, 800)}\n---`)
                        }
                      }
                    }
                  }
                }
              }
            }
          } catch (err) {
            // parse error
          }
        }
      }
    } catch (e) {
      console.error(`Error reading ${filePath}:`, e)
    }
  }
}

main()
