'use client'

import ChatGuestHint from '@/components/chat/ChatGuestHint'
import ChatInputBar from '@/components/chat/ChatInputBar'
import { useAuth } from '@/context/AuthContext'

type ChatLandingPanelProps = {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
}

/** 落地页居中内容区：标题 + 副标题 + 输入框 */
export default function ChatLandingPanel({
  value,
  onChange,
  onSubmit,
}: ChatLandingPanelProps) {
  const { isLoggedIn, openLoginModal } = useAuth()

  return (
    <div className="relative z-10 mt-[var(--chat-landing-overlap)] flex min-h-[calc(100svh-var(--site-header-height)-var(--site-footer-height))] w-full flex-1 flex-col items-center justify-center px-6">
      <div className="relative w-full max-w-[825px]">
        <div className="absolute bottom-full left-0 right-0 mb-10 flex flex-col items-center text-center">
          {/* <div className="mb-8 text-[30px] text-[#cfaa83] text-weight-bold">君智</div> */}
          <p className="max-w-[320px] text-[28px] leading-[30px] text-[#cfaa83]">
            提出问题，获得完整研究
          </p>
        </div>

        <ChatInputBar
          className="relative h-[60px] w-full"
          value={value}
          onChange={onChange}
          onSubmit={onSubmit}
          isLoggedIn={isLoggedIn}
        />
        {!isLoggedIn && <ChatGuestHint onLoginClick={openLoginModal} />}
      </div>
    </div>
  )
}
