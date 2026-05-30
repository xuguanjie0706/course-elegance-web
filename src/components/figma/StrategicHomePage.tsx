'use client'

import Link from 'next/link'

import Pyramid3D from '@/components/deconstruct/Pyramid3D'

const imgBg1 =
  'https://www.figma.com/api/mcp/asset/136c9c59-2cfc-43b5-ae17-f7ec18d58e7d'
const imgTitleMask =
  'https://www.figma.com/api/mcp/asset/c91888cc-cfb9-4765-9ae4-e061de61b0f8'
const imgVector3 =
  'https://www.figma.com/api/mcp/asset/cdd8788b-62ed-4e59-82e3-bd737877887d'
const imgVector2 =
  'https://www.figma.com/api/mcp/asset/808badba-3dcf-469e-8805-04724c422932'
const imgVector4 =
  'https://www.figma.com/api/mcp/asset/3c22f134-7722-48e8-b7c4-3b967516018f'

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
        className="pointer-events-none absolute inset-0 rounded-[4px] bg-gradient-to-r from-[#7a5e50] to-[rgba(122,150,172,0.2)] backdrop-blur-[19px]"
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
      className="pointer-events-none absolute left-1/2 top-[-274px] h-[513px] w-[1041px] max-w-none -translate-x-1/2"
      aria-hidden
    >
      <div className="absolute left-[38px] top-[67px] flex h-[335px] w-[936px] items-center justify-center mix-blend-screen">
        <div className="-scale-y-100 flex-none rotate-[-100.38deg]">
          <div className="relative h-[920px] w-[172px] opacity-55">
            <div className="absolute inset-[-6%_-34%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="block size-full max-w-none" src={imgVector3} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute left-[10px] top-0 flex h-[508px] w-[1021px] items-center justify-center mix-blend-screen">
        <div className="-scale-y-100 flex-none rotate-[-103.57deg]">
          <div className="relative h-[981px] w-[285px] opacity-55">
            <div className="absolute inset-[-6%_-21%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="block size-full max-w-none" src={imgVector2} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute left-[38px] top-[67px] flex h-[335px] w-[936px] items-center justify-center">
        <div className="-scale-y-100 flex-none rotate-[-100.38deg]">
          <div className="relative h-[920px] w-[172px] opacity-55">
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
    <div className="relative w-full overflow-x-clip pb-16" data-name="strategic-home">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[878px] mix-blend-screen" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" className="size-full object-cover" src={imgBg1} />
      </div>

      <DecorativeLightRays />

      <section className="relative z-10 mx-auto flex w-full max-w-[666px] flex-col items-center px-4 pt-[77px]">
        <div className="flex w-full flex-col items-center gap-[30px]">
          <div className="relative flex w-full flex-col items-center">
            <p
              className="text-center text-[40px] leading-normal text-white"
              style={{
                WebkitMaskImage: `url("${imgTitleMask}")`,
                maskImage: `url("${imgTitleMask}")`,
                WebkitMaskSize: '240px 52px',
                maskSize: '240px 52px',
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
                WebkitMaskPosition: 'center',
                maskPosition: 'center',
              }}
            >
              重新定义产品
            </p>
            <h1 className="mt-1 bg-gradient-to-r from-[#ffeede] to-[#b4885d] bg-clip-text text-center text-[60px] font-bold leading-normal text-transparent">
              三角锥·战略制高点
            </h1>
          </div>

          <Pyramid3D />

          <ExplorePyramidButton />
        </div>
      </section>
    </div>
  )
}
