"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Logo from "@/components/Logo"

export default function SignupPage() {
  const [email, setEmail]       = useState("")
  const [password, setPassword] = useState("")
  const [error, setError]       = useState("")
  const [loading, setLoading]   = useState(false)
  const router   = useRouter()
  const supabase = createClient()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) { setError(error.message); setLoading(false); return }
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
              Pagamento único · Acesso vitalício
            </span>
          </div>
          <h2 className="text-4xl font-bold text-white leading-tight tracking-tight">
            Leve vantagem<br />de uma vez<br />
            <span className="text-red-400">por todas.</span>
          </h2>
          <p className="text-gray-400 text-base leading-relaxed max-w-sm">
            Um pagamento único dá acesso a todo o arsenal — cursos, planilhas, e-books, templates e ferramentas.
          </p>
        </div>

        {/* Itens inclusos */}
        <div className="flex flex-col gap-3">
          {[
            "✓  Cursos completos de tráfego, copy e Instagram",
            "✓  Planilhas de controle financeiro e anúncios",
            "✓  Templates prontos para Instagram e WhatsApp",
            "✓  Kits de IA e automações N8N",
          ].map((item) => (
            <p key={item} className="text-sm text-gray-400">{item}</p>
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
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Criar acesso</h1>
            <p className="text-sm text-gray-500 mt-1">Pagamento único. Acesso vitalício.</p>
          </div>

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
                placeholder="Mínimo 6 caracteres"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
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
              {loading ? "Criando conta..." : "Criar conta →"}
            </button>

            <p className="text-[10px] text-center text-gray-400 leading-relaxed">
              Ao criar sua conta você concorda com os termos de uso.
            </p>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-500">
              Já tem conta?{" "}
              <Link href="/login" className="text-red-600 hover:text-red-700 font-semibold transition-colors">
                Entrar
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
