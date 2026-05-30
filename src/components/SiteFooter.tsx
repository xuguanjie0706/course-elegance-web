'use client'

import Image from 'next/image'
import Link from 'next/link'

/** 与 Figma menu1 footer 一致的内容区高度 */
export const SITE_FOOTER_HEIGHT = 553

const imgFooterWave = 'https://www.figma.com/api/mcp/asset/debcd19c-aa99-41b1-a730-470dcf8bea3f'
const imgFooterLogo = 'https://www.figma.com/api/mcp/asset/44c5e16b-41d6-4b7a-8b1a-6914f75d8a97'

const FOOTER_NAV = [
  { href: '/deconstruct-pyramid-v2', label: '结构·三角锥' },
  { href: '/chat', label: '智囊·问答' },
  { href: '/highlights', label: '课程·风范' },
  { href: '/cooperation', label: '合作·联系' },
] as const

export default function SiteFooter({ className }: { className?: string }) {
  return (
    <footer
      className={`w-full overflow-x-clip bg-[#0c1116] ${className ?? ''}`.trim()}
      data-name="site-footer"
    >
      <div className="relative mx-auto h-[553px] w-full max-w-[1440px]">
        {/* 波浪背景：限制在 1440 内，避免横向溢出 */}
        <div className="absolute inset-0 overflow-hidden mix-blend-screen opacity-40" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt=""
            src={imgFooterWave}
            className="absolute top-0 -left-[2.52%] h-[168.17%] w-[115.32%] max-w-none object-cover"
          />
        </div>

        {/* Figma 定位：logo top=412px，nav top=473px（相对 footer 容器） */}
        <div className="relative z-10 h-full px-4">
          <div className="absolute left-1/2 top-[412px] h-[24px] w-[137px] -translate-x-1/2">
            <Image
              src={imgFooterLogo}
              alt="君智 | 战略品"
              fill
              className="object-contain object-center"
              unoptimized
              sizes="137px"
            />
          </div>

          <nav
            className="-translate-x-1/2 absolute left-1/2 top-[473px] flex w-[310px] items-center gap-[20px] whitespace-nowrap font-['PingFang_SC:Medium'] text-[15px] tracking-[0.53px] text-white uppercase"
            aria-label="页脚导航"
          >
            {FOOTER_NAV.map(({ href, label }) => {
              return (
                <Link
                  key={href}
                  href={href}
                  className="leading-6"
                >
                  {label}
                </Link>
              )
            })}
          </nav>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-20 flex h-9 items-center justify-center bg-[#0c1116] px-4">
          <p className="text-center text-[10px] leading-normal text-white">
            © 2024 君智战略咨询 · 三角锥课程系统
          </p>
        </div>
      </div>
    </footer>
  )
}
