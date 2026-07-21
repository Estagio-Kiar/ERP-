import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { authService, type AuthSession, type AuthCredentials } from '../modules/auth/authService'
import { setEmpresaActivaByNome } from '../data/dataLoader'
import { reloadAllServices } from '../data/reloadServices'

interface AuthContextValue {
  user: AuthSession | null
  isAuthenticated: boolean
  login: (credentials: AuthCredentials, remember?: boolean) => Promise<AuthSession>
  logout: () => void
  updateUser: (patch: Partial<AuthSession>) => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

const STORAGE_KEY = 'kiar-erp-session'

function readStoredSession(): AuthSession | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const session = JSON.parse(raw) as AuthSession
    if (!Array.isArray(session.modulos)) {
      window.localStorage.removeItem(STORAGE_KEY)
      return null
    }
    setEmpresaActivaByNome(session.company)
    reloadAllServices()
    return session
  } catch {
    return null
  }
}

/**
 * Contexto de autenticação partilhado por toda a aplicação.
 * Delega a autenticação propriamente dita ao authService do módulo Auth,
 * mantendo apenas a gestão de sessão (estado + persistência local).
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthSession | null>(() => readStoredSession())

  const login = async (credentials: AuthCredentials, remember = true): Promise<AuthSession> => {
    const session = await authService.login(credentials)
    if (remember) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
    }
    setUser(session)
    return session
  }

  const logout = () => {
    window.localStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }

  const updateUser = (patch: Partial<AuthSession>) => {
    setUser((current) => {
      if (!current) return current
      const next = { ...current, ...patch }
      if (window.localStorage.getItem(STORAGE_KEY)) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      }
      return next
    })
  }

  const value = useMemo<AuthContextValue>(
    () => ({ user, isAuthenticated: Boolean(user), login, logout, updateUser }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider')
  }
  return context
}
