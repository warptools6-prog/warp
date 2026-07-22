import { createClient } from "@/lib/supabase/server"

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

export async function getCategories(): Promise<Category[]> {
  const supabase = await createClient()
  const { data } = await supabase.from("categories").select("*").order("name")
  return data ?? []
}

export async function getProducts(): Promise<Product[]> {
  const supabase = await createClient()
  const all: Product[] = []
  const PAGE = 1000
  let from = 0

  while (true) {
    const { data } = await supabase
      .from("products")
      .select("*")
      .order("name")
      .range(from, from + PAGE - 1)
    if (!data || data.length === 0) break
    all.push(...(data as Product[]))
    if (data.length < PAGE) break
    from += PAGE
  }

  return all
}

export async function getProductById(id: string): Promise<Product | null> {
  const supabase = await createClient()
  const { data } = await supabase.from("products").select("*").eq("id", id).single()
  return data ?? null
}
