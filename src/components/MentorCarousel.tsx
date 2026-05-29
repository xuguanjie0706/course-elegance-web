'use client'

import { useRef, useState } from 'react'
import type { Swiper as SwiperType } from 'swiper'
import { EffectCoverflow } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'
import 'swiper/css/effect-coverflow'
import './mentor-carousel.css'

const imgMentorCardArrowLeft =
  'https://www.figma.com/api/mcp/asset/c8087ad3-e4d4-43b9-ab6a-fc721eeca992'
const imgMentorCardArrowRight =
  'https://www.figma.com/api/mcp/asset/ae72ebd6-7c6a-4ab8-bdd6-d35906a57344'
const imgWangQuan =
  'https://www.figma.com/api/mcp/asset/b18bcb6a-79ca-4b74-a5f8-36ebe16d9d6d'
const imgFengYi =
  'https://www.figma.com/api/mcp/asset/275448fd-0e78-4fbd-8e10-14c6e4a80c41'
const imgLiSiYi =
  'https://www.figma.com/api/mcp/asset/66d92e3e-5f21-4cdd-b3bc-58f725a6b38b'

type Mentor = {
  name: string
  title: string
  quoteTitle: string
  quotes: string[]
  image: string
}

const MENTORS: Mentor[] = [
  {
    name: '汪全',
    title: '君智咨询合伙人',
    quoteTitle: '所有企业都希望好产品是被规划出来的。',
    quotes: [
      '短期追逐热度和快速抢占市场，',
      '容易忽视产品与战略的一致性。',
      '好产品的终极目标是成为战略载体。',
    ],
    image: imgWangQuan,
  },
  {
    name: '黎斯逸',
    title: '战略品导师',
    quoteTitle: '导师语录',
    quotes: [
      '具备敏锐的顾客洞察及创新思维，',
      '擅长根据企业制定认知牵引型增长策略，',
      '推动企业各组织部门协同，',
      '实现战略落地和商业模式升级。',
      '服务客户涵盖民企、外企及成长型企业。',
    ],
    image: imgLiSiYi,
  },
  {
    name: '丰毅',
    title: '战略品导师',
    quoteTitle: '导师语录如果很长，卡片内滑动。',
    quotes: [
      '深度理解服装、餐饮、食品饮料等',
      '消费板块，擅长自上而下的趋势研判。',
      '同时拥有投融资服务经验。',
    ],
    image: imgFengYi,
  },
]

type MentorCarouselProps = {
  className?: string
}

function MentorCard({ mentor }: { mentor: Mentor }) {
  return (
    <article
      className="mentor-card"
      aria-label={`${mentor.name}，${mentor.title}`}
    >
      <div className="mentor-card__content">
        <h3 className="mentor-card__name font-['PingFang_SC:Semibold'] text-[46px] leading-[1.1] text-white">
          {mentor.name}
        </h3>
        <p className="mentor-card__title font-['PingFang_SC:Semibold'] text-[22px] leading-[1.2] text-[#d9b27d]">
          {mentor.title}
        </p>
        <div className="mentor-card__divider" />
        <p className="mentor-card__quote-title font-['PingFang_SC:Semibold'] text-[19px] leading-[1.2] text-[#fff3df]">
          {mentor.quoteTitle}
        </p>
        <div className="mentor-card__quotes text-[18px] leading-[1.45] text-[#e7be82]">
          {mentor.quotes.map((line) => (
            <p key={line} className="font-['PingFang_SC:Semibold']">
              {line}
            </p>
          ))}
        </div>
      </div>
      <div className="mentor-card__photo">
        <img alt={mentor.name} src={mentor.image} />
      </div>
    </article>
  )
}

export default function MentorCarousel({ className }: MentorCarouselProps) {
  const swiperRef = useRef<SwiperType | null>(null)
  const [activeIndex, setActiveIndex] = useState(1)

  return (
    <section
      className={className}
      aria-label="导师轮播"
      aria-roledescription="carousel"
    >
      <div className="relative mx-auto flex h-full max-w-[1320px] flex-col items-center justify-center px-12 sm:px-16">
        <button
          type="button"
          onClick={() => swiperRef.current?.slidePrev()}
          className="absolute left-0 top-1/2 z-20 -translate-y-1/2 p-2 transition hover:opacity-80 sm:left-2"
          aria-label="上一位导师"
        >
          <img alt="" className="h-10 w-10 sm:h-12 sm:w-12" src={imgMentorCardArrowLeft} />
        </button>

        <Swiper
          className="mentor-swiper"
          modules={[EffectCoverflow]}
          effect="coverflow"
          grabCursor
          centeredSlides
          loop
          slideToClickedSlide
          initialSlide={1}
          slidesPerView="auto"
          spaceBetween={-140}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 200,
            modifier: 2.4,
            slideShadows: false,
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper
          }}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.realIndex)
          }}
        >
          {MENTORS.map((mentor) => (
            <SwiperSlide key={mentor.name}>
              <MentorCard mentor={mentor} />
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          type="button"
          onClick={() => swiperRef.current?.slideNext()}
          className="absolute right-0 top-1/2 z-20 -translate-y-1/2 p-2 transition hover:opacity-80 sm:right-2"
          aria-label="下一位导师"
        >
          <img alt="" className="h-10 w-10 sm:h-12 sm:w-12" src={imgMentorCardArrowRight} />
        </button>

        <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-2.5">
          {MENTORS.map((mentor, index) => (
            <button
              key={mentor.name}
              type="button"
              onClick={() => swiperRef.current?.slideToLoop(index)}
              className={`h-2.5 rounded-full transition-all ${
                index === activeIndex
                  ? 'w-7 bg-[#d9b27d]'
                  : 'w-2.5 bg-[#d9b27d]/35 hover:bg-[#d9b27d]/60'
              }`}
              aria-label={`切换到${mentor.name}`}
              aria-current={index === activeIndex}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
