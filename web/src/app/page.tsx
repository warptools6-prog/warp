import Link from "next/link"
import Logo from "@/components/Logo"

// â”€â”€â”€ dados estÃ¡ticos â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

const previewItems = [
  { icon: "ðŸŽ“", name: "TrÃ¡fego Pago do Zero",    type: "Curso",      iconBg: "bg-red-50",     badge: "bg-red-50 text-red-700"     },
  { icon: "ðŸ“Š", name: "GestÃ£o de AnÃºncios",       type: "Planilha",   iconBg: "bg-emerald-50", badge: "bg-emerald-50 text-emerald-700" },
  { icon: "ðŸ“š", name: "Guia de TrÃ¡fego 2024",     type: "E-book",     iconBg: "bg-amber-50",   badge: "bg-amber-50 text-amber-700"  },
  { icon: "âš™ï¸", name: "Kit Ferramentas de IA",   type: "Ferramenta", iconBg: "bg-sky-50",     badge: "bg-sky-50 text-sky-700"      },
  { icon: "ðŸ—‚ï¸", name: "Pack Instagram",          type: "Template",   iconBg: "bg-violet-50",  badge: "bg-violet-50 text-violet-700"},
]

const categories = [
  { icon: "ðŸŽ“", name: "Cursos",       count: "4 cursos",    desc: "Do zero ao avanÃ§ado em trÃ¡fego pago, copywriting e Instagram." },
  { icon: "ðŸ“Š", name: "Planilhas",    count: "3 planilhas", desc: "Controle financeiro, gestÃ£o de anÃºncios e calendÃ¡rio editorial." },
  { icon: "ðŸ“š", name: "E-books",      count: "2 e-books",   desc: "Guias completos e diretos sobre marketing digital e lanÃ§amentos." },
  { icon: "ðŸ—‚ï¸", name: "Templates",   count: "2 packs",     desc: "Artes prontas e editÃ¡veis para Instagram, WhatsApp e mais." },
  { icon: "âš™ï¸", name: "Ferramentas", count: "2 kits",      desc: "Kits de IA, automaÃ§Ãµes N8N e ferramentas prontas para uso." },
  { icon: "ðŸ“¦", name: "Infoprodutos", count: "1 mÃ©todo",    desc: "MÃ©todos e sistemas validados para criar e vender no digital." },
]

const steps = [
  { num: "01", title: "Compre uma vez",      desc: "Pagamento Ãºnico via cartÃ£o ou Pix. Sem mensalidade, sem renovaÃ§Ã£o, sem surpresa." },
  { num: "02", title: "Acesse tudo",         desc: "Biblioteca completa liberada imediatamente. FaÃ§a login e comece a usar." },
  { num: "03", title: "Aplique no negÃ³cio",  desc: "ConteÃºdo prÃ¡tico e direto ao ponto. Sem teoria desnecessÃ¡ria, sÃ³ o que funciona." },
]

// â”€â”€â”€ componentes internos â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold text-red-600 uppercase tracking-widest mb-3">
      {children}
    </p>
  )
}

