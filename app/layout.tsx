import React from "react"
import type { Metadata } from 'next'
import { Onest, Playfair_Display } from 'next/font/google'

import './globals.css'
import ClientLayout from "./ClientLayout"

const onest = Onest({ 
  subsets: ['latin'],
  variable: '--font-onest',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: "WAXI Admin Dashboard",
  description: "Admin Dashboard for WAXI App Management",
  generator: "Mirza",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${onest.variable} ${playfair.variable} font-onest antialiased`}
      >
        <ClientLayout> {children}</ClientLayout>
      </body>
    </html>
  );
}
