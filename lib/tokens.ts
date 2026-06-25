import { Fraunces, Space_Grotesk } from 'next/font/google'

export const colors = {
  ink: '#04101A',
  abyss: '#071C2C',
  foam: '#EAF3F1',
  coral: '#E2784A',
  glow: '#8FD3E8',
} as const

export const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

export const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})
