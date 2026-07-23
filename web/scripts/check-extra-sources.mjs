import fs from 'fs'

const filesToCheck = [
  'C:/Users/mrwhite/Documents/Zenex-Vinci/dados/zenex/products.json',
  'C:/Users/mrwhite/Downloads/Nova pasta (2)/Novo/src/app/FullArsenalSection.tsx',
  'c:/Users/mrwhite/Downloads/Deploy/Acervoaki_extracted/Acervoaki/web/scripts/backups/restorable-broken-links-products.json',
  'c:/Users/mrwhite/Downloads/Deploy/Acervoaki_extracted/Acervoaki/web/scripts/backups/supabase-current-2026-06-13T01-07-34-927Z.json',
]

for (const f of filesToCheck) {
  if (!fs.existsSync(f)) {
    console.log(`Nao existe: ${f}`)
    continue
  }
  const stat = fs.statSync(f)
  console.log(`\n--- ${f} (${(stat.size / 1024).toFixed(1)} KB) ---`)
  const content = fs.readFileSync(f, 'utf-8')
  if (f.endsWith('.json')) {
    try {
      const parsed = JSON.parse(content)
      const count = Array.isArray(parsed) ? parsed.length : (parsed.products?.length || 0)
      console.log(`Count: ${count}`)
      const sample = Array.isArray(parsed) ? parsed[0] : (parsed.products ? parsed.products[0] : parsed)
      console.log('Sample:', JSON.stringify(sample).slice(0, 200))
    } catch (e) {
      console.log('Error parsing json:', e.message)
    }
  } else {
    console.log('Sample content:', content.slice(0, 300))
  }
}
