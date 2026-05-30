'use client'

import { useEffect, useState } from 'react'

import type { HighlightPhoto } from '@/lib/course-highlights-mock'
import { downloadPhotosAsZip } from '@/lib/download-photos'

import './highlight-photo-preview.css'

const imgClose =
  'https://www.figma.com/api/mcp/asset/ae82104b-6cec-4ba9-b341-73d4d30c2a84'

type HighlightPhotoPreviewProps = {
  photo: HighlightPhoto | null
  onClose: () => void
}

export default function HighlightPhotoPreview({
  photo,
  onClose,
}: HighlightPhotoPreviewProps) {
  const [downloading, setDownloading] = useState(false)

  useEffect(() => {
    if (!photo) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [photo, onClose])

  const handleDownload = async () => {
    if (!photo || downloading) return
    setDownloading(true)
    try {
      await downloadPhotosAsZip([photo])
    } catch {
      /* ignore */
    } finally {
      setDownloading(false)
    }
  }

  if (!photo) return null

  return (
    <div
      className="highlight-photo-preview__overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="highlight-photo-preview-title"
      onClick={onClose}
      data-node-id="144:5114"
      data-name="下载照片-弹窗"
    >
      <div
        className="highlight-photo-preview__panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="highlight-photo-preview__panel-bg" aria-hidden />
        <div className="highlight-photo-preview__panel-inset" aria-hidden />

        <div className="highlight-photo-preview__close-row">
          <button
            type="button"
            className="highlight-photo-preview__close"
            onClick={onClose}
            aria-label="关闭预览"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="highlight-photo-preview__close-icon" src={imgClose} />
          </button>
        </div>

        <p id="highlight-photo-preview-title" className="sr-only">
          预览：{photo.alt}
        </p>

        <div className="highlight-photo-preview__image-wrap" data-node-id="144:5108">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt={photo.alt}
            className="highlight-photo-preview__img"
            src={photo.src}
          />
        </div>

        <button
          type="button"
          className="highlight-photo-preview__download"
          disabled={downloading}
          onClick={handleDownload}
          data-node-id="145:4634"
        >
          {downloading ? '下载中…' : '下载照片'}
        </button>
      </div>
    </div>
  )
}
