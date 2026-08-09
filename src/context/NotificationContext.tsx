import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useAuth } from './AuthContext'
import { readAndClearFlushedDrafts, useDraftContext, type DraftSnapshot } from './DraftContext'

export interface AppNotification {
  id: string
  title: string
  message: string
  route: string
  moduleKey: string
  entityId?: string
  data: unknown
  createdAt: string
  read: boolean
}

interface NotificationContextValue {
  notifications: AppNotification[]
  unreadCount: number
  markAsRead: (id: string) => void
  dismiss: (id: string) => void
  /** Prepara o restauro do rascunho associado e marca a notificação como lida. */
  restoreAndClear: (notification: AppNotification) => void
}

const NotificationContext = createContext<NotificationContextValue | null>(null)

function notificationsStorageKey(userId: string) {
  return `kiar-erp-notifications:${userId}`
}

function readNotifications(userId: string): AppNotification[] {
  try {
    const raw = window.localStorage.getItem(notificationsStorageKey(userId))
    return raw ? (JSON.parse(raw) as AppNotification[]) : []
  } catch {
    return []
  }
}

function writeNotifications(userId: string, notifications: AppNotification[]) {
  try {
    window.localStorage.setItem(notificationsStorageKey(userId), JSON.stringify(notifications))
  } catch {
    // Armazenamento indisponível — ignora.
  }
}

function draftToNotification(draft: DraftSnapshot): AppNotification {
  return {
    id: `${draft.moduleKey}-${draft.savedAt}-${Math.random().toString(36).slice(2, 8)}`,
    title: 'Rascunho recuperado',
    message: `A sua sessão anterior expirou por inatividade antes de guardar "${draft.label}". Clique para continuar a partir de onde ficou.`,
    route: draft.route,
    moduleKey: draft.moduleKey,
    entityId: draft.entityId,
    data: draft.data,
    createdAt: draft.savedAt,
    read: false,
  }
}

/**
 * Centro de notificações persistente por utilizador. Ao iniciar sessão,
 * converte automaticamente os rascunhos guardados por expiração de
 * inatividade (ver DraftContext/SessionGuard) em notificações clicáveis.
 */
export function NotificationProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const { setPendingRestore } = useDraftContext()
  const [notifications, setNotifications] = useState<AppNotification[]>([])

  useEffect(() => {
    if (!user) {
      setNotifications([])
      return
    }
    const flushed = readAndClearFlushedDrafts(user.id)
    const existing = readNotifications(user.id)
    if (flushed.length > 0) {
      const merged = [...flushed.map(draftToNotification), ...existing]
      writeNotifications(user.id, merged)
      setNotifications(merged)
    } else {
      setNotifications(existing)
    }
  }, [user])

  const persist = useCallback(
    (next: AppNotification[]) => {
      setNotifications(next)
      if (user) writeNotifications(user.id, next)
    },
    [user],
  )

  const markAsRead = useCallback(
    (id: string) => {
      persist(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)))
    },
    [notifications, persist],
  )

  const dismiss = useCallback(
    (id: string) => {
      persist(notifications.filter((n) => n.id !== id))
    },
    [notifications, persist],
  )

  const restoreAndClear = useCallback(
    (notification: AppNotification) => {
      setPendingRestore(notification.moduleKey, { entityId: notification.entityId, data: notification.data })
      persist(notifications.map((n) => (n.id === notification.id ? { ...n, read: true } : n)))
    },
    [notifications, persist, setPendingRestore],
  )

  const unreadCount = useMemo(() => notifications.filter((n) => !n.read).length, [notifications])

  const value = useMemo<NotificationContextValue>(
    () => ({ notifications, unreadCount, markAsRead, dismiss, restoreAndClear }),
    [notifications, unreadCount, markAsRead, dismiss, restoreAndClear],
  )

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>
}

export function useNotifications(): NotificationContextValue {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotifications deve ser usado dentro de um NotificationProvider')
  }
  return context
}
