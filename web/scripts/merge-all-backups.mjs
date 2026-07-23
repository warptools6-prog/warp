import fs from 'fs'
import path from 'path'

const files = [
  'c:/Users/mrwhite/Downloads/Deploy/Acervoaki_extracted/Acervoaki/web/scripts/backups/supabase-current-2026-06-13T01-07-34-927Z.json',
  'c:/Users/mrwhite/Downloads/Deploy/Acervoaki_extracted/Acervoaki/web/scripts/backups/restorable-broken-links-products.json',
  'c:/Users/mrwhite/Downloads/Deploy/Acervoaki_extracted/Acervoaki/web/scripts/broken-links.json',
  'c:/Users/mrwhite/Downloads/Deploy/Acervoaki_extracted/Acervoaki/web/scripts/broken-ids.json',
]

const allProducts = new Map()
const allCategories = new Map()

for (const file of files) {
  if (!fs.existsSync(file)) continue
  try {
    const content = JSON.parse(fs.readFileSync(file, 'utf-8'))
    const cats = content.categories || []
    const prods = Array.isArray(content) ? content : (content.products || [])

    for (const c of cats) {
      if (c && c.id) allCategories.set(c.id, c)
    }
    for (const p of prods) {
      if (p && (p.id || p.name)) {
        const key = p.id || p.name
        if (!allProducts.has(key)) {
          allProducts.set(key, {
            id: p.id || `gen-${allProducts.size + 1}`,
            name: p.name || 'Sem nome',
            description: p.description || null,
            type: p.type || 'infoproduto',
            category_id: p.category_id || p.categoryId || 'geral',
            banner_url: p.banner_url || p.banner || null,
            file_url: p.file_url || p.fileUrl || null,
            created_at: p.created_at || new Date().toISOString(),
          })
        }
      }
    }
    console.log(`${path.basename(file)}: ${cats.length} cats, ${prods.length} prods`)
  } catch (err) {
    console.error(`Erro ao ler ${file}:`, err.message)
  }
}

console.log(`\nTOTAL UNIFICADO DE PRODUTOS: ${allProducts.size}`)
console.log(`TOTAL UNIFICADO DE CATEGORIAS: ${allCategories.size}`)
