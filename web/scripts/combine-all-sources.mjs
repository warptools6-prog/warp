import fs from 'fs'
import path from 'path'

const allProductsMap = new Map()
const categoriesMap = new Map()

// Helper to normalize and add category
function getOrAddCategory(catId, catName, catIcon = '📦', catType = 'geral') {
  const id = (catId || 'outros').toLowerCase().replace(/\s+/g, '-')
  if (!categoriesMap.has(id)) {
    categoriesMap.set(id, {
      id,
      name: catName || catId || 'Outros',
      icon: catIcon,
      type: catType,
    })
  }
  return id
}

// 1. Load categories and products from main Supabase Backup (6,163 items)
const mainBackupFile = 'c:/Users/mrwhite/Downloads/Deploy/Acervoaki_extracted/Acervoaki/web/scripts/backups/supabase-current-2026-06-13T01-07-34-927Z.json'
if (fs.existsSync(mainBackupFile)) {
  const data = JSON.parse(fs.readFileSync(mainBackupFile, 'utf-8'))
  for (const c of data.categories || []) {
    categoriesMap.set(c.id, c)
  }
  for (const p of data.products || []) {
    if (p.name) {
      allProductsMap.set(p.id || p.name, {
        id: p.id || `prod-${allProductsMap.size + 1}`,
        name: p.name,
        description: p.description || null,
        type: p.type || 'infoproduto',
        category_id: p.category_id || 'geral',
        banner_url: p.banner_url || null,
        file_url: p.file_url || null,
        created_at: p.created_at || new Date().toISOString(),
      })
    }
  }
}
console.log(`Pós Supabase main backup: ${allProductsMap.size} produtos, ${categoriesMap.size} categorias`)

// 2. Load products from restorable broken links (2,428 items)
const restorableBackupFile = 'c:/Users/mrwhite/Downloads/Deploy/Acervoaki_extracted/Acervoaki/web/scripts/backups/restorable-broken-links-products.json'
if (fs.existsSync(restorableBackupFile)) {
  const raw = JSON.parse(fs.readFileSync(restorableBackupFile, 'utf-8'))
  const prods = Array.isArray(raw) ? raw : (raw.products || [])
  for (const p of prods) {
    if (p.name && !allProductsMap.has(p.id) && !allProductsMap.has(p.name)) {
      allProductsMap.set(p.id || p.name, {
        id: p.id || `restored-${allProductsMap.size + 1}`,
        name: p.name,
        description: p.description || null,
        type: p.type || 'infoproduto',
        category_id: p.category_id || 'geral',
        banner_url: p.banner_url || null,
        file_url: p.file_url || null,
        created_at: p.created_at || new Date().toISOString(),
      })
    }
  }
}
console.log(`Pós Restorable broken links: ${allProductsMap.size} produtos`)

// 3. Load items from MotionAki assets_data.js and drive_assets_data.js
const motionFiles = [
  'C:/Users/mrwhite/Documents/PROJETOS-SAAS/MotionAki/assets_data.js',
  'C:/Users/mrwhite/Documents/PROJETOS-SAAS/MotionAki/drive_assets_data.js',
]

for (const mf of motionFiles) {
  if (!fs.existsSync(mf)) continue
  const content = fs.readFileSync(mf, 'utf-8')
  
  // Extract JSON objects using regex evaluation or string parsing
  const matches = content.match(/\{[^{}]*"name"[^{}]*\}/g) || []
  let addedCount = 0
  
  for (const rawObj of matches) {
    try {
      // Fix unquoted keys if necessary or parse JSON
      const cleanJson = rawObj.replace(/([{,]\s*)([a-zA-Z0-9_]+)\s*:/g, '$1"$2":')
      const obj = JSON.parse(cleanJson)
      if (obj.name || obj.title) {
        const title = (obj.title || obj.name).trim()
        const key = `motion-${title.toLowerCase()}`
        if (!allProductsMap.has(key)) {
          const type = (obj.format || '').toLowerCase().includes('psd') ? 'template'
                     : (obj.format || '').toLowerCase().includes('mp4') ? 'curso'
                     : (obj.format || '').toLowerCase().includes('pdf') ? 'pdf'
                     : 'ferramenta'
          const catId = getOrAddCategory('motion-design', 'Motion & Design', '🎨', 'utilitarios')
          
          allProductsMap.set(key, {
            id: `motion-${allProductsMap.size + 1}`,
            name: title,
            description: `${obj.name || ''} ${obj.size ? `(${obj.size})` : ''}`.trim() || 'Item do acervo de Motion & Design.',
            type,
            category_id: catId,
            banner_url: obj.previewUrl || obj.thumbnail || null,
            file_url: obj.downloadUrl || obj.url || null,
            created_at: new Date().toISOString(),
          })
          addedCount++
        }
      }
    } catch {}
  }
  console.log(`${path.basename(mf)}: adicionados ${addedCount} novos itens de Motion & Design.`)
}

console.log(`\n========================================`)
console.log(`TOTAL GERAL UNIFICADO: ${allProductsMap.size} PRODUTOS`)
console.log(`TOTAL GERAL DE CATEGORIAS: ${categoriesMap.size} CATEGORIAS`)
console.log(`========================================\n`)

// Save unified dataset to JSON file
const outputData = {
  categories: Array.from(categoriesMap.values()),
  products: Array.from(allProductsMap.values()),
}

const outputPath = 'c:/Users/mrwhite/Downloads/Deploy/Acervoaki_extracted/Acervoaki/web/scripts/backups/unified-full-acervo.json'
fs.writeFileSync(outputPath, JSON.stringify(outputData, null, 2))
console.log(`Salvo dataset completo em: ${outputPath} (${(fs.statSync(outputPath).size / 1024 / 1024).toFixed(2)} MB)`)
