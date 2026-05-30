'use client'

import { useMemo, useState } from 'react'

import BatchDownloadModal from '@/components/BatchDownloadModal'
import CertificateModal from '@/components/CertificateModal'
import HighlightPhotoCard from '@/components/HighlightPhotoCard'
import HighlightPhotoPreview from '@/components/HighlightPhotoPreview'
import HighlightVideoGrid from '@/components/HighlightVideoGrid'
import MasonryScrollArea from '@/components/MasonryScrollArea'
import PersonalStyleThreeCol from '@/components/PersonalStyleThreeCol'
import SectionTitleOrnament from '@/components/SectionTitleOrnament'
import '@/components/course-highlights.css'
import {
  ALUMNI_PHOTOS,
  ALUMNI_VIDEOS,
  CERTIFICATES,
  PERSONAL_FILTERS,
  PERSONAL_PHOTOS,
  type HighlightPhoto,
  type PersonalFilterId,
} from '@/lib/course-highlights-mock'
import { CURRENT_USER } from '@/lib/photo-gallery-mock'

const imgPolygon5 =
  'https://www.figma.com/api/mcp/asset/a1a3d8f9-af5c-4bce-99b1-63b56e744193'
const imgVector2 =
  'https://www.figma.com/api/mcp/asset/36866b94-c0ef-4121-9abf-a499f86d3e55'
const imgVector3 =
  'https://www.figma.com/api/mcp/asset/c86afa68-0e9e-425b-8b36-99e685c7f902'
const imgVector4 =
  'https://www.figma.com/api/mcp/asset/7ff88d32-e82e-40d3-98d3-8f370f6ae99a'
const imgEllipse20 =
  'https://www.figma.com/api/mcp/asset/d4211dc4-4fc2-4dad-8b92-7775961e4db5'
const imgEllipse21 =
  'https://www.figma.com/api/mcp/asset/292be76b-ab05-4a98-a528-03a6348e8e0b'
const imgEllipse22 =
  'https://www.figma.com/api/mcp/asset/78279ca5-2f3a-4f0e-99c6-9b34054ed94a'
const imgEllipse23 =
  'https://www.figma.com/api/mcp/asset/81e472a8-f6e6-49d5-8767-82d8286bfd36'
const imgPanelDecoBrown =
  'https://www.figma.com/api/mcp/asset/aa07ff24-0796-493a-9648-b6d769d92b41'
const imgPanelDecoRose =
  'https://www.figma.com/api/mcp/asset/209de71f-6b7e-4e59-8e82-3590f2da1286'
const imgPanelDecoGold =
  'https://www.figma.com/api/mcp/asset/b96663c2-bd5e-4c68-8e14-b482a6f8b1a4'
const imgDownload =
  'https://www.figma.com/api/mcp/asset/7ebbc20a-3a0e-4a4f-bf15-b28b0d2a8898'
const imgHonorsGlow =
  'https://www.figma.com/api/mcp/asset/bdf676f7-68f2-487f-80b3-9ab42d5de027'

function SectionTitle({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="course-highlights__section-title">
      <h1 className="course-highlights__title-text">{title}</h1>
      <div className="course-highlights__subtitle">{children}</div>
      <SectionTitleOrnament />
    </div>
  )
}

function BatchDownloadButton({ onClick }: { onClick: () => void }) {
  return (
    <button className="course-highlights__download" type="button" onClick={onClick}>
      批量下载
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" className="course-highlights__download-icon" src={imgDownload} />
    </button>
  )
}

