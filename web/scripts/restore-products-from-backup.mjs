/**
 * Restaura categorias e produtos a partir de um JSON exportado.
 *
 * Uso:
 *   node scripts/restore-products-from-backup.mjs caminho/backup.json --dry-run
 *   CONFIRM_RESTORE_PRODUCTS=RESTORE node scripts/restore-products-from-backup.mjs caminho/backup.json
 */

import { createClient } from '@supabase/supabase-js'
import { existsSync, readFileSync } from 'fs'
import { resolve } from 'path'

const backupFile = process.argv[2]
const dryRun = process.argv.includes('--dry-run')

if (!backupFile) {
  console.error('Informe o caminho do backup JSON.')
  process.exit(1)
}

const force = process.argv.includes('--force')

if (!dryRun && !force && process.env.CONFIRM_RESTORE_PRODUCTS !== 'RESTORE') {
  console.error('Operacao bloqueada. Use --dry-run, --force ou defina CONFIRM_RESTORE_PRODUCTS=RESTORE.')
  process.exit(1)
}

const envFile = resolve('.env.local')
if (existsSync(envFile)) {
  const lines = readFileSync(envFile, 'utf-8').split(/\r?\n/)
  for (const line of lines) {
    if (!line || line.startsWith('#') || !line.includes('=')) continue
    const [key, ...value] = line.split('=')
    process.env[key] ??= value.join('=')
  }
}

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error('Configure NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY no ambiente.')
  process.exit(1)
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)
const backup = JSON.parse(readFileSync(resolve(backupFile), 'utf-8'))
const categories = backup.categories ?? []
const products = backup.products ?? []
const BATCH_SIZE = 500

async function upsertInBatches(table, rows) {
  let written = 0

  for (let i = 0; i < rows.length; i += BATCH_SIZE) {
    const batch = rows.slice(i, i + BATCH_SIZE)
    const { error } = await supabase.from(table).upsert(batch, { onConflict: 'id' })

    if (error) {
      throw new Error(`${table}: ${error.message}`)
    }

    written += batch.length
    console.log(`${table}: ${written}/${rows.length}`)
  }
}

async function main() {
  console.log(`Backup: ${resolve(backupFile)}`)
  console.log(`Categorias: ${categories.length}`)
  console.log(`Produtos: ${products.length}`)

  if (dryRun) {
    console.log('Dry-run concluido. Nenhuma alteracao foi enviada ao Supabase.')
    return
  }

  await upsertInBatches('categories', categories)
  await upsertInBatches('products', products)
  console.log('Restauracao concluida.')
}

main().catch((error) => {
  console.error(error.message || error)
  process.exit(1)
})
