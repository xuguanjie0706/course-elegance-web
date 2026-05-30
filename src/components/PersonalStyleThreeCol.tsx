'use client'

import GroupPhotoSwiper from '@/components/GroupPhotoSwiper'
import HighlightPhotoCard from '@/components/HighlightPhotoCard'
import MasonryScrollArea from '@/components/MasonryScrollArea'
import type { HighlightPhoto } from '@/lib/course-highlights-mock'
import { GROUP_PHOTOS } from '@/lib/course-highlights-mock'

import './personal-style-three-col.css'

const PERSONAL_MASONRY_COLUMNS = 3
const PERSONAL_MASONRY_HEIGHT = 300

type PersonalStyleThreeColProps = {
  photos: HighlightPhoto[]
  onPreview: (photo: HighlightPhoto) => void
}

export default function PersonalStyleThreeCol({
  photos,
  onPreview,
}: PersonalStyleThreeColProps) {
  return (
    <div className="personal-style-3col">
      <div className="personal-style-3col__main">
        <h3 className="personal-style-3col__label">个人照片</h3>
        <MasonryScrollArea
          columns={PERSONAL_MASONRY_COLUMNS}
          viewportHeight={PERSONAL_MASONRY_HEIGHT}
          className="personal-style-3col__scroll"
          masonryClassName="personal-style-3col__masonry"
        >
          {photos.map((photo) => (
            <HighlightPhotoCard key={photo.id} photo={photo} onPreview={onPreview} />
          ))}
        </MasonryScrollArea>
      </div>

      <aside className="personal-style-3col__aside">
        <h3 className="personal-style-3col__label">小组合照</h3>
        <GroupPhotoSwiper photos={GROUP_PHOTOS} onPreview={onPreview} />
      </aside>
    </div>
  )
}
