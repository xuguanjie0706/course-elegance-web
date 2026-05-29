const DEFAULT_ICON =
  'https://www.figma.com/api/mcp/asset/0c1e3f58-e410-421e-b276-620a8a409367'

type SectionTitleOrnamentProps = {
  className?: string
  iconSrc?: string
}

export default function SectionTitleOrnament({
  className,
  iconSrc = DEFAULT_ICON,
}: SectionTitleOrnamentProps) {
  return (
    <div
      aria-hidden
      className={`flex w-[397px] max-w-full items-center justify-center gap-[24px] ${className ?? ''}`}
    >
      <div className="h-px w-[152px] shrink-0 bg-gradient-to-r from-[rgba(157,119,78,0.7)] to-transparent" />
      <div className="flex h-[43px] w-[45px] shrink-0 items-center justify-center">
        <div className="-rotate-[25deg]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt=""
            className="block h-[30.666px] w-[35.41px] max-w-none"
            src={iconSrc}
          />
        </div>
      </div>
      <div className="h-px w-[152px] shrink-0 bg-gradient-to-l from-[rgba(157,119,78,0.7)] to-transparent" />
    </div>
  )
}
