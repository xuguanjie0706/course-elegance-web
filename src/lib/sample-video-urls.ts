/**
 * 开发/演示用公开 MP4 直链（无需登录，可直接用于 <video src>）
 * 接入业务后请替换为你们 CDN 上的课程录像地址。
 */

/** Samplelib 5 秒测试片（预览页） */
export const SAMPLE_VIDEO_5S =
  'https://samplelib.com/mp4/sample-5s.mp4'

export type SampleVideoEntry = {
  id: string
  title: string
  /** 时长（约） */
  durationHint: string
  videoSrc: string
  source: string
}

/** 推荐：短 clip，适合 2×2 卡片网格 */
export const SAMPLE_VIDEOS_SHORT: SampleVideoEntry[] = [
  {
    id: 'sample-5s',
    title: 'Samplelib 5 秒测试片',
    durationHint: '约 5 秒',
    videoSrc: SAMPLE_VIDEO_5S,
    source: 'Samplelib',
  },
  {
    id: 'sample-5s-2',
    title: 'Samplelib 5 秒测试片',
    durationHint: '约 5 秒',
    videoSrc: SAMPLE_VIDEO_5S,
    source: 'Samplelib',
  },
  {
    id: 'sample-5s-3',
    title: 'Samplelib 5 秒测试片',
    durationHint: '约 5 秒',
    videoSrc: SAMPLE_VIDEO_5S,
    source: 'Samplelib',
  },
  {
    id: 'sample-5s-4',
    title: 'Samplelib 5 秒测试片',
    durationHint: '约 5 秒',
    videoSrc: SAMPLE_VIDEO_5S,
    source: 'Samplelib',
  },
]

/** 较长样片，适合全屏或详情页测试 */
export const SAMPLE_VIDEOS_LONG: SampleVideoEntry[] = [
  {
    id: 'big-buck-bunny',
    title: 'Big Buck Bunny',
    durationHint: '约 9 分 56 秒',
    videoSrc:
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    source: 'Google 开源样片',
  },
  {
    id: 'sintel',
    title: 'Sintel',
    durationHint: '约 14 分 47 秒',
    videoSrc:
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    source: 'Google 开源样片',
  },
]

/** 默认给「往届精彩视频」用的 4 条 */
export const DEFAULT_ALUMNI_SAMPLE_VIDEOS = SAMPLE_VIDEOS_SHORT
