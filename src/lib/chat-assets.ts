/**
 * 智能问答 / 对话页资源 — 从 figma-assets 再导出，保持原有 import 路径不变。
 * @see src/assets/figma-assets.ts
 */
export {
  CHAT_IMG_TOP_WAVE,
  CHAT_IMG_FOOTER_WAVE,
  imgLogo_c610eb94 as CHAT_IMG_LOGO,
} from '@/assets/figma-assets'

/** 与落地页共用同一张顶部波浪，避免进入对话时换图闪烁 */
export { CHAT_IMG_TOP_WAVE as CHAT_IMG_DIALOGUE_TOP_WAVE } from '@/assets/figma-assets'
