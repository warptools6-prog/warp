export type ItemType = "pdf" | "planilha" | "curso" | "ferramenta" | "ebook" | "template"

export type Lesson = {
  id: string
  title: string
  duration: string
  videoUrl: string
}

export type Product = {
  id: string
  name: string
  description: string
  type: ItemType
  categoryId: string
  banner: string       // URL da imagem ou gradiente CSS inline
  fileUrl?: string
  size?: string
  lessons?: Lesson[]
}

export type Category = {
  id: string
  name: string
  icon: string
}

export const categories: Category[] = [
  { id: "todos",        name: "Todos",        icon: "▣" },
  { id: "cursos",       name: "Cursos",       icon: "🎓" },
  { id: "planilhas",    name: "Planilhas",    icon: "📊" },
  { id: "ebooks",       name: "E-books",      icon: "📚" },
  { id: "templates",    name: "Templates",    icon: "🗂️" },
  { id: "ferramentas",  name: "Ferramentas",  icon: "⚙️" },
  { id: "infoprodutos", name: "Infoprodutos", icon: "📦" },
]

export const products: Product[] = [
  // ── CURSOS ──────────────────────────────────────────────────────────────
  {
    id: "curso-trafego",
    name: "Tráfego Pago do Zero",
    description: "Do básico ao avançado em Google Ads e Meta Ads.",
    type: "curso",
    categoryId: "cursos",
    banner: "linear-gradient(135deg, #1a0a2e 0%, #3d1068 50%, #dc2626 100%)",
    lessons: [
      { id: "l1", title: "O que é tráfego pago", duration: "0:59", videoUrl: "#" },
      { id: "l2", title: "Criando sua conta no Google Ads", duration: "4:20", videoUrl: "#" },
      { id: "l3", title: "Estrutura de campanhas", duration: "6:15", videoUrl: "#" },
      { id: "l4", title: "Públicos e segmentação", duration: "8:30", videoUrl: "#" },
      { id: "l5", title: "Criando o primeiro anúncio", duration: "10:45", videoUrl: "#" },
      { id: "l6", title: "Métricas essenciais", duration: "5:20", videoUrl: "#" },
    ],
  },
  {
    id: "curso-copy",
    name: "Copy que Converte",
    description: "Aprenda a escrever textos que vendem — do anúncio à página.",
    type: "curso",
    categoryId: "cursos",
    banner: "linear-gradient(135deg, #0a1628 0%, #1e3a5f 50%, #e11d48 100%)",
    lessons: [
      { id: "l1", title: "O que é copywriting", duration: "3:10", videoUrl: "#" },
      { id: "l2", title: "A fórmula AIDA", duration: "5:45", videoUrl: "#" },
      { id: "l3", title: "Headlines que param o scroll", duration: "7:20", videoUrl: "#" },
      { id: "l4", title: "Gatilhos mentais", duration: "9:00", videoUrl: "#" },
      { id: "l5", title: "Copy para anúncios", duration: "6:30", videoUrl: "#" },
    ],
  },
  {
    id: "curso-instagram",
    name: "Instagram do Zero",
    description: "Como crescer e monetizar no Instagram partindo do zero.",
    type: "curso",
    categoryId: "cursos",
    banner: "linear-gradient(135deg, #2d0036 0%, #7c0099 50%, #ff6b35 100%)",
    lessons: [
      { id: "l1", title: "Configurando o perfil profissional", duration: "4:00", videoUrl: "#" },
      { id: "l2", title: "Estratégia de conteúdo", duration: "8:15", videoUrl: "#" },
      { id: "l3", title: "Reels que viralizam", duration: "11:30", videoUrl: "#" },
      { id: "l4", title: "Hashstags e descoberta", duration: "5:45", videoUrl: "#" },
      { id: "l5", title: "Monetizando a audiência", duration: "9:00", videoUrl: "#" },
      { id: "l6", title: "Parcerias e publi", duration: "6:20", videoUrl: "#" },
    ],
  },
  {
    id: "curso-canva",
    name: "Canva Turbo",
    description: "Domine o Canva e crie artes profissionais sem saber design.",
    type: "curso",
    categoryId: "cursos",
    banner: "linear-gradient(135deg, #0a2818 0%, #155724 50%, #dc2626 100%)",
    lessons: [
      { id: "l1", title: "Interface e ferramentas básicas", duration: "5:00", videoUrl: "#" },
      { id: "l2", title: "Templates e personalização", duration: "7:30", videoUrl: "#" },
      { id: "l3", title: "Criando posts para Instagram", duration: "9:00", videoUrl: "#" },
      { id: "l4", title: "Apresentações impactantes", duration: "8:15", videoUrl: "#" },
    ],
  },

  // ── PLANILHAS ────────────────────────────────────────────────────────────
  {
    id: "planilha-financeiro",
    name: "Controle Financeiro",
    description: "Controle receitas, despesas e projeções do negócio.",
    type: "planilha",
    categoryId: "planilhas",
    banner: "linear-gradient(135deg, #001a0a 0%, #003d1a 60%, #00b341 100%)",
    fileUrl: "#",
    size: "1.1 MB",
  },
  {
    id: "planilha-anuncios",
    name: "Gestão de Anúncios",
    description: "Acompanhe CPL, ROAS, CPC e performance de campanhas.",
    type: "planilha",
    categoryId: "planilhas",
    banner: "linear-gradient(135deg, #001020 0%, #002d5e 60%, #0066cc 100%)",
    fileUrl: "#",
    size: "980 KB",
  },
  {
    id: "planilha-editorial",
    name: "Calendário Editorial",
    description: "Planeje seu conteúdo para 90 dias com antecedência.",
    type: "planilha",
    categoryId: "planilhas",
    banner: "linear-gradient(135deg, #1a0a00 0%, #5e2d00 60%, #ff8c00 100%)",
    fileUrl: "#",
    size: "760 KB",
  },

  // ── E-BOOKS ──────────────────────────────────────────────────────────────
  {
    id: "ebook-trafego",
    name: "Guia de Tráfego Pago 2024",
    description: "Do zero ao avançado em Google Ads e Meta Ads.",
    type: "ebook",
    categoryId: "ebooks",
    banner: "linear-gradient(135deg, #0d0d0d 0%, #2a0a0a 60%, #dc2626 100%)",
    fileUrl: "#",
    size: "4.2 MB",
  },
  {
    id: "ebook-lancamento",
    name: "Lançamento Digital",
    description: "O passo a passo completo para lançar um produto digital.",
    type: "ebook",
    categoryId: "ebooks",
    banner: "linear-gradient(135deg, #0a0a1a 0%, #1a1a4a 60%, #6366f1 100%)",
    fileUrl: "#",
    size: "6.7 MB",
  },

  // ── TEMPLATES ────────────────────────────────────────────────────────────
  {
    id: "template-instagram",
    name: "Pack Instagram",
    description: "50 templates editáveis no Canva para posts e stories.",
    type: "template",
    categoryId: "templates",
    banner: "linear-gradient(135deg, #1a001a 0%, #4a0066 60%, #cc00ff 100%)",
    fileUrl: "#",
    size: "87 MB",
  },
  {
    id: "template-whatsapp",
    name: "Pack WhatsApp",
    description: "Artes prontas para divulgar produtos pelo WhatsApp.",
    type: "template",
    categoryId: "templates",
    banner: "linear-gradient(135deg, #001a0a 0%, #00401a 60%, #25d366 100%)",
    fileUrl: "#",
    size: "45 MB",
  },

  // ── FERRAMENTAS ──────────────────────────────────────────────────────────
  {
    id: "ferramenta-ia",
    name: "Kit Ferramentas de IA",
    description: "Lista curada de ferramentas de IA com prompts prontos.",
    type: "ferramenta",
    categoryId: "ferramentas",
    banner: "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 60%, #00d4ff 100%)",
    fileUrl: "#",
    size: "320 KB",
  },
  {
    id: "ferramenta-n8n",
    name: "Kit Automações N8N",
    description: "Fluxos prontos de automação para venda e atendimento.",
    type: "ferramenta",
    categoryId: "ferramentas",
    banner: "linear-gradient(135deg, #0a0a00 0%, #2a2a00 60%, #f59e0b 100%)",
    fileUrl: "#",
    size: "1.5 MB",
  },

  // ── INFOPRODUTOS ─────────────────────────────────────────────────────────
  {
    id: "info-mentor",
    name: "Método Mentor Digital",
    description: "Método completo para criar e vender mentorias online.",
    type: "pdf",
    categoryId: "infoprodutos",
    banner: "linear-gradient(135deg, #1a0000 0%, #4a0000 60%, #dc2626 100%)",
    fileUrl: "#",
    size: "2.8 MB",
  },
]

export const typeLabel: Record<ItemType, string> = {
  pdf:        "PDF",
  planilha:   "Planilha",
  curso:      "Curso",
  ferramenta: "Ferramenta",
  ebook:      "E-book",
  template:   "Template",
}

export const typeColor: Record<ItemType, string> = {
  pdf:        "bg-orange-900/60 text-orange-300",
  planilha:   "bg-green-900/60 text-green-300",
  curso:      "bg-red-900/60 text-red-300",
  ferramenta: "bg-cyan-900/60 text-cyan-300",
  ebook:      "bg-yellow-900/60 text-yellow-300",
  template:   "bg-purple-900/60 text-purple-300",
}
