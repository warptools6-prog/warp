import fs from 'fs'
import path from 'path'

const searchRoots = [
  'C:\\Users\\mrwhite\\Downloads',
  'C:\\Users\\mrwhite\\Documents',
  'C:\\Users\\mrwhite\\Desktop',
  'C:\\Users\\mrwhite\\.codex',
  'C:\\Users\\mrwhite\\.gemini',
]

const matchedFiles = []

function scanDir(dir, depth = 0) {
  if (depth > 6) return
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true })
    for (const entry of entries) {
      if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === '.next' || entry.name === 'AppData') continue
      const fullPath = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        scanDir(fullPath, depth + 1)
      } else if (entry.isFile()) {
        const nameLower = entry.name.toLowerCase()
        if (
          nameLower.includes('acervo') ||
          nameLower.includes('arsenal') ||
          nameLower.includes('supabase') ||
          nameLower.includes('product') ||
          nameLower.includes('categoria') ||
          nameLower.includes('backup') ||
          nameLower.includes('dump') ||
          nameLower.includes('drive')
        ) {
          try {
            const stat = fs.statSync(fullPath)
            matchedFiles.push({ path: fullPath, size: stat.size, mtime: stat.mtime })
          } catch {}
        }
      }
    }
  } catch {}
}

for (const root of searchRoots) {
  scanDir(root)
}

matchedFiles.sort((a, b) => b.size - a.size)

console.log(`Encontrados ${matchedFiles.length} arquivos correspondentes:`)
for (const f of matchedFiles) {
  console.log(`${(f.size / 1024 / 1024).toFixed(2)} MB | ${f.mtime.toISOString().slice(0, 10)} | ${f.path}`)
}
