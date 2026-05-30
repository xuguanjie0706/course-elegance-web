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
    <div className="relative z-10 flex flex-1 items-center justify-center px-6">
      <div className="flex w-full max-w-[825px] flex-col items-center">
        <div className="-translate-y-8 flex flex-col items-center">
          <div className="mb-8 text-[30px] text-[#cfaa83] text-weight-bold">君智</div>

          <p className="mb-10 max-w-[271px] text-center text-[20px] leading-[30px] text-[#cfaa83]">
            提出问题，获得完整研究
          </p>
        </div>

        <div className="w-full">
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
    </div>
  )
}
