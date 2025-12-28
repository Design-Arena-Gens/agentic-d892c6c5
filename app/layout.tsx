import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'JARVIS - Personal AI Assistant',
  description: 'Your intelligent assistant for phone control, scheduling, and more',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-jarvis-darker text-white">{children}</body>
    </html>
  )
}
