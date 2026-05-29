'use client'

import { useState } from 'react'
import DialogueScene from '@/components/chat/DialogueScene'
import ChatInputBar from '@/components/chat/ChatInputBar'
import ChatTopWave from '@/components/chat/ChatTopWave'
import { CHAT_IMG_LOGO } from '@/lib/chat-assets'
import { useMockChatStream } from '@/hooks/useMockChatStream'

const CHAT_MAIN_HEIGHT =
  'calc(100svh - var(--site-header-height) - var(--site-footer-height))'

export default function SmartQaExperience() {
  const [landingInput, setLandingInput] = useState('')
  const [dialogueInput, setDialogueInput] = useState('')
  const chat = useMockChatStream()

  const submitFromLanding = () => {
    const q = landingInput.trim()
    if (!q) return
    chat.start(q)
    setLandingInput('')
  }

  const submitFromDialogue = () => {
    const q = dialogueInput.trim()
    if (!q) return
    if (chat.start(q)) setDialogueInput('')
  }

  const handleQuickPrompt = (prompt: string) => {
    if (chat.start(prompt)) setDialogueInput('')
  }

  if (chat.hasConversation) {
    return (
      <DialogueScene
        userQuestion={chat.question}
        userTime={chat.userTime}
        aiTime={chat.aiTime}
        displayText={chat.displayText}
        status={chat.status}
        inputValue={dialogueInput}
        onInputChange={setDialogueInput}
        onSubmit={submitFromDialogue}
        onQuickPrompt={handleQuickPrompt}
      />
    )
  }

  const landingMinHeight = CHAT_MAIN_HEIGHT

  return (
    <div
      className="relative flex w-full max-w-[1440px] flex-col bg-[#0c1116]"
      style={{ height: landingMinHeight, minHeight: landingMinHeight }}
      data-name="menu2-智能问答"
    >
      <ChatTopWave variant="landing" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6">
        <div className="mb-8 h-[41px] w-[83px] shrink-0">
          <img alt="" src={CHAT_IMG_LOGO} className="h-full w-full object-contain" />
        </div>

        <p className="mb-10 max-w-[271px] text-center text-[20px] leading-[30px] text-[#cfaa83]">
          提出问题，获得完整研究
        </p>

        <ChatInputBar
          className="relative h-[60px] w-full max-w-[825px]"
          value={landingInput}
          onChange={setLandingInput}
          onSubmit={submitFromLanding}
        />
      </div>
    </div>
  )
}
