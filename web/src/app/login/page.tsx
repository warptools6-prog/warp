"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Logo from "@/components/Logo"

export default function LoginPage() {
  const [email, setEmail]       = useState("")
  const [password, setPassword] = useState("")
  const [error, setError]       = useState("")
  const [loading, setLoading]   = useState(false)
  const router   = useRouter()
  const supabase = createClient()
  const isDevMode =
    process.env.NODE_ENV !== "production" ||
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) { setError("Email ou senha incorretos."); setLoading(false); return }
    router.push("/dashboard")
  }

  function handleDevLogin() {
    setError("")
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen flex">

      {/* Painel esquerdo — marca */}
      <div className="hidden lg:flex lg:w-[45%] bg-gray-900 flex-col justify-between p-12">
        <Logo size={32} />

        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
            <span className="text-xs font-semibold text-white/70 uppercase tracking-wide">
              100+ itens disponíveis
            </span>
          </div>
          <h2 className="text-4xl font-bold text-white leading-tight tracking-tight">
            Tudo que você precisa<br />para o digital,<br />
            <span className="text-red-400">de uma vez.</span>
          </h2>
          <p className="text-gray-400 text-base leading-relaxed max-w-sm">
            Acesse cursos, planilhas, e-books, templates e ferramentas. Pagamento único, acesso vitalício.
          </p>
        </div>

        <div className="flex items-center gap-6">
          {[
            { value: "100+", label: "Itens" },
            { value: "1x",   label: "Pagamento" },
            { value: "∞",    label: "Acesso" },
          ].map((s, i) => (
            <div key={s.label} className="flex items-center gap-6">
              {i > 0 && <div className="w-px h-8 bg-white/10" />}
              <div>
                <p className="text-xl font-bold text-white">{s.value}</p>
                <p className="text-xs text-gray-500">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Painel direito — formulário */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-white">
        <div className="w-full max-w-sm animate-entry">

          {/* Logo mobile */}
          <div className="lg:hidden mb-8">
            <Logo size={36} />
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Entrar</h1>
            <p className="text-sm text-gray-500 mt-1">Acesse seu acervo completo.</p>
          </div>

          {isDevMode && (
            <div className="mb-5 rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sky-700">
                    Modo desenvolvimento
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-sky-900">
                    Use o acesso rápido para entrar no dashboard sem autenticação real enquanto estamos desenvolvendo.
                  </p>
                </div>
                <span className="rounded-full bg-sky-100 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-sky-700">
                  Dev
                </span>
              </div>

              <button
                type="button"
                onClick={handleDevLogin}
                className="mt-3 w-full rounded-xl border border-sky-300 bg-white px-4 py-3 text-sm font-semibold text-sky-700 transition hover:border-sky-400 hover:bg-sky-100"
              >
                Entrar com login rápido
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                Email
              </label>
              <input
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="input-base rounded-xl px-4 py-3 text-sm"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                Senha
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="input-base rounded-xl px-4 py-3 text-sm"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2.5">
                <svg className="w-4 h-4 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12A9 9 0 1 1 3 12a9 9 0 0 1 18 0z" />
                </svg>
                <p className="text-xs text-red-600 font-medium">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-gradient mt-1 py-3.5 rounded-xl text-sm font-semibold"
            >
              {loading ? "Entrando..." : "Entrar →"}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-500">
              Não tem conta?{" "}
              <Link href="/signup" className="text-red-600 hover:text-red-700 font-semibold transition-colors">
                Criar acesso
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
