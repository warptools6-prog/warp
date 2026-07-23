import fs from 'fs'
import path from 'path'

const files = [
  'c:/Users/mrwhite/Downloads/Deploy/Acervoaki_extracted/Acervoaki/web/scripts/extracted-history.md',
  'c:/Users/mrwhite/Downloads/Deploy/Acervoaki_extracted/Acervoaki/web/scripts/extracted-history-clean.md',
  'c:/Users/mrwhite/Downloads/Deploy/Acervoaki_extracted/Acervoaki/web/scripts/backups/supabase-current-2026-06-13T01-07-34-927Z.json',
  'c:/Users/mrwhite/Downloads/Deploy/Acervoaki_extracted/Acervoaki/web/scripts/backups/restorable-broken-links-products.json',
]

const productMap = new Map()
const categoryMap = new Map()

// Helper to add product
function addProduct(p) {
  if (!p) return
  const name = (p.name || p.title || '').trim()
  if (!name || name.length < 2) return
  const key = (p.id || name).toLowerCase()
  if (!productMap.has(key)) {
    productMap.set(key, {
      id: p.id || `prod-${productMap.size + 1}`,
      name: name,
      description: p.description || p.desc || null,
      type: p.type || 'infoproduto',
      category_id: p.category_id || p.categoryId || 'geral',
      banner_url: p.banner_url || p.banner || p.image || null,
      file_url: p.file_url || p.fileUrl || p.url || p.link || null,
      created_at: p.created_at || new Date().toISOString(),
    })
  }
}

// 1. Process structured JSON files
for (const file of files) {
  if (!fs.existsSync(file)) continue
  try {
    const raw = fs.readFileSync(file, 'utf-8')
    if (file.endsWith('.json')) {
      const parsed = JSON.parse(raw)
      const cats = parsed.categories || []
      const prods = Array.isArray(parsed) ? parsed : (parsed.products || [])
      for (const c of cats) if (c && c.id) categoryMap.set(c.id, c)
      for (const p of prods) addProduct(p)
    } else {
      // Regex search for JSON objects in text/markdown logs
      const jsonMatches = raw.match(/\{[^{}]*"name"[^{}]*\}/g) || []
      for (const match of jsonMatches) {
        try {
          const obj = JSON.parse(match)
          if (obj.name) addProduct(obj)
        } catch {}
      }
    }
  } catch (e) {
    console.error(`Erro em ${file}:`, e.message)
  }
}

console.log(`Produtos encontrados até agora: ${productMap.size}`)
