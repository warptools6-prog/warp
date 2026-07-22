import { getCategories, getProducts } from "@/lib/db"
import AcervoUI from "@/components/AcervoUI"

export default async function DashboardPage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()])
  return <AcervoUI categories={categories} products={products} />
}
