import { redirect } from 'next/navigation'

/** 对话已合并至 /chat 单页交互，保留路由做兼容跳转 */
export default function ChatDialogueRedirect() {
  redirect('/chat')
}
