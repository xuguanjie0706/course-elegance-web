import { redirect } from 'next/navigation'

/** 精彩掠影已作为首页，旧链接重定向到 / */
export default function HighlightsPage() {
  redirect('/')
}
