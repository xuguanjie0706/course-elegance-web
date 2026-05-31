import { imgGroup2259_5bb5f5fb as imgGroup2259, imgLine7_591c2ba2 as imgLine7, imgEllipse29_bbc2b599 as imgEllipse29, imgLine5, imgLine6_d001278a as imgLine6, imgPolygon12, imgPolygon19_7cf4ed43 as imgPolygon19, imgPolygon20, imgPolygon21, imgPolygon22, imgPolygon23_d0335f4c as imgPolygon23, imgPolygon24_c1491d61 as imgPolygon24, imgPolygon25_d925c4e8 as imgPolygon25, imgEllipse28_d156663b as imgEllipse28, imgRectangle71, imgRectangle72_d02de1b9 as imgRectangle72, imgRectangle73, imgGroup2326_d04771c4 as imgGroup2326 } from '@/assets/figma-assets'


const LABELS = [
  { text: '战略中轴', className: 'left-1/2 top-0 -translate-x-1/2' },
  { text: '战略课题', className: 'left-[22%] top-[49%]' },
  { text: '需求本质', className: 'left-[61%] top-[53%]' },
  { text: '时代趋势', className: 'left-[2%] top-[86%]' },
  { text: '商业模式', className: 'left-[85%] top-[91%]' },
] as const

type PyramidWireframeProps = {
  variant?: 'default' | 'share'
  highlightLabel?: string
  className?: string
}

export default function PyramidWireframe({
  variant = 'default',
  highlightLabel,
  className = '',
}: PyramidWireframeProps) {
  const isShare = variant === 'share'

  return (
    <div
      className={`relative mx-auto w-full ${
        isShare ? 'h-[240px] max-w-[300px]' : 'h-[460px] max-w-[520px]'
      } ${className}`}
    >
      <div className="absolute bottom-[6%] left-[2.5%] h-[123px] w-[96%] mix-blend-hard-light">
        <div className="absolute inset-[-13%_-3%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="block size-full max-w-none" src={imgGroup2259} />
        </div>
      </div>

      <div className="absolute left-[11%] top-[12%] h-[401px] w-[77%]">
        <div className="absolute left-[59%] top-[54%] flex h-[18px] w-[4px] items-center justify-center">
          <div className="-rotate-[102.8deg]">
            <div className="h-0 w-[18px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="block w-full max-w-none" src={imgLine7} />
            </div>
          </div>
        </div>
        <div className="absolute left-[57%] top-[57%] h-[13px] w-[17px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="size-full" src={imgEllipse29} />
        </div>
        <div className="absolute left-[50%] top-[16%] flex h-[65px] w-[14px] items-center justify-center">
          <div className="-rotate-[102.38deg]">
            <div className="h-0 w-[67px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="block w-full max-w-none" src={imgLine5} />
            </div>
          </div>
        </div>
        <div className="absolute left-[55%] top-[40%] flex h-[30px] w-[6px] items-center justify-center">
          <div className="-rotate-[100.71deg]">
            <div className="h-0 w-[30px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="block w-full max-w-none" src={imgLine6} />
            </div>
          </div>
        </div>
        <div className="absolute left-0 top-[15%] size-[401px]">
          <div className="absolute inset-x-[6.7%] bottom-1/4 top-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="size-full" src={imgPolygon12} />
          </div>
        </div>
        <div className="absolute left-[44%] top-[15%] size-[51px]">
          <div className="absolute inset-x-[6.7%] bottom-1/4 top-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="size-full" src={imgPolygon19} />
          </div>
        </div>
        <div className="absolute bottom-[8%] left-[6%] h-[94px] w-[87%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="absolute inset-0 size-full mix-blend-plus-lighter" src={imgPolygon20} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="absolute inset-0 size-full mix-blend-plus-lighter" src={imgPolygon21} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="absolute inset-x-0 bottom-0 h-[33px] mix-blend-plus-lighter" src={imgPolygon22} />
        </div>
        <div className="absolute left-[35%] top-[32%] h-[33px] w-[30%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="size-full mix-blend-plus-lighter" src={imgPolygon23} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="size-full mix-blend-plus-lighter" src={imgPolygon24} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="size-full mix-blend-plus-lighter" src={imgPolygon25} />
        </div>
        <div className="absolute bottom-[6%] left-[4%] h-[13px] w-[17px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="size-full" src={imgEllipse29} />
        </div>
        <div className="absolute bottom-[6%] right-[4%] h-[13px] w-[17px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="size-full" src={imgEllipse29} />
        </div>
        <div className="absolute left-1/2 top-[13%] h-[13px] w-[18px] -translate-x-1/2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="size-full" src={imgEllipse28} />
        </div>
        <div className="absolute left-1/2 top-[21%] h-[53px] w-[18px] -translate-x-1/2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="size-full" src={imgRectangle71} />
        </div>
        <div className="absolute left-1/2 top-[35%] h-[67px] w-[18px] -translate-x-1/2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="size-full" src={imgRectangle72} />
        </div>
        <div className="absolute left-1/2 top-[54%] h-[77px] w-[18px] -translate-x-1/2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="size-full" src={imgRectangle73} />
        </div>
        <div className="absolute left-[18%] top-[42%] h-[58px] w-[54%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="size-full" src={imgGroup2326} />
        </div>
      </div>

      {LABELS.map(({ text, className: labelClassName }) => {
        const highlighted = highlightLabel === text
        return (
          <p
            key={text}
            className={`absolute bg-gradient-to-r from-[#ffeede] to-[#b4885d] bg-clip-text font-medium leading-normal text-transparent text-shadow-[0_3px_3px_rgba(0,0,0,0.25)] ${
              isShare
                ? highlighted
                  ? 'text-[20px]'
                  : 'text-[9px]'
                : 'text-[19px]'
            } ${labelClassName}`}
          >
            {text}
          </p>
        )
      })}
    </div>
  )
}
