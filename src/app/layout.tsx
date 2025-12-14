import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '10+ Years. One Bond.',
  description: 'A birthday surprise for my best friend',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  )
}