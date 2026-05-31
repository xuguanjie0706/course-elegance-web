export type CardSuit = 'clubs' | 'diamonds' | 'hearts' | 'spades'

export type CardRank = 'K' | 'Q' | 'J' | '10' | 'A' | '9' | '8' | '7'

export type PlayingCardData = {
  id: string
  rank: CardRank
  suit: CardSuit
  titleLine1: string
  titleLine2: string
  description: string
}

export type LegacyPlayingCardData = PlayingCardData & {
  left: number
  /** 第二行等扩展布局时的纵向偏移（px） */
  top?: number
}

/** 扑克牌行高 + 行间距，用于「探索更多」追加行 */
export const PLAYING_CARD_ROW_HEIGHT = 363
export const PLAYING_CARD_ROW_GAP = 24

export const PLAYING_CARD_ROW_LEFTS = [199, 466, 733, 1000] as const

export const EXPLORE_MORE_BATCH_SIZE = 4

const EXPLORE_RANK_CYCLE: CardRank[] = ['A', '9', '8', '7', 'K', 'Q', 'J', '10']
const EXPLORE_SUIT_CYCLE: CardSuit[] = ['spades', 'hearts', 'diamonds', 'clubs']

export type ExploreMoreCardTemplate = Omit<PlayingCardData, 'id' | 'rank' | 'suit'>

/** 「探索更多」每批 4 张循环取用的章节模板 */
export const EXPLORE_MORE_TEMPLATES: ExploreMoreCardTemplate[] = [
  {
    titleLine1: '时代',
    titleLine2: '趋势',
    description:
      '宏观环境变化中，决定行业走向的关键力量。五年后的行业规则，是由技术重新定义，还是被政策重新划定？',
  },
  {
    titleLine1: '需求',
    titleLine2: '本质',
    description:
      '用户真正购买的理由，而非表面功能。用户买单的是功能，还是功能背后的情绪或身份？',
  },
  {
    titleLine1: '战略',
    titleLine2: '中轴',
    description:
      '企业级战略制高点与竞争规则，确保组织各部门行动同向，避免仅在成本与规模上内卷。',
  },
  {
    titleLine1: '商业',
    titleLine2: '模式',
    description:
      '效率、规模及利润的发展空间。规模每增长一倍，壁垒是自动加厚，还是边际成本开始反噬？',
  },
  {
    titleLine1: '战略',
    titleLine2: '课题',
    description:
      '将三维交叉后提炼为单一战略课题，避免议题分散导致资源内耗，聚焦打赢下一场仗。',
  },
]

/** 含首行时，容器总高度（px） */
export function playingCardsContainerHeight(extraRows: number): number {
  if (extraRows <= 0) return PLAYING_CARD_ROW_HEIGHT
  return (
    PLAYING_CARD_ROW_HEIGHT +
    extraRows * (PLAYING_CARD_ROW_GAP + PLAYING_CARD_ROW_HEIGHT)
  )
}

/** 生成第 batchIndex 批（0 起）探索更多卡片，每批 4 张 */
export function buildExploreMoreBatch(
  batchIndex: number,
): LegacyPlayingCardData[] {
  const rowTop =
    (batchIndex + 1) * (PLAYING_CARD_ROW_HEIGHT + PLAYING_CARD_ROW_GAP)

  return PLAYING_CARD_ROW_LEFTS.map((left, slot) => {
    const globalIndex = batchIndex * EXPLORE_MORE_BATCH_SIZE + slot
    const template =
      EXPLORE_MORE_TEMPLATES[globalIndex % EXPLORE_MORE_TEMPLATES.length]

    return {
      ...template,
      id: `card-explore-${batchIndex}-${slot}`,
      left,
      top: rowTop,
      rank: EXPLORE_RANK_CYCLE[globalIndex % EXPLORE_RANK_CYCLE.length],
      suit: EXPLORE_SUIT_CYCLE[globalIndex % EXPLORE_SUIT_CYCLE.length],
    }
  })
}

export const SUIT_SYMBOL: Record<CardSuit, string> = {
  clubs: '♣',
  diamonds: '♦',
  hearts: '♥',
  spades: '♠',
}

export const PLAYING_CARDS: PlayingCardData[] = [
  {
    id: 'card-k-spades',
    rank: 'K',
    suit: 'spades',
    titleLine1: '什么是战略品',
    titleLine2: '',
    description:
      '竞争不是你比对手好多少，而是你与对手不同在哪里。用户购买的是「不同」，而非「更好」。',
  },
  {
    id: 'card-q-clubs',
    rank: 'Q',
    suit: 'clubs',
    titleLine1: '消费需求三大要素',
    titleLine2: '',
    description:
      '欲望：消费者对产品或服务内在的需要或渴望。购买力：消费者有足够的财力支付想要购买的产品或服务。行动意愿：消费者不仅要有欲望和购买力，还需购买的行动意愿。',
  },
  {
    id: 'card-j-diamonds',
    rank: 'J',
    suit: 'diamonds',
    titleLine1: '风尚化陷阱',
    titleLine2: '',
    description:
      '竞争不是你比对手好多少，而是你与对手不同在哪里。用户购买的是「不同」，而非「更好」。',
  },
  {
    id: 'card-10-hearts',
    rank: '10',
    suit: 'hearts',
    titleLine1: '选购法则',
    titleLine2: '',
    description:
      '竞争不是你比对手好多少，而是你与对手不同在哪里。用户购买的是「不同」，而非「更好」。',
  },
]

export const PLAYING_CARDS_LEGACY: LegacyPlayingCardData[] = [
  {
    id: 'card-k-spades',
    left: 199,
    rank: 'K',
    suit: 'spades',
    titleLine1: '什么是战略品',
    titleLine2: '',
    description:
      '战略品是企业为塑造长期竞争优势、解决战略课题，而主动布局的品类、产品、系列或以产品为抓手的解决方案。核心价值是通过阶段性投入，在技术、产业、生态、心智层面建立结构性壁垒，从而在未来3-5年沿着既定的战略中轴，主导原有市场或开辟新的增长点。',
  },
  {
    id: 'card-q-clubs',
    left: 466,
    rank: 'Q',
    suit: 'clubs',
    titleLine1: '消费需求三大要素',
    titleLine2: '',
    description:
      '欲望：消费者对产品或服务内在的需要或渴望。购买力：消费者有足够的财力支付想要购买的产品或服务。行动意愿：消费者不仅要有欲望和购买力，还需购买的行动意愿。',
  },
  {
    id: 'card-j-diamonds',
    left: 733,
    rank: 'J',
    suit: 'diamonds',
    titleLine1: '风尚化陷阱',
    titleLine2: '',
    description:
      '竞争不是你比对手好多少，而是你与对手不同在哪里。用户购买的是「不同」，而非「更好」。',
  },
  {
    id: 'card-10-clubs',
    left: 1000,
    rank: '10',
    suit: 'clubs',
    titleLine1: '选购法则',
    titleLine2: '',
    description:
      '竞争不是你比对手好多少，而是你与对手不同在哪里。用户购买的是「不同」，而非「更好」。',
  },
]
