import React from 'react'
import './styles.css'
import { ThemeProvider } from '@/components/theme-provider'
import Navbar from '@/components/Navbar'
import Footer from '@/components/footer'
import { DM_Sans, Playfair_Display } from 'next/font/google'
import { cn } from '@/lib/utils'

const dmSans = DM_Sans({
  variable: '--font-sans',
  subsets: ['latin'],
})

const playfairDisplay = Playfair_Display({
  variable: '--font-serif',
  subsets: ['latin'],
})

export const metadata = {
  description: 'A blank template using Payload in a Next.js app.',
  title: 'Payload Blank Template',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          'flex flex-col min-h-screen antialiased',
          dmSans.variable,
          playfairDisplay.variable,
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
