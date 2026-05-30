'use client'

import { useCallback, useEffect, useState } from 'react'

import MasonryScrollArea from '@/components/MasonryScrollArea'
import '@/components/batch-download-modal.css'
import { downloadPhotosAsZip } from '@/lib/download-photos'
import type { HighlightPhoto } from '@/lib/course-highlights-mock'

const imgClose =
  'https://www.figma.com/api/mcp/asset/d30a44e4-d7f0-4e04-976d-21a10f3b9e8f'

const HEIGHT_CLASS = {
  sm: 'batch-download-modal__card--sm',
  md: 'batch-download-modal__card--md',
  lg: 'batch-download-modal__card--lg',
  xl: 'batch-download-modal__card--xl',
} as const

type BatchDownloadModalProps = {
  open: boolean
  photos: HighlightPhoto[]
  onClose: () => void
}

export default function BatchDownloadModal({
  open,
  photos,
  onClose,
}: BatchDownloadModalProps) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [downloading, setDownloading] = useState(false)
  const [downloadError, setDownloadError] = useState<string | null>(null)

  const resetSelection = useCallback(() => {
    setSelectedIds(new Set())
  }, [])

  useEffect(() => {
    if (!open) return
    resetSelection()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onClose, resetSelection])

  const togglePhoto = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const selectedCount = selectedIds.size
  const selectedPhotos = photos.filter((p) => selectedIds.has(p.id))

  const handleDownload = async () => {
    if (selectedPhotos.length === 0 || downloading) return
    setDownloadError(null)
    setDownloading(true)
    try {
      await downloadPhotosAsZip(selectedPhotos)
    } catch {
      setDownloadError('下载失败，请稍后重试')
    } finally {
      setDownloading(false)
    }
  }

  if (!open) return null

  return (
    <div
      className="batch-download-modal__overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="batch-download-modal-title"
      onClick={onClose}
      data-node-id="145:4649"
      data-name="批量下载照片-弹窗"
    >
      <div
        className="batch-download-modal__panel"
        data-node-id="145:4645"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="batch-download-modal__panel-bg" aria-hidden />
        <div className="batch-download-modal__panel-inset" aria-hidden />

        <div className="batch-download-modal__close-row">
          <button
            type="button"
            className="batch-download-modal__close"
            onClick={onClose}
            aria-label="关闭"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="batch-download-modal__close-icon" src={imgClose} />
          </button>
        </div>

        <div className="batch-download-modal__body">
          <p id="batch-download-modal-title" className="sr-only">
            批量下载照片
          </p>

          <div className="batch-download-modal__gallery">
            <MasonryScrollArea
              columns={5}
              viewportHeight={480}
              className="batch-download-modal__viewport-pad"
            >
              {photos.map((photo) => {
                const isSelected = selectedIds.has(photo.id)
                return (
                  <button
                    key={photo.id}
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`${isSelected ? '取消选择' : '选择'}：${photo.alt}`}
                    className={`batch-download-modal__card ${HEIGHT_CLASS[photo.height]}${
                      isSelected ? ' batch-download-modal__card--selected' : ''
                    }`}
                    onClick={() => togglePhoto(photo.id)}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt=""
                      className="batch-download-modal__card-img"
                      src={photo.src}
                    />
                  </button>
                )
              })}
            </MasonryScrollArea>

            <div className="batch-download-modal__footer" data-node-id="144:5434">
              <div>
                <p className="batch-download-modal__count">
                  已选 <span>{selectedCount}</span> 张
                  {selectedCount > 1 ? (
                    <span className="batch-download-modal__hint">（将打包为 ZIP）</span>
                  ) : null}
                </p>
                {downloadError ? (
                  <p className="batch-download-modal__error" role="alert">
                    {downloadError}
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                className="batch-download-modal__download-btn"
                disabled={selectedCount === 0 || downloading}
                onClick={handleDownload}
                data-node-id="145:4646"
              >
                {downloading ? '打包下载中…' : '下载所选照片'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
