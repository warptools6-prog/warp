import { readFileSync } from 'fs'

const file = 'C:\\Users\\mrwhite\\.codex\\sessions\\2026\\06\\12\\rollout-2026-06-12T15-51-00-019ebd2c-56f2-7613-bf5a-62115f1f77ea.jsonl'
const content = readFileSync(file, 'utf-8')
const lines = content.split('\n')

const types = new Set()
for (const line of lines) {
  if (!line.trim()) continue
  try {
    const entry = JSON.parse(line)
    types.add(entry.type)
  } catch (e) {}
}

console.log('Unique types:', Array.from(types))