// â”€â”€â”€ pÃ¡gina â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">

      {/* â”€â”€ Nav â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Logo size={34} />
          <nav className="flex items-center gap-2">
            <Link
              href="/login"
              className="text-sm text-gray-500 hover:text-gray-900 transition-colors px-4 py-2 rounded-lg hover:bg-gray-50"
            >
              Entrar
            </Link>
            <Link
              href="/signup"
              className="btn-gradient text-sm font-medium px-5 py-2.5 rounded-lg"
            >
              Garantir Acesso
            </Link>
          </nav>
        </div>
      </header>

      <main>

        {/* â”€â”€ Hero â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <section className="max-w-6xl mx-auto px-6 pt-20 pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* texto */}
            <div className="space-y-8 animate-entry">
              <div className="inline-flex items-center gap-2 bg-red-50 border border-red-100 rounded-full px-4 py-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                <span className="text-xs font-semibold text-red-700 uppercase tracking-wide">
                  100+ itens disponÃ­veis
                </span>
              </div>

              <div className="space-y-5">
                <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900 leading-[1.1]">
                  Tudo que vocÃª precisa<br className="hidden sm:block" />
                  para o digital,{" "}
                  <span className="text-gradient-main">de uma vez.</span>
                </h1>
                <p className="text-lg text-gray-500 leading-relaxed max-w-lg">
                  Infoprodutos, planilhas, cursos e ferramentas para empreendedores
                  digitais. Um pagamento Ãºnico. Acesso para sempre.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/signup"
                  className="btn-gradient px-8 py-3.5 rounded-xl text-sm font-semibold text-center"
                >
                  Garantir Meu Acesso â†’
                </Link>
                <Link
                  href="/login"
                  className="btn-outline-glow px-8 py-3.5 rounded-xl text-sm font-medium text-center"
                >
                  JÃ¡ tenho conta
                </Link>
              </div>

              {/* nÃºmeros */}
              <div className="flex items-center gap-8 pt-2">
                {[
                  { value: "100+", label: "Itens no acervo" },
                  { value: "1x",   label: "Pagamento Ãºnico" },
                  { value: "âˆž",    label: "Acesso vitalÃ­cio" },
                ].map((s, i) => (
                  <div key={s.label} className="flex items-center gap-8">
                    {i > 0 && <div className="w-px h-8 bg-gray-200" />}
                    <div>
                      <p className="text-2xl font-bold text-gray-900 leading-none">{s.value}</p>
                      <p className="text-xs text-gray-400 mt-1">{s.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* mockup do produto */}
            <div
              className="hidden lg:block animate-entry"
              style={{ animationDelay: "0.15s" }}
            >
              <div className="relative">
                <div className="skeuo-shell rounded-2xl overflow-hidden">
                  {/* barra de browser */}
                  <div className="bg-gray-50 border-b border-gray-100 px-4 py-3 flex items-center gap-3">
                    <div className="flex gap-1.5">
                      {["bg-red-300", "bg-yellow-300", "bg-green-300"].map((c) => (
                        <div key={c} className={`w-2.5 h-2.5 rounded-full ${c}`} />
                      ))}
                    </div>
                    <div className="flex-1 bg-white border border-gray-200 rounded-md px-3 py-1">
                      <p className="text-[10px] text-gray-400 text-center">app.acervoaki.com/dashboard</p>
                    </div>
                  </div>

                  {/* lista de itens */}
                  <div className="p-5 space-y-1.5">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                      <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
                        Acervo â€” 100+ itens
                      </span>
                    </div>
                    {previewItems.map((item, i) => (
                      <div
                        key={item.name}
                        className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors cursor-default animate-entry"
                        style={{ animationDelay: `${0.2 + i * 0.07}s` }}
                      >
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-base shrink-0 ${item.iconBg}`}>
                          {item.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-gray-800 truncate">{item.name}</p>
                          <p className="text-[10px] text-gray-400">{item.type}</p>
                        </div>
                        <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${item.badge}`}>
                          {item.type}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* floating badge */}
                <div
                  className="absolute -bottom-5 -right-5 skeuo-shell rounded-2xl px-5 py-3.5 flex items-center gap-3 animate-entry"
                  style={{ animationDelay: "0.45s" }}
                >
                  <div className="w-9 h-9 rounded-xl bg-red-50 flex items-center justify-center text-base">
                    âœ“
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-900">Acesso vitalÃ­cio</p>
                    <p className="text-[10px] text-gray-400">Pague uma vez, acesse pra sempre</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* â”€â”€ Divisor â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <div className="max-w-6xl mx-auto px-6">
          <hr className="border-gray-100" />
        </div>

        {/* â”€â”€ O que estÃ¡ incluso â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <section className="max-w-6xl mx-auto px-6 py-24">
          <div className="text-center mb-14">
            <SectionLabel>O que estÃ¡ incluso</SectionLabel>
            <h2 className="text-4xl font-bold text-gray-900 tracking-tight leading-tight">
              Tudo que vocÃª precisa,<br className="hidden sm:block" /> numa compra sÃ³
            </h2>
            <p className="text-gray-500 mt-4 max-w-lg mx-auto leading-relaxed">
              Sem precisar comprar curso por curso, planilha por planilha.
              Todo o arsenal em um Ãºnico lugar, por um Ãºnico preÃ§o.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((cat) => (
              <div
                key={cat.name}
                className="skeuo-card-inner rounded-xl p-6 transition-all duration-200 hover:border-red-200 hover:shadow-md group"
              >
                <div className="text-3xl mb-4">{cat.icon}</div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-base font-semibold text-gray-900 group-hover:text-red-600 transition-colors">
                    {cat.name}
                  </h3>
                  <span className="text-[10px] font-semibold text-red-600 bg-red-50 px-2 py-0.5 rounded-full shrink-0 mt-0.5">
                    {cat.count}
                  </span>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed">{cat.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* â”€â”€ Como funciona â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <section className="bg-gray-50">
          <div className="max-w-6xl mx-auto px-6 py-24">
            <div className="text-center mb-14">
              <SectionLabel>Como funciona</SectionLabel>
              <h2 className="text-4xl font-bold text-gray-900 tracking-tight">Simples assim</h2>
              <p className="text-gray-500 mt-4">Sem complicaÃ§Ã£o, sem burocracia, sem mensalidade.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {steps.map((step) => (
                <div key={step.num} className="flex flex-col gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white border border-gray-200 shadow-sm flex items-center justify-center">
                    <span className="text-sm font-bold text-red-600">{step.num}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* â”€â”€ CTA final â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
        <section className="max-w-6xl mx-auto px-6 py-24">
          <div className="bg-gray-900 rounded-2xl px-8 py-16 text-center">
            <SectionLabel>
              <span className="text-red-400">Pronto para comeÃ§ar?</span>
            </SectionLabel>
            <h2 className="text-4xl font-bold text-white tracking-tight mb-4">
              Leve vantagem de uma vez por todas
            </h2>
            <p className="text-gray-400 mb-8 max-w-md mx-auto leading-relaxed">
              Acesse mais de 100 recursos por um preÃ§o menor do que qualquer curso
              avulso do mercado. Pague uma vez, acesse para sempre.
            </p>
            <Link
              href="/signup"
              className="btn-gradient inline-flex items-center justify-center px-10 py-4 rounded-xl text-sm font-semibold"
            >
              Garantir Acesso Agora â†’
            </Link>
            <p className="text-xs text-gray-600 mt-5">
              Pagamento Ãºnico Â· Acesso imediato Â· Sem mensalidade
            </p>
          </div>
        </section>

      </main>

      {/* â”€â”€ Footer â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <footer className="border-t border-gray-100 py-8 mt-auto">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Logo size={26} />
          <p className="text-xs text-gray-400">Â© 2025 Acervoaki. Todos os direitos reservados.</p>
        </div>
      </footer>

    </div>
  )
}

