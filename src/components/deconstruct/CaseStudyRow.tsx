'use client'

import { useState } from 'react'

import Pyramid3D from '@/components/deconstruct/Pyramid3D'

const imgMask =
  'https://www.figma.com/api/mcp/asset/5d786d00-87c5-4104-8913-c5acfac79bb0'
const imgByd =
  'https://www.figma.com/api/mcp/asset/305ae268-1ff6-4718-acee-acff1ad887b9'
const imgLaopuMask =
  'https://www.figma.com/api/mcp/asset/c766cfa7-a1fd-4fe0-88c6-f8e51791c93c'
const imgLaopu =
  'https://www.figma.com/api/mcp/asset/b7ae8be9-11a8-4580-a596-79b06ab8e5fa'
const imgMoutai =
  'https://www.figma.com/api/mcp/asset/2b02d30f-7551-4e35-8354-5ea38680dffd'

const TAGS = ['时代趋势', '需求本质', '商业模式', '战略中轴', '战略课题'] as const

const EXPANDED_WIDTH = 509
const COLLAPSED_WIDTH = 245
const CARD_HEIGHT = 356

type CaseStudy = {
  id: string
  title: string
  gradient: string
  headerImage: string
  headerMask: string
  collapsedImage: string
  collapsedMask: string
  overlayImage?: string
}

const CASES: CaseStudy[] = [
  {
    id: 'byd',
    title: '比亚迪仰望',
    gradient:
      'linear-gradient(-30.36deg, rgba(122, 94, 80, 0.2) 22.82%, rgba(255, 255, 255, 0.04) 77.24%)',
    headerImage: imgByd,
    headerMask: imgMask,
    collapsedImage: imgByd,
    collapsedMask: imgMask,
  },
  {
    id: 'laopu',
    title: '老铺黄金',
    gradient:
      'linear-gradient(-50.59deg, rgba(255, 255, 255, 0.04) 22.82%, rgba(122, 94, 80, 0.2) 77.24%)',
    headerImage: imgLaopu,
    headerMask: imgLaopuMask,
    collapsedImage: imgLaopu,
    collapsedMask: imgLaopuMask,
  },
  {
    id: 'maotai',
    title: '茅台1935',
    gradient:
      'linear-gradient(-50.59deg, rgba(122, 94, 80, 0.2) 22.82%, rgba(255, 255, 255, 0.04) 77.24%)',
    headerImage: imgLaopu,
    headerMask: imgLaopuMask,
    collapsedImage: imgLaopu,
    collapsedMask: imgLaopuMask,
    overlayImage: imgMoutai,
  },
]

function GlassPanel({
  children,
  className,
  gradient,
}: {
  children: React.ReactNode
  className?: string
  gradient: string
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[6px] ${className ?? ''}`}
      style={{
        backgroundImage: gradient,
        backdropFilter: 'blur(19.367px)',
        boxShadow:
          'inset 0.815px 0.815px 3.262px 0px rgba(255,255,255,0.3), inset -0.815px -0.815px 1.631px 0px rgba(255,255,255,0.5)',
      }}
    >
      {children}
    </div>
  )
}

function CaseStudyCard({
  item,
  expanded,
  onHover,
}: {
  item: CaseStudy
  expanded: boolean
  onHover: () => void
}) {
  return (
    <article
      className="shrink-0 transition-[width,flex-basis] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
      style={{
        width: expanded ? EXPANDED_WIDTH : COLLAPSED_WIDTH,
        flexBasis: expanded ? EXPANDED_WIDTH : COLLAPSED_WIDTH,
      }}
      onMouseEnter={onHover}
    >
      <GlassPanel className="h-[356px] w-full" gradient={item.gradient}>
        <div
          className={`absolute inset-0 transition-opacity duration-300 ease-in-out ${
            expanded ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
          aria-hidden={expanded}
        >
          <div
            className="relative h-full w-full overflow-hidden rounded-[6px]"
            style={{
              WebkitMaskImage: `url("${item.collapsedMask}")`,
              maskImage: `url("${item.collapsedMask}")`,
              WebkitMaskSize: '100% 100%',
              maskSize: '100% 100%',
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt=""
              className="h-full w-[265%] max-w-none object-cover"
              src={item.collapsedImage}
            />
            {item.overlayImage && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                alt=""
                className="absolute inset-0 size-full object-cover"
                src={item.overlayImage}
              />
            )}
          </div>
          <h3 className="absolute left-0 right-0 top-[25px] text-center text-[20px] font-bold text-white">
            {item.title}
          </h3>
        </div>

        <div
          className={`flex h-full flex-col transition-opacity duration-300 ease-in-out ${
            expanded ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
          aria-hidden={!expanded}
        >
          <div
            className="relative h-[105px] w-full shrink-0 overflow-hidden"
            style={{
              WebkitMaskImage: `url("${item.headerMask}")`,
              maskImage: `url("${item.headerMask}")`,
              WebkitMaskSize: '100% 105px',
              maskSize: '100% 105px',
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="size-full object-cover" src={item.headerImage} />
            {item.overlayImage && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                alt=""
                className="absolute inset-0 size-full object-cover object-top"
                src={item.overlayImage}
              />
            )}
            <div className="absolute inset-0 bg-black/20" aria-hidden />
          </div>

          <h3 className="mt-4 shrink-0 text-center text-[20px] font-bold text-white">
            {item.title}
          </h3>

          <div className="relative mt-2 min-h-0 flex-1 overflow-hidden">
            {expanded && <Pyramid3D compact />}
          </div>

          <div className="flex shrink-0 flex-wrap justify-center gap-2.5 px-4 pb-6 pt-2">
            {TAGS.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#9d774e] px-2.5 py-1 text-[12px] text-white"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </GlassPanel>
    </article>
  )
}

export default function CaseStudyRow() {
  const [expandedIndex, setExpandedIndex] = useState(0)

  return (
    <div
      className="flex w-full max-w-[1039px] items-stretch justify-center gap-5"
      style={{ minHeight: CARD_HEIGHT }}
      onMouseLeave={() => setExpandedIndex(0)}
    >
      {CASES.map((item, index) => (
        <CaseStudyCard
          key={item.id}
          item={item}
          expanded={expandedIndex === index}
          onHover={() => setExpandedIndex(index)}
        />
      ))}
    </div>
  )
}
