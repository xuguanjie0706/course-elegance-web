import { CHAT_IMG_DIALOGUE_TOP_WAVE, CHAT_IMG_TOP_WAVE } from '@/lib/chat-assets'

type ChatTopWaveProps = {
  variant?: 'landing' | 'dialogue'
}

/** 顶部金属波浪背景（Figma: top -550px, opacity 20%） */
export default function ChatTopWave({ variant = 'landing' }: ChatTopWaveProps) {
  const src = variant === 'dialogue' ? CHAT_IMG_DIALOGUE_TOP_WAVE : CHAT_IMG_TOP_WAVE

  return (
    <>
      <div
        className="pointer-events-none absolute -left-[21px] -top-[550px] h-[864px] w-[1542px] overflow-hidden opacity-20"
        aria-hidden
      >
        <img alt="" src={src} className="h-full w-full rotate-180 object-cover object-center" />
      </div>
      <div
        className="pointer-events-none absolute left-0 top-[135px] h-[180px] w-full bg-gradient-to-b from-[#0c1116] to-transparent"
        aria-hidden
      />
    </>
  )
}
