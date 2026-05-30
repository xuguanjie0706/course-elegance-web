import { CHAT_IMG_TOP_WAVE } from '@/lib/chat-assets'

/** 顶部金属波浪背景（Figma: top -550px, opacity 20%） */
export default function ChatTopWave() {
  return (
    <div
      className="pointer-events-none absolute -left-[21px] -top-[550px] h-[864px] w-[1542px] overflow-hidden opacity-20 [mask-image:linear-gradient(to_bottom,#000_0%,#000_84%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,#000_0%,#000_84%,transparent_100%)]"
      aria-hidden
    >
      <img
        alt=""
        src={CHAT_IMG_TOP_WAVE}
        className="h-full w-full rotate-180 object-cover object-center"
        decoding="async"
      />
    </div>
  )
}
