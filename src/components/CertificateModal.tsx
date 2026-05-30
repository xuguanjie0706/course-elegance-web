'use client'

import { useCallback, useEffect } from 'react'

import '@/components/certificate-modal.css'
import { CERTIFICATES, type CertificateItem } from '@/lib/course-highlights-mock'

const imgClose =
  'https://www.figma.com/api/mcp/asset/1a579e03-3e5e-4dab-89a8-fa500598a994'
const imgArrowPrev =
  'https://www.figma.com/api/mcp/asset/fa543b3b-2cfe-4322-a765-6649c123cc79'
const imgArrowNext =
  'https://www.figma.com/api/mcp/asset/adf28159-0a9c-4cfb-b6b1-5c581cc8e345'
const imgShare =
  'https://www.figma.com/api/mcp/asset/535239be-c2b1-4e98-a964-3dea8dc08b37'

type CertificateModalProps = {
  open: boolean
  activeIndex: number
  onClose: () => void
  onIndexChange: (index: number) => void
}

export default function CertificateModal({
  open,
  activeIndex,
  onClose,
  onIndexChange,
}: CertificateModalProps) {
  const total = CERTIFICATES.length
  const current: CertificateItem | undefined = CERTIFICATES[activeIndex]

  const goPrev = useCallback(() => {
    onIndexChange((activeIndex - 1 + total) % total)
  }, [activeIndex, onIndexChange, total])

  const goNext = useCallback(() => {
    onIndexChange((activeIndex + 1) % total)
  }, [activeIndex, onIndexChange, total])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') goPrev()
      if (e.key === 'ArrowRight') goNext()
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onClose, goPrev, goNext])

  const handleDownload = () => {
    if (!current) return
    const link = document.createElement('a')
    link.href = current.previewSrc
    link.download = `${current.alt}.png`
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    link.click()
  }

  const handleShare = async () => {
    if (!current) return
    const shareData = {
      title: current.alt,
      text: `我的证书：${current.alt}`,
      url: typeof window !== 'undefined' ? window.location.href : '',
    }
    try {
      if (navigator.share) {
        await navigator.share(shareData)
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href)
      }
    } catch {
      /* user cancelled or unsupported */
    }
  }

  if (!open || !current) return null

  return (
    <div
      className="certificate-modal__overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      onClick={onClose}
      data-node-id="145:5037"
      data-name="下载证书2-弹窗"
    >
      <div
        className="certificate-modal__panel"
        data-node-id="145:5004"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="certificate-modal__panel-bg" aria-hidden />
        <div className="certificate-modal__panel-inset" aria-hidden />

        <div className="certificate-modal__close-row">
          <button
            type="button"
            className="certificate-modal__close"
            onClick={onClose}
            aria-label="关闭"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="certificate-modal__close-icon" src={imgClose} />
          </button>
        </div>

        <div className="certificate-modal__carousel">
          <button
            type="button"
            className="certificate-modal__nav"
            onClick={goPrev}
            aria-label="上一张证书"
            disabled={total <= 1}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt=""
              className="certificate-modal__nav-icon certificate-modal__nav-icon--prev"
              src={imgArrowPrev}
            />
          </button>

          <div className="certificate-modal__cert-wrap">
            <p id="certificate-modal-title" className="sr-only">
              {current.alt}
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={current.alt}
              className="certificate-modal__cert-img"
              src={current.previewSrc}
            />
          </div>

          <button
            type="button"
            className="certificate-modal__nav"
            onClick={goNext}
            aria-label="下一张证书"
            disabled={total <= 1}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="certificate-modal__nav-icon" src={imgArrowNext} />
          </button>
        </div>

        <button
          type="button"
          className="certificate-modal__download"
          onClick={handleDownload}
          data-node-id="145:5021"
        >
          下载特色版证书
        </button>

        <button type="button" className="certificate-modal__share" onClick={handleShare}>
          <span>分享证书</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="certificate-modal__share-icon" src={imgShare} />
        </button>
      </div>
    </div>
  )
}
