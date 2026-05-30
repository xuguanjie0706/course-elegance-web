'use client'

import { useState } from 'react'

import { FAQ_ITEMS, type FaqItem } from '@/lib/cooperation-faq-mock'

const imgVector =
  'https://www.figma.com/api/mcp/asset/3490b0ba-bfe6-41b7-9d4d-021dce22515e'
const imgVector1 =
  'https://www.figma.com/api/mcp/asset/f5203707-2a06-4fc3-9045-291d48a30c7d'

type FaqAccordionProps = {
  items?: FaqItem[]
  className?: string
}

/** 问题框：折叠/展开共用，50px 毛玻璃 + 内阴影 */
function FaqQuestionBox({
  item,
  isOpen,
  onToggle,
}: {
  item: FaqItem
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div className="relative h-[50px] w-[719px]">
      <div className="pointer-events-none absolute inset-0 rounded-[6px] border border-solid border-[#9d774e]">
        <div
          aria-hidden
          className="absolute inset-0 rounded-[6px] bg-[rgba(255,255,255,0.05)] backdrop-blur-[19.367px]"
        />
        <div className="absolute inset-[-1px] rounded-[inherit] shadow-[inset_0.815px_0.815px_3.262px_0px_rgba(255,255,255,0.3),inset_-0.815px_-0.815px_1.631px_0px_rgba(255,255,255,0.5)]" />
      </div>
      <button
        type="button"
        aria-expanded={isOpen}
        className="absolute inset-0 z-10 cursor-pointer"
        onClick={onToggle}
      />
      <div className="pointer-events-none absolute left-[27px] top-[25px] flex -translate-y-1/2 flex-col justify-center [word-break:break-word] font-['Alibaba_PuHuiTi_3.0:85_Bold'] not-italic leading-[0] text-[14px] text-white whitespace-nowrap">
        <p className="leading-[normal]">{item.question}</p>
      </div>
      <div className="pointer-events-none absolute right-[26px] top-[21px] flex h-[10px] w-[17px] items-center justify-center">
        <div className={`flex-none ${isOpen ? '-rotate-90' : 'rotate-90'}`}>
          <div className="relative h-[17px] w-[10px]">
            <img
              alt=""
              className="absolute inset-0 block size-full max-w-none"
              src={isOpen ? imgVector1 : imgVector}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

/** 答案框：独立透明边框容器，原稿 h-[129px] 展开区减去 50px 问题框与 10px 间距 */
function FaqAnswerBox({ answer }: { answer: string }) {
  return (
    <div className="relative min-h-[69px] w-[719px] rounded-[6px] border border-solid border-[#9d774e] bg-[rgba(255,255,255,0)] backdrop-blur-[19.367px]">
      <div className="pointer-events-none px-[27px] py-[18px] font-['Alibaba_PuHuiTi_3.0:55_Regular'] not-italic text-[12px] leading-[normal] text-white">
        <p className="leading-[normal]">{answer}</p>
      </div>
    </div>
  )
}

function FaqItem({
  item,
  isOpen,
  onToggle,
}: {
  item: FaqItem
  isOpen: boolean
  onToggle: () => void
}) {
  if (!isOpen) {
    return <FaqQuestionBox item={item} isOpen={false} onToggle={onToggle} />
  }

  return (
    <div className="flex w-[719px] flex-col gap-[10px]">
      <FaqQuestionBox item={item} isOpen onToggle={onToggle} />
      <FaqAnswerBox answer={item.answer} />
    </div>
  )
}

export default function FaqAccordion({ items = FAQ_ITEMS, className = '' }: FaqAccordionProps) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(items.slice(0, 2).map((item) => item.id)),
  )

  const toggle = (id: string) => {
    setExpandedIds((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className={`flex flex-col gap-[10px] ${className}`.trim()}>
      {items.map((item) => (
        <FaqItem
          key={item.id}
          item={item}
          isOpen={expandedIds.has(item.id)}
          onToggle={() => toggle(item.id)}
        />
      ))}
    </div>
  )
}
