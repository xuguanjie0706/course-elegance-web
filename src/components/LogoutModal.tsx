'use client'

import { useEffect } from 'react'

const imgClose = 'https://www.figma.com/api/mcp/asset/9efc86b7-bd67-4599-9643-789309333d49'

type LogoutModalProps = {
  open: boolean
  onClose: () => void
  onConfirm: () => void
}

export default function LogoutModal({ open, onClose, onConfirm }: LogoutModalProps) {
  useEffect(() => {
    if (!open) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 px-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="logout-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-[400px] flex-col items-center justify-center rounded-[20px] border-2 border-solid border-[#9d774e] px-5 pb-10 pt-5"
        data-node-id="55:3932"
        data-name="二次确认弹窗"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[20px] backdrop-blur-[19.367px]"
          style={{
            backgroundImage:
              'linear-gradient(93.1deg, rgba(122, 94, 80, 0.2) 0.17%, rgba(255, 255, 255, 0.04) 100%)',
          }}
        />
        <div className="absolute inset-[-2px] pointer-events-none rounded-[inherit] shadow-[inset_0.815px_0.815px_3.262px_0px_rgba(255,255,255,0.3),inset_-0.815px_-0.815px_1.631px_0px_rgba(255,255,255,0.5)]" />

        <div className="relative z-10 flex w-full flex-col items-center gap-10">
          <div className="flex w-full items-start justify-end">
            <button
              type="button"
              onClick={onClose}
              className="relative size-[12.234px] shrink-0 cursor-pointer"
              aria-label="关闭"
              data-node-id="21:3925"
            >
              <img alt="" className="block size-full max-w-none" src={imgClose} />
            </button>
          </div>

          <h2
            id="logout-modal-title"
            className="text-center text-[20px] font-medium tracking-[0.53px] text-white"
            data-node-id="21:3927"
          >
            您当前确认要登出吗？
          </h2>

          <div className="flex items-center gap-5" data-node-id="55:3926">
            <button
              type="button"
              onClick={onClose}
              className="flex h-[45px] w-[135px] shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-solid border-[#7a5e50] px-8 py-[10px] text-[14px] font-bold text-white"
              data-node-id="55:3918"
              data-name="3rd-btn"
            >
              取消
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="relative flex h-[45px] w-[135px] shrink-0 cursor-pointer items-center justify-center rounded-[4px] px-8 py-[10px]"
              data-node-id="55:3921"
              data-name="main-btn"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[4px] bg-gradient-to-r from-[#7a5e50] to-[rgba(122,150,172,0.2)] backdrop-blur-[19.367px]"
              />
              <span className="relative text-[14px] font-bold text-white" data-node-id="I55:3921;45:4658">
                确认
              </span>
              <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0.815px_0.815px_3.262px_0px_rgba(255,255,255,0.3),inset_-0.815px_-0.815px_1.631px_0px_rgba(255,255,255,0.5)]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
