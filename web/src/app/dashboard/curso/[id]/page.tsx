import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, GraduationCap, PlayCircle } from "lucide-react"
import { getProductById } from "@/lib/db"

export default async function CursoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const course = await getProductById(id)

  if (!course || course.type !== "curso") notFound()

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#020611] text-white">
      <div className="ambient-grid pointer-events-none absolute inset-0 opacity-80" />
      <div className="ambient-orb absolute left-0 top-16 h-72 w-72 rounded-full bg-sky-500/14 blur-[130px]" />
      <div className="ambient-orb absolute bottom-0 right-0 h-96 w-96 rounded-full bg-blue-600/12 blur-[170px]" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 py-6 md:px-8">
        <div className="mb-8">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white/72 transition hover:bg-white/[0.07] hover:text-white"
          >
            <ArrowLeft size={15} strokeWidth={2.2} />
            Voltar para o acervo
          </Link>
        </div>

        <div className="grid flex-1 items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="glass-panel overflow-hidden rounded-[36px] border border-white/10">
            <div className="relative aspect-video overflow-hidden border-b border-white/8 bg-[linear-gradient(180deg,rgba(12,24,47,0.8),rgba(5,10,21,0.95))]">
              {course.banner_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={course.banner_url} alt={course.name} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.28),transparent_52%),linear-gradient(180deg,#091120,#040813)]">
                  <div className="flex h-20 w-20 items-center justify-center rounded-[28px] border border-white/10 bg-sky-400/10">
                    <GraduationCap size={36} strokeWidth={1.6} className="text-sky-300" />
                  </div>
                </div>
              )}
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.08),rgba(2,6,23,0.22)_42%,rgba(2,6,23,0.85)_100%)]" />
              <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-200">
                <PlayCircle size={12} strokeWidth={2.3} />
                Curso
              </div>
            </div>

            <div className="p-6 md:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/34">Experiencia Acervoaki</p>
              <h1 className="mt-3 font-[var(--font-display)] text-3xl font-bold leading-tight text-white md:text-4xl">
                {course.name}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/52">
                {course.description || "Curso disponivel no acervo com visual reformulado, destaque premium e acesso rapido ao conteudo."}
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/32">Tipo</p>
                  <p className="mt-2 text-base font-bold text-white">Curso</p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/32">Status</p>
                  <p className="mt-2 text-base font-bold text-white">Disponivel</p>
                </div>
                <div className="rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/32">Tema</p>
                  <p className="mt-2 text-base font-bold text-white">Futurista</p>
                </div>
              </div>
            </div>
          </section>

          <aside className="glass-panel rounded-[36px] border border-white/10 p-6 md:p-8">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/52">
              <GraduationCap size={12} strokeWidth={2.3} className="text-sky-300" />
              Acesso rapido
            </div>

            <h2 className="text-2xl font-bold text-white">Abrir o curso agora</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/50">
              O fluxo foi mantido, mas com uma camada visual mais premium para acompanhar a nova experiencia do dashboard.
            </p>

            <div className="mt-8 rounded-[28px] border border-white/10 bg-[linear-gradient(135deg,rgba(13,24,44,0.94),rgba(8,13,25,0.84))] p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/32">Pronto para assistir</p>
              <p className="mt-2 text-lg font-bold text-white">Acesso em um clique</p>
              <p className="mt-2 text-sm text-white/48">Abertura direta do link do curso com a nova identidade visual do Acervoaki.</p>
            </div>

            <div className="mt-8">
              {course.file_url ? (
                <a
                  href={course.file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex w-full items-center justify-center gap-2 rounded-[24px] border border-sky-400/20 bg-[linear-gradient(135deg,rgba(59,130,246,0.95),rgba(14,165,233,0.95))] px-5 py-4 text-base font-bold text-white shadow-[0_18px_45px_rgba(37,99,235,0.28)] transition hover:translate-y-[-1px] hover:brightness-110"
                >
                  Acessar curso
                  <ArrowUpRight size={18} strokeWidth={2.4} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                <div className="flex w-full items-center justify-center rounded-[24px] border border-white/10 bg-white/[0.04] px-5 py-4 text-sm font-medium text-white/42">
                  Link de acesso nao disponivel
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
