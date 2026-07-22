import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://keggeexvtlnonxbzdeiu.supabase.co'
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtlZ2dlZXh2dGxub254YnpkZWl1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA2MTIxMTAsImV4cCI6MjA5NjE4ODExMH0.8dRz9sQXsdNlzHTf9l3jTkXrggi1yNIqnTVY9Hmfe50'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

async function main() {
  // 1. Get Categories
  const { data: categories } = await supabase.from('categories').select('*')
  console.log(`Loaded ${categories?.length || 0} categories.`)

  const categoryMap = {}
  if (categories) {
    categories.forEach(c => {
      categoryMap[c.id] = c
    })
  }

  // 2. Fetch all products with paging
  const allProducts = []
  let from = 0
  const PAGE_SIZE = 1000

  while (true) {
    const { data, error } = await supabase
      .from('products')
      .select('id, type, category_id')
      .range(from, from + PAGE_SIZE - 1)

    if (error) {
      console.error('Error fetching products:', error)
      break
    }
    if (!data || data.length === 0) break
    allProducts.push(...data)
    if (data.length < PAGE_SIZE) break
    from += PAGE_SIZE
  }

  console.log(`\nTotal products in DB: ${allProducts.length}`)

  // Count by type
  const typeCounts = {}
  allProducts.forEach(p => {
    typeCounts[p.type] = (typeCounts[p.type] || 0) + 1
  })
  console.log('\nProducts by Type:')
  console.log(typeCounts)

  // Count by category
  const catCounts = {}
  allProducts.forEach(p => {
    catCounts[p.category_id] = (catCounts[p.category_id] || 0) + 1
  })

  console.log('\nProducts by Category:')
  const sortedCats = Object.entries(catCounts).map(([catId, count]) => {
    const name = categoryMap[catId]?.name || `Unknown (${catId})`
    return { id: catId, name, count }
  }).sort((a, b) => b.count - a.count)

  console.table(sortedCats)
}

main().catch(console.error)
