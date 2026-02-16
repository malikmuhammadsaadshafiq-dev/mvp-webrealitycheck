import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'WebRealityCheck - Design Constraint Validator',
  description: 'Instant design constraint validator that checks if UI mockups are actually buildable',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-black text-cyan-50">{children}</body>
    </html>
  )
}