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

const imgRectangle44 =
  'https://www.figma.com/api/mcp/asset/eb08056d-6fbb-4e71-a092-b690d0e26107'
const imgRectangle72 =
  'https://www.figma.com/api/mcp/asset/2c89df72-194c-4d0e-a621-ca859fb4115b'
const imgRectangle68 =
  'https://www.figma.com/api/mcp/asset/6c19ab87-3e5d-4394-a754-9227720f3486'
const imgRectangle69 =
  'https://www.figma.com/api/mcp/asset/3ec5868a-dc72-4703-a421-816a62b40f55'
const imgRectangle65 =
  'https://www.figma.com/api/mcp/asset/43a800ee-ce0a-406f-86e7-ca07ad50ee68'
const imgRectangle70 =
  'https://www.figma.com/api/mcp/asset/21eeb55e-8c05-4565-aefb-0b1508a6b37b'
const imgRectangle45 =
  'https://www.figma.com/api/mcp/asset/cdf3d372-b36f-4441-b4b3-d0d9db66ce74'
const imgRectangle66 =
  'https://www.figma.com/api/mcp/asset/d0915130-31b7-4b6d-a197-1026f7acbee2'
const imgRectangle77 =
  'https://www.figma.com/api/mcp/asset/7a27b065-8fca-477f-8b22-c4f3a2cf7597'
const imgRectangle78 =
  'https://www.figma.com/api/mcp/asset/49da916d-79f5-466f-8264-8826d843398d'
const imgRectangle55 =
  'https://www.figma.com/api/mcp/asset/f70d2c47-70e7-4364-956f-69d4c10a6766'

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
