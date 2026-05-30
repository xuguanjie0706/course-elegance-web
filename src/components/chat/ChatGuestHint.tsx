'use client'

type ChatGuestHintProps = {
  onLoginClick?: () => void
}

/** 未登录时在输入框下方显示的提示 */
export default function ChatGuestHint({ onLoginClick }: ChatGuestHintProps) {
  return (
    <p className="mt-4 text-center text-xs leading-[20px] text-white/50">
      您还不是学员，欢迎
      <button
        type="button"
        onClick={onLoginClick}
        className="mx-0.5 text-[#cfaa83] underline-offset-2 hover:underline"
      >
        登录
      </button>
      或报名君智&ldquo;商战课&rdquo;进一步体验
    </p>
  )
}
