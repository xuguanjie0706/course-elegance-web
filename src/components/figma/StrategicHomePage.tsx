'use client'

import Link from 'next/link'

import Pyramid3D, { DEFAULT_SHOWCASE_VIEW } from '@/components/deconstruct/Pyramid3D'
import HomeTrustBadges from '@/components/figma/HomeTrustBadges'
import homeBg from '@/assets/home.png'
import { imgVector3_cdd8788b as imgVector3, imgVector2_808badba as imgVector2, imgVector4 } from '@/assets/figma-assets'

const PAGE_HEIGHT = 'min-h-[calc(100svh-var(--site-header-height))] h-[calc(100svh-var(--site-header-height))]'

function ExplorePyramidButton({ className }: { className?: string }) {
  return (
    <Link
      href="/deconstruct-pyramid-v2"
      className={
        className ??
        'relative flex h-[45px] w-[135px] items-center justify-center rounded-[4px] px-8 py-2.5'
      }
      data-name="main-btn"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[4px] bg-gradient-to-r from-[#7a5e50] to-[rgba(122,150,172,0.2)]"
      />
      <span className="relative shrink-0 text-center text-[14px] font-bold leading-normal text-white">
        探索三角锥
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0.815px_0.815px_3.262px_0px_rgba(255,255,255,0.3),inset_-0.815px_-0.815px_1.631px_0px_rgba(255,255,255,0.5)]"
      />
    </Link>
  )
}

function DecorativeLightRays() {
  return (
    <div
      className="pointer-events-none absolute left-1/2 top-[-180px] z-0 h-[420px] w-full max-w-[1041px] -translate-x-1/2 opacity-70"
      aria-hidden
    >
      <div className="absolute left-[38px] top-[40px] flex h-[280px] w-[936px] items-center justify-center">
        <div className="-scale-y-100 flex-none rotate-[-100.38deg]">
          <div className="relative h-[520px] w-[172px] opacity-50">
            <div className="absolute inset-[-6%_-34%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="block size-full max-w-none" src={imgVector3} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute left-[10px] top-0 flex h-[380px] w-[1021px] items-center justify-center">
        <div className="-scale-y-100 flex-none rotate-[-103.57deg]">
          <div className="relative h-[520px] w-[285px] opacity-50">
            <div className="absolute inset-[-6%_-21%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="block size-full max-w-none" src={imgVector2} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute left-[38px] top-[40px] flex h-[280px] w-[936px] items-center justify-center opacity-80">
        <div className="-scale-y-100 flex-none rotate-[-100.38deg]">
          <div className="relative h-[520px] w-[172px] opacity-40">
            <div className="absolute inset-[-6%_-34%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="block size-full max-w-none" src={imgVector4} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Figma: 首页
 * https://www.figma.com/design/TRudJIMNX6KYi9fQkT1vKf/Untitled?node-id=21-3651
 */
export default function StrategicHomePage() {
  return (
    <div
      className={`relative isolate w-full snap-y snap-mandatory overflow-x-clip overflow-y-auto overscroll-y-contain scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${PAGE_HEIGHT}`}
      data-name="strategic-home"
    >
      <section
        className={`relative flex snap-start snap-always flex-col items-center justify-center overflow-hidden ${PAGE_HEIGHT}`}
        data-name="strategic-home-hero"
      >
        <div className="pointer-events-none absolute inset-0 z-0 opacity-90" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="size-full object-cover object-top" src={homeBg.src} />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0c1116]/30 via-transparent to-[#0c1116]/80]" />
        </div>

        <DecorativeLightRays />

        <div className="relative z-10 mx-auto flex w-full max-w-[666px] flex-col items-center px-4">
          <div className="flex w-full flex-col items-center gap-8">
            <div className="relative flex w-full flex-col items-center gap-1">
              <p className="bg-gradient-to-r from-[#ffeede] to-[#b4885d] bg-clip-text text-center text-[40px] leading-normal text-transparent">
                重新定义产品
              </p>
              <h1 className="bg-gradient-to-r from-[#ffeede] to-[#b4885d] bg-clip-text text-center text-[60px] font-bold leading-normal text-transparent">
                三角锥·战略制高点
              </h1>
            </div>

            <div className="-mt-2 flex w-full flex-col items-center gap-1">
              <Pyramid3D
                showcase
                autoSpin
                viewConfig={{
                  ...DEFAULT_SHOWCASE_VIEW,
                  // 手动微调示例（取消注释即可）：
                  // autoSpin: false,     // 关闭自动旋转
                  // cameraY: 0.9,        // 越大越俯视（须 > lookAtY）
                  // lookAtY: 0.33,       // 注视高度，越小越俯视
                  // cameraZ: 11.0,       // 越小锥体越大
                  // scale: 1.15,         // 整体放大
                  // groupOffsetY: 0.12,   // 正值上移，底部地盘完整露出
                  // rotationY: 0,        // 弧度，0 ≈ 正面
                  // height: 420,         // 容器高度 px
                }}
              />
              <ExplorePyramidButton className="relative -mt-3 flex h-[45px] w-[135px] items-center justify-center rounded-[4px] px-8 py-2.5" />
            </div>
          </div>
        </div>
      </section>

      <section
        className={`relative flex snap-start snap-always flex-col items-center justify-center ${PAGE_HEIGHT}`}
        data-name="strategic-home-trust"
      >
        <div
          className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#0c1116] via-[#101820] to-[#0c1116]"
          aria-hidden
        />
        <div className="relative z-10 mx-auto w-full max-w-[940px] px-4">
          <HomeTrustBadges />
        </div>
      </section>
    </div>
  )
}
