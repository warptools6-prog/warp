/**
 * delete-broken.mjs
 * Deleta do Supabase todos os produtos com links quebrados (broken-ids.json)
 */

import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'fs'

const SUPABASE_URL = 'https://keggeexvtlnonxbzdeiu.supabase.co'
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtlZ2dlZXh2dGxub254YnpkZWl1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA2MTIxMTAsImV4cCI6MjA5NjE4ODExMH0.8dRz9sQXsdNlzHTf9l3jTkXrggi1yNIqnTVY9Hmfe50'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
const BATCH_SIZE = 400

async function main() {
  if (process.env.CONFIRM_DELETE_BROKEN_PRODUCTS !== 'DELETE') {
    console.error(
      'Operacao bloqueada. Defina CONFIRM_DELETE_BROKEN_PRODUCTS=DELETE para executar esta exclusao permanente.'
    )
    process.exit(1)
  }

  const ids = JSON.parse(readFileSync('scripts/broken-ids.json', 'utf-8'))
  console.log(`Total a deletar: ${ids.length}`)

  let deleted = 0
  let errors = 0

  for (let i = 0; i < ids.length; i += BATCH_SIZE) {
    const batch = ids.slice(i, i + BATCH_SIZE)

    const { error, count } = await supabase
      .from('products')
      .delete({ count: 'exact' })
      .in('id', batch)

    if (error) {
      console.error(`Erro no lote ${i / BATCH_SIZE + 1}:`, error.message)
      errors++
    } else {
      deleted += count ?? batch.length
      console.log(`Lote ${Math.floor(i / BATCH_SIZE) + 1}/${Math.ceil(ids.length / BATCH_SIZE)} — deletados: ${deleted}`)
    }
  }

  console.log(`\n=== CONCLUÍDO ===`)
  console.log(`Deletados : ${deleted}`)
  console.log(`Erros     : ${errors}`)
}

main().catch(console.error)
