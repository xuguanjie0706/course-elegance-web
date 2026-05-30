'use client'

import { useCallback, useLayoutEffect, useRef } from 'react'

import flareImg from '@/assets/flare.png'

import './case-study-carousel.css'

const imgRectangle28 =
  'https://www.figma.com/api/mcp/asset/6cde60df-b7c9-4492-ad20-0c60dc4f5518'
const imgRectangle29 =
  'https://www.figma.com/api/mcp/asset/d74692a2-9dec-4231-8475-fec4e1bf2890'
const imgRectangle30 =
  'https://www.figma.com/api/mcp/asset/7bceae56-80f9-45d4-b751-45a71446aed7'
const imgRectangle32 =
  'https://www.figma.com/api/mcp/asset/dafe2c9b-821b-4f97-8057-3b97af4f5d4f'
const imgGroup16 =
  'https://www.figma.com/api/mcp/asset/86f6ad48-3c7f-4306-9631-59c19c2e31f5'
const imgGroup17 =
  'https://www.figma.com/api/mcp/asset/ef4b427a-a694-4bd1-bd81-b1f6c98dfd81'
const imgGroup18 =
  'https://www.figma.com/api/mcp/asset/b6d8a46e-4421-4395-b413-07dc564a7691'

const CARD_HEIGHT = 128
const CARD_GAP = 13
const INITIAL_INDEX = 1

type CaseItem = {
  id: string
  title: string
  image: string
  headerImage?: string
  headerVariant: 'gold' | 'blue' | 'red'
  ornament: string
}

const CASES: CaseItem[] = [
  {
    id: 'laopu',
    title: '老铺黄金',
    image: imgRectangle28,
    headerVariant: 'gold',
    ornament: imgGroup16,
  },
  {
    id: 'yangwang',
    title: '比亚迪仰望',
    image: imgRectangle29,
    headerVariant: 'blue',
    ornament: imgGroup17,
  },
  {
    id: 'maotai',
    title: '茅台1935',
    image: imgRectangle30,
    headerImage: imgRectangle32,
    headerVariant: 'red',
    ornament: imgGroup18,
  },
]

type CaseStudyCarouselProps = {
  className?: string
}

function CaseCard({ item }: { item: CaseItem }) {
  return (
    <article className="case-study-card">
      <div className="case-study-card__media" aria-hidden>
        <img alt="" src={item.image} />
        <div className="case-study-card__overlay" />
      </div>
      <header
        className={`case-study-card__header case-study-card__header--${item.headerVariant}`}
        style={
          item.headerImage
            ? { backgroundImage: `url(${item.headerImage})` }
            : undefined
        }
      >
        <h3 className="case-study-card__title">{item.title}</h3>
        <div className="case-study-card__ornament">
          <img alt="" src={item.ornament} />
        </div>
      </header>
    </article>
  )
}

export default function CaseStudyCarousel({ className }: CaseStudyCarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])
  const didInitialScrollRef = useRef(false)

  const scrollToIndex = useCallback((index: number, behavior: ScrollBehavior = 'auto') => {
    const viewport = viewportRef.current
    const item = itemRefs.current[index]
    if (!viewport || !item) return

    const target = item.offsetTop - (viewport.clientHeight - CARD_HEIGHT) / 2
    viewport.scrollTo({ top: Math.max(0, target), behavior })
  }, [])

  const updateTransforms = useCallback(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    const viewportRect = viewport.getBoundingClientRect()
    const centerY = viewportRect.top + viewportRect.height / 2
    const maxDistance = viewportRect.height * 0.38

    itemRefs.current.forEach((item) => {
      if (!item) return
      const rect = item.getBoundingClientRect()
      const itemCenterY = rect.top + rect.height / 2
      const distance = Math.abs(centerY - itemCenterY)
      const t = Math.min(distance / maxDistance, 1)
      const scale = 1 - t * 0.1

      item.style.transform = `scale(${scale})`
    })
  }, [])

  const applyEdgePadding = useCallback(() => {
    const viewport = viewportRef.current
    const list = listRef.current
    if (!viewport || !list) return

    const edgePadding = Math.max(0, (viewport.clientHeight - CARD_HEIGHT) / 2)
    list.style.paddingTop = `${edgePadding}px`
    list.style.paddingBottom = `${edgePadding}px`
  }, [])

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    applyEdgePadding()

    if (!didInitialScrollRef.current) {
      scrollToIndex(INITIAL_INDEX)
      didInitialScrollRef.current = true
    }

    updateTransforms()

    const onScroll = () => updateTransforms()

    viewport.addEventListener('scroll', onScroll, { passive: true })

    const resizeObserver = new ResizeObserver(() => {
      applyEdgePadding()
      updateTransforms()
    })
    resizeObserver.observe(viewport)

    const wheelHandler = (event: WheelEvent) => {
      const maxScroll = viewport.scrollHeight - viewport.clientHeight
      if (maxScroll <= 0) return

      const scrollingDown = event.deltaY > 0
      const scrollingUp = event.deltaY < 0
      const atTop = viewport.scrollTop <= 0
      const atBottom = viewport.scrollTop >= maxScroll - 1

      if ((scrollingUp && !atTop) || (scrollingDown && !atBottom)) {
        event.preventDefault()
        event.stopPropagation()
        viewport.scrollTop += event.deltaY
        updateTransforms()
      }
    }

    viewport.addEventListener('wheel', wheelHandler, { passive: false })

    const raf = window.requestAnimationFrame(() => {
      applyEdgePadding()
      updateTransforms()
    })

    return () => {
      window.cancelAnimationFrame(raf)
      viewport.removeEventListener('scroll', onScroll)
      viewport.removeEventListener('wheel', wheelHandler)
      resizeObserver.disconnect()
    }
  }, [applyEdgePadding, scrollToIndex, updateTransforms])

  return (
    <div
      className={className ? `case-study-carousel ${className}` : 'case-study-carousel'}
      aria-label="案例轮播"
      aria-roledescription="carousel"
    >
      <img alt="" aria-hidden className="case-study-carousel__flare" src={flareImg.src} />
      <div ref={viewportRef} className="case-study-carousel__viewport">
        <div ref={listRef} className="case-study-carousel__list">
          {CASES.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => {
                itemRefs.current[index] = el
              }}
              className="case-study-carousel__item"
              onClick={() => scrollToIndex(index, 'smooth')}
            >
              <CaseCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
