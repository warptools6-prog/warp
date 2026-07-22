/**
 * check-links.mjs
 * Testa todas as file_urls restantes no banco via HTTP
 * e salva os IDs quebrados em broken-links.json
 *
 * Uso: node scripts/check-links.mjs
 */

import { createClient } from '@supabase/supabase-js'
import { writeFileSync } from 'fs'

const SUPABASE_URL = 'https://keggeexvtlnonxbzdeiu.supabase.co'
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtlZ2dlZXh2dGxub254YnpkZWl1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA2MTIxMTAsImV4cCI6MjA5NjE4ODExMH0.8dRz9sQXsdNlzHTf9l3jTkXrggi1yNIqnTVY9Hmfe50'

const CONCURRENCY = 12   // requisições paralelas
const TIMEOUT_MS  = 14000

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// ─── helpers ─────────────────────────────────────────────────────────────────

async function getAllProducts() {
  const products = []
  let from = 0
  const pageSize = 1000

  while (true) {
    const { data, error } = await supabase
      .from('products')
      .select('id, name, file_url')
      .not('file_url', 'is', null)
      .neq('file_url', '')
      .range(from, from + pageSize - 1)

    if (error) throw new Error(`Supabase: ${error.message}`)
    if (!data || data.length === 0) break

    products.push(...data)
    process.stdout.write(`\r  Carregados: ${products.length}`)
    if (data.length < pageSize) break
    from += pageSize
  }

  console.log('')
  return products
}

async function testUrl(url) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)

  try {
    const res = await fetch(url, {
      method: 'HEAD',
      signal: controller.signal,
      redirect: 'follow',
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
      },
    })
    clearTimeout(timer)

    const finalUrl = res.url || url

    // Google Drive sem acesso redireciona para login
    if (finalUrl.includes('accounts.google.com')) {
      return { ok: false, status: res.status, reason: 'gdrive-sem-acesso' }
    }

    // Arquivo/pasta removido
    if (res.status === 404 || res.status === 410) {
      return { ok: false, status: res.status, reason: 'nao-encontrado' }
    }

    // OK
    if (res.status >= 200 && res.status < 400) {
      return { ok: true, status: res.status }
    }

    return { ok: false, status: res.status, reason: `http-${res.status}` }
  } catch (e) {
    clearTimeout(timer)
    if (e.name === 'AbortError') {
      return { ok: false, status: 0, reason: 'timeout' }
    }
    // ENOTFOUND / domínio inexistente
    if (e.cause?.code === 'ENOTFOUND' || String(e.message).includes('ENOTFOUND')) {
      return { ok: false, status: 0, reason: 'dominio-inexistente' }
    }
    return { ok: false, status: 0, reason: e.message.slice(0, 60) }
  }
}

// pool de concorrência sem libs externas
async function runWithConcurrency(items, concurrency, fn) {
  const results = new Array(items.length)
  let idx = 0

  async function worker() {
    while (idx < items.length) {
      const i = idx++
      results[i] = await fn(items[i], i)
    }
  }

  await Promise.all(Array.from({ length: concurrency }, worker))
  return results
}

// ─── main ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log('=== Arsenal Digital — Verificador de Links ===\n')

  console.log('1. Carregando produtos do Supabase...')
  const products = await getAllProducts()
  console.log(`   Total a testar: ${products.length}\n`)

  console.log('2. Testando URLs (pode levar alguns minutos)...')
  const start = Date.now()
  let tested = 0
  let brokenCount = 0

  const rawResults = await runWithConcurrency(
    products,
    CONCURRENCY,
    async (p) => {
      const result = await testUrl(p.file_url)
      tested++
      if (!result.ok) brokenCount++

      if (tested % 200 === 0 || tested === products.length) {
        const elapsed = ((Date.now() - start) / 1000).toFixed(0)
        process.stdout.write(
          `\r   ${tested}/${products.length} testados | ${elapsed}s | quebrados: ${brokenCount}   `
        )
      }

      return { id: p.id, name: p.name, url: p.file_url, ...result }
    }
  )

  console.log('\n')

  const broken = rawResults.filter((r) => !r.ok)
  const working = rawResults.filter((r) => r.ok)

  // ─── relatório por motivo ──────────────────────────────────────────────────
  const byReason = {}
  for (const b of broken) {
    byReason[b.reason] = (byReason[b.reason] || 0) + 1
  }

  // ─── salvar resultados ─────────────────────────────────────────────────────
  const brokenIds = broken.map((r) => r.id)

  writeFileSync(
    'scripts/broken-links.json',
    JSON.stringify(
      { total_broken: broken.length, by_reason: byReason, items: broken },
      null,
      2
    )
  )

  writeFileSync('scripts/broken-ids.json', JSON.stringify(brokenIds, null, 2))

  // ─── resumo final ─────────────────────────────────────────────────────────
  console.log('=== RESULTADO ===')
  console.log(`  OK          : ${working.length}`)
  console.log(`  Quebrados   : ${broken.length}`)
  console.log(`  Tempo total : ${((Date.now() - start) / 1000).toFixed(1)}s\n`)

  console.log('Quebrados por motivo:')
  for (const [reason, count] of Object.entries(byReason).sort((a, b) => b[1] - a[1])) {
    console.log(`  ${reason.padEnd(30)} ${count}`)
  }

  console.log('\nArquivos gerados:')
  console.log('  scripts/broken-links.json  (detalhes completos)')
  console.log('  scripts/broken-ids.json    (somente IDs — usar para DELETE)\n')

  if (broken.length > 0) {
    console.log(
      `Próximo passo: execute o DELETE no Supabase usando os ${broken.length} IDs em broken-ids.json`
    )
  }
}

main().catch((err) => {
  console.error('\nErro fatal:', err)
  process.exit(1)
})
