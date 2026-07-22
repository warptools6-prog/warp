import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://keggeexvtlnonxbzdeiu.supabase.co'
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtlZ2dlZXh2dGxub254YnpkZWl1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA2MTIxMTAsImV4cCI6MjA5NjE4ODExMH0.8dRz9sQXsdNlzHTf9l3jTkXrggi1yNIqnTVY9Hmfe50'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

async function testTable(tableName) {
  const { data, error, count } = await supabase
    .from(tableName)
    .select('*', { count: 'exact', head: true })

  if (error) {
    console.log(`Table '${tableName}' error:`, error.message)
  } else {
    console.log(`Table '${tableName}' exists! Row count:`, count)
  }
}

async function main() {
  const tables = [
    'products',
    'categories',
    'products_backup',
    'old_products',
    'cvo',
    'cursos',
    'temp_products',
    'products_old',
    'import_log',
    'deleted_products'
  ]

  for (const table of tables) {
    await testTable(table)
  }
}

main().catch(console.error)
