'use client'

import { useEffect, useRef } from 'react'
import ChatInputBar from '@/components/chat/ChatInputBar'
import ChatTopWave from '@/components/chat/ChatTopWave'
import type { ChatStreamStatus } from '@/hooks/useMockChatStream'
import { QUICK_PROMPTS } from '@/lib/chat-mock'

const imgAiAvatar = 'https://www.figma.com/api/mcp/asset/b0e7047a-859e-428d-bc68-bb66ed14253e'
const imgUserAvatar = 'https://www.figma.com/api/mcp/asset/71fae35b-0423-4614-bce6-e04d695b89d8'
const imgInfo = 'https://www.figma.com/api/mcp/asset/af7b44f6-cf1a-40fd-b979-0ed4e4104668'
const imgToken = 'https://www.figma.com/api/mcp/asset/cf85bbec-7fad-404f-bb97-58e1520eecd3'

const USER_NAME = '张亮'
const AI_NAME = '君智'

type DialogueSceneProps = {
  userQuestion: string
  userTime: string
  aiTime: string
  displayText: string
  status: ChatStreamStatus
  inputValue: string
  onInputChange: (v: string) => void
  onSubmit: () => void
  onQuickPrompt: (prompt: string) => void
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
    <div className="flex items-center gap-3">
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
            className="inline-block size-1 rounded-full bg-[#e7be82] animate-bounce"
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
      className="ml-0.5 inline-block w-[2px] h-[1em] align-[-2px] bg-[#e7be82] animate-pulse"
      aria-hidden
    />
  )
}

export default function DialogueScene({
  userQuestion,
  userTime,
  aiTime,
  displayText,
  status,
  inputValue,
  onInputChange,
  onSubmit,
  onQuickPrompt,
}: DialogueSceneProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const isThinking = status === 'thinking'
  const isStreaming = status === 'streaming'
  const isBusy = isThinking || isStreaming

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [displayText, status])

  return (
    <div
      className="relative flex w-full max-w-[1440px] flex-col overflow-hidden bg-[#0c1116]"
      style={{
        height: 'calc(100svh - var(--site-header-height) - var(--site-footer-height))',
        maxHeight:
          'calc(100svh - var(--site-header-height) - var(--site-footer-height))',
      }}
      data-name="menu2-对话"
    >
      <ChatTopWave variant="dialogue" />
      <div
        className="pointer-events-none absolute bottom-0 left-0 z-0 h-[192px] w-full bg-gradient-to-t from-[#0c1116] to-transparent"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-[825px] flex-1 flex-col px-6 pt-[70px]">
        <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <section className="mb-8 animate-[fadeIn_0.4s_ease-out]">
            <MessageHeader name={USER_NAME} avatarSrc={imgUserAvatar} time={userTime} />
            <div className="mt-3 ml-12">
              <div className="inline-block max-w-full rounded border border-[#9d774e] px-4 py-1.5">
                <p className="text-sm leading-[30px] text-white break-words">{userQuestion}</p>
              </div>
            </div>
          </section>

          <section className="animate-[fadeIn_0.5s_ease-out]">
            <MessageHeader name={AI_NAME} avatarSrc={imgAiAvatar} time={aiTime} avatarContain />
            <div
              className="mt-3 ml-12 rounded-t border border-b-0 border-[#9d774e] bg-gradient-to-br from-[rgba(122,94,80,0.2)] to-[rgba(255,255,255,0.04)]"
              style={{ maxWidth: 777 }}
            >
              <div className="px-8 py-6">
                {isThinking ? (
                  <ThinkingIndicator />
                ) : (
                  <div className="text-sm leading-[30px] text-white whitespace-pre-wrap break-words">
                    {displayText}
                    <TypewriterCursor active={isStreaming} />
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>

        <footer className="shrink-0 border-t border-white/5 py-5">
          <div className="mb-4 flex flex-wrap gap-2.5">
            {QUICK_PROMPTS.map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => onQuickPrompt(label)}
                disabled={isBusy}
                className="h-[25px] rounded-full border border-[#9d774e] px-3 text-xs text-white transition-colors hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {label}
              </button>
            ))}
          </div>

          <ChatInputBar
            className="relative h-[60px] w-full"
            value={inputValue}
            onChange={onInputChange}
            onSubmit={onSubmit}
            disabled={isBusy}
          />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-white/60">
            <div className="flex items-center gap-1.5">
              <img alt="" className="size-[18px]" src={imgInfo} />
              <span>为每位学员赠送 1,000,000 免费 Token</span>
            </div>
            <div className="flex items-center gap-2">
              <span>剩余Token</span>
              <img alt="" className="size-[24px]" src={imgToken} />
              <span className="font-bold text-white/80">299k</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
