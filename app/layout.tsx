import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'v0 App',
  description: 'Created with v0',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
        <script type="text/javascript" src="//cdn.tsyndicate.com/sdk/v1/bi.js" data-ts-spot="955ca5b387ee48d4b0a1b02b425f6229" data-ts-width="728" data-ts-height="90" data-ts-subid="{subid}" data-ts-categories="{categories}" async defer></script>
      </head>
      <body>
        {children}
        <Analytics />
        <script type="text/javascript" src="//cdn.tsyndicate.com/sdk/v1/bi.js" data-ts-spot="955ca5b387ee48d4b0a1b02b425f6229" data-ts-width="728" data-ts-height="90" data-ts-subid="{subid}" data-ts-categories="{categories}" async defer></script>
      </body>
    </html>
  )
}
