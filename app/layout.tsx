import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'TerraTender',
  description: 'Markkinapaikka viheralan tuotteille ja palveluille',
  icons: {
    icon: '/favicon.ico',
  },
  metadataBase: new URL('https://terratender.fi'),
  alternates: {
    canonical: '/',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

