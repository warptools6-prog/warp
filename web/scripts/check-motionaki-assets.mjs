import fs from 'fs'

const files = [
  'C:/Users/mrwhite/Documents/PROJETOS-SAAS/MotionAki/assets_data.js',
  'C:/Users/mrwhite/Documents/PROJETOS-SAAS/MotionAki/drive_assets_data.js',
]

for (const f of files) {
  if (!fs.existsSync(f)) continue
  const content = fs.readFileSync(f, 'utf-8')
  console.log(`\n--- ${f} (${(content.length / 1024 / 1024).toFixed(2)} MB) ---`)
  // Check array matches
  const matches = content.match(/\{[^{}]*"name"[^{}]*\}/g) || content.match(/\{[^{}]*"title"[^{}]*\}/g) || []
  console.log(`Itens detectados: ${matches.length}`)
  if (matches.length > 0) {
    console.log('Sample item:', matches[0].slice(0, 200))
  }
}
