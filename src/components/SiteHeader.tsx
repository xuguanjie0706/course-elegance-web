'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useAuth } from '@/context/AuthContext'

import './site-header.css'

const imgLogo = 'https://www.figma.com/api/mcp/asset/c610eb94-9a7e-4952-894e-0a9c864b1cfe'
const imgChevron = 'https://www.figma.com/api/mcp/asset/b7a4e9d0-df1a-4fd0-ba67-750772eca132'
const imgChevronActive = 'https://www.figma.com/api/mcp/asset/879ea4f3-98f7-4e63-842e-d652cec7da14'
const imgAvatar = 'https://www.figma.com/api/mcp/asset/e95ce99c-300a-43ca-afa3-f9a44e38ac4e'

const NAV_ITEMS = [
  { href: '/deconstruct-pyramid', label: '解构·三角锥', showChevron: true },
  { href: '/chat', label: '智囊·问答', showChevron: false },
  { href: '/', label: '课程·风范', showChevron: true },
  { href: '/cooperation', label: '合作·联系', showChevron: true },
] as const

function isActive(pathname: string, href: string) {
  if (href === '/') {
    return pathname === '/'
  }
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function SiteHeader() {
  const pathname = usePathname()
  const { isLoggedIn, userName, openLoginModal, openLogoutModal } = useAuth()
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y =
        window.scrollY ||
        document.documentElement.scrollTop ||
        document.body.scrollTop
      setScrolled(y > 0)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}
    >
      <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between px-6 sm:px-10">
        <Link
          href="/deconstruct-pyramid"
          className="block h-[24px] w-[57px] shrink-0 py-0.5"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgLogo} alt="君智战略咨询" className="block h-full w-auto max-w-none" />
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

        <div className="relative z-[60]">
          <button
            type="button"
            className={`flex shrink-0 cursor-pointer items-center gap-3.5 text-white ${
              isLoggedIn ? 'site-header__user-badge' : ''
            }`}
            aria-label={isLoggedIn ? '用户菜单' : '登录'}
            aria-haspopup={isLoggedIn ? 'menu' : 'dialog'}
            onClick={() => {
              if (isLoggedIn) {
                setUserMenuOpen((open) => !open)
              } else {
                openLoginModal()
              }
            }}
          >
            <span className="relative size-[30px] overflow-hidden rounded-[4px]">
              <Image src={imgAvatar} alt="" fill className="object-cover" unoptimized />
            </span>
            <span className="text-[15px] font-medium tracking-[0.53px]">
              {isLoggedIn ? userName : '登录'}
            </span>
            <span className="relative inline-block h-[5px] w-[9px]">
              <Image src={imgChevron} alt="" fill className="object-contain" unoptimized />
            </span>
          </button>

          {isLoggedIn && userMenuOpen && (
            <div className="absolute right-0 top-full z-50 mt-2 min-w-[120px] overflow-hidden rounded-[6px] border border-[#9d774e]/40 bg-[#1a1f26] py-1 shadow-lg">
              <button
                type="button"
                className="w-full px-4 py-2 text-left text-[14px] text-white hover:bg-white/5"
                onClick={() => {
                  setUserMenuOpen(false)
                  openLogoutModal()
                }}
              >
                退出登录
              </button>
            </div>
          )}
        </div>
      </div>

    </header>
  )
}
