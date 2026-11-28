import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API 目录 - 嘉林资产',
}

export const viewport: Viewport = {
  themeColor: '#000',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <meta name="apple-mobile-web-app-title" content="API 目录" />
      </head>
      <body>{children}</body>
    </html>
  )
}