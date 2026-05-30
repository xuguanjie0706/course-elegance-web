import { DEFAULT_ALUMNI_SAMPLE_VIDEOS } from '@/lib/sample-video-urls'

export type HighlightPhoto = {
  id: string
  src: string
  alt: string
  tag: string
  height: 'sm' | 'md' | 'lg' | 'xl'
}

export type HighlightVideo = {
  id: string
  /** 视频地址 */
  videoSrc: string
  /** 封面图 */
  poster: string
  alt: string
  tag: string
}

const imgFrame2344 =
  'https://www.figma.com/api/mcp/asset/637e6b27-2ae5-41df-9919-a600b3a4aa72'
const imgFrame2345 =
  'https://www.figma.com/api/mcp/asset/fb27d394-0ef6-47c2-b0e1-3a8c54f6ba8d'
const imgFrame2346 =
  'https://www.figma.com/api/mcp/asset/93f06760-5c2f-43ef-bb62-e86f67803e9b'
const imgFrame2347 =
  'https://www.figma.com/api/mcp/asset/41c94bd9-9493-42b4-8f4d-ae8115095686'
const imgVideoThumb =
  'https://www.figma.com/api/mcp/asset/40609071-034c-41fd-924d-bf1f540a463a'

export const ALUMNI_PHOTOS: HighlightPhoto[] = [
  { id: 'ap1', src: imgFrame2344, alt: '学员讨论', tag: '小米', height: 'md' },
  { id: 'ap2', src: imgFrame2345, alt: '课堂互动', tag: '比亚迪', height: 'xl' },
  { id: 'ap3', src: imgFrame2346, alt: '战略研讨', tag: '比亚迪', height: 'md' },
  { id: 'ap4', src: imgFrame2347, alt: '小组分享', tag: '第12期 ｜ 第2组', height: 'md' },
  { id: 'ap5', src: imgFrame2344, alt: '结业合影', tag: '瑞幸', height: 'md' },
  { id: 'ap6', src: imgFrame2345, alt: '导师点评', tag: '茅台1953', height: 'xl' },
  { id: 'ap7', src: imgFrame2346, alt: '案例复盘', tag: '第12期 ｜ 第2组', height: 'md' },
  { id: 'ap8', src: imgFrame2347, alt: '团队展示', tag: '第12期 ｜ 第2组', height: 'sm' },
  { id: 'ap9', src: imgFrame2344, alt: '学员发言', tag: '第12期 ｜ 第2组', height: 'md' },
  { id: 'ap10', src: imgFrame2345, alt: '结业典礼', tag: '第12期 ｜ 第2组', height: 'xl' },
  { id: 'ap11', src: imgFrame2346, alt: '工作坊合影', tag: '比亚迪', height: 'md' },
  { id: 'ap12', src: imgFrame2347, alt: '学员交流', tag: '小米', height: 'lg' },
  { id: 'ap13', src: imgFrame2344, alt: '课堂瞬间', tag: '第12期 ｜ 第2组', height: 'sm' },
  { id: 'ap14', src: imgFrame2345, alt: '战略演练', tag: '茅台1953', height: 'md' },
  { id: 'ap15', src: imgFrame2346, alt: '小组结业', tag: '瑞幸', height: 'xl' },
]

export const ALUMNI_VIDEOS: HighlightVideo[] = [
  {
    id: 'v1',
    videoSrc: DEFAULT_ALUMNI_SAMPLE_VIDEOS[0].videoSrc,
    poster: imgVideoThumb,
    alt: '第1期课程回顾',
    tag: '第12期 ｜ 第2组',
  },
  {
    id: 'v2',
    videoSrc: DEFAULT_ALUMNI_SAMPLE_VIDEOS[1].videoSrc,
    poster: imgVideoThumb,
    alt: '小组风采',
    tag: '第12期 ｜ 第2组',
  },
  {
    id: 'v3',
    videoSrc: DEFAULT_ALUMNI_SAMPLE_VIDEOS[2].videoSrc,
    poster: imgVideoThumb,
    alt: '导师分享',
    tag: '第12期 ｜ 第2组',
  },
  {
    id: 'v4',
    videoSrc: DEFAULT_ALUMNI_SAMPLE_VIDEOS[3].videoSrc,
    poster: imgVideoThumb,
    alt: '结业典礼',
    tag: '第12期 ｜ 第2组',
  },
]

export const PERSONAL_PHOTOS: HighlightPhoto[] = [
  { id: 'pp1', src: imgFrame2344, alt: '个人笔记', tag: '第12期 ｜ 第2组', height: 'md' },
  { id: 'pp2', src: imgFrame2345, alt: '战略画布', tag: '第12期 ｜ 第2组', height: 'lg' },
  { id: 'pp3', src: imgFrame2346, alt: '小组讨论', tag: '第12期 ｜ 第2组', height: 'md' },
  { id: 'pp4', src: imgFrame2347, alt: '成果展示', tag: '第12期 ｜ 第2组', height: 'md' },
  { id: 'pp5', src: imgFrame2344, alt: '课堂互动', tag: '第12期 ｜ 第2组', height: 'md' },
  { id: 'pp6', src: imgFrame2345, alt: '团队合影', tag: '第12期 ｜ 第2组', height: 'lg' },
]

export const GROUP_PHOTOS = [
  { id: 'gp1', src: imgFrame2346, alt: '小组合照', tag: '第12期 ｜ 第2组' },
  { id: 'gp2', src: imgFrame2347, alt: '小组合照 2', tag: '第11期 ｜ 第4组' },
  { id: 'gp3', src: imgFrame2345, alt: '小组合照 3', tag: '第12期 ｜ 第2组' },
  { id: 'gp4', src: imgFrame2344, alt: '小组合照 4', tag: '第12期 ｜ 第2组' },
  { id: 'gp5', src: imgFrame2345, alt: '小组合照 5', tag: '第11期 ｜ 第4组' },
  { id: 'gp6', src: imgFrame2346, alt: '小组合照 6', tag: '第12期 ｜ 第2组' },
  { id: 'gp7', src: imgFrame2347, alt: '小组合照 7', tag: '第12期 ｜ 第2组' },
  { id: 'gp8', src: imgFrame2344, alt: '小组合照 8', tag: '第11期 ｜ 第4组' },
] as const

export const PERSONAL_FILTERS = [
  { id: 'all', label: '全部' },
  { id: 's12g2', label: '第12期 ｜ 第2组' },
  { id: 's11g4', label: '第11期 ｜ 第4组' },
] as const

export type PersonalFilterId = (typeof PERSONAL_FILTERS)[number]['id']

const imgCertFeatured =
  'https://www.figma.com/api/mcp/asset/b25b0e19-8c15-465f-8290-f5bc804c920b'
const imgCertPractical =
  'https://www.figma.com/api/mcp/asset/2d36311a-4dce-4acb-8b67-917e424b32a7'
const imgCertCompletion =
  'https://www.figma.com/api/mcp/asset/642cdb1f-fa80-47e4-b711-a2d5d3f3139b'

export type CertificateItem = {
  id: string
  src: string
  alt: string
  /** 弹窗内展示用图，可与缩略图不同 */
  previewSrc: string
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'practical',
    src: imgCertPractical,
    alt: '实战专家结业证书',
    previewSrc: imgCertPractical,
  },
  {
    id: 'completion',
    src: imgCertCompletion,
    alt: 'Certificate of Completion',
    previewSrc: imgCertFeatured,
  },
]
