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
console.log(`Scanning ${files.length} files...`)

const cwds = new Map()

for (const f of files) {
  try {
    const rawContent = readFileSync(f, 'utf-8')
    const lines = rawContent.split('\n')
    for (const line of lines) {
      if (line.includes('turn_context') || line.includes('session_meta')) {
        const entry = JSON.parse(line)
        if (entry.payload && entry.payload.cwd) {
          const cwd = entry.payload.cwd
          if (!cwds.has(cwd)) {
            cwds.set(cwd, [])
          }
          cwds.get(cwd).push(f.split('\\').pop())
          break
        }
      }
    }
  } catch (e) {}
}

for (const [cwd, logs] of cwds.entries()) {
  console.log(`CWD: ${cwd} - Count of logs: ${logs.length}`)
  console.log(`  Sample logs: ${logs.slice(0, 3).join(', ')}`)
}
