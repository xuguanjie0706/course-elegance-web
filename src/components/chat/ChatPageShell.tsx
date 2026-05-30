import ChatTopWave from '@/components/chat/ChatTopWave'

type ChatPageShellProps = {
  variant: 'landing' | 'dialogue'
  children: React.ReactNode
}

/** 智能问答页共用外壳：背景波浪 + 占满 main 剩余高度 */
export default function ChatPageShell({ variant, children }: ChatPageShellProps) {
  return (
    <div
      className="relative flex min-h-0 w-full flex-1 flex-col overflow-hidden bg-[#0c1116]"
      data-name={variant === 'landing' ? 'menu2-智能问答' : 'menu2-对话'}
    >
      <ChatTopWave />
      {children}
    </div>
  )
}
