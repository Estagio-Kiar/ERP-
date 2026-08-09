import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'

export interface DraftSnapshot {
  moduleKey: string
  label: string
  route: string
  entityId?: string
  data: unknown
  savedAt: string
}

export interface PendingRestore {
  entityId?: string
  data: unknown
}

interface RegisteredForm {
  moduleKey: string
  label: string
  route: string
  entityId?: string
  getSnapshot: () => unknown
  isDirty: () => boolean
}

interface DraftContextValue {
  registerForm: (entry: RegisteredForm) => () => void
  flushDrafts: (userId: string) => DraftSnapshot[]
  setPendingRestore: (moduleKey: string, restore: PendingRestore) => void
  consumePendingRestore: (moduleKey: string) => PendingRestore | null
  /** Incrementa a cada pedido de restauro, para os consumidores de useDraftRestore reagirem mesmo sem remontar (ex.: notificação clicada na própria página já aberta). */
  pendingVersion: number
}

const DraftContext = createContext<DraftContextValue | null>(null)

function draftsStorageKey(userId: string) {
  return `kiar-erp-drafts:${userId}`
}

/**
 * Regista, em memória, os formulários atualmente abertos para que os seus
 * dados por guardar possam ser capturados no instante em que a sessão
 * termina por inatividade (ver SessionGuard), e geridos os pedidos de
 * restauro de rascunhos feitos a partir das notificações.
 */
export function DraftProvider({ children }: { children: ReactNode }) {
  const formsRef = useRef<Map<string, RegisteredForm>>(new Map())
  const pendingRef = useRef<Map<string, PendingRestore>>(new Map())
  const [pendingVersion, setPendingVersion] = useState(0)

  const registerForm = useCallback((entry: RegisteredForm) => {
    const key = `${entry.moduleKey}:${entry.entityId ?? 'new'}`
    formsRef.current.set(key, entry)
    return () => {
      formsRef.current.delete(key)
    }
  }, [])

  const flushDrafts = useCallback((userId: string): DraftSnapshot[] => {
    const snapshots: DraftSnapshot[] = []
    formsRef.current.forEach((entry) => {
      if (!entry.isDirty()) return
      snapshots.push({
        moduleKey: entry.moduleKey,
        label: entry.label,
        route: entry.route,
        entityId: entry.entityId,
        data: entry.getSnapshot(),
        savedAt: new Date().toISOString(),
      })
    })

    if (snapshots.length > 0) {
      try {
        const key = draftsStorageKey(userId)
        const existingRaw = window.localStorage.getItem(key)
        const existing = existingRaw ? (JSON.parse(existingRaw) as DraftSnapshot[]) : []
        window.localStorage.setItem(key, JSON.stringify([...existing, ...snapshots]))
      } catch {
        // Armazenamento indisponível (quota excedida, modo privado, etc.) — ignora.
      }
    }

    return snapshots
  }, [])

  const setPendingRestore = useCallback((moduleKey: string, restore: PendingRestore) => {
    pendingRef.current.set(moduleKey, restore)
    setPendingVersion((v) => v + 1)
  }, [])

  const consumePendingRestore = useCallback((moduleKey: string) => {
    const value = pendingRef.current.get(moduleKey) ?? null
    if (value) pendingRef.current.delete(moduleKey)
    return value
  }, [])

  const value = useMemo<DraftContextValue>(
    () => ({ registerForm, flushDrafts, setPendingRestore, consumePendingRestore, pendingVersion }),
    [registerForm, flushDrafts, setPendingRestore, consumePendingRestore, pendingVersion],
  )

  return <DraftContext.Provider value={value}>{children}</DraftContext.Provider>
}

export function useDraftContext(): DraftContextValue {
  const context = useContext(DraftContext)
  if (!context) {
    throw new Error('useDraftContext deve ser usado dentro de um DraftProvider')
  }
  return context
}

/** Lê e limpa os rascunhos guardados no fim da sessão anterior de um utilizador. */
export function readAndClearFlushedDrafts(userId: string): DraftSnapshot[] {
  try {
    const key = draftsStorageKey(userId)
    const raw = window.localStorage.getItem(key)
    if (!raw) return []
    window.localStorage.removeItem(key)
    return JSON.parse(raw) as DraftSnapshot[]
  } catch {
    return []
  }
}
