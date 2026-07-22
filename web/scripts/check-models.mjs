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
console.log(`Scanning ${files.length} session logs...`)

for (const f of files) {
  const size = statSync(f).size
  if (size < 10000) continue // skip very small ones
  try {
    const rawContent = readFileSync(f, 'utf-8')
    const firstLines = rawContent.split('\n').slice(0, 50)
    let model = 'unknown'
    for (const line of firstLines) {
      if (!line.trim()) continue
      if (line.includes('turn_context')) {
        const entry = JSON.parse(line)
        if (entry.payload && entry.payload.model) {
          model = entry.payload.model
          break
        }
      }
    }
    // Search if the word "tool_use" or "tool_call" or "CommandLine" or any tool names are in the file
    const hasCommandLine = rawContent.includes('CommandLine')
    const hasWrite = rawContent.includes('write_to_file') || rawContent.includes('write')
    console.log(`File: ${f.split('\\').pop()} (${(size/1024/1024).toFixed(2)} MB) - Model: ${model} - hasCommandLine: ${hasCommandLine} - hasWrite: ${hasWrite}`)
  } catch (e) {
    console.error(`Error scanning ${f}:`, e.message)
  }
}
