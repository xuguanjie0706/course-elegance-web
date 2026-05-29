import SiteFooter, { SITE_FOOTER_HEIGHT } from '@/components/SiteFooter'
import SiteHeader from '@/components/SiteHeader'

export { SITE_FOOTER_HEIGHT }

type FigmaPageLayoutProps = {
  children: React.ReactNode
  /** Figma 画板内容区高度（px，不含页脚） */
  canvasHeight: number
  /** 是否展示统一页脚，默认 true */
  showFooter?: boolean
}

export default function FigmaPageLayout({
  children,
  canvasHeight,
  showFooter = true,
}: FigmaPageLayoutProps) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0c1116]">
      <SiteHeader />
      <main
        className="relative -mt-[53px] mx-auto w-full max-w-[1440px] overflow-x-hidden pt-[53px]"
        style={{ height: canvasHeight, minHeight: canvasHeight }}
      >
        {children}
      </main>
      {showFooter && <SiteFooter />}
    </div>
  )
}
