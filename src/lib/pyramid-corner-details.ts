import type { PyramidNodeKey } from '@/components/deconstruct/Pyramid3D'

export type PyramidBaseCornerKey = Extract<PyramidNodeKey, 'trend' | 'essence' | 'model'>

/** 可打开详情弹窗的五个节点 */
export type PyramidDetailKey = PyramidNodeKey

export type PyramidCornerDetail = {
  key: PyramidDetailKey
  label: string
  whatQuestion: string
  definition: string
  howQuestion: string
  /** 点击「寻找答案」后逐段淡入展示 */
  answerLines: string[]
  ctaLabel: string
  shareCtaLabel: string
  /** 分享卡片上的「怎么找到…」标题（较详情弹窗更长） */
  shareHowQuestion?: string
}

export const PYRAMID_BASE_CORNERS: PyramidBaseCornerKey[] = ['trend', 'essence', 'model']

/** 未登录时点击「寻找答案」展示的引导文案 */
export const PYRAMID_GUEST_ANSWER = '欢迎报名君智"商战课"进一步了解'

export const PYRAMID_NODE_DETAILS: Record<PyramidDetailKey, PyramidCornerDetail> = {
  axis: {
    key: 'axis',
    label: '战略中轴',
    whatQuestion: '什么是战略中轴？',
    definition: '企业级战略制高点与竞争规则，确保组织各部门行动同向',
    howQuestion: '怎么找到"战略中轴"？',
    shareHowQuestion: '怎么找到企业应该抓住的"战略中轴"？',
    answerLines: [
      '不妨问自己：',
      '如果只能留下一句战略主张，各部门会因此同向发力吗？',
      '竞争对手最难复制的是资源，还是我们坚持的规则？',
      '当利润与价值观冲突时，中轴是否仍能指引取舍？',
    ],
    ctaLabel: '寻找答案',
    shareCtaLabel: '分享答案',
  },
  topic: {
    key: 'topic',
    label: '战略课题',
    whatQuestion: '什么是战略课题？',
    definition:
      '将三维交叉后提炼为单一战略课题，避免议题分散导致资源内耗，聚焦打赢下一场仗',
    howQuestion: '怎么找到"战略课题"？',
    shareHowQuestion: '怎么找到企业应该打赢的"战略课题"？',
    answerLines: [
      '不妨问自己：',
      '当下真正决定胜负的，是哪一个必须打赢的课题？',
      '若资源只能押一处，我们会砍掉哪些看似重要的事？',
      '这个课题打赢后，三角锥的其它支点是否随之成立？',
    ],
    ctaLabel: '寻找答案',
    shareCtaLabel: '分享答案',
  },
  trend: {
    key: 'trend',
    label: '时代趋势',
    whatQuestion: '什么是时代趋势？',
    definition: '宏观环境变化中，决定行业走向的关键力量',
    howQuestion: '怎么找到"时代趋势"？',
    shareHowQuestion: '怎么找到企业应该抓住的"时代趋势"？',
    answerLines: [
      '不妨问自己：',
      '五年后的行业规则，是由技术重新定义，还是被政策重新划定？',
      '若关键变量突然反向，我们的增长故事还成立吗？',
      '今天的押注，是在顺势放大，还是在逆势硬扛？',
    ],
    ctaLabel: '寻找答案',
    shareCtaLabel: '分享答案',
  },
  essence: {
    key: 'essence',
    label: '需求本质',
    whatQuestion: '什么是需求本质？',
    definition: '用户真正购买的理由，而非表面功能',
    howQuestion: '怎么找到"需求本质"？',
    shareHowQuestion: '怎么找到企业应该抓住的"需求本质"？',
    answerLines: [
      '不妨问自己：',
      '用户真正买单的，是功能，还是功能背后的那一种情绪或身份？',
      '若竞争对手复制一切功能，我们还有什么不可替代？',
      '我们是在解决痛点，还是在制造"不得不买"的理由？',
    ],
    ctaLabel: '寻找答案',
    shareCtaLabel: '分享答案',
  },
  model: {
    key: 'model',
    label: '商业模式',
    whatQuestion: '什么是商业模式？',
    definition: '效率、规模及利润的发展空间',
    howQuestion: '怎么找到"商业模式"？',
    shareHowQuestion: '怎么找到企业应该抓住的"商业模式"？',
    answerLines: [
      '不妨问自己：',
      '我们赚的每一分钱，是源于信息不对称，还是价值不对称？',
      '规模每增长一倍，企业的壁垒是自动加厚，还是边际成本开始反噬？',
      '足够多的钱，能复刻甚至创造更强的我们吗？',
    ],
    ctaLabel: '寻找答案',
    shareCtaLabel: '分享答案',
  },
}

/** @deprecated 使用 PYRAMID_NODE_DETAILS */
export const PYRAMID_CORNER_DETAILS = PYRAMID_NODE_DETAILS

/** 底角 i 转到最右侧（商业模式位）所需的 Y 轴旋转角 */
export const CORNER_TARGET_Y: Record<PyramidBaseCornerKey, number> = {
  essence: (2 * Math.PI) / 3,
  model: 0,
  trend: -(2 * Math.PI) / 3,
}

/** 五个节点转到右侧（商业模式位）所需的 Y 轴旋转角 */
export const NODE_TARGET_Y: Record<PyramidDetailKey, number> = {
  model: 0,
  essence: (2 * Math.PI) / 3,
  trend: -(2 * Math.PI) / 3,
  topic: -(2 * Math.PI) / 3,
  axis: 0,
}
