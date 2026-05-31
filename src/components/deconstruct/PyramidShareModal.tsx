'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

import imgShareCard from '@/assets/888.jpg'

import './pyramid-share-modal.css'

type PyramidShareModalProps = {
  open: boolean
  onClose: () => void
}

export default function PyramidShareModal({
  open,
  onClose,
}: PyramidShareModalProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open || !mounted) return null

  return createPortal(
    <div
      className="pyramid-share-modal__overlay"
      role="dialog"
      aria-modal="true"
      aria-label="分享答案"
      onClick={onClose}
      data-node-id="257:7189"
      data-name="分享答案-弹窗"
    >
      <div
        className="pyramid-share-modal__panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pyramid-share-modal__panel-bg" aria-hidden />
        <div className="pyramid-share-modal__panel-inset" aria-hidden />

        <button
          type="button"
          className="pyramid-share-modal__close"
          onClick={onClose}
          aria-label="关闭"
          data-node-id="257:7190"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            aria-hidden
            className="pyramid-share-modal__close-icon"
          >
            <path
              d="M1 1L13 13M13 1L1 13"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <div
          className="pyramid-share-modal__card"
          data-node-id="257:7191"
          data-name="分享答案-理论分享卡"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="君智战略品分享卡"
            className="pyramid-share-modal__card-image"
            src={imgShareCard.src}
          />
        </div>
      </div>
    </div>,
    document.body,
  )
}
