'use client'

import Link from 'next/link'
import { useState } from 'react'

import CaseStudyRow from '@/components/deconstruct/CaseStudyRow'
import DeconstructBackground from '@/components/deconstruct/DeconstructBackground'
import Pyramid3D from '@/components/deconstruct/Pyramid3D'
import PyramidDetailPopup from '@/components/deconstruct/PyramidDetailPopup'
import PlayingCardFlip from '@/components/PlayingCardFlip'
import SectionTitleOrnament from '@/components/SectionTitleOrnament'
import { PLAYING_CARDS_LEGACY } from '@/lib/deconstruct-pyramid-mock'
import {
  PYRAMID_CORNER_DETAILS,
  type PyramidBaseCornerKey,
} from '@/lib/pyramid-corner-details'

import '@/components/deconstruct-pyramid-page.css'

const imgGroup15 =
  'https://www.figma.com/api/mcp/asset/48b268f5-16e7-4df1-9b50-0c79f5dd753f'

function SectionHeader({
  title,
  subtitle,
}: {
  title: string
  subtitle: string
}) {
  return (
    <div className="deconstruct-section-header">
      <h2 className="deconstruct-section-header__title">{title}</h2>
      <p className="deconstruct-section-header__subtitle">{subtitle}</p>
      <SectionTitleOrnament iconSrc={imgGroup15} />
    </div>
  )
}

function ExploreMoreButton() {
  return (
    <Link href="/course-elegance" className="deconstruct-explore-btn">
      探索更多
    </Link>
  )
}

/**
 * Figma: menu1-解构三角锥（新版）
 * https://www.figma.com/design/TRudJIMNX6KYi9fQkT1vKf/Untitled?node-id=66-5508
 */
const STAGE_CLOSE_MS = 1200

export default function DeconstructPyramidV2Page() {
  const [activeCorner, setActiveCorner] = useState<PyramidBaseCornerKey | null>(
    null,
  )
  const [stageActive, setStageActive] = useState(false)

  const handleBaseCornerSelect = (key: PyramidBaseCornerKey | null) => {
    if (key === null) {
      setStageActive(false)
      window.setTimeout(() => setActiveCorner(null), STAGE_CLOSE_MS)
      return
    }

    setActiveCorner(key)
    window.setTimeout(() => setStageActive(true), 60)
  }

  return (
    <div
      className="deconstruct-pyramid-page relative w-full overflow-x-clip pb-20"
      data-name="menu1-解构三角锥-v2"
      data-node-id="66:5508"
    >
      <DeconstructBackground />

      <section className="deconstruct-pyramid-page__section relative z-10">
        <SectionHeader
          title="何谓三角锥"
          subtitle="让复杂商业问题回归三个核心支点——让战略从平面思考走向立体决胜，在不确定中搭建确定的结构。"
        />
        <div
          className={`deconstruct-pyramid-stage${stageActive ? ' is-active' : ''}`}
        >
          <div className="deconstruct-pyramid-stage__pyramid w-full max-w-[640px] shrink-0">
            <Pyramid3D
              layoutActive={stageActive}
              onBaseCornerSelect={handleBaseCornerSelect}
            />
          </div>
          {activeCorner ? (
            <div className="deconstruct-pyramid-stage__popup">
              <PyramidDetailPopup
                key={activeCorner}
                detail={PYRAMID_CORNER_DETAILS[activeCorner]}
                onClose={() => handleBaseCornerSelect(null)}
              />
            </div>
          ) : null}
        </div>
      </section>

      <section className="deconstruct-pyramid-page__section relative z-10">
        <SectionHeader
          title="驾驭战略品"
          subtitle="将理论转化为肌肉记忆——从“知道三角锥”到“用它打赢下一场仗”"
        />
        <div className="deconstruct-cards-legacy">
          {PLAYING_CARDS_LEGACY.map((card) => (
            <PlayingCardFlip key={card.id} card={card} layout="row" />
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <ExploreMoreButton />
        </div>
      </section>

      <section className="deconstruct-pyramid-page__section relative z-10">
        <SectionHeader
          title="案例剖析重温"
          subtitle="从“看热闹”到“看门道”，用热门案例打磨你的判断力"
        />
        <CaseStudyRow />
      </section>
    </div>
  )
}
