'use client'

import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import ChatInputPanel from '@/components/chat/ChatInputPanel'
import type { ChatTurn } from '@/hooks/useMockChatStream'
import { useAuth } from '@/context/AuthContext'

import './chat-dialogue.css'

const imgAiAvatar = 'https://www.figma.com/api/mcp/asset/b0e7047a-859e-428d-bc68-bb66ed14253e'
const imgUserAvatar = 'https://www.figma.com/api/mcp/asset/71fae35b-0423-4614-bce6-e04d695b89d8'

const USER_NAME = '张亮'
const AI_NAME = '君智'

type DialogueSceneProps = {
  turns: ChatTurn[]
  inputValue: string
  onInputChange: (v: string) => void
  onSubmit: () => void
  onQuickPrompt: (prompt: string) => void
  remainingTurns: number
  limitReached: boolean
}

function MessageHeader({
  name,
  avatarSrc,
  time,
  avatarContain,
}: {
  name: string
  avatarSrc: string
  time: string
  avatarContain?: boolean
}) {
  return (
    <div className="flex items-center gap-3" >
      <div className="relative size-9 shrink-0 overflow-hidden rounded-[4px] bg-white">
        <img
          alt=""
          className={`size-full ${avatarContain ? 'object-contain' : 'object-cover'}`}
          src={avatarSrc}
        />
      </div>
      <span className="text-base text-white">{name}</span>
      <span className="text-sm text-white/60">{time || ''}</span>
    </div>
  )
}

function ThinkingIndicator() {
  return (
    <div className="flex items-center gap-2 text-sm text-[#e7be82]">
      <span>正在基于三角锥模型分析</span>
      <span className="inline-flex gap-0.5" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="inline-block size-1 animate-bounce rounded-full bg-[#e7be82]"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </span>
    </div>
  )
}

function TypewriterCursor({ active }: { active: boolean }) {
  if (!active) return null
  return (
    <span
      className="ml-0.5 inline-block h-[1em] w-[2px] animate-pulse bg-[#e7be82] align-[-2px]"
      aria-hidden
    />
  )
}

function TurnBlock({ turn }: { turn: ChatTurn }) {
  const isThinking = turn.status === 'thinking'
  const isStreaming = turn.status === 'streaming'

  return (
    <div className="mb-10">
      <section className="mb-8 animate-[fadeIn_0.4s_ease-out]">
        <MessageHeader name={USER_NAME} avatarSrc={imgUserAvatar} time={turn.userTime} />
        <div className="mt-3 pl-12">
          <div className="inline-block max-w-full rounded border border-[#9d774e] px-4 py-1.5">
            <p className="break-words text-sm leading-[30px] text-white">{turn.question}</p>
          </div>
        </div>
      </section>

      <section className="animate-[fadeIn_0.5s_ease-out]">
        <MessageHeader name={AI_NAME} avatarSrc={imgAiAvatar} time={turn.aiTime} avatarContain />
        <div className="mt-3 pl-12">
          <div
            className="w-full max-w-[753px] overflow-hidden rounded border-x border-t border-b border-[#9d774e] bg-gradient-to-br from-[rgba(122,94,80,0.2)] to-[rgba(255,255,255,0.04)]"
          >
            <div className="px-8 py-6">
              {isThinking ? (
                <ThinkingIndicator />
              ) : (
                <div className="whitespace-pre-wrap break-words text-sm leading-[30px] text-white">
                  {turn.answer}
                  <TypewriterCursor active={isStreaming} />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default function DialogueScene({
  turns,
  inputValue,
  onInputChange,
  onSubmit,
  onQuickPrompt,
  remainingTurns,
  limitReached,
}: DialogueSceneProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const autoScrollRef = useRef(true)
  const prevTurnsLengthRef = useRef(0)
  const { isLoggedIn, openLoginModal } = useAuth()
  const lastTurn = turns[turns.length - 1]
  const isThinking = lastTurn?.status === 'thinking'
  const isStreaming = lastTurn?.status === 'streaming'

  const isNearBottom = useCallback((el: HTMLDivElement) => {
    return el.scrollHeight - el.scrollTop - el.clientHeight <= 64
  }, [])

  const scrollToBottom = useCallback((instant = false) => {
    const el = scrollRef.current
    if (!el || !autoScrollRef.current) return
    el.scrollTo({ top: el.scrollHeight, behavior: instant ? 'auto' : 'smooth' })
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    const onScroll = () => {
      autoScrollRef.current = isNearBottom(el)
    }

    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [isNearBottom])

  useLayoutEffect(() => {
    if (turns.length > prevTurnsLengthRef.current) {
      autoScrollRef.current = true
    }
    prevTurnsLengthRef.current = turns.length
    scrollToBottom(isStreaming || isThinking)
  }, [turns.length, lastTurn?.answer, lastTurn?.status, isStreaming, isThinking, scrollToBottom])

  useEffect(() => {
    const content = contentRef.current
    const scroll = scrollRef.current
    if (!content || !scroll) return

    const observer = new ResizeObserver(() => {
      if (autoScrollRef.current) {
        scroll.scrollTop = scroll.scrollHeight
      }
    })
    observer.observe(content)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div className="relative z-10 flex min-h-0 flex-1 basis-0 flex-col overflow-hidden">
        <div className="mx-auto flex min-h-0 w-full max-w-[825px] flex-1 basis-0 flex-col pt-[70px]">
          <div
            ref={scrollRef}
            className="chat-dialogue-scroll min-h-0 flex-1 basis-0 overflow-x-hidden overflow-y-auto overscroll-contain px-6 pr-8"
          >
            <div ref={contentRef} className="pb-4">
              {turns.map((turn) => (
                <TurnBlock key={turn.id} turn={turn} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-20 shrink-0 border-t border-white/5 bg-[#0c1116]">
        <div className="mx-auto w-full max-w-[825px] px-6 py-5">
          <ChatInputPanel
            value={inputValue}
            onChange={onInputChange}
            onSubmit={onSubmit}
            onQuickPrompt={onQuickPrompt}
            onLoginClick={openLoginModal}
            disabled={isStreaming || limitReached}
            thinking={isThinking}
            isLoggedIn={isLoggedIn}
            remainingTurns={remainingTurns}
            limitReached={limitReached}
          />
        </div>
      </div>
    </>
  )
}
