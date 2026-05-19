import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'The Curiosity Cubes Project — A Research Prototype for Early Years',
  description:
    'A research investigation into prototype play tools for early childhood settings. Hand-cast resin cubes encapsulating natural materials, botanicals, minerals, and other specimens. Developed with Husbands Bosworth CE Primary School.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-poppins grain">{children}</body>
    </html>
  )
}
