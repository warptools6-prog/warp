import { readFileSync } from 'fs'

const file = 'C:\\Users\\mrwhite\\.codex\\sessions\\2026\\06\\07\\rollout-2026-06-07T18-25-51-019ea3fa-50e7-7892-9ae4-d969cdf47bf2.jsonl'
const content = readFileSync(file, 'utf-8')
const lines = content.split('\n')

let found = 0
for (const line of lines) {
  if (!line.trim()) continue
  if (line.includes('run_command') || line.includes('write_to_file') || line.includes('python')) {
    try {
      const entry = JSON.parse(line)
      console.log(`Matched entry ${found}: Type: ${entry.type}`)
      if (entry.payload) {
        console.log(`  Payload keys:`, Object.keys(entry.payload))
        if (entry.payload.type) {
          console.log(`  Payload type:`, entry.payload.type)
        }
      }
      // Print first 500 characters of the raw line
      console.log(`  Raw snippet:`, line.slice(0, 500))
      console.log('---')
      found++
      if (found > 10) break
    } catch (e) {
      console.log(`  JSON Parse Error on matched line. Raw:`, line.slice(0, 300))
    }
  }
}
