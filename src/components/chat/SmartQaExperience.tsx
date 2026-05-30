'use client'

import { useState } from 'react'
import ChatLandingPanel from '@/components/chat/ChatLandingPanel'
import ChatPageShell from '@/components/chat/ChatPageShell'
import DialogueScene from '@/components/chat/DialogueScene'
import FigmaPageLayout from '@/components/FigmaPageLayout'
import { useAuth } from '@/context/AuthContext'
import { useMockChatStream } from '@/hooks/useMockChatStream'

export default function SmartQaExperience() {
  const [landingInput, setLandingInput] = useState('')
  const [dialogueInput, setDialogueInput] = useState('')
  const chat = useMockChatStream()
  const { isLoggedIn, openLoginModal } = useAuth()

  const submitFromLanding = () => {
    if (!isLoggedIn) {
      openLoginModal()
      return
    }
    const q = landingInput.trim()
    if (!q) return
    if (chat.start(q)) setLandingInput('')
  }

  const submitFromDialogue = () => {
    if (!isLoggedIn) {
      openLoginModal()
      return
    }
    if (chat.limitReached) return
    const q = dialogueInput.trim()
    if (!q) return
    if (chat.start(q)) setDialogueInput('')
  }

  const handleQuickPrompt = (prompt: string) => {
    if (!isLoggedIn) {
      openLoginModal()
      return
    }
    if (chat.limitReached) return
    if (chat.start(prompt)) setDialogueInput('')
  }

  return (
    <FigmaPageLayout
      showFooter={!chat.hasConversation}
      footerClassName={!chat.hasConversation ? '-mt-[var(--chat-landing-overlap)] relative z-0' : undefined}
    >
      <ChatPageShell variant={chat.hasConversation ? 'dialogue' : 'landing'}>
        {chat.hasConversation ? (
          <DialogueScene
            turns={chat.turns}
            inputValue={dialogueInput}
            onInputChange={setDialogueInput}
            onSubmit={submitFromDialogue}
            onQuickPrompt={handleQuickPrompt}
            remainingTurns={chat.remainingTurns}
            limitReached={chat.limitReached}
          />
        ) : (
          <ChatLandingPanel
            value={landingInput}
            onChange={setLandingInput}
            onSubmit={submitFromLanding}
          />
        )}
      </ChatPageShell>
    </FigmaPageLayout>
  )
}
