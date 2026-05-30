'use client'

import ChatGuestHint from '@/components/chat/ChatGuestHint'
import ChatInputBar from '@/components/chat/ChatInputBar'
import { QUICK_PROMPTS } from '@/lib/chat-mock'

const imgInfo = 'https://www.figma.com/api/mcp/asset/af7b44f6-cf1a-40fd-b979-0ed4e4104668'
const imgToken = 'https://www.figma.com/api/mcp/asset/cf85bbec-7fad-404f-bb97-58e1520eecd3'

type ChatInputPanelProps = {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  onQuickPrompt?: (prompt: string) => void
  onLoginClick?: () => void
  disabled?: boolean
  thinking?: boolean
  isLoggedIn?: boolean
  showQuickPrompts?: boolean
  showTokenInfo?: boolean
  remainingTurns?: number
  limitReached?: boolean
}

/** 快捷标签 + 输入框 + 底部信息 */
export default function ChatInputPanel({
  value,
  onChange,
  onSubmit,
  onQuickPrompt,
  onLoginClick,
  disabled = false,
  thinking = false,
  isLoggedIn = true,
  showQuickPrompts = true,
  showTokenInfo = true,
  remainingTurns,
  limitReached = false,
}: ChatInputPanelProps) {
  return (
    <div className="w-full shrink-0">
      {showQuickPrompts && onQuickPrompt && (
        <div className="mb-4 flex flex-wrap gap-2.5">
          {QUICK_PROMPTS.map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => onQuickPrompt(label)}
              disabled={disabled || thinking || !isLoggedIn || limitReached}
              className="h-[25px] rounded-full border border-[#9d774e] px-3 text-xs text-white transition-colors hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {label}
            </button>
          ))}
        </div>
      )}

      <ChatInputBar
        className="relative h-[60px] w-full"
        value={value}
        onChange={onChange}
        onSubmit={onSubmit}
        disabled={disabled || limitReached}
        thinking={thinking}
        isLoggedIn={isLoggedIn}
      />

      {limitReached && (
        <p className="mt-3 text-center text-xs text-white/50">已达 10 轮提问上限</p>
      )}

      {!isLoggedIn ? (
        <ChatGuestHint onLoginClick={onLoginClick} />
      ) : (
        showTokenInfo && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-white/60">
            <div className="flex items-center gap-1.5">
              <img alt="" className="size-[18px]" src={imgInfo} />
              <span>为每位学员赠送 1,000,000 免费 Token</span>
            </div>
            <div className="flex items-center gap-2">
              <span>剩余Token</span>
              <img alt="" className="size-[24px]" src={imgToken} />
              <span className="font-bold text-white/80">299k</span>
              {remainingTurns !== undefined && (
                <span className="text-white/40">· 还可提问 {remainingTurns} 次</span>
              )}
            </div>
          </div>
        )
      )}
    </div>
  )
}
