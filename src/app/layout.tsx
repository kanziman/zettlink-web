import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Zettlink',
  description: '개인 지식 아카이브',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-gray-50">
        <header className="bg-white border-b sticky top-0 z-50">
          <div className="container mx-auto px-4 py-3 flex items-center justify-between">
            <a href="/" className="text-xl font-bold tracking-tight">Zettlink</a>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  )
}
