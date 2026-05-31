'use client'

import { useMemo, useState } from 'react'

import CaseStudyRow from '@/components/deconstruct/CaseStudyRow'
import DeconstructBackground from '@/components/deconstruct/DeconstructBackground'
import Pyramid3D, { DEFAULT_SHOWCASE_VIEW } from '@/components/deconstruct/Pyramid3D'
import PyramidDetailPopup from '@/components/deconstruct/PyramidDetailPopup'
import PlayingCardFlip from '@/components/PlayingCardFlip'
import SectionTitleOrnament from '@/components/SectionTitleOrnament'
import {
  buildExploreMoreBatch,
  EXPLORE_MORE_BATCH_SIZE,
  PLAYING_CARDS_LEGACY,
  playingCardsContainerHeight,
} from '@/lib/deconstruct-pyramid-mock'
import {
  PYRAMID_NODE_DETAILS,
  type PyramidDetailKey,
} from '@/lib/pyramid-corner-details'
import type { PyramidNodeKey } from '@/components/deconstruct/Pyramid3D'

import '@/components/deconstruct-pyramid-page.css'
import { imgGroup15 } from '@/assets/figma-assets'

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

function ExploreMoreButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="deconstruct-explore-btn" onClick={onClick}>
      探索更多
    </button>
  )
}

/**
 * Figma: menu1-解构三角锥（新版）
 * https://www.figma.com/design/TRudJIMNX6KYi9fQkT1vKf/Untitled?node-id=66-5508
 */
const STAGE_CLOSE_MS = 1200

export default function DeconstructPyramidV2Page() {
  const [activeNode, setActiveNode] = useState<PyramidDetailKey | null>(null)
  const [stageActive, setStageActive] = useState(false)
  const [extraBatches, setExtraBatches] = useState(0)

  const extraCards = useMemo(
    () =>
      Array.from({ length: extraBatches }, (_, batchIndex) =>
        buildExploreMoreBatch(batchIndex),
      ).flat(),
    [extraBatches],
  )

  const handlePyramidNodeSelect = (key: PyramidNodeKey | null) => {
    if (key === null) {
      setStageActive(false)
      window.setTimeout(() => setActiveNode(null), STAGE_CLOSE_MS)
      return
    }

    setActiveNode(key)
    setStageActive(true)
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
              showcase
              skipIntro
              autoSpin
              viewConfig={DEFAULT_SHOWCASE_VIEW}
              layoutActive={stageActive}
              onPyramidNodeSelect={handlePyramidNodeSelect}
            />
          </div>
          {activeNode ? (
            <div className="deconstruct-pyramid-stage__popup">
              <PyramidDetailPopup
                detail={PYRAMID_NODE_DETAILS[activeNode]}
                onClose={() => handlePyramidNodeSelect(null)}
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
        <div
          className="deconstruct-cards-legacy"
          style={{ height: playingCardsContainerHeight(extraBatches) }}
        >
          {PLAYING_CARDS_LEGACY.map((card) => (
            <PlayingCardFlip key={card.id} card={card} layout="row" />
          ))}
          {extraCards.map((card, index) => {
            const slot = index % EXPLORE_MORE_BATCH_SIZE
            const isLatestBatch =
              index >= (extraBatches - 1) * EXPLORE_MORE_BATCH_SIZE

            return (
              <PlayingCardFlip
                key={card.id}
                card={card}
                layout="row"
                className={
                  isLatestBatch
                    ? 'deconstruct-cards-legacy__card--more'
                    : undefined
                }
                revealDelayMs={isLatestBatch ? slot * 50 : undefined}
              />
            )
          })}
        </div>
        <div className="mt-10 flex justify-center">
          <ExploreMoreButton
            onClick={() => setExtraBatches((count) => count + 1)}
          />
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
