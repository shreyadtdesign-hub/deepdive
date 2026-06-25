import type { Metadata } from 'next'
import { fraunces, spaceGrotesk } from '@/lib/tokens'
import './globals.css'

export const metadata: Metadata = {
  title: 'DiveIn',
  description: 'DiveIn',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${fraunces.variable} ${spaceGrotesk.variable} antialiased`}>
        {children}
      </body>
    </html>
  )
}