function HighlightsBackground() {
  return (
    <div className="course-highlights__bg" aria-hidden>
      <div className="absolute flex h-[968px] items-center justify-center left-[-631px] mix-blend-screen top-[-378px] w-[1195px]">
        <div className="flex-none rotate-[114.5deg]">
          <div className="relative h-[1046px] w-[587px]">
            <div className="absolute inset-[-19%_-27%_6%_-27%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="block size-full max-w-none" src={imgPolygon5} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute left-[436px] top-[-257px] h-[513px] w-[1041px]">
        <div className="absolute left-[474px] top-[-190px] flex h-[335px] w-[936px] items-center justify-center mix-blend-screen">
          <div className="-scale-y-100 flex-none rotate-[-100.38deg]">
            <div className="relative h-[920px] w-[172px] opacity-55">
              <div className="absolute inset-[-6%_-34%]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" className="block size-full max-w-none" src={imgVector3} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute left-[446px] top-[-254px] flex h-[508px] w-[1021px] items-center justify-center mix-blend-screen">
          <div className="-scale-y-100 flex-none rotate-[-103.57deg]">
            <div className="relative h-[981px] w-[285px] opacity-55">
              <div className="absolute inset-[-6%_-21%]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" className="block size-full max-w-none" src={imgVector2} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute left-[474px] top-[-190px] flex h-[335px] w-[936px] items-center justify-center">
          <div className="-scale-y-100 flex-none rotate-[-100.38deg]">
            <div className="relative h-[920px] w-[172px] opacity-55">
              <div className="absolute inset-[-6%_-34%]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" className="block size-full max-w-none" src={imgVector4} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute left-[942px] top-[-107px] flex h-[546px] w-[730px] items-center justify-center mix-blend-screen">
        <div className="flex-none rotate-[-32.62deg]">
          <div className="relative h-[158px] w-[766px]">
            <div className="absolute inset-[-63%_-13%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="block size-full max-w-none" src={imgEllipse20} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute left-[-145px] top-[791px]">
        <div className="absolute left-[-145px] top-[791px] flex h-[471px] w-[575px] items-center justify-center mix-blend-screen">
          <div className="flex-none rotate-[-32.62deg]">
            <div className="relative h-[206px] w-[551px]">
              <div className="absolute inset-[-97%_-36%]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" className="block size-full max-w-none" src={imgEllipse21} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute left-[-70px] top-[886px] flex h-[256px] w-[358px] items-center justify-center mix-blend-screen">
          <div className="flex-none rotate-[-32.62deg]">
            <div className="relative h-[54px] w-[390px]">
              <div className="absolute inset-[-374%_-51%]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" className="block size-full max-w-none" src={imgEllipse22} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute left-[-70px] top-[886px] flex h-[246px] w-[352px] items-center justify-center mix-blend-plus-lighter">
          <div className="flex-none rotate-[-32.62deg]">
            <div className="relative h-[42px] w-[390px]">
              <div className="absolute inset-[-236%_-26%]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" className="block size-full max-w-none" src={imgEllipse23} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function PanelHeader({
  title,
  variant,
  decoSrc,
}: {
  title: string
  variant: 'brown' | 'rose' | 'gold'
  decoSrc: string
}) {
  const variantClass = `course-highlights__panel-head--${variant}`
  const titleClass =
    variant === 'gold'
      ? 'course-highlights__panel-title--dark'
      : 'course-highlights__panel-title--light'

  return (
    <div className={`course-highlights__panel-head ${variantClass}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" className="course-highlights__panel-head-deco" src={decoSrc} />
      <h2 className={`course-highlights__panel-title ${titleClass}`}>{title}</h2>
    </div>
  )
}

export default function CourseHighlightsPage() {
  const [activeFilter, setActiveFilter] = useState<PersonalFilterId>('all')
  const [certModalOpen, setCertModalOpen] = useState(false)
  const [certModalIndex, setCertModalIndex] = useState(0)
  const [batchModalOpen, setBatchModalOpen] = useState(false)
  const [batchModalPhotos, setBatchModalPhotos] = useState<HighlightPhoto[]>([])
  const [previewPhoto, setPreviewPhoto] = useState<HighlightPhoto | null>(null)

  const openCertModal = (index: number) => {
    setCertModalIndex(index)
    setCertModalOpen(true)
  }

  const openBatchModal = (photos: HighlightPhoto[]) => {
    setBatchModalPhotos(photos)
    setBatchModalOpen(true)
  }

  const filteredPersonalPhotos = useMemo(() => {
    if (activeFilter === 'all') return PERSONAL_PHOTOS
    if (activeFilter === 's12g2') {
      return PERSONAL_PHOTOS.filter((p) => p.tag.includes('第12期'))
    }
    return PERSONAL_PHOTOS.filter((p) => p.tag.includes('第11期'))
  }, [activeFilter])

  return (
    <div
      className="course-highlights min-h-[2400px]"
      data-node-id="102:9008"
      data-name="menu3-课程风范-精彩掠影"
    >
      <HighlightsBackground />

      <div className="course-highlights__main">
        <SectionTitle title="精彩掠影">
          <p className="mb-0">每一个瞬间，都是一群和你一样的人，</p>
          <p>如何思考、如何突破、如何并肩</p>
        </SectionTitle>

        <div className="course-highlights__blocks">
          <section className="course-highlights__panel">
            <PanelHeader
              title="往届学员照片"
              variant="brown"
              decoSrc={imgPanelDecoBrown}
            />
            <div className="course-highlights__panel-body">
              <div className="course-highlights__toolbar">
                <BatchDownloadButton onClick={() => openBatchModal(ALUMNI_PHOTOS)} />
              </div>
              <MasonryScrollArea columns={5} viewportHeight={340}>
                {ALUMNI_PHOTOS.map((photo) => (
                  <HighlightPhotoCard
                    key={photo.id}
                    photo={photo}
                    onPreview={setPreviewPhoto}
                  />
                ))}
              </MasonryScrollArea>
            </div>
          </section>

          <section className="course-highlights__panel">
            <PanelHeader
              title="往届精彩视频"
              variant="rose"
              decoSrc={imgPanelDecoRose}
            />
            <div className="course-highlights__panel-body">
              <HighlightVideoGrid videos={ALUMNI_VIDEOS} />
            </div>
          </section>

          <section className="course-highlights__panel">
            <PanelHeader
              title="个人风采"
              variant="gold"
              decoSrc={imgPanelDecoGold}
            />
            <div className="course-highlights__panel-body course-highlights__panel-body--personal">
              <div className="course-highlights__personal-toolbar">
                <div className="course-highlights__user-row">
                  <div className="course-highlights__user">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt={CURRENT_USER.name}
                      className="course-highlights__avatar"
                      src={CURRENT_USER.avatar}
                    />
                    <span className="course-highlights__user-name">{CURRENT_USER.name}</span>
                    <span className="course-highlights__user-divider" aria-hidden />
                    <span className="course-highlights__user-company">
                      {CURRENT_USER.company}
                    </span>
                  </div>
                  <div className="course-highlights__filters">
                    {PERSONAL_FILTERS.map((filter) => (
                      <button
                        key={filter.id}
                        className={`course-highlights__filter${
                          activeFilter === filter.id
                            ? ' course-highlights__filter--active'
                            : ' course-highlights__filter--ghost'
                        }`}
                        onClick={() => setActiveFilter(filter.id)}
                        type="button"
                      >
                        {filter.label}
                      </button>
                    ))}
                  </div>
                </div>
                <BatchDownloadButton
                  onClick={() => openBatchModal(filteredPersonalPhotos)}
                />
              </div>

              <PersonalStyleThreeCol
                photos={filteredPersonalPhotos}
                onPreview={setPreviewPhoto}
              />
            </div>
          </section>
        </div>

        <SectionTitle title="荣誉勋章">
          <p className="mb-0">不是给别人看的荣誉</p>
          <p>是给自己完成一次突破留下的纪念</p>
        </SectionTitle>

        <div className="course-highlights__honors-panel">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="course-highlights__honors-glow" src={imgHonorsGlow} />
          {CERTIFICATES.map((cert, index) => (
            <button
              key={cert.id}
              type="button"
              className={`course-highlights__cert-btn${
                index === 0
                  ? ' course-highlights__cert--left'
                  : ' course-highlights__cert--right'
              }`}
              onClick={() => openCertModal(index)}
              aria-label={`查看${cert.alt}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="course-highlights__cert-img" src={cert.src} />
            </button>
          ))}
        </div>
      </div>

      <CertificateModal
        open={certModalOpen}
        activeIndex={certModalIndex}
        onClose={() => setCertModalOpen(false)}
        onIndexChange={setCertModalIndex}
      />

      <BatchDownloadModal
        open={batchModalOpen}
        photos={batchModalPhotos}
        onClose={() => setBatchModalOpen(false)}
      />

      <HighlightPhotoPreview
        photo={previewPhoto}
        onClose={() => setPreviewPhoto(null)}
      />
    </div>
  )
}
