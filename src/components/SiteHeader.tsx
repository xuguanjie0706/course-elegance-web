'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const imgLogo = 'https://www.figma.com/api/mcp/asset/c610eb94-9a7e-4952-894e-0a9c864b1cfe'
const imgChevron = 'https://www.figma.com/api/mcp/asset/b7a4e9d0-df1a-4fd0-ba67-750772eca132'
const imgChevronActive = 'https://www.figma.com/api/mcp/asset/879ea4f3-98f7-4e63-842e-d652cec7da14'
const imgAvatar = 'https://www.figma.com/api/mcp/asset/e95ce99c-300a-43ca-afa3-f9a44e38ac4e'

const NAV_ITEMS = [
  { href: '/deconstruct-pyramid', label: '解构·三角锥', showChevron: true },
  { href: '/chat', label: '智能问答', showChevron: false },
  { href: '/', label: '课程·风范', showChevron: true },
  { href: '/cooperation', label: '合作·联系', showChevron: true },
] as const

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 h-[53px] w-full bg-[rgba(0,0,0,0.25)] backdrop-blur-sm">
      <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between px-6 sm:px-10">
        <Link href="/deconstruct-pyramid" className="relative h-[23px] w-[57px] shrink-0">
          <Image src={imgLogo} alt="君智战略咨询" fill className="object-cover object-left" unoptimized />
        </Link>

        <nav className="flex items-center gap-8 sm:gap-[58px]" aria-label="主导航">
          {NAV_ITEMS.map(({ href, label, showChevron }) => {
            const active = isActive(pathname, href)
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2.5 text-[16px] tracking-[0.5px] transition-opacity hover:opacity-90 ${
                  active
                    ? 'bg-gradient-to-r from-[#ffeede] to-[#b4885d] bg-clip-text font-medium text-transparent'
                    : 'font-medium text-white'
                }`}
              >
                {label}
                {showChevron && (
                  <span className="relative inline-block h-[5px] w-[9px]">
                    <Image
                      src={active ? imgChevronActive : imgChevron}
                      alt=""
                      fill
                      className="object-contain"
                      unoptimized
                    />
                  </span>
                )}
              </Link>
            )
          })}
        </nav>

        <button
          type="button"
          className="flex shrink-0 items-center gap-3.5 text-white"
          aria-label="用户菜单"
        >
          <span className="relative size-[30px] overflow-hidden rounded-[4px]">
            <Image src={imgAvatar} alt="" fill className="object-cover" unoptimized />
          </span>
          <span className="text-[15px] font-medium tracking-[0.53px]">张亮</span>
          <span className="relative inline-block h-[5px] w-[9px]">
            <Image src={imgChevron} alt="" fill className="object-contain" unoptimized />
          </span>
        </button>
      </div>
    </header>
  )
}
