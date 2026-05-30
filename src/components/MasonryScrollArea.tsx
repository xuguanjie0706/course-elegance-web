'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

type MasonryScrollAreaProps = {
  children: React.ReactNode
  /** 瀑布流列数 */
  columns?: number
  /** 可视区域高度 */
  viewportHeight?: number
  className?: string
  masonryClassName?: string
}

export default function MasonryScrollArea({
  children,
  columns = 5,
  viewportHeight = 340,
  className,
  masonryClassName,
}: MasonryScrollAreaProps) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [thumb, setThumb] = useState({ height: 0, top: 0, visible: false })
  const dragRef = useRef<{ startY: number; startScrollTop: number } | null>(null)

  const updateThumb = useCallback(() => {
    const el = viewportRef.current
    if (!el) return

    const { scrollHeight, clientHeight, scrollTop } = el
    if (scrollHeight <= clientHeight + 1) {
      setThumb({ height: 0, top: 0, visible: false })
      return
    }

    const trackHeight = clientHeight
    const thumbHeight = Math.max((clientHeight / scrollHeight) * trackHeight, 48)
    const maxThumbTop = trackHeight - thumbHeight
    const thumbTop =
      maxThumbTop * (scrollTop / (scrollHeight - clientHeight))

    setThumb({ height: thumbHeight, top: thumbTop, visible: true })
  }, [])

  useEffect(() => {
    updateThumb()
    const el = viewportRef.current
    if (!el) return

    el.addEventListener('scroll', updateThumb, { passive: true })
    const ro = new ResizeObserver(updateThumb)
    ro.observe(el)

    return () => {
      el.removeEventListener('scroll', updateThumb)
      ro.disconnect()
    }
  }, [updateThumb, children])

  const scrollToRatio = (ratio: number) => {
    const el = viewportRef.current
    if (!el) return
    const maxScroll = el.scrollHeight - el.clientHeight
    el.scrollTop = ratio * maxScroll
  }

  const onTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current
    if (!track || !thumb.visible) return

    const rect = track.getBoundingClientRect()
    const ratio = Math.min(
      1,
      Math.max(0, (e.clientY - rect.top - thumb.height / 2) / (rect.height - thumb.height))
    )
    scrollToRatio(ratio)
  }

  const onThumbPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation()
    const el = viewportRef.current
    if (!el) return

    dragRef.current = { startY: e.clientY, startScrollTop: el.scrollTop }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onThumbPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return
    const el = viewportRef.current
    const track = trackRef.current
    if (!el || !track) return

    const maxScroll = el.scrollHeight - el.clientHeight
    const trackHeight = track.clientHeight - thumb.height
    if (trackHeight <= 0) return

    const deltaY = e.clientY - dragRef.current.startY
    const scrollDelta = (deltaY / trackHeight) * maxScroll
    el.scrollTop = dragRef.current.startScrollTop + scrollDelta
  }

  const onThumbPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = null
    e.currentTarget.releasePointerCapture(e.pointerId)
  }

  return (
    <div
      className={`masonry-scroll${className ? ` ${className}` : ''}`}
      style={{ '--masonry-viewport-h': `${viewportHeight}px` } as React.CSSProperties}
    >
      <div
        ref={viewportRef}
        className="masonry-scroll__viewport"
        tabIndex={0}
        aria-label="照片列表，可滚动浏览"
      >
        <div
          className={`masonry-scroll__masonry masonry-scroll__masonry--cols-${columns}${masonryClassName ? ` ${masonryClassName}` : ''}`}
        >
          {children}
        </div>
      </div>

      <div
        ref={trackRef}
        className="masonry-scroll__track"
        role="scrollbar"
        aria-orientation="vertical"
        aria-hidden={!thumb.visible}
        onPointerDown={onTrackPointerDown}
      >
        {thumb.visible ? (
          <div
            className="masonry-scroll__thumb"
            style={{ height: thumb.height, transform: `translateY(${thumb.top}px)` }}
            onPointerDown={onThumbPointerDown}
            onPointerMove={onThumbPointerMove}
            onPointerUp={onThumbPointerUp}
            onPointerCancel={onThumbPointerUp}
          />
        ) : null}
      </div>
    </div>
  )
}
