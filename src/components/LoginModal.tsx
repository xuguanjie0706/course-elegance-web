'use client'

import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'

const imgLogo = 'https://www.figma.com/api/mcp/asset/43d9fdc7-8e55-4692-abf2-a67cf644b08e'
const imgClose = 'https://www.figma.com/api/mcp/asset/a115e69e-f717-48db-bad3-644a2de212ae'

type LoginModalProps = {
  open: boolean
  onClose: () => void
  onLogin: (phone: string) => void
}

function isValidPhone(phone: string) {
  return /^1\d{10}$/.test(phone)
}

export default function LoginModal({ open, onClose, onLogin }: LoginModalProps) {
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState('')
  const [countdown, setCountdown] = useState(0)

  const resetForm = useCallback(() => {
    setPhone('')
    setCode('')
    setAgreed(false)
    setError('')
    setCountdown(0)
  }, [])

  useEffect(() => {
    if (!open) {
      resetForm()
      return
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onClose, resetForm])

  useEffect(() => {
    if (countdown <= 0) return
    const timer = window.setTimeout(() => setCountdown((c) => c - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [countdown])

  const handleSendCode = () => {
    if (!isValidPhone(phone)) {
      setError('请输入正确的手机号')
      return
    }
    setError('')
    setCountdown(60)
  }

  const handleLogin = () => {
    if (!isValidPhone(phone)) {
      setError('请输入正确的手机号')
      return
    }
    if (!code.trim()) {
      setError('请输入验证码')
      return
    }
    if (!agreed) {
      setError('请阅读并接受服务条款和隐私政策')
      return
    }
    setError('')
    onLogin(phone)
    onClose()
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 px-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-[444px] flex-col items-center gap-[13px] rounded-[20px] border-2 border-solid border-[#9d774e] px-[100px] pb-[80px] pt-[20px]"
        data-node-id="49:3910"
        data-name="登录"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[20px] backdrop-blur-[19.367px]"
          style={{
            backgroundImage:
              'linear-gradient(91.48deg, rgba(122, 94, 80, 0.2) 0.17%, rgba(255, 255, 255, 0.04) 100%)',
          }}
        />
        <div className="absolute inset-[-2px] pointer-events-none rounded-[inherit] shadow-[inset_0.815px_0.815px_3.262px_0px_rgba(255,255,255,0.3),inset_-0.815px_-0.815px_1.631px_0px_rgba(255,255,255,0.5)]" />

        <button
          type="button"
          onClick={onClose}
          className="relative z-10 h-[12.234px] w-[390px] shrink-0 cursor-pointer"
          aria-label="关闭"
          data-node-id="49:3909"
        >
          <img alt="" className="absolute right-0 top-1/2 block h-full w-auto max-w-none -translate-y-1/2" src={imgClose} />
        </button>

        <div className="relative z-10 flex shrink-0 flex-col items-center gap-[50px]" data-node-id="49:3905">
          <div className="relative h-[21px] w-[123px] shrink-0" data-node-id="21:4022">
            <Image src={imgLogo} alt="君智战略品实践课" fill className="object-cover" unoptimized />
          </div>

          <div className="flex shrink-0 flex-col items-center gap-[50px]" data-node-id="49:3904">
            <div className="relative w-[144px] shrink-0" data-node-id="49:3900">
              <h2
                id="login-modal-title"
                className="bg-gradient-to-r from-[#ffeede] to-[#b4885d] bg-clip-text text-center text-[36px] text-transparent"
                data-node-id="21:4029"
              >
                欢迎同学
              </h2>
            </div>

            <div className="flex w-full shrink-0 flex-col items-center gap-[20px]" data-node-id="49:3903">
              <div className="w-[268px] shrink-0" data-node-id="21:4023">
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={11}
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value.replace(/\D/g, ''))
                    setError('')
                  }}
                  placeholder="请输入手机号"
                  className="h-[44px] w-full rounded-[5px] border-[0.711px] border-solid border-[#bcbec0] bg-white px-4 text-[13px] text-[#333] outline-none placeholder:text-[#bcbec0]"
                  data-node-id="21:4024"
                />
              </div>

              <div
                className="flex h-[44px] w-[268px] shrink-0 items-center justify-between rounded-[5px] border-[0.711px] border-solid border-[#bcbec0] bg-white px-4"
                data-node-id="21:4026"
              >
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value.replace(/\D/g, ''))
                    setError('')
                  }}
                  placeholder="请输入验证码"
                  className="min-w-0 flex-1 bg-transparent text-[13px] text-[#333] outline-none placeholder:text-[#bcbec0]"
                  data-node-id="21:4027"
                />
                <button
                  type="button"
                  onClick={handleSendCode}
                  disabled={countdown > 0}
                  className="shrink-0 text-[12px] text-[#9d774e] disabled:opacity-50"
                  data-node-id="21:4028"
                >
                  {countdown > 0 ? `${countdown}s` : '发送验证码'}
                </button>
              </div>

              <label className="relative flex w-[268px] cursor-pointer items-center gap-2" data-node-id="21:4033">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => {
                    setAgreed(e.target.checked)
                    setError('')
                  }}
                  className="size-4 shrink-0 cursor-pointer rounded-[4px] border border-[#d9d9d9] accent-[#9d774e]"
                  data-node-id="21:4035"
                />
                <span className="text-[12px] text-white" data-node-id="21:4034">
                  阅读并接受《服务条款》和隐私政策
                </span>
              </label>

              {error && <p className="w-[268px] text-left text-[12px] text-red-400">{error}</p>}
            </div>

            <button
              type="button"
              onClick={handleLogin}
              className="relative flex h-[45px] w-[268px] shrink-0 items-center justify-center rounded-[4px] px-8 py-[10px]"
              data-node-id="49:3901"
              data-name="main-btn"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[4px] bg-gradient-to-r from-[#7a5e50] to-[rgba(122,150,172,0.2)] backdrop-blur-[19.367px]"
              />
              <span className="relative text-[14px] font-bold text-white" data-node-id="I49:3901;45:4658">
                登录
              </span>
              <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0.815px_0.815px_3.262px_0px_rgba(255,255,255,0.3),inset_-0.815px_-0.815px_1.631px_0px_rgba(255,255,255,0.5)]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
