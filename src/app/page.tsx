import FigmaPageLayout from '@/components/FigmaPageLayout'
import StrategicHomePage from '@/components/figma/StrategicHomePage'

/**
 * 首页：三角锥战略制高点
 * Figma: https://www.figma.com/design/TRudJIMNX6KYi9fQkT1vKf/Untitled?node-id=21-3651
 */
export default function Home() {
  return (
    <FigmaPageLayout mainGrow={false} overlapHeader={false} showFooter={false}>
      <StrategicHomePage />
    </FigmaPageLayout>
  )
}
