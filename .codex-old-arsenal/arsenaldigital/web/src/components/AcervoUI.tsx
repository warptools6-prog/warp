"use client"

import { useState, useMemo, useCallback, useEffect } from "react"
import Link from "next/link"
import {
  Search, Users, Briefcase, Zap, Megaphone, Trophy, FileText,
  PenLine, TrendingUp, GraduationCap, FolderOpen, ShoppingCart,
  DollarSign, Mail, MousePointer, LogOut, Palette, LayoutGrid,
  Globe, Star, Monitor, Package, BookOpen, Video, Smartphone,
  Wrench, ChevronDown, ChevronLeft, ChevronRight, Flame, Cpu, BookMarked,
  Sun, Moon,
} from "lucide-react"
import type { Category, Product } from "@/lib/db"
import { useTheme } from "@/components/ThemeProvider"

// ─── Estrutura de Macro-Categorias (Accordion) ───────────────────────────────

type SidebarGroup = {
  id: string
  label: string
  icon: React.ComponentType<{ className?: string; size?: number; strokeWidth?: number }>
  iconBg: string
  iconColor: string
  activeBg: string
  activeBorder: string
  activeText: string
  children: string[] // category IDs
}

const SIDEBAR_GROUPS: SidebarGroup[] = [
  {
    id: "g-cursos",
    label: "Cursos",
    icon: GraduationCap,
    iconBg: "bg-blue-100", iconColor: "text-blue-600",
    activeBg: "bg-blue-50", activeBorder: "border-blue-500", activeText: "text-blue-700",
    children: ["cursos-gerais", "estrangeiros", "pessoal", "mindset", "concursos", "linguagem"],
  },
  {
    id: "g-criativo",
    label: "Criativo",
    icon: Palette,
    iconBg: "bg-pink-100", iconColor: "text-pink-600",
    activeBg: "bg-pink-50", activeBorder: "border-pink-500", activeText: "text-pink-700",
    children: ["design", "designer", "edicao", "edicao-utils", "dublagem-voz", "branding-marca", "tiktok", "social-media"],
  },
  {
    id: "g-marketing",
    label: "Marketing & Vendas",
    icon: Megaphone,
    iconBg: "bg-violet-100", iconColor: "text-violet-600",
    activeBg: "bg-violet-50", activeBorder: "border-violet-500", activeText: "text-violet-700",
    children: ["marketing", "trafego", "copywriting", "vendas-script", "email-marketing", "mkt-afiliados", "afiliados", "landing-pages", "infoprodutos"],
  },
  {
    id: "g-tech",
    label: "Tecnologia",
    icon: Cpu,
    iconBg: "bg-emerald-100", iconColor: "text-emerald-600",
    activeBg: "bg-emerald-50", activeBorder: "border-emerald-500", activeText: "text-emerald-700",
    children: ["automacao", "ia-prompts", "inteligencia-artificial", "programacao", "softwares-apks", "hacking", "eletronica"],
  },
  {
    id: "g-negocios",
    label: "Negócios & Finanças",
    icon: DollarSign,
    iconBg: "bg-orange-100", iconColor: "text-orange-600",
    activeBg: "bg-orange-50", activeBorder: "border-orange-500", activeText: "text-orange-700",
    children: ["financas", "crypto", "dolar", "dropshipping", "dropshipping-utils", "marketplaces", "agencias-empresas"],
  },
  {
    id: "g-materiais",
    label: "Materiais",
    icon: BookMarked,
    iconBg: "bg-teal-100", iconColor: "text-teal-600",
    activeBg: "bg-teal-50", activeBorder: "border-teal-500", activeText: "text-teal-700",
    children: ["pdfs", "planilhas", "plr", "contratos", "dicas", "office"],
  },
  {
    id: "g-especiais",
    label: "Especiais",
    icon: Flame,
    iconBg: "bg-rose-100", iconColor: "text-rose-600",
    activeBg: "bg-rose-50", activeBorder: "border-rose-500", activeText: "text-rose-700",
    children: ["hot", "black", "black-rat", "apostas-cassino", "estetica", "jogos-consoles"],
  },
]

// ─── Tipos de produto ─────────────────────────────────────────────────────────

export const typeLabel: Record<Product["type"], string> = {
  pdf: "PDF", planilha: "Planilha", curso: "Curso",
  ferramenta: "Ferramenta", ebook: "E-book",
  template: "Template", infoproduto: "Infoproduto",
}

