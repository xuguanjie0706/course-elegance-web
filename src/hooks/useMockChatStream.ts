'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { formatChatTimestamp, getMockAiResponse, MOCK_ANALYZE_DELAY_MS } from '@/lib/chat-mock'
import { linesToStreamText } from '@/lib/format-ai-text'

export type ChatStreamStatus = 'idle' | 'thinking' | 'streaming' | 'done'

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
  const [question, setQuestion] = useState('')
  const [userTime, setUserTime] = useState('')
  const [aiTime, setAiTime] = useState('')
  const [displayText, setDisplayText] = useState('')
  const [status, setStatus] = useState<ChatStreamStatus>('idle')

  const statusRef = useRef(status)
  const cancelRef = useRef<(() => void) | null>(null)
  statusRef.current = status

  const cancelStream = useCallback(() => {
    cancelRef.current?.()
    cancelRef.current = null
  }, [])

  const start = useCallback(
    (raw: string) => {
      const q = raw.trim()
      if (!q || statusRef.current === 'thinking' || statusRef.current === 'streaming') return false

      cancelStream()
      const fullText = linesToStreamText(getMockAiResponse(q))

      setQuestion(q)
      setUserTime(formatChatTimestamp())
      setAiTime('')
      setDisplayText('')
      setStatus('thinking')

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
        setStatus('streaming')
        setAiTime(formatChatTimestamp())

        let index = 0

        const typeNext = () => {
          if (cancelled) return
          index += 1
          setDisplayText(fullText.slice(0, index))

          if (index >= fullText.length) {
            setStatus('done')
            cancelRef.current = null
            return
          }

          const delay = charDelay(fullText[index - 1], fullText[index - 2])
          schedule(typeNext, delay)
        }

        if (fullText.length === 0) {
          setStatus('done')
          return
        }

        typeNext()
      }, MOCK_ANALYZE_DELAY_MS)

      return true
    },
    [cancelStream],
  )

  useEffect(() => () => cancelStream(), [cancelStream])

  const isBusy = status === 'thinking' || status === 'streaming'

  return {
    question,
    userTime,
    aiTime,
    displayText,
    status,
    isBusy,
    start,
    hasConversation: status !== 'idle',
  }
}
