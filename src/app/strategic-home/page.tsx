import { redirect } from 'next/navigation'

/** 战略首页已迁至 /，保留旧链接重定向 */
export default function StrategicHomeRedirect() {
  redirect('/')
}