// ─── Sistema de cores por categoria ──────────────────────────────────────────

type ColorConfig = {
  iconBg: string
  iconColor: string
  activeBg: string
  activeText: string
  activeBorder: string
  badgeText: string
  badgeRing: string
  cardHoverClass: string
}

// Strings literais — o Tailwind as escaneia e inclui no build
const COLORS: Record<string, ColorConfig> = {
  indigo: {
    iconBg: "bg-indigo-100", iconColor: "text-indigo-600",
    activeBg: "bg-indigo-50", activeText: "text-indigo-700", activeBorder: "border-indigo-500",
    badgeText: "text-indigo-700", badgeRing: "ring-indigo-200",
    cardHoverClass: "card-hover-indigo",
  },
  sky: {
    iconBg: "bg-sky-100", iconColor: "text-sky-600",
    activeBg: "bg-sky-50", activeText: "text-sky-700", activeBorder: "border-sky-500",
    badgeText: "text-sky-700", badgeRing: "ring-sky-200",
    cardHoverClass: "card-hover-sky",
  },
  emerald: {
    iconBg: "bg-emerald-100", iconColor: "text-emerald-600",
    activeBg: "bg-emerald-50", activeText: "text-emerald-700", activeBorder: "border-emerald-500",
    badgeText: "text-emerald-700", badgeRing: "ring-emerald-200",
    cardHoverClass: "card-hover-emerald",
  },
  teal: {
    iconBg: "bg-teal-100", iconColor: "text-teal-600",
    activeBg: "bg-teal-50", activeText: "text-teal-700", activeBorder: "border-teal-500",
    badgeText: "text-teal-700", badgeRing: "ring-teal-200",
    cardHoverClass: "card-hover-teal",
  },
  blue: {
    iconBg: "bg-blue-100", iconColor: "text-blue-600",
    activeBg: "bg-blue-50", activeText: "text-blue-700", activeBorder: "border-blue-500",
    badgeText: "text-blue-700", badgeRing: "ring-blue-200",
    cardHoverClass: "card-hover-blue",
  },
  violet: {
    iconBg: "bg-violet-100", iconColor: "text-violet-600",
    activeBg: "bg-violet-50", activeText: "text-violet-700", activeBorder: "border-violet-500",
    badgeText: "text-violet-700", badgeRing: "ring-violet-200",
    cardHoverClass: "card-hover-violet",
  },
  pink: {
    iconBg: "bg-pink-100", iconColor: "text-pink-600",
    activeBg: "bg-pink-50", activeText: "text-pink-700", activeBorder: "border-pink-500",
    badgeText: "text-pink-700", badgeRing: "ring-pink-200",
    cardHoverClass: "card-hover-pink",
  },
  amber: {
    iconBg: "bg-amber-100", iconColor: "text-amber-600",
    activeBg: "bg-amber-50", activeText: "text-amber-700", activeBorder: "border-amber-500",
    badgeText: "text-amber-700", badgeRing: "ring-amber-200",
    cardHoverClass: "card-hover-amber",
  },
  orange: {
    iconBg: "bg-orange-100", iconColor: "text-orange-600",
    activeBg: "bg-orange-50", activeText: "text-orange-700", activeBorder: "border-orange-500",
    badgeText: "text-orange-700", badgeRing: "ring-orange-200",
    cardHoverClass: "card-hover-orange",
  },
  rose: {
    iconBg: "bg-rose-100", iconColor: "text-rose-600",
    activeBg: "bg-rose-50", activeText: "text-rose-700", activeBorder: "border-rose-500",
    badgeText: "text-rose-700", badgeRing: "ring-rose-200",
    cardHoverClass: "card-hover-rose",
  },
}

const COLOR_KEYS = Object.keys(COLORS)

