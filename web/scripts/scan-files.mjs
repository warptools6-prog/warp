import fs from 'fs'
import path from 'path'

const searchDirs = [
  'C:\\Users\\mrwhite\\Downloads',
  'C:\\Users\\mrwhite\\Documents',
  'C:\\Users\\mrwhite\\Desktop',
]

const results = []

function scanDir(dir, depth = 0) {
  if (depth > 6) return
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true })
    for (const entry of entries) {
      if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === '.next') continue
      const fullPath = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        scanDir(fullPath, depth + 1)
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase()
        if (['.json', '.sql', '.sqlite', '.db', '.txt', '.csv', '.jsonl'].includes(ext)) {
          try {
            const stat = fs.statSync(fullPath)
            if (stat.size > 100000) { // > 100KB
              results.push({ path: fullPath, size: stat.size, mtime: stat.mtime })
            }
          } catch {}
        }
      }
    }
  } catch {}
}

for (const d of searchDirs) {
  scanDir(d)
}

results.sort((a, b) => b.size - a.size)

console.log(`Encontrados ${results.length} arquivos grandes:`)
for (const r of results.slice(0, 40)) {
  console.log(`${(r.size / 1024 / 1024).toFixed(2)} MB | ${r.mtime.toISOString().slice(0, 10)} | ${r.path}`)
}
