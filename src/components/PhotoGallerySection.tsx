'use client'

import { useEffect, useMemo, useState } from 'react'

import {
  CURRENT_USER,
  filterMyPhotos,
  MOCK_PHOTOS,
  MY_PHOTO_FILTERS,
  PHOTO_TABS,
  type MyPhotoFilterId,
  type PhotoItem,
  type PhotoTabId,
} from '@/lib/photo-gallery-mock'

import './photo-gallery.css'

const imgGroup88 =
  'https://www.figma.com/api/mcp/asset/5f89e676-944c-4567-ac8e-a5021685ffec'
const imgGroup =
  'https://www.figma.com/api/mcp/asset/3c26564e-246b-401e-b892-b335144395fa'
const imgMdiDownload =
  'https://www.figma.com/api/mcp/asset/ecf1a695-6c84-4441-bd32-5c58bb03ce4b'

const HEIGHT_CLASS: Record<PhotoItem['height'], string> = {
  sm: 'photo-gallery__card--sm',
  md: 'photo-gallery__card--md',
  lg: 'photo-gallery__card--lg',
}

const TAB_SUBTITLE: Record<Exclude<PhotoTabId, 'my'>, string> = {
  alumni: '历届学员精彩瞬间',
  group: '第12期 ｜ 第2组 小组风采',
}

function PhotoCard({
  photo,
  showTag,
  onZoom,
}: {
  photo: PhotoItem
  showTag: boolean
  onZoom: (photo: PhotoItem) => void
}) {
  return (
    <article
      className={`photo-gallery__card ${HEIGHT_CLASS[photo.height]}`}
    >
      <div className="photo-gallery__media">
        <img alt={photo.alt} className="photo-gallery__img" src={photo.src} />
        <div aria-hidden className="photo-gallery__overlay" />
        <button
          aria-label={`放大查看：${photo.alt}`}
          className="photo-gallery__zoom"
          onClick={() => onZoom(photo)}
          type="button"
        >
          <img alt="" className="size-full" src={imgGroup} />
        </button>
        <button
          aria-label={`下载：${photo.alt}`}
          className="photo-gallery__dl"
          type="button"
        >
          <img alt="" className="size-full" src={imgMdiDownload} />
        </button>
        {showTag && photo.session ? (
          <div className="photo-gallery__tag">
            <div className="photo-gallery__tag-bg" />
            <span className="photo-gallery__tag-text">{photo.session}</span>
          </div>
        ) : null}
      </div>
    </article>
  )
}

export default function PhotoGallerySection() {
  const [activeTab, setActiveTab] = useState<PhotoTabId>('my')
  const [activeFilter, setActiveFilter] = useState<MyPhotoFilterId>('all')
  const [previewPhoto, setPreviewPhoto] = useState<PhotoItem | null>(null)

  const displayedPhotos = useMemo(() => {
    const photos = MOCK_PHOTOS[activeTab]
    if (activeTab === 'my') {
      return filterMyPhotos(photos, activeFilter)
    }
    return photos
  }, [activeTab, activeFilter])

  useEffect(() => {
    if (!previewPhoto) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewPhoto(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [previewPhoto])

  return (
    <section className="photo-gallery">
      <div className="photo-gallery__shell">
        <div className="photo-gallery__tabs" role="tablist">
          {PHOTO_TABS.map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                aria-selected={isActive}
                className={`photo-gallery__tab${isActive ? ' photo-gallery__tab--active' : ''}`}
                onClick={() => {
                  setActiveTab(tab.id)
                  if (tab.id !== 'my') setActiveFilter('all')
                }}
                role="tab"
                type="button"
              >
                <span className="photo-gallery__tab-label">{tab.label}</span>
              </button>
            )
          })}
        </div>

        <div className="photo-gallery__panel">
          <div className="photo-gallery__panel-inner">
            <div className="photo-gallery__toolbar">
            <div className="photo-gallery__user">
              {activeTab === 'my' ? (
                <>
                  <img
                    alt={CURRENT_USER.name}
                    className="photo-gallery__avatar"
                    src={CURRENT_USER.avatar}
                  />
                  <span className="photo-gallery__user-name">
                    {CURRENT_USER.name}
                  </span>
                  <span aria-hidden className="photo-gallery__user-divider" />
                  <span className="photo-gallery__user-company">
                    {CURRENT_USER.company}
                  </span>
                </>
              ) : (
                <span className="photo-gallery__subtitle">
                  {TAB_SUBTITLE[activeTab]}
                </span>
              )}
            </div>

            {activeTab === 'my' ? (
              <div className="photo-gallery__filters">
                {MY_PHOTO_FILTERS.map((filter) => (
                  <button
                    key={filter.id}
                    className={`photo-gallery__filter${
                      activeFilter === filter.id
                        ? ' photo-gallery__filter--active'
                        : ''
                    }`}
                    onClick={() => setActiveFilter(filter.id)}
                    type="button"
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            ) : (
              <div />
            )}

            <button className="photo-gallery__download" type="button">
              批量下载
              <img alt="" height={21} src={imgGroup88} width={21} />
            </button>
            </div>

            {displayedPhotos.length > 0 ? (
            <div
              className="photo-gallery__grid"
              key={`${activeTab}-${activeFilter}`}
            >
              {displayedPhotos.map((photo) => (
                <PhotoCard
                  key={photo.id}
                  photo={photo}
                  showTag
                  onZoom={setPreviewPhoto}
                />
              ))}
            </div>
            ) : (
              <p className="photo-gallery__empty">暂无照片</p>
            )}
          </div>
        </div>
      </div>

      {previewPhoto ? (
        <div
          className="photo-gallery__preview"
          onClick={() => setPreviewPhoto(null)}
          role="presentation"
        >
          <button
            aria-label="关闭预览"
            className="photo-gallery__preview-close"
            onClick={() => setPreviewPhoto(null)}
            type="button"
          >
            ×
          </button>
          <img
            alt={previewPhoto.alt}
            className="photo-gallery__preview-img"
            onClick={(e) => e.stopPropagation()}
            src={previewPhoto.src}
          />
        </div>
      ) : null}
    </section>
  )
}
