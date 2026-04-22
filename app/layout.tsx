import './globals.css'
import { Inter } from 'next/font/google'
import { cn } from '../lib/utils'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'İman Hakikatleri - Risale-i Nur Platformu',
  description: 'Risale-i Nur eserleri odaklı iman hakikatlerini keşfedin',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <body className={cn('min-h-screen bg-background font-sans antialiased', inter.className)}>
        {children}
      </body>
    </html>
  )
}
