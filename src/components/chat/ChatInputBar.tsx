'use client'

const imgSend = 'https://www.figma.com/api/mcp/asset/c762ddbb-640c-446e-b621-294fb5039bcf'

type ChatInputBarProps = {
  className?: string
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  disabled?: boolean
  thinking?: boolean
  isLoggedIn?: boolean
  placeholder?: string
}

function ThinkingDots() {
  return (
    <span className="inline-flex gap-0.5" aria-hidden>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="inline-block size-1 animate-bounce rounded-full bg-[#e7be82]"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </span>
  )
}

export default function ChatInputBar({
  className,
  value,
  onChange,
  onSubmit,
  disabled = false,
  thinking = false,
  isLoggedIn = true,
  placeholder = '输入你的问题',
}: ChatInputBarProps) {
  const canSubmit = isLoggedIn && !disabled && !thinking && Boolean(value.trim())
  const inputDisabled = disabled || thinking

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (canSubmit) onSubmit()
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={className || 'relative h-[60px] w-[825px]'}
      data-node-id="1:1405"
     
    >
      <div className="absolute inset-0 rounded-[10px] border border-solid border-[#9d774e] bg-[rgba(255,255,255,0.1)]" />

      {thinking ? (
        <div className="absolute inset-y-0 left-[3%] right-[20%] flex items-center gap-2 font-['Alibaba_PuHuiTi_3.0:55_Regular_L3'] text-[14px] text-[#e7be82]">
          <span>正在基于三角锥模型分析</span>
          <ThinkingDots />
        </div>
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={inputDisabled}
          placeholder={placeholder}
          className="absolute inset-y-0 left-[3%] right-[20%] bg-transparent font-['Alibaba_PuHuiTi_3.0:55_Regular_L3'] text-[14px] text-white outline-none placeholder:text-[rgba(255,255,255,0.5)] disabled:opacity-60"
          aria-label="输入你的问题"
        />
      )}

      <button
        type="submit"
        disabled={!canSubmit}
        aria-busy={thinking}
        className="absolute inset-[1.67%_0_1.67%_83.52%] flex items-center justify-center gap-[10px] rounded-br-[10px] rounded-tr-[10px] border border-b border-r border-t border-[#9d774e] disabled:cursor-not-allowed"
      >
        <span
          aria-hidden
          className={`absolute inset-0 rounded-br-[10px] rounded-tr-[10px] backdrop-blur-[19.367px] ${
            canSubmit
              ? 'bg-gradient-to-r from-[#ad916d] to-[#f5c99f]'
              : 'bg-[#9a9a9a]'
          }`}
        />
        <span className="relative font-['Alibaba_PuHuiTi_3.0:85_Bold'] text-[16px] text-white">立刻分析</span>
        <img alt="" className="relative size-[24px]" src={imgSend} />
      </button>
    </form>
  )
}
