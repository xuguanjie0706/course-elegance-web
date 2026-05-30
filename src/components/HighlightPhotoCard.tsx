'use client'

import type { HighlightPhoto } from '@/lib/course-highlights-mock'
import { downloadPhotosAsZip } from '@/lib/download-photos'

import './highlight-photo-card.css'

/** Figma 144:5099 photo-hover — 预览 / 下载图标 */
const imgZoom =
  'https://www.figma.com/api/mcp/asset/3c26564e-246b-401e-b892-b335144395fa'
const imgDownload =
  'https://www.figma.com/api/mcp/asset/ecf1a695-6c84-4441-bd32-5c58bb03ce4b'

export const HIGHLIGHT_PHOTO_HEIGHT_CLASS = {
  sm: 'highlight-photo-card--sm',
  md: 'highlight-photo-card--md',
  lg: 'highlight-photo-card--lg',
  xl: 'highlight-photo-card--xl',
} as const

type HighlightPhotoCardProps = {
  photo: HighlightPhoto
  onPreview: (photo: HighlightPhoto) => void
  showTag?: boolean
}

export default function HighlightPhotoCard({
  photo,
  onPreview,
  showTag = true,
}: HighlightPhotoCardProps) {
  const heightClass = HIGHLIGHT_PHOTO_HEIGHT_CLASS[photo.height]

  const handleDownload = async (e: React.MouseEvent) => {
    e.stopPropagation()
    try {
      await downloadPhotosAsZip([photo])
    } catch {
      /* 跨域或网络失败时由浏览器处理 */
    }
  }

  return (
    <article
      className={`highlight-photo-card ${heightClass}`}
      data-node-id="144:5099"
      data-name="photo-hover"
    >
      <div className="highlight-photo-card__media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt={photo.alt} className="highlight-photo-card__img" src={photo.src} />
        <div className="highlight-photo-card__overlay" aria-hidden />
        <button
          type="button"
          className="highlight-photo-card__zoom"
          aria-label={`预览：${photo.alt}`}
          onClick={() => onPreview(photo)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="highlight-photo-card__icon" src={imgZoom} />
        </button>
        <button
          type="button"
          className="highlight-photo-card__dl"
          aria-label={`下载：${photo.alt}`}
          onClick={handleDownload}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="highlight-photo-card__icon" src={imgDownload} />
        </button>
        {showTag && photo.tag ? (
          <div className="highlight-photo-card__tag">
            <span>{photo.tag}</span>
          </div>
        ) : null}
      </div>
    </article>
  )
}
