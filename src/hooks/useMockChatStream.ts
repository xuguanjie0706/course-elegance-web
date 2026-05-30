'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { formatChatTimestamp, getMockAiResponse, MOCK_ANALYZE_DELAY_MS } from '@/lib/chat-mock'
import { linesToStreamText } from '@/lib/format-ai-text'

export const MAX_CHAT_TURNS = 10

export type ChatTurnStatus = 'thinking' | 'streaming' | 'done'

export type ChatTurn = {
  id: string
  question: string
  userTime: string
  aiTime: string
  answer: string
  status: ChatTurnStatus
}

export type ChatStreamStatus = 'idle' | ChatTurnStatus

function createTurnId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

/** 逐字间隔：中文略慢，标点停顿更长 */
function charDelay(ch: string, prev?: string): number {
  if (ch === '\n') return 120
  if (/[。！？；]/.test(ch)) return 160
  if (/[，、：]/.test(ch)) return 90
  if (ch === ' ') return 24
  if (prev === '\n' && ch !== '\n') return 200
  return 32
}

export function useMockChatStream() {
  const [turns, setTurns] = useState<ChatTurn[]>([])

  const cancelRef = useRef<(() => void) | null>(null)
  const turnsRef = useRef(turns)
  turnsRef.current = turns

  const cancelStream = useCallback(() => {
    cancelRef.current?.()
    cancelRef.current = null
  }, [])

  const updateTurn = useCallback((id: string, patch: Partial<ChatTurn>) => {
    setTurns((prev) => prev.map((turn) => (turn.id === id ? { ...turn, ...patch } : turn)))
  }, [])

  const start = useCallback(
    (raw: string) => {
      const q = raw.trim()
      if (!q) return false

      const currentTurns = turnsRef.current
      const hasBusyTurn = currentTurns.some(
        (turn) => turn.status === 'thinking' || turn.status === 'streaming',
      )
      if (hasBusyTurn) return false
      if (currentTurns.length >= MAX_CHAT_TURNS) return false

      cancelStream()

      const turnId = createTurnId()
      const fullText = linesToStreamText(getMockAiResponse(q))

      setTurns((prev) => [
        ...prev,
        {
          id: turnId,
          question: q,
          userTime: formatChatTimestamp(),
          aiTime: '',
          answer: '',
          status: 'thinking',
        },
      ])

      let cancelled = false
      const timeouts: number[] = []

      const schedule = (fn: () => void, ms: number) => {
        const id = window.setTimeout(fn, ms)
        timeouts.push(id)
      }

      cancelRef.current = () => {
        cancelled = true
        timeouts.forEach((id) => window.clearTimeout(id))
      }

      schedule(() => {
        if (cancelled) return
        updateTurn(turnId, { status: 'streaming', aiTime: formatChatTimestamp() })

        let index = 0

        const typeNext = () => {
          if (cancelled) return
          index += 1
          updateTurn(turnId, { answer: fullText.slice(0, index) })

          if (index >= fullText.length) {
            updateTurn(turnId, { status: 'done' })
            cancelRef.current = null
            return
          }

          const delay = charDelay(fullText[index - 1], fullText[index - 2])
          schedule(typeNext, delay)
        }

        if (fullText.length === 0) {
          updateTurn(turnId, { status: 'done' })
          return
        }

        typeNext()
      }, MOCK_ANALYZE_DELAY_MS)

      return true
    },
    [cancelStream, updateTurn],
  )

  useEffect(() => () => cancelStream(), [cancelStream])

  const lastTurn = turns[turns.length - 1]
  const status: ChatStreamStatus = lastTurn?.status ?? 'idle'
  const isBusy = status === 'thinking' || status === 'streaming'
  const remainingTurns = Math.max(0, MAX_CHAT_TURNS - turns.length)
  const limitReached = turns.length >= MAX_CHAT_TURNS

  return {
    turns,
    status,
    isBusy,
    start,
    hasConversation: turns.length > 0,
    remainingTurns,
    limitReached,
  }
}
