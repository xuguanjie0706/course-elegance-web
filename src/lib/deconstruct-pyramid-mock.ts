export type CardSuit = 'clubs' | 'diamonds' | 'hearts' | 'spades'

export type CardRank = 'K' | 'Q' | 'J' | '10'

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
    titleLine1: '差异化本',
    titleLine2: '质',
    description:
      '竞争不是你比对手好多少，而是你与对手不同在哪里。用户购买的是「不同」，而非「更好」。',
  },
  {
    id: 'card-q-clubs',
    rank: 'Q',
    suit: 'clubs',
    titleLine1: '差异化本',
    titleLine2: '质',
    description:
      '竞争不是你比对手好多少，而是你与对手不同在哪里。用户购买的是「不同」，而非「更好」。',
  },
  {
    id: 'card-j-diamonds',
    rank: 'J',
    suit: 'diamonds',
    titleLine1: '差异化本',
    titleLine2: '质',
    description:
      '竞争不是你比对手好多少，而是你与对手不同在哪里。用户购买的是「不同」，而非「更好」。',
  },
  {
    id: 'card-10-hearts',
    rank: '10',
    suit: 'hearts',
    titleLine1: '差异化本',
    titleLine2: '质',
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
    titleLine1: '差异化本',
    titleLine2: '质',
    description:
      '竞争不是你比对手好多少，而是你与对手不同在哪里。用户购买的是「不同」，而非「更好」。',
  },
  {
    id: 'card-q-clubs',
    left: 466,
    rank: 'Q',
    suit: 'clubs',
    titleLine1: '差异化本',
    titleLine2: '质',
    description:
      '竞争不是你比对手好多少，而是你与对手不同在哪里。用户购买的是「不同」，而非「更好」。',
  },
  {
    id: 'card-j-diamonds',
    left: 733,
    rank: 'J',
    suit: 'diamonds',
    titleLine1: '差异化本',
    titleLine2: '质',
    description:
      '竞争不是你比对手好多少，而是你与对手不同在哪里。用户购买的是「不同」，而非「更好」。',
  },
  {
    id: 'card-10-clubs',
    left: 1000,
    rank: '10',
    suit: 'clubs',
    titleLine1: '差异化本',
    titleLine2: '质',
    description:
      '竞争不是你比对手好多少，而是你与对手不同在哪里。用户购买的是「不同」，而非「更好」。',
  },
]
