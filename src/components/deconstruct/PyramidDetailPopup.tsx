'use client'

import { useEffect, useMemo, useState } from 'react'

import { useAuth } from '@/context/AuthContext'
import imgShareIconDefault from '@/assets/2353.png'
import imgShareIconHover from '@/assets/2354.png'
import {
  PYRAMID_GUEST_ANSWER,
  type PyramidCornerDetail,
} from '@/lib/pyramid-corner-details'

import './pyramid-detail-popup.css'

/** Figma icon-white / hover (70:6968) */
const imgFindIconDefault =
  'https://www.figma.com/api/mcp/asset/e218a2d9-f5b8-4d1d-8d52-75d12a752984'
const imgFindIconHover =
  'https://www.figma.com/api/mcp/asset/2767f9b6-4d9e-4bcd-becb-a6c0b832d30b'

const ANSWER_LINE_DELAY_MS = 380
const ANSWER_FADE_MS = 900

type PyramidDetailPopupProps = {
  detail: PyramidCornerDetail
  className?: string
  onClose?: () => void
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex w-full items-center gap-5">
      <div className="h-[19px] w-[3px] shrink-0 bg-gradient-to-r from-[#ffeede] to-[#b4885d]" />
      <h3 className="bg-gradient-to-r from-[#ffeede] to-[#b4885d] bg-clip-text text-lg font-bold leading-normal text-transparent">
        {children}
      </h3>
    </div>
  )
}

function FindAnswerButton({
  label,
  onClick,
}: {
  label: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="pyramid-cta pyramid-cta--find"
      data-name="寻找答案-btn"
    >
      <span className="pyramid-cta__label">{label}</span>
      <span className="pyramid-cta__find-icon" aria-hidden>
        <img alt="" className="pyramid-cta__icon-default" src={imgFindIconDefault} />
        <img alt="" className="pyramid-cta__icon-hover" src={imgFindIconHover} />
      </span>
    </button>
  )
}

function ShareAnswerButton({
  label,
  onClick,
}: {
  label: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="pyramid-cta pyramid-cta--share"
      data-name="分享答案-btn"
    >
      <span className="pyramid-cta__label">{label}</span>
      <span className="pyramid-cta__share-icon" aria-hidden>
        <img alt="" className="pyramid-cta__icon-default" src={imgShareIconDefault.src} />
        <img alt="" className="pyramid-cta__icon-hover" src={imgShareIconHover.src} />
      </span>
    </button>
  )
}

/**
 * Figma: 定义卡片 node 79-7901（初始）/ 79-8010（答案展开）
 */
export default function PyramidDetailPopup({
  detail,
  className = '',
  onClose,
}: PyramidDetailPopupProps) {
  const { isLoggedIn } = useAuth()
  const [answerRevealed, setAnswerRevealed] = useState(false)
  const [shareVisible, setShareVisible] = useState(false)

  const displayLines = useMemo(
    () => (isLoggedIn ? detail.answerLines : [PYRAMID_GUEST_ANSWER]),
    [detail.answerLines, isLoggedIn],
  )

  useEffect(() => {
    setAnswerRevealed(false)
    setShareVisible(false)
  }, [detail.key, isLoggedIn])

  useEffect(() => {
    if (!answerRevealed || !isLoggedIn) {
      setShareVisible(false)
      return
    }
    const delay =
      displayLines.length * ANSWER_LINE_DELAY_MS + ANSWER_FADE_MS * 0.35
    const timer = window.setTimeout(() => setShareVisible(true), delay)
    return () => window.clearTimeout(timer)
  }, [answerRevealed, displayLines.length, isLoggedIn])

  const handleShare = async () => {
    const text = [detail.howQuestion, ...displayLines].join('\n')
    const shareData = {
      title: detail.label,
      text,
      url: typeof window !== 'undefined' ? window.location.href : '',
    }
    try {
      if (navigator.share) {
        await navigator.share(shareData)
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
      }
    } catch {
      /* user cancelled or unsupported */
    }
  }

  return (
    <div
      className={`relative w-[min(603px,calc(100vw-2rem))] shrink-0 ${className}`}
      data-node-id={answerRevealed ? '79:8010' : '79:7901'}
      data-name="定义卡片"
    >
      <div className="relative overflow-hidden rounded-2xl border border-[#9d774e] px-10 py-10">
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭"
            className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[#9d774e]/80 bg-[#1a1410]/60 text-[#ffeede]/90 transition-[color,background-color,opacity,transform] duration-300 hover:border-[#b4885d] hover:bg-[#2a2018]/80 hover:text-[#ffeede] active:scale-95"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden
              className="shrink-0"
            >
              <path
                d="M1 1L13 13M13 1L1 13"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        ) : null}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl backdrop-blur-[16px]"
          style={{
            backgroundImage:
              'linear-gradient(94.16deg, rgba(122, 94, 80, 0.2) 0.17%, rgba(255, 255, 255, 0.04) 100%)',
          }}
        />
        <div className="pointer-events-none absolute inset-[-1px] rounded-[inherit] shadow-[inset_0.67px_0.67px_2.69px_0px_rgba(255,255,255,0.3),inset_-0.67px_-0.67px_1.34px_0px_rgba(255,255,255,0.5)]" />

        <div className="relative flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <SectionTitle>{detail.whatQuestion}</SectionTitle>
            <p className="text-base leading-normal text-white">{detail.definition}</p>
          </div>

          <div className="flex flex-col gap-3">
            <SectionTitle>{detail.howQuestion}</SectionTitle>

            <div
              className="grid transition-[grid-template-rows] duration-[1200ms] ease-out"
              style={{
                gridTemplateRows: answerRevealed ? '1fr' : '0fr',
              }}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="flex flex-col text-base leading-normal text-white">
                  {displayLines.map((line, index) => (
                    <p
                      key={`${detail.key}-line-${index}`}
                      className={index > 0 ? 'mt-0' : undefined}
                      style={{
                        opacity: answerRevealed ? 1 : 0,
                        transition: `opacity ${ANSWER_FADE_MS}ms ease-out`,
                        transitionDelay: answerRevealed
                          ? `${index * ANSWER_LINE_DELAY_MS}ms`
                          : '0ms',
                      }}
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {answerRevealed && isLoggedIn ? (
              <div
                style={{
                  opacity: shareVisible ? 1 : 0,
                  transition: `opacity ${ANSWER_FADE_MS}ms ease-out`,
                }}
              >
                <ShareAnswerButton
                  label={detail.shareCtaLabel}
                  onClick={handleShare}
                />
              </div>
            ) : !answerRevealed ? (
              <FindAnswerButton
                label={detail.ctaLabel}
                onClick={() => setAnswerRevealed(true)}
              />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
