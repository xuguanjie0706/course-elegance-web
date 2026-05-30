'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import type { HighlightVideo } from '@/lib/course-highlights-mock'

import './highlight-video-card.css'

const imgPlay =
  'https://www.figma.com/api/mcp/asset/8c60003c-7082-4937-8037-6ef06cef63c0'

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

type HighlightVideoCardProps = {
  video: HighlightVideo
  isActive: boolean
  onActivate: (id: string) => void
}

export default function HighlightVideoCard({
  video,
  isActive,
  onActivate,
}: HighlightVideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  const pause = useCallback(() => {
    const el = videoRef.current
    if (!el) return
    el.pause()
    setPlaying(false)
  }, [])

  useEffect(() => {
    if (!isActive) pause()
  }, [isActive, pause])

  const togglePlay = async () => {
    const el = videoRef.current
    if (!el) return
    onActivate(video.id)
    if (el.paused) {
      try {
        await el.play()
        setPlaying(true)
      } catch {
        setPlaying(false)
      }
    } else {
      pause()
    }
  }

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = videoRef.current
    if (!el || !duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
    el.currentTime = ratio * duration
    setCurrentTime(el.currentTime)
  }

  return (
    <article className="highlight-video-card">
      <video
        ref={videoRef}
        className="highlight-video-card__video"
        src={video.videoSrc}
        poster={video.poster}
        preload="metadata"
        playsInline
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onClick={togglePlay}
      />

      {!playing ? (
        <button
          type="button"
          className="highlight-video-card__play"
          aria-label={`播放：${video.alt}`}
          onClick={(e) => {
            e.stopPropagation()
            void togglePlay()
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="highlight-video-card__play-icon" src={imgPlay} />
        </button>
      ) : null}

      <div className="highlight-video-card__controls">
        <div
          className="highlight-video-card__progress"
          role="slider"
          aria-label="播放进度"
          aria-valuemin={0}
          aria-valuemax={duration}
          aria-valuenow={currentTime}
          tabIndex={0}
          onClick={handleSeek}
          onKeyDown={(e) => {
            const el = videoRef.current
            if (!el || !duration) return
            if (e.key === 'ArrowRight') {
              el.currentTime = Math.min(duration, el.currentTime + 5)
            }
            if (e.key === 'ArrowLeft') {
              el.currentTime = Math.max(0, el.currentTime - 5)
            }
          }}
        >
          <div
            className="highlight-video-card__progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="highlight-video-card__meta">
          <span>
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>
      </div>

      <div className="highlight-video-card__tag">
        <span>{video.tag}</span>
      </div>
    </article>
  )
}
