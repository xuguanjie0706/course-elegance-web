import { imgRectangle44, imgRectangle72, imgRectangle68_6c19ab87 as imgRectangle68, imgRectangle69, imgRectangle65, imgRectangle70, imgRectangle45, imgRectangle66, imgRectangle77, imgRectangle78, imgRectangle55_f70d2c47 as imgRectangle55 } from '@/assets/figma-assets'
export type PhotoTabId = 'alumni' | 'my' | 'group'

export type PhotoItem = {
  id: string
  src: string
  alt: string
  session?: string
  height: 'sm' | 'md' | 'lg'
}

export type PhotoTab = {
  id: PhotoTabId
  label: string
}

export const PHOTO_TABS: PhotoTab[] = [
  { id: 'alumni', label: '历届学员风采' },
  { id: 'my', label: '我的照片' },
  { id: 'group', label: '小组照片' },
]

export const CURRENT_USER = {
  name: '张亮',
  company: '比亚迪',
  avatar: imgRectangle55,
}

export const MY_PHOTO_FILTERS = [
  { id: 'all', label: '全部' },
  { id: 's12g2', label: '第12期 ｜ 第2组' },
  { id: 's11g4', label: '第11期 ｜ 第4组' },
] as const

export type MyPhotoFilterId = (typeof MY_PHOTO_FILTERS)[number]['id']

export const MOCK_PHOTOS: Record<PhotoTabId, PhotoItem[]> = {
  alumni: [
    { id: 'a4', src: imgRectangle65, alt: '结业合影', session: '第10期 ｜ 第1组', height: 'sm' },
    { id: 'a3', src: imgRectangle44, alt: '小组分享', session: '第12期 ｜ 第2组', height: 'md' },
    { id: 'a1', src: imgRectangle45, alt: '学员讨论', session: '第12期 ｜ 第2组', height: 'lg' },
    { id: 'a7', src: imgRectangle69, alt: '学员发言', session: '第9期 ｜ 第3组', height: 'sm' },
    { id: 'a2', src: imgRectangle66, alt: '课堂互动', session: '第11期 ｜ 第4组', height: 'lg' },
    { id: 'a5', src: imgRectangle68, alt: '战略研讨', session: '第11期 ｜ 第4组', height: 'md' },
    { id: 'a6', src: imgRectangle72, alt: '导师点评', session: '第12期 ｜ 第2组', height: 'md' },
    { id: 'a9', src: imgRectangle77, alt: '案例复盘', session: '第12期 ｜ 第2组', height: 'lg' },
    { id: 'a10', src: imgRectangle78, alt: '结业典礼', session: '第10期 ｜ 第1组', height: 'md' },
    { id: 'a8', src: imgRectangle70, alt: '团队展示', session: '第11期 ｜ 第4组', height: 'sm' },
  ],
  my: [
    { id: 'm4', src: imgRectangle65, alt: '结业留念', session: '第11期 ｜ 第4组', height: 'sm' },
    { id: 'm1', src: imgRectangle44, alt: '我的课堂笔记', session: '第12期 ｜ 第2组', height: 'md' },
    { id: 'm5', src: imgRectangle45, alt: '战略画布', session: '第12期 ｜ 第2组', height: 'lg' },
    { id: 'm9', src: imgRectangle70, alt: '成果展示', session: '第12期 ｜ 第2组', height: 'sm' },
    { id: 'm6', src: imgRectangle66, alt: '导师互动', session: '第11期 ｜ 第4组', height: 'lg' },
    { id: 'm3', src: imgRectangle68, alt: '个人分享', session: '第12期 ｜ 第2组', height: 'md' },
    { id: 'm2', src: imgRectangle72, alt: '小组讨论', session: '第12期 ｜ 第2组', height: 'md' },
    { id: 'm7', src: imgRectangle77, alt: '团队合影', session: '第11期 ｜ 第4组', height: 'lg' },
    { id: 'm10', src: imgRectangle78, alt: '学习笔记', session: '第12期 ｜ 第2组', height: 'md' },
    { id: 'm8', src: imgRectangle69, alt: '课堂瞬间', session: '第11期 ｜ 第4组', height: 'sm' },
  ],
  group: [
    { id: 'g6', src: imgRectangle65, alt: '团队建设', session: '第12期 ｜ 第2组', height: 'sm' },
    { id: 'g3', src: imgRectangle44, alt: '组内讨论', session: '第12期 ｜ 第2组', height: 'md' },
    { id: 'g1', src: imgRectangle45, alt: '第2组合影', session: '第12期 ｜ 第2组', height: 'lg' },
    { id: 'g5', src: imgRectangle72, alt: '小组复盘', session: '第12期 ｜ 第2组', height: 'md' },
    { id: 'g2', src: imgRectangle66, alt: '小组头脑风暴', session: '第12期 ｜ 第2组', height: 'lg' },
    { id: 'g4', src: imgRectangle68, alt: '成果汇报', session: '第12期 ｜ 第2组', height: 'md' },
    { id: 'g8', src: imgRectangle78, alt: '颁奖时刻', session: '第12期 ｜ 第2组', height: 'md' },
    { id: 'g7', src: imgRectangle77, alt: '结业合影', session: '第12期 ｜ 第2组', height: 'lg' },
  ],
}

const FILTER_SESSION_MAP: Record<Exclude<MyPhotoFilterId, 'all'>, string> = {
  s12g2: '第12期 ｜ 第2组',
  s11g4: '第11期 ｜ 第4组',
}

export function filterMyPhotos(
  photos: PhotoItem[],
  filterId: MyPhotoFilterId,
): PhotoItem[] {
  if (filterId === 'all') return photos
  const session = FILTER_SESSION_MAP[filterId]
  return photos.filter((p) => p.session === session)
}
