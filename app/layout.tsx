import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FloatingWhatsApp from '@/components/FloatingWhatsApp'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'DMABE - Gestão de Benefícios Empresariais | Administração e Cobrança',
  description: 'Especialistas em gestão de benefícios corporativos. Reduza burocracia, ganhe tempo e ofereça mais qualidade de vida aos seus colaboradores com uma gestão especializada em Belo Horizonte.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  )
}