function getCategoryColor(name: string): ColorConfig {
  const n = name.toLowerCase()
  if (n.includes("afilia"))                                              return COLORS.indigo
  if (n.includes("agência") || n.includes("agencia") || n.includes("empresa")) return COLORS.sky
  if (n.includes("aposta") || n.includes("cassin") || n.includes("jogo"))      return COLORS.rose
  if (n.includes("automaç") || n.includes("automacao") || n.includes("bot"))   return COLORS.emerald
  if (n.includes("branding") || n.includes("marketing"))                return COLORS.violet
  if (n.includes("concurso"))                                           return COLORS.amber
  if (n.includes("contrat"))                                            return COLORS.sky
  if (n.includes("copy"))                                               return COLORS.amber
  if (n.includes("crypto") || n.includes("bitcoin"))                    return COLORS.indigo
  if (n.includes("curso") || n.includes("course"))                      return COLORS.blue
  if (n.includes("design"))                                             return COLORS.pink
  if (n.includes("ecomm") || n.includes("dropship") || n.includes("loja")) return COLORS.emerald
  if (n.includes("finanç") || n.includes("invest"))                     return COLORS.emerald
  if (n.includes("planilha"))                                           return COLORS.teal
  if (n.includes("trafego") || n.includes("tráfego") || n.includes("ads")) return COLORS.orange
  if (n.includes("email"))                                              return COLORS.sky
  if (n.includes("template"))                                           return COLORS.violet
  if (n.includes("video") || n.includes("vídeo") || n.includes("youtube")) return COLORS.pink
  if (n.includes("instagram") || n.includes("social"))                  return COLORS.pink
  if (n.includes("ferramenta"))                                         return COLORS.teal
  if (n.includes("black"))                                              return COLORS.indigo
  if (n.includes("estrang") || n.includes("global") || n.includes("internacional")) return COLORS.sky
  if (n.includes("infoprod"))                                           return COLORS.violet
  if (n.includes("ebook") || n.includes("livro"))                       return COLORS.blue
  let hash = 0
  for (const c of n) hash = (hash * 31 + c.charCodeAt(0)) | 0
  return COLORS[COLOR_KEYS[Math.abs(hash) % COLOR_KEYS.length]]
}

// ─── Ícones por categoria ─────────────────────────────────────────────────────

type LucideIcon = React.ComponentType<{ className?: string; size?: number; strokeWidth?: number }>

function getCategoryIcon(name: string): LucideIcon {
  const n = name.toLowerCase()
  if (n.includes("afilia"))                                              return Users
  if (n.includes("agência") || n.includes("agencia") || n.includes("empresa")) return Briefcase
  if (n.includes("aposta") || n.includes("cassin") || n.includes("jogo"))      return Star
  if (n.includes("automaç") || n.includes("automacao") || n.includes("bot"))   return Zap
  if (n.includes("branding") || n.includes("marketing"))                return Megaphone
  if (n.includes("concurso"))                                           return Trophy
  if (n.includes("contrat"))                                            return FileText
  if (n.includes("copy"))                                               return PenLine
  if (n.includes("crypto") || n.includes("bitcoin"))                    return TrendingUp
  if (n.includes("curso") || n.includes("course"))                      return GraduationCap
  if (n.includes("design"))                                             return Palette
  if (n.includes("ecomm") || n.includes("dropship") || n.includes("loja")) return ShoppingCart
  if (n.includes("finanç") || n.includes("invest"))                     return DollarSign
  if (n.includes("planilha"))                                           return LayoutGrid
  if (n.includes("trafego") || n.includes("tráfego") || n.includes("ads")) return MousePointer
  if (n.includes("email"))                                              return Mail
  if (n.includes("black"))                                              return Monitor
  if (n.includes("estrang") || n.includes("global") || n.includes("internacional")) return Globe
  if (n.includes("infoprod"))                                           return Package
  if (n.includes("ebook") || n.includes("livro"))                       return BookOpen
  if (n.includes("video") || n.includes("vídeo") || n.includes("youtube")) return Video
  if (n.includes("instagram") || n.includes("social"))                  return Smartphone
  if (n.includes("ferramenta"))                                         return Wrench
  return FolderOpen
}

// ─── Utilitários ─────────────────────────────────────────────────────────────

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}

const INITIAL_VISIBLE = 12

// ─── ProductCard ──────────────────────────────────────────────────────────────

