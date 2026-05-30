import SiteFooter, { SITE_FOOTER_HEIGHT } from '@/components/SiteFooter'
import SiteHeader from '@/components/SiteHeader'

export { SITE_FOOTER_HEIGHT }

type FigmaPageLayoutProps = {
  children: React.ReactNode
  /** 是否展示统一页脚，默认 true */
  showFooter?: boolean
  /** 页脚额外 class，如 chat 落地页 `-mt-[var(--chat-landing-overlap)]` */
  footerClassName?: string
}

export default function FigmaPageLayout({
  children,
  showFooter = true,
  footerClassName,
}: FigmaPageLayoutProps) {
  return (
    <div className="flex min-h-svh flex-col bg-[#0c1116]">
      <SiteHeader />
      <main className="relative -mt-[53px] mx-auto flex min-h-0 w-full max-w-[1440px] flex-1 flex-col pt-[53px]">
        {children}
      </main>
      {showFooter && <SiteFooter className={footerClassName} />}
    </div>
  )
}
