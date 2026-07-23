import { createClient } from "@/lib/supabase/server"
import { existsSync, readFileSync } from "fs"
import { join } from "path"

export type Category = {
  id: string
  name: string
  icon: string
  type: "cursos" | "utilitarios" | "geral"
}

export type Product = {
  id: string
  name: string
  description: string | null
  type: "curso" | "planilha" | "pdf" | "ebook" | "template" | "ferramenta" | "infoproduto"
  category_id: string
  banner_url: string | null
  file_url: string | null
  created_at: string
}

let cachedBackup: { categories: Category[]; products: Product[] } | null = null

function getBackupData(): { categories: Category[]; products: Product[] } {
  if (cachedBackup) return cachedBackup

  const paths = [
    join(process.cwd(), "scripts", "backups", "unified-full-acervo.json"),
    join(process.cwd(), "scripts", "backups", "supabase-current-2026-06-13T01-07-34-927Z.json"),
    join(process.cwd(), "src", "lib", "backup-data.json"),
    "C:/Users/mrwhite/Documents/PROJETOS-SAAS/arsenaldigital/web/scripts/backups/unified-full-acervo.json",
  ]

  for (const p of paths) {
    if (existsSync(p)) {
      try {
        const raw = readFileSync(p, "utf-8")
        cachedBackup = JSON.parse(raw)
        return cachedBackup!
      } catch {
        // continue
      }
    }
  }

  return { categories: [], products: [] }
}

export async function getCategories(): Promise<Category[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase.from("categories").select("*").order("name")
    if (!error && data && data.length > 0) return data
  } catch {
    // fallback to backup
  }
  return getBackupData().categories
}

export async function getProducts(): Promise<Product[]> {
  const all: Product[] = []
  try {
    const supabase = await createClient()
    const PAGE = 1000
    const MAX_PAGES = 50
    let from = 0
    let pageCount = 0

    while (pageCount < MAX_PAGES) {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("name")
        .range(from, from + PAGE - 1)
      if (error || !data || data.length === 0) break
      all.push(...(data as Product[]))
      if (data.length < PAGE) break
      from += PAGE
      pageCount++
    }
  } catch {
    // fallback to backup
  }

  if (all.length > 0) return all
  return getBackupData().products
}

export async function getProductById(id: string): Promise<Product | null> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase.from("products").select("*").eq("id", id).single()
    if (!error && data) return data
  } catch {
    // fallback to backup
  }
  const backup = getBackupData()
  return backup.products.find((p) => p.id === id) ?? null
}