function ProductCard({
  product,
  index,
  color,
}: {
  product: Product
  index: number
  color: ColorConfig
}) {
  const isCourse = product.type === "curso"

  const inner = (
    <div
      className={`card-fade-in card-product ${color.cardHoverClass} group relative bg-white dark:bg-slate-800 rounded-2xl overflow-hidden cursor-pointer flex flex-col`}
      style={{ animationDelay: `${Math.min(index * 45, 600)}ms` }}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden bg-slate-100 shrink-0">
        {product.banner_url ? (
          <img
            src={product.banner_url}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
            loading="lazy"
            decoding="async"
            onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none" }}
          />
        ) : (
          <div className={`absolute inset-0 flex items-center justify-center ${color.iconBg}`}>
            <GraduationCap size={28} strokeWidth={1.5} className={color.iconColor} />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-2.5 left-2.5">
          <span className={`inline-flex items-center text-[10px] font-bold px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-sm uppercase tracking-wide leading-none ring-1 ring-inset ${color.badgeRing} ${color.badgeText}`}>
            {typeLabel[product.type]}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="px-3.5 pt-3 pb-3.5 flex-1 flex flex-col gap-1">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-slate-100 leading-snug line-clamp-2 group-hover:text-emerald-500 transition-colors duration-200">
          {product.name}
        </h3>
        {product.description && (
          <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5 leading-relaxed">
            {product.description}
          </p>
        )}
      </div>
    </div>
  )

  const cls = "block"
  if (isCourse) return <Link href={`/dashboard/curso/${product.id}`} className={cls}>{inner}</Link>
  return <a href={product.file_url ?? "#"} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
}

// ─── SearchResults ────────────────────────────────────────────────────────────

function SearchResults({
  products,
  query,
  catColorMap,
}: {
  products: Product[]
  query: string
  catColorMap: Record<string, ColorConfig>
}) {
  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q)
    )
  }, [products, query])

  if (!query.trim()) {
    return (
      <div className="flex flex-col items-center justify-center py-28 gap-4 text-center">
        <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center">
          <Search size={22} strokeWidth={1.5} className="text-slate-400" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-700">Pesquise no acervo completo</p>
          <p className="text-xs text-slate-400 mt-1">
            {products.length.toLocaleString("pt-BR")} itens disponíveis
          </p>
        </div>
      </div>
    )
  }

  if (results.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-28 gap-3 text-center">
        <p className="text-sm font-semibold text-slate-700">Nenhum resultado para &ldquo;{query}&rdquo;</p>
        <p className="text-xs text-slate-400">Tente um termo diferente</p>
      </div>
    )
  }

  const capped = results.slice(0, 60)

  return (
    <div className="flex flex-col gap-5">
      <p className="text-xs text-slate-400">
        {results.length.toLocaleString("pt-BR")} resultado{results.length !== 1 ? "s" : ""}
        {results.length > 60 && " — mostrando os primeiros 60"}
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {capped.map((product, i) => (
          <ProductCard
            key={product.id}
            product={product}
            index={i}
            color={catColorMap[product.category_id] ?? COLORS.indigo}
          />
        ))}
      </div>
    </div>
  )
}

// ─── AcervoUI — componente principal ─────────────────────────────────────────

