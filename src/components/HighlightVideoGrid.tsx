'use client'

import { useState } from 'react'

import HighlightVideoCard from '@/components/HighlightVideoCard'
import type { HighlightVideo } from '@/lib/course-highlights-mock'

type HighlightVideoGridProps = {
  videos: HighlightVideo[]
}

export default function HighlightVideoGrid({ videos }: HighlightVideoGridProps) {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null)

  return (
    <div className="course-highlights__scroll-row">
      <div className="course-highlights__video-grid">
        {videos.map((video) => (
          <HighlightVideoCard
            key={video.id}
            video={video}
            isActive={activeVideoId === video.id}
            onActivate={setActiveVideoId}
          />
        ))}
      </div>
      <div className="course-highlights__scrollbar" aria-hidden />
    </div>
  )
}
