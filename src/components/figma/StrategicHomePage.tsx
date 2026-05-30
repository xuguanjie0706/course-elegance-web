'use client'

import Link from 'next/link'

const imgBg1 =
  'https://www.figma.com/api/mcp/asset/136c9c59-2cfc-43b5-ae17-f7ec18d58e7d'
const imgPyramidBase =
  'https://www.figma.com/api/mcp/asset/1371b69e-8713-418d-b868-be07a2a04ddb'
const imgPyramid =
  'https://www.figma.com/api/mcp/asset/12af804a-b692-4ea5-8a30-a3c8222c33fd'
const imgTitleMask =
  'https://www.figma.com/api/mcp/asset/c91888cc-cfb9-4765-9ae4-e061de61b0f8'
const imgVector3 =
  'https://www.figma.com/api/mcp/asset/cdd8788b-62ed-4e59-82e3-bd737877887d'
const imgVector2 =
  'https://www.figma.com/api/mcp/asset/808badba-3dcf-469e-8805-04724c422932'
const imgVector4 =
  'https://www.figma.com/api/mcp/asset/3c22f134-7722-48e8-b7c4-3b967516018f'

const PYRAMID_LABELS = [
  { text: '战略中轴', className: 'left-1/2 top-0 -translate-x-1/2' },
  { text: '战略课题', className: 'left-[21%] top-[38%]' },
  { text: '需求本质', className: 'left-[61%] top-[53%]' },
  { text: '时代趋势', className: 'left-[8%] top-[66%]' },
  { text: '商业模式', className: 'left-[83%] top-[70%]' },
] as const

function ExplorePyramidButton({ className }: { className?: string }) {
  return (
    <Link
      href="/deconstruct-pyramid"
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

function GoldDiamondIcon() {
  return (
    <div className="flex size-[81px] items-center justify-center">
      <div className="-rotate-45">
        <div className="flex flex-col items-center rounded-[13px] border border-white bg-gradient-to-b from-[rgba(255,255,255,0)] from-[69.578%] to-[rgba(255,255,255,0.15)] p-3">
          <div className="relative size-[33px] rounded-[7px] shadow-[0px_1px_20px_0px_rgba(205,184,173,0.25)]">
            <div
              aria-hidden
              className="absolute inset-0 rounded-[7px]"
              style={{
                backgroundImage:
                  'linear-gradient(153deg, rgb(158,137,118) 8%, rgb(122,94,80) 24%, rgb(246,208,171) 42%, rgb(157,119,78) 59%, rgb(201,155,112) 79%, rgb(121,95,82) 91%)',
              }}
            />
            <div className="absolute inset-[2px] rounded-[5px] bg-black/20" />
            <div
              aria-hidden
              className="absolute inset-[6px] rounded-[4px] shadow-[inset_0_0_4px_rgba(255,255,255,0.7)]"
              style={{
                backgroundImage:
                  'linear-gradient(153deg, rgb(158,137,118) 8%, rgb(122,94,80) 24%, rgb(246,208,171) 42%, rgb(157,119,78) 59%, rgb(201,155,112) 79%, rgb(121,95,82) 91%)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function SilverDiamondIcon() {
  return (
    <div className="flex size-[81px] items-center justify-center">
      <div className="-rotate-45">
        <div className="flex flex-col items-center rounded-[13px] border border-white bg-gradient-to-b from-[rgba(255,255,255,0)] from-[69.578%] to-[rgba(255,255,255,0.15)] p-3">
          <div className="relative size-[33px] rounded-[7px] shadow-[0px_1px_20px_0px_rgba(255,255,255,0.25)]">
            <div
              aria-hidden
              className="absolute inset-0 rounded-[7px]"
              style={{
                backgroundImage:
                  'linear-gradient(138deg, rgb(122,150,172) 2%, rgb(234,239,243) 20%, rgb(194,212,225) 33%, rgb(255,255,255) 50%, rgb(212,222,229) 62%, rgb(171,189,200) 79%, rgb(188,202,215) 95%)',
              }}
            />
            <div className="absolute inset-[2px] rounded-[5px] bg-black/20" />
            <div
              aria-hidden
              className="absolute inset-[6px] rounded-[4px] shadow-[inset_0_0_8px_white]"
              style={{
                backgroundImage:
                  'linear-gradient(138deg, rgb(122,150,172) 2%, rgb(234,239,243) 20%, rgb(194,212,225) 33%, rgb(255,255,255) 50%, rgb(212,222,229) 62%, rgb(171,189,200) 79%, rgb(188,202,215) 95%)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function FeatureColumn({
  icon,
  title,
  lines,
}: {
  icon: React.ReactNode
  title: string
  lines: [string, string]
}) {
  return (
    <div className="flex w-full max-w-[400px] flex-col items-center gap-5">
      {icon}
      <h2 className="bg-gradient-to-r from-[#ffeede] to-[#b4885d] bg-clip-text text-center text-[36px] font-bold leading-normal text-transparent">
        {title}
      </h2>
      <div className="w-[280px] text-center text-[24px] leading-normal text-white">
        <p>{lines[0]}</p>
        <p>{lines[1]}</p>
      </div>
    </div>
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

          <div className="relative mx-auto h-[480px] w-full max-w-[575px]">
            <div className="absolute bottom-0 left-[3.4%] h-[162px] w-[96.5%] opacity-60">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="size-full object-cover" src={imgPyramidBase} />
            </div>
            <div className="absolute left-[14%] top-0 h-[480px] w-[72.7%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="size-full object-contain" src={imgPyramid} />
            </div>
            {PYRAMID_LABELS.map(({ text, className }) => (
              <p
                key={text}
                className={`absolute bg-gradient-to-r from-[#ffeede] to-[#b4885d] bg-clip-text text-[24px] font-medium leading-normal text-transparent text-shadow-[0_4px_4px_rgba(0,0,0,0.25)] ${className}`}
              >
                {text}
              </p>
            ))}
          </div>

          <ExplorePyramidButton />
        </div>
      </section>

      <section className="relative z-10 mx-auto mt-[88px] flex w-full max-w-[940px] flex-wrap items-start justify-center gap-x-[140px] gap-y-12 px-6">
        <FeatureColumn
          icon={<GoldDiamondIcon />}
          title="百亿操盘手亲授"
          lines={['产品搭载战略', '引领全域增长']}
        />
        <FeatureColumn
          icon={<SilverDiamondIcon />}
          title="「中国咨询50大」第一"
          lines={['七年助力', '七企破百亿']}
        />
      </section>
    </div>
  )
}