export default function AcervoUI({
  categories,
  products,
}: {
  categories: Category[]
  products: Product[]
}) {
  const { theme, toggle: toggleTheme } = useTheme()

  const [activeCategory, setActiveCategory] = useState(categories[0]?.id ?? "")
  const [searchQuery, setSearchQuery]       = useState("")
  const [visibleCount, setVisibleCount]     = useState(INITIAL_VISIBLE)

  // ── Estado da sidebar ──────────────────────────────────────────────────────
  const [isOpen, setIsOpen]         = useState(true)
  const [showText, setShowText]     = useState(true)
  // grupos accordion abertos (múltiplos simultâneos)
  const [openGroups, setOpenGroups] = useState<Set<string>>(new Set(["g-cursos"]))

  const toggleGroup = useCallback((id: string) => {
    setOpenGroups(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }, [])

  useEffect(() => {
    if (!isOpen) {
      setShowText(false)
      return
    }
    const t = setTimeout(() => setShowText(true), 220)
    return () => clearTimeout(t)
  }, [isOpen])

  const debouncedQuery = useDebounce(searchQuery, 220)
  const isSearching    = debouncedQuery.trim().length > 0

  const catColorMap = useMemo(() => {
    const map: Record<string, ColorConfig> = {}
    for (const c of categories) map[c.id] = getCategoryColor(c.name)
    return map
  }, [categories])

  const countByCat = useMemo(() => {
    const map: Record<string, number> = {}
    for (const p of products) map[p.category_id] = (map[p.category_id] ?? 0) + 1
    return map
  }, [products])

  const filtered = useMemo(
    () => products.filter((p) => p.category_id === activeCategory),
    [products, activeCategory]
  )

  const activeCat      = useMemo(() => categories.find((c) => c.id === activeCategory), [categories, activeCategory])
  const activeCatColor = catColorMap[activeCategory] ?? COLORS.indigo

  const handleCategoryClick = useCallback((id: string) => {
    setActiveCategory(id)
    setVisibleCount(INITIAL_VISIBLE)
    setSearchQuery("")
  }, [])

  useEffect(() => { setVisibleCount(INITIAL_VISIBLE) }, [activeCategory])

  const visible   = filtered.slice(0, visibleCount)
  const remaining = filtered.length - visibleCount

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-950">

      {/* ╔═══════════════════════════════╗
          ║           SIDEBAR             ║
          ╚═══════════════════════════════╝ */}
      <aside
        className={`
          relative shrink-0 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800
          h-full select-none
          transition-all duration-300 ease-in-out
          ${isOpen ? "w-[228px]" : "w-[68px]"}
        `}
      >
        {/* ── Toggle — bolinha na borda direita (fora do overflow-hidden) ── */}
        <button
          onClick={() => setIsOpen((o) => !o)}
          className="
            absolute right-0 top-6 translate-x-1/2 z-30
            w-6 h-6 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700
            shadow-md flex items-center justify-center
            text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100
            transition-all duration-150
          "
          aria-label={isOpen ? "Recolher sidebar" : "Expandir sidebar"}
        >
          <ChevronLeft
            size={12}
            strokeWidth={2.5}
            className={`transition-transform duration-300 ${!isOpen ? "rotate-180" : ""}`}
          />
        </button>

        {/* Wrapper interno com overflow-hidden — deixa o toggle acima livre */}
        <div className="flex flex-col h-full w-full overflow-hidden">

        {/* ── Logo ──────────────────────────────────────────────────────── */}
        <div className={`flex items-center gap-3 shrink-0 transition-all duration-300 ${isOpen ? "px-5 py-5" : "px-[18px] py-5"}`}>
          <div className="w-8 h-8 rounded-xl overflow-hidden shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/favicon.png" alt="Arsenal Digital" className="w-full h-full object-cover scale-[2]" />
          </div>
          {/* Texto desaparece com fade + colapso de largura */}
          <div className={`min-w-0 overflow-hidden transition-all duration-200 ${showText ? "opacity-100 max-w-[140px]" : "opacity-0 max-w-0"}`}>
            <p className="whitespace-nowrap text-[13px] font-bold text-slate-900 dark:text-slate-100 leading-none">Arsenal Digital</p>
            <p className="whitespace-nowrap text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">Acervo completo</p>
          </div>
        </div>

        {/* ── Barra de pesquisa — desliza para fora quando fechado ─────── */}
        <div className={`overflow-hidden transition-all duration-300 shrink-0 ${isOpen ? "max-h-14 opacity-100 px-3 pb-3" : "max-h-0 opacity-0 px-3 pb-0"}`}>
          <div className="relative">
            <Search size={13} strokeWidth={2} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Pesquisar..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="
                w-full text-[13px] text-slate-900 dark:text-slate-100 placeholder-slate-400 rounded-xl
                pl-8 pr-3 py-2 outline-none transition-all duration-200
                bg-slate-100 dark:bg-slate-800 border border-transparent dark:border-slate-700
                focus:bg-white dark:focus:bg-slate-700 focus:border-slate-200 focus:ring-2 focus:ring-slate-200
              "
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors"
              >
                <svg viewBox="0 0 12 12" className="w-3 h-3 fill-current">
                  <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* ── Divisor ───────────────────────────────────────────────────── */}
        <div className={`mx-4 mb-2 h-px bg-slate-100 dark:bg-slate-800 shrink-0 transition-opacity duration-200 ${isOpen ? "opacity-100" : "opacity-0"}`} />

        {/* ── Lista de categorias (Accordion) ──────────────────────────── */}
        <nav className="sidebar-nav flex-1 overflow-y-auto pb-4">

          <p className={`text-[10px] font-semibold text-slate-400 dark:text-slate-600 uppercase tracking-widest px-6 pt-1 overflow-hidden transition-all duration-200 ${showText ? "opacity-100 max-h-8 pb-2.5" : "opacity-0 max-h-0 pb-0"}`}>
            Coleções
          </p>

          <ul className="space-y-0.5 px-3">
            {SIDEBAR_GROUPS.map((group) => {
              const isGroupOpen   = openGroups.has(group.id)
              const GroupIcon     = group.icon
              // filtra só categorias que existem no banco
              const groupCats     = group.children
                .map(id => categories.find(c => c.id === id))
                .filter(Boolean) as Category[]
              const groupCount    = groupCats.reduce((s, c) => s + (countByCat[c.id] ?? 0), 0)
              const groupHasActive = !isSearching && groupCats.some(c => c.id === activeCategory)

              return (
                <li key={group.id}>

                  {/* ── Item Pai ───────────────────────────────────────── */}
                  <button
                    onClick={() => isOpen ? toggleGroup(group.id) : undefined}
                    className={`
                      group/parent w-full flex items-center rounded-xl text-left
                      transition-all duration-150 ease-out
                      ${isOpen
                        ? `gap-2.5 ${groupHasActive
                            ? `${group.activeBg} border-l-[3px] ${group.activeBorder} pl-[9px] pr-3 py-2`
                            : "pl-3 pr-3 py-2 border-l-[3px] border-transparent hover:bg-slate-50 dark:hover:bg-slate-800"
                          }`
                        : `justify-center p-2 ${groupHasActive ? `${group.activeBg} rounded-xl` : "hover:bg-slate-50 dark:hover:bg-slate-800"}`
                      }
                    `}
                  >
                    {/* Ícone do grupo */}
                    <div className={`
                      w-7 h-7 rounded-lg flex items-center justify-center shrink-0
                      ${group.iconBg}
                      transition-transform duration-150 group-hover/parent:scale-110
                    `}>
                      <GroupIcon
                        size={13}
                        strokeWidth={groupHasActive ? 2.5 : 1.8}
                        className={group.iconColor}
                      />
                    </div>

                    {/* Label + count */}
                    <span className={`
                      text-[13px] whitespace-nowrap flex-1 overflow-hidden
                      transition-all duration-200
                      ${showText
                        ? `opacity-100 ${groupHasActive
                            ? `font-semibold ${group.activeText}`
                            : "font-medium text-slate-600 dark:text-slate-400 group-hover/parent:text-slate-900 dark:group-hover/parent:text-slate-100"
                          }`
                        : "opacity-0 w-0 flex-none"
                      }
                    `}>
                      {group.label}
                    </span>

                    {showText && (
                      <span className={`text-[10px] tabular-nums shrink-0 font-medium mr-1.5 ${groupHasActive ? `${group.activeText} opacity-70` : "text-slate-400"}`}>
                        {groupCount.toLocaleString("pt-BR")}
                      </span>
                    )}

                    {/* Chevron */}
                    {showText && (
                      <ChevronRight
                        size={12}
                        strokeWidth={2.5}
                        className={`shrink-0 transition-transform duration-200 text-slate-400
                          ${isGroupOpen ? "rotate-90" : ""}
                        `}
                      />
                    )}
                  </button>

                  {/* ── Subcategorias (accordion) ──────────────────────── */}
                  <div className={`
                    grid transition-[grid-template-rows] duration-200 ease-in-out
                    ${isOpen && isGroupOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}
                  `}>
                    <ul className="overflow-hidden">
                      <div className="ml-[22px] border-l-2 border-slate-100 dark:border-slate-800 pl-2 py-0.5 space-y-0.5 mt-0.5 mb-1">
                        {groupCats.map((cat) => {
                          const isActive = !isSearching && activeCategory === cat.id
                          const count    = countByCat[cat.id] ?? 0
                          const color    = catColorMap[cat.id] ?? COLORS.indigo

                          return (
                            <li key={cat.id} className="relative group/child">
                              <button
                                onClick={() => handleCategoryClick(cat.id)}
                                className={`
                                  w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-left
                                  transition-all duration-150
                                  ${isActive
                                    ? `${color.activeBg} ${color.activeText}`
                                    : "hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                                  }
                                `}
                              >
                                {/* Dot indicator */}
                                <span className={`
                                  w-1.5 h-1.5 rounded-full shrink-0 transition-all duration-150
                                  ${isActive ? `${color.iconBg} ring-2 ring-offset-1 ${color.badgeRing}` : "bg-slate-300 group-hover/child:bg-slate-400"}
                                `} />

                                <span className={`text-[12px] flex-1 whitespace-nowrap overflow-hidden text-ellipsis transition-colors duration-150 ${isActive ? "font-semibold" : "font-medium"}`}>
                                  {cat.name}
                                </span>

                                <span className={`text-[10px] tabular-nums shrink-0 font-medium ${isActive ? "opacity-70" : "text-slate-400"}`}>
                                  {count.toLocaleString("pt-BR")}
                                </span>
                              </button>
                            </li>
                          )
                        })}
                      </div>
                    </ul>
                  </div>

                  {/* Tooltip sidebar fechada */}
                  {!isOpen && (
                    <div className="sidebar-tooltip absolute left-full top-1/2 -translate-y-1/2 ml-3 z-50 bg-slate-800 text-white text-[11px] font-medium px-2.5 py-1.5 rounded-lg shadow-lg whitespace-nowrap">
                      {group.label}
                      <span className="absolute right-full top-1/2 -translate-y-1/2 border-[5px] border-transparent border-r-slate-800" />
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        {/* ── Rodapé ───────────────────────────────────────────────────── */}
        <div className={`border-t border-slate-100 dark:border-slate-800 shrink-0 transition-all duration-300 ${isOpen ? "px-5 py-4 flex items-center justify-between" : "flex flex-col items-center gap-3 py-4"}`}>
          <form action="/api/auth/signout" method="POST">
            <button
              type="submit"
              className="group/logout flex items-center gap-2 text-xs text-slate-400 dark:text-slate-600 hover:text-red-600 transition-all duration-150 font-medium"
            >
              <LogOut size={13} strokeWidth={2} className="shrink-0 group-hover/logout:translate-x-0.5 transition-transform duration-150" />
              <span className={`whitespace-nowrap overflow-hidden transition-all duration-200 ${showText ? "opacity-100 max-w-[100px]" : "opacity-0 max-w-0"}`}>
                Sair da conta
              </span>
            </button>
          </form>

          {/* Toggle tema */}
          <button
            onClick={toggleTheme}
            className="w-7 h-7 rounded-lg flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-800 dark:hover:text-slate-200 transition-all duration-150 shrink-0"
            aria-label="Alternar tema"
            title={theme === "light" ? "Modo escuro" : "Modo claro"}
          >
            {theme === "light"
              ? <Moon size={13} strokeWidth={2} />
              : <Sun  size={13} strokeWidth={2} />
            }
          </button>
        </div>

        </div>{/* fim do wrapper overflow-hidden */}
      </aside>

      {/* ╔═══════════════════════════════╗
          ║            MAIN               ║
          ╚═══════════════════════════════╝ */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* Header */}
        <header className="shrink-0 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 px-7 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {!isSearching && (
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${activeCatColor.iconBg}`}>
                {(() => {
                  const Icon = getCategoryIcon(activeCat?.name ?? "")
                  return <Icon size={15} strokeWidth={2} className={activeCatColor.iconColor} />
                })()}
              </div>
            )}
            <div>
              <h1 className="text-[15px] font-bold text-slate-900 dark:text-slate-100 leading-none">
                {isSearching ? "Resultados da busca" : (activeCat?.name ?? "")}
              </h1>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                {isSearching
                  ? `${products.length.toLocaleString("pt-BR")} itens no acervo`
                  : `${filtered.length.toLocaleString("pt-BR")} ${filtered.length === 1 ? "item" : "itens"}`
                }
              </p>
            </div>
          </div>
        </header>

        {/* Conteúdo scrollável */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-7 py-7">

            {isSearching && (
              <SearchResults products={products} query={debouncedQuery} catColorMap={catColorMap} />
            )}

            {!isSearching && (
              <>
                {filtered.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-28 gap-4 text-center">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${activeCatColor.iconBg}`}>
                      <FolderOpen size={22} strokeWidth={1.5} className={activeCatColor.iconColor} />
                    </div>
                    <p className="text-sm text-slate-500 font-medium">Nenhum item nesta coleção.</p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-6">
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                      {visible.map((product, i) => (
                        <ProductCard
                          key={product.id}
                          product={product}
                          index={i}
                          color={activeCatColor}
                        />
                      ))}
                    </div>

                    {remaining > 0 && (
                      <button
                        onClick={() => setVisibleCount((v) => v + 24)}
                        className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-[13px] font-semibold text-slate-500 dark:text-slate-400 hover:text-red-600 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-red-200 hover:bg-red-50 dark:hover:bg-red-950 transition-all duration-200"
                      >
                        <ChevronDown size={15} strokeWidth={2} />
                        Ver mais {remaining.toLocaleString("pt-BR")} itens
                      </button>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
