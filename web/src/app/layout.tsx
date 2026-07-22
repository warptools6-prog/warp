import type { Metadata } from "next"
import { Outfit, Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/ThemeProvider"

const display = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
})

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Acervoaki",
  description: "Tudo que voce precisa para o digital em um unico acervo.",
  icons: {
    icon: [{ url: "/acervoaki-mark.png", type: "image/png" }],
    apple: "/acervoaki-mark.png",
    shortcut: "/acervoaki-mark.png",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`h-full ${display.variable} ${sans.variable}`}>
      <body className={`${sans.className} min-h-full flex flex-col antialiased bg-[#05030a] text-white`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
