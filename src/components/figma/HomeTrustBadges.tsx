'use client'

import homeIconBronze from '@/assets/home1.png'
import homeIconSilver from '@/assets/home2.png'

function TrustBadge({
  iconSrc,
  title,
  lines,
}: {
  iconSrc: string
  title: string
  lines: [string, string]
}) {
  return (
    <div className="flex w-full max-w-[400px] shrink-0 flex-col items-center gap-5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        className="size-[81px] shrink-0 object-contain"
        src={iconSrc}
      />
      <p className="bg-gradient-to-r from-[#ffeede] to-[#b4885d] bg-clip-text text-center text-[28px] font-bold text-transparent sm:text-[36px]">
        {title}
      </p>
      <div className="w-[280px] text-center text-[20px] text-white sm:text-[24px]">
        <p>{lines[0]}</p>
        <p>{lines[1]}</p>
      </div>
    </div>
  )
}

/**
 * Figma: 首页信任状
 * https://www.figma.com/design/TRudJIMNX6KYi9fQkT1vKf/Untitled?node-id=42-4649
 */
export default function HomeTrustBadges() {
  return (
    <div
      className="mx-auto flex w-full max-w-[940px] flex-col items-center justify-center gap-12 px-4 sm:flex-row sm:gap-[140px]"
      data-name="home-trust-badges"
      data-node-id="42:4649"
    >
      <TrustBadge
        iconSrc={homeIconBronze.src}
        title="百亿操盘手亲授"
        lines={['产品搭载战略', '引领全域增长']}
      />
      <TrustBadge
        iconSrc={homeIconSilver.src}
        title="「中国咨询50大」第一"
        lines={['七年助力', '七企破百亿']}
      />
    </div>
  )
}
