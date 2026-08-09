import { useEffect, useState } from 'react'
import { useDraftContext, type PendingRestore } from '../context/DraftContext'

/**
 * Consome, uma única vez ao montar, um rascunho pendente de restauro pedido
 * a partir do clique numa notificação (ver NotificationContext.restoreAndClear).
 */
export function useDraftRestore<T>(moduleKey: string): PendingRestore & { data: T } | null {
  const { consumePendingRestore, pendingVersion } = useDraftContext()
  const [restored, setRestored] = useState<(PendingRestore & { data: T }) | null>(null)

  useEffect(() => {
    const pending = consumePendingRestore(moduleKey)
    if (pending) setRestored(pending as PendingRestore & { data: T })
    // pendingVersion muda a cada pedido de restauro (ver DraftContext), o que
    // permite reagir mesmo quando a página já estava aberta (sem remontar) ao
    // clicar na notificação.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleKey, pendingVersion])

  return restored
}
