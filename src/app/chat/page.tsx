import SiteFooter from '@/components/SiteFooter'
import SiteHeader from '@/components/SiteHeader'
import SmartQaExperience from '@/components/chat/SmartQaExperience'

/**
 * Figma: menu2-智能问答 / menu2-对话（同页交互）
 * 页脚与全站统一，画板高度由 SmartQaExperience 按状态控制
 */
export default function ChatPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0c1116]">
      <SiteHeader />
      <main className="relative -mt-[53px] mx-auto w-full max-w-[1440px] overflow-x-hidden pt-[53px]">
        <SmartQaExperience />
      </main>
      <SiteFooter />
    </div>
  )
}
