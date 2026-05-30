'use client'

import { useRef, useState } from 'react'
import type { Swiper as SwiperType } from 'swiper'
import { Swiper, SwiperSlide } from 'swiper/react'

import HighlightPhotoCard from '@/components/HighlightPhotoCard'
import type { HighlightPhoto } from '@/lib/course-highlights-mock'

import 'swiper/css'
import './group-photo-swiper.css'

export type GroupPhotoItem = {
  id: string
  src: string
  alt: string
  tag: string
}

type GroupPhotoSwiperProps = {
  photos: readonly GroupPhotoItem[]
  onPreview: (photo: HighlightPhoto) => void
}

function toHighlightPhoto(item: GroupPhotoItem): HighlightPhoto {
  return {
    id: item.id,
    src: item.src,
    alt: item.alt,
    tag: item.tag,
    height: 'lg',
  }
}

export default function GroupPhotoSwiper({ photos, onPreview }: GroupPhotoSwiperProps) {
  const swiperRef = useRef<SwiperType | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className="group-photo-swiper">
      <Swiper
        className="group-photo-swiper__swiper"
        slidesPerView={1}
        spaceBetween={0}
        onSwiper={(swiper) => {
          swiperRef.current = swiper
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
      >
        {photos.map((item) => (
          <SwiperSlide key={item.id} className="group-photo-swiper__slide">
            <HighlightPhotoCard photo={toHighlightPhoto(item)} onPreview={onPreview} />
          </SwiperSlide>
        ))}
      </Swiper>

      <div
        className="group-photo-swiper__pagination"
        role="tablist"
        aria-label="小组合照轮播"
      >
        {photos.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-label={`第 ${index + 1} 张`}
            aria-selected={activeIndex === index}
            className="group-photo-swiper__dot"
            onClick={() => swiperRef.current?.slideTo(index)}
          />
        ))}
      </div>
    </div>
  )
}
