import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '君智战略咨询 · 三角锥课程系统',
  description: '君智战略咨询 · 三角锥课程系统',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">{children}</body>
    </html>
  )
}
