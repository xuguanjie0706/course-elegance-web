import SiteFooter, { SITE_FOOTER_HEIGHT } from '@/components/SiteFooter'
import SiteHeader from '@/components/SiteHeader'

export { SITE_FOOTER_HEIGHT }

type FigmaPageLayoutProps = {
  children: React.ReactNode
  /** 是否展示统一页脚，默认 true */
  showFooter?: boolean
  /** 页脚额外 class，如 chat 落地页 `-mt-[var(--chat-landing-overlap)]` */
  footerClassName?: string
  /** 主内容区是否撑满剩余视口（首页等短页面可设为 false，避免页脚上方的空白） */
  mainGrow?: boolean
  /** 是否与固定顶栏重叠（首页设为 false，避免 backdrop-filter 把正文糊成毛玻璃） */
  overlapHeader?: boolean
}

export default function FigmaPageLayout({
  children,
  showFooter = true,
  footerClassName,
  mainGrow = true,
  overlapHeader = true,
}: FigmaPageLayoutProps) {
  return (
    <div className="flex min-h-svh flex-col bg-[#0c1116]">
      <SiteHeader />
      <main
        className={`relative mx-auto flex w-full max-w-[1440px] flex-col ${
          overlapHeader ? '-mt-[53px] pt-[53px]' : 'pt-[var(--site-header-height)]'
        } ${mainGrow ? 'min-h-0 flex-1' : 'shrink-0'}`}
      >
        {children}
      </main>
      {showFooter && <SiteFooter className={footerClassName} />}
    </div>
  )
}
