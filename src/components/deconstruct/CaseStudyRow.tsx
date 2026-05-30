'use client'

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

function BydCaseCard() {
  return (
    <GlassPanel
      className="h-[356px] w-full max-w-[509px] shrink-0"
      gradient="linear-gradient(-30.36deg, rgba(122, 94, 80, 0.2) 22.82%, rgba(255, 255, 255, 0.04) 77.24%)"
    >
      <div
        className="relative h-[105px] w-full overflow-hidden"
        style={{
          WebkitMaskImage: `url("${imgMask}")`,
          maskImage: `url("${imgMask}")`,
          WebkitMaskSize: '100% 105px',
          maskSize: '100% 105px',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" className="size-full object-cover" src={imgByd} />
        <div className="absolute inset-0 bg-black/20" aria-hidden />
      </div>
      <h3 className="mt-4 text-center text-[20px] font-bold text-white">比亚迪仰望</h3>
      <div className="mt-[186px] flex flex-wrap justify-center gap-2.5 px-4 pb-6">
        {TAGS.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-[#9d774e] px-2.5 py-1 text-[12px] text-white"
          >
            {tag}
          </span>
        ))}
      </div>
    </GlassPanel>
  )
}

function ImageCaseCard({
  title,
  image,
  mask,
  overlayImage,
  gradient,
}: {
  title: string
  image: string
  mask: string
  overlayImage?: string
  gradient: string
}) {
  return (
    <GlassPanel
      className="relative h-[356px] w-full max-w-[245px] shrink-0"
      gradient={gradient}
    >
      <div
        className="relative h-full w-full overflow-hidden rounded-[6px]"
        style={{
          WebkitMaskImage: `url("${mask}")`,
          maskImage: `url("${mask}")`,
          WebkitMaskSize: '100% 100%',
          maskSize: '100% 100%',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" className="h-full w-[265%] max-w-none object-cover" src={image} />
        {overlayImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt="" className="absolute inset-0 size-full object-cover" src={overlayImage} />
        )}
      </div>
      <h3 className="absolute left-0 right-0 top-[25px] text-center text-[20px] font-bold text-white">
        {title}
      </h3>
    </GlassPanel>
  )
}

export default function CaseStudyRow() {
  return (
    <div className="flex w-full max-w-[1039px] flex-wrap items-stretch justify-center gap-5">
      <BydCaseCard />
      <ImageCaseCard
        title="老铺黄金"
        image={imgLaopu}
        mask={imgLaopuMask}
        gradient="linear-gradient(-50.59deg, rgba(255, 255, 255, 0.04) 22.82%, rgba(122, 94, 80, 0.2) 77.24%)"
      />
      <ImageCaseCard
        title="茅台1935"
        image={imgLaopu}
        mask={imgLaopuMask}
        overlayImage={imgMoutai}
        gradient="linear-gradient(-50.59deg, rgba(122, 94, 80, 0.2) 22.82%, rgba(255, 255, 255, 0.04) 77.24%)"
      />
    </div>
  )
}
