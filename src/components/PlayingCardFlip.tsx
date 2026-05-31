'use client'

import { useState } from 'react'
import {
  type PlayingCardData,
  SUIT_SYMBOL,
} from '@/lib/deconstruct-pyramid-mock'
import './playing-card-flip.css'

/** page = 旧版整页绝对坐标；row = 相对扑克牌容器（left 仍用 legacy 稿面坐标，组件内减去 199） */
export type PlayingCardLayout = 'page' | 'row'

const LEGACY_CARD_ROW_ORIGIN = 199

type PlayingCardFlipProps = {
  card: PlayingCardData & { left?: number }
  className?: string
  layout?: PlayingCardLayout
  /** 探索更多等新卡片入场动画延迟（ms） */
  revealDelayMs?: number
}

const OUTER_BORDER_GRADIENT =
  'linear-gradient(91.15452868649668deg, rgba(122, 94, 80, 0.2) 0.16988%, rgba(255, 255, 255, 0.04) 100%)'

const FRONT_INNER_BACKGROUND =
  'linear-gradient(155deg, rgba(110, 86, 68, 0.32) 0%, rgba(42, 48, 58, 0.55) 32%, rgba(14, 17, 22, 0.94) 100%)'

const BACK_INNER_BACKGROUND =
  'linear-gradient(180deg, #131D41 0%, #151d2b 45%, #0c1116 100%)'

function CardTitle({
  line1,
  line2,
  className,
}: {
  line1: string
  line2: string
  className?: string
}) {
  const isSingleLine = !line2.trim()

  return (
    <div
      className={`playing-card-flip__title${isSingleLine ? ' playing-card-flip__title--single' : ''}${className ? ` ${className}` : ''}`}
    >
      <span className="playing-card-flip__title-line">{line1}</span>
      {!isSingleLine ? (
        <span className="playing-card-flip__title-line">{line2}</span>
      ) : null}
    </div>
  )
}

function CardCorner({
  rank,
  suitSymbol,
  variant,
}: {
  rank: string
  suitSymbol: string
  variant: 'tl' | 'br'
}) {
  return (
    <div className={`playing-card-flip__corner playing-card-flip__corner--${variant}`}>
      <span className="playing-card-flip__corner-rank">{rank}</span>
      <span className="playing-card-flip__corner-suit">{suitSymbol}</span>
    </div>
  )
}

function CardFrontBorders() {
  return (
    <>
      <div className="absolute border-2 border-[#9d774e] border-solid h-[363px] left-0 pointer-events-none rounded-[10px] top-0 w-[240px]">
        <div
          aria-hidden="true"
          className="absolute backdrop-blur-[19.367px] inset-0 rounded-[10px]"
          style={{ backgroundImage: OUTER_BORDER_GRADIENT }}
        />
        <div className="absolute inset-[-2px] rounded-[inherit] shadow-[inset_0.815px_0.815px_3.262px_0px_rgba(255,255,255,0.3),inset_-0.815px_-0.815px_1.631px_0px_rgba(255,255,255,0.5)]" />
      </div>
      <div className="absolute border border-[#9d774e] border-solid h-[336.111px] left-[11px] pointer-events-none rounded-[6px] top-[13.44px] w-[218px]">
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[6px] backdrop-blur-[19.367px]"
          style={{ background: FRONT_INNER_BACKGROUND }}
        />
        <div className="absolute inset-[-1px] rounded-[inherit] shadow-[inset_0.815px_0.815px_3.262px_0px_rgba(255,255,255,0.3),inset_-0.815px_-0.815px_1.631px_0px_rgba(255,255,255,0.5)]" />
      </div>
    </>
  )
}

function CardBackBorder() {
  return (
    <div className="pointer-events-none absolute inset-0 rounded-[10px] border border-solid border-[#9d774e]">
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[10px] backdrop-blur-[19.367px]"
        style={{ background: BACK_INNER_BACKGROUND }}
      />
    </div>
  )
}

function CardFrontCover({
  card,
  suitSymbol,
}: {
  card: PlayingCardData
  suitSymbol: string
}) {
  return (
    <>
      <CardFrontBorders />
      <CardCorner rank={card.rank} suitSymbol={suitSymbol} variant="tl" />
      <CardCorner rank={card.rank} suitSymbol={suitSymbol} variant="br" />
      <span aria-hidden className="playing-card-flip__watermark">
        {suitSymbol}
      </span>
      <CardTitle line1={card.titleLine1} line2={card.titleLine2} />
    </>
  )
}

export default function PlayingCardFlip({
  card,
  className,
  layout = 'page',
  revealDelayMs,
}: PlayingCardFlipProps) {
  const [flipped, setFlipped] = useState(false)
  const suitSymbol = SUIT_SYMBOL[card.suit]
  const positioned = card.left != null
  const inRow = positioned && layout === 'row'

  const legacyTop = 'top' in card && typeof card.top === 'number' ? card.top : undefined

  const positionClass = positioned
    ? inRow
      ? legacyTop != null
        ? ' absolute'
        : ' absolute top-0'
      : ' absolute top-[1270.75px]'
    : ''

  const positionStyle =
    positioned && card.left != null
      ? {
          left: inRow ? card.left - LEGACY_CARD_ROW_ORIGIN : card.left,
          ...(legacyTop != null ? { top: legacyTop } : {}),
        }
      : undefined

  return (
    <button
      type="button"
      className={`playing-card-flip${positionClass}${className ? ` ${className}` : ''}`}
      style={{
        ...positionStyle,
        ...(revealDelayMs != null
          ? { animationDelay: `${revealDelayMs}ms` }
          : {}),
      }}
      onClick={() => setFlipped((prev) => !prev)}
      aria-label={`${card.titleLine1}${card.titleLine2}，点击${flipped ? '翻回' : '查看'}卡片详情`}
      aria-pressed={flipped}
    >
      <div
        className={`playing-card-flip__inner${flipped ? ' playing-card-flip__inner--flipped' : ''}`}
      >
        <div className="playing-card-flip__face">
          <CardFrontCover card={card} suitSymbol={suitSymbol} />
        </div>

        <div className="playing-card-flip__face playing-card-flip__face--back">
          <CardBackBorder />
          <CardCorner rank={card.rank} suitSymbol={suitSymbol} variant="tl" />
          <CardCorner rank={card.rank} suitSymbol={suitSymbol} variant="br" />
          <CardTitle
            line1={card.titleLine1}
            line2={card.titleLine2}
            className="playing-card-flip__back-title"
          />
          <p className="playing-card-flip__back-description">{card.description}</p>
        </div>
      </div>
    </button>
  )
}
