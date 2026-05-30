import FigmaPageLayout from '@/components/FigmaPageLayout'
import SmartQaExperience from '@/components/chat/SmartQaExperience'

/**
 * Figma: menu2-智能问答 / menu2-对话（同页交互）
 */
export default function ChatPage() {
  return (
    <FigmaPageLayout showFooter={false}>
      <SmartQaExperience />
    </FigmaPageLayout>
  )
}
