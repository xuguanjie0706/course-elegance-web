'use client'

const imgSend = 'https://www.figma.com/api/mcp/asset/c762ddbb-640c-446e-b621-294fb5039bcf'

type ChatInputBarProps = {
  className?: string
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  disabled?: boolean
  placeholder?: string
}

export default function ChatInputBar({
  className,
  value,
  onChange,
  onSubmit,
  disabled = false,
  placeholder = '输入你的问题',
}: ChatInputBarProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!disabled && value.trim()) onSubmit()
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={className || 'h-[60px] relative w-[825px]'}
      data-node-id="1:1405"
    >
      <div className="absolute bg-[rgba(255,255,255,0.1)] border border-[#9d774e] border-solid inset-0 rounded-[10px]" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder={placeholder}
        className="absolute inset-y-0 left-[3%] right-[20%] bg-transparent font-['Alibaba_PuHuiTi_3.0:55_Regular_L3'] text-[14px] text-white placeholder:text-[rgba(255,255,255,0.5)] outline-none disabled:opacity-60"
        aria-label="输入你的问题"
      />
      <button
        type="submit"
        disabled={disabled || !value.trim()}
        className="absolute inset-[1.67%_0_1.67%_83.52%] flex items-center justify-center gap-[10px] rounded-br-[10px] rounded-tr-[10px] border border-[#9d774e] border-b border-r border-t disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span
          aria-hidden
          className="absolute inset-0 backdrop-blur-[19.367px] bg-gradient-to-r from-[#ad916d] to-[#f5c99f] rounded-br-[10px] rounded-tr-[10px]"
        />
        <span className="relative font-['Alibaba_PuHuiTi_3.0:85_Bold'] text-[16px] text-white">立刻分析</span>
        <img alt="" className="relative size-[24px]" src={imgSend} />
      </button>
    </form>
  )
}
