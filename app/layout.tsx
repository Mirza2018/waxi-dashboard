import React from "react"
import type { Metadata } from 'next'
import { Onest, Playfair_Display } from 'next/font/google'

import './globals.css'

const onest = Onest({ 
  subsets: ['latin'],
  variable: '--font-onest',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'WAXI Admin Dashboard',
  description: 'Raffle Platform Admin Dashboard',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${onest.variable} ${playfair.variable} font-onest antialiased`}>
        {children}
      </body>
    </html>
  )
}
