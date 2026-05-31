const imgGroup2259 =
  'https://www.figma.com/api/mcp/asset/5bb5f5fb-a3fe-400c-9237-c0bc96e4495d'
const imgLine7 =
  'https://www.figma.com/api/mcp/asset/591c2ba2-a23c-415a-9214-577cc0ef786d'
const imgEllipse29 =
  'https://www.figma.com/api/mcp/asset/bbc2b599-4f6c-4903-9766-3df52d53639b'
const imgLine5 =
  'https://www.figma.com/api/mcp/asset/9bc7fa31-4ba6-499c-857b-190b6a457200'
const imgLine6 =
  'https://www.figma.com/api/mcp/asset/d001278a-222b-4d6d-b39f-81dc26c22844'
const imgPolygon12 =
  'https://www.figma.com/api/mcp/asset/9d089184-6a84-490d-b0c5-8177f32f6197'
const imgPolygon19 =
  'https://www.figma.com/api/mcp/asset/7cf4ed43-df23-43ec-801e-ec8cbe77c65f'
const imgPolygon20 =
  'https://www.figma.com/api/mcp/asset/8252a530-19b2-4975-b366-7a9a761eca05'
const imgPolygon21 =
  'https://www.figma.com/api/mcp/asset/16937530-8ff5-45d1-afca-d52d630c05ad'
const imgPolygon22 =
  'https://www.figma.com/api/mcp/asset/39d36b8a-30ca-44a4-9946-e8c7b0a40ace'
const imgPolygon23 =
  'https://www.figma.com/api/mcp/asset/d0335f4c-df72-4ed0-a712-958fc7e124eb'
const imgPolygon24 =
  'https://www.figma.com/api/mcp/asset/c1491d61-21fb-4ce1-9ec5-37b32c5e1c69'
const imgPolygon25 =
  'https://www.figma.com/api/mcp/asset/d925c4e8-6414-4a25-ba5f-b3c80a7ec132'
const imgEllipse28 =
  'https://www.figma.com/api/mcp/asset/d156663b-9555-4428-9623-60a6981285f1'
const imgRectangle71 =
  'https://www.figma.com/api/mcp/asset/158e29fb-d119-4038-bd28-c3106cd47188'
const imgRectangle72 =
  'https://www.figma.com/api/mcp/asset/d02de1b9-5bea-45ad-90ca-4b332c3fe338'
const imgRectangle73 =
  'https://www.figma.com/api/mcp/asset/0b8cdadf-483a-449e-b8fc-0beeaf709f86'
const imgGroup2326 =
  'https://www.figma.com/api/mcp/asset/d04771c4-6334-4a47-896c-b081f2ee803d'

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
