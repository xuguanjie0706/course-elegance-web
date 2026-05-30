'use client'

import LoginModal from '@/components/LoginModal'
import LogoutModal from '@/components/LogoutModal'
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'

type AuthContextValue = {
  isLoggedIn: boolean
  userName: string | null
  loginModalOpen: boolean
  openLoginModal: () => void
  closeLoginModal: () => void
  logoutModalOpen: boolean
  openLogoutModal: () => void
  closeLogoutModal: () => void
  login: (phone: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

const STORAGE_KEY = 'course-elegance-auth'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [userName, setUserName] = useState<string | null>(null)
  const [hydrated, setHydrated] = useState(false)
  const [loginModalOpen, setLoginModalOpen] = useState(false)
  const [logoutModalOpen, setLogoutModalOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as { userName?: string }
        if (parsed.userName) setUserName(parsed.userName)
      }
    } catch {
      // ignore
    }
    setHydrated(true)
  }, [])

  const openLoginModal = useCallback(() => setLoginModalOpen(true), [])
  const closeLoginModal = useCallback(() => setLoginModalOpen(false), [])
  const openLogoutModal = useCallback(() => setLogoutModalOpen(true), [])
  const closeLogoutModal = useCallback(() => setLogoutModalOpen(false), [])

  const login = useCallback((phone: string) => {
    const name = phone.slice(-4).padStart(4, '0')
    const displayName = `用户${name}`
    setUserName(displayName)
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ userName: displayName, phone }))
    setLoginModalOpen(false)
  }, [])

  const logout = useCallback(() => {
    setUserName(null)
    sessionStorage.removeItem(STORAGE_KEY)
    setLogoutModalOpen(false)
  }, [])

  const value = useMemo(
    () => ({
      isLoggedIn: hydrated && userName !== null,
      userName,
      loginModalOpen,
      openLoginModal,
      closeLoginModal,
      logoutModalOpen,
      openLogoutModal,
      closeLogoutModal,
      login,
      logout,
    }),
    [
      hydrated,
      userName,
      loginModalOpen,
      openLoginModal,
      closeLoginModal,
      logoutModalOpen,
      openLogoutModal,
      closeLogoutModal,
      login,
      logout,
    ],
  )

  return (
    <AuthContext.Provider value={value}>
      {children}
      {mounted &&
        createPortal(
          <>
            <LoginModal open={loginModalOpen} onClose={closeLoginModal} onLogin={login} />
            <LogoutModal open={logoutModalOpen} onClose={closeLogoutModal} onConfirm={logout} />
          </>,
          document.body,
        )}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
