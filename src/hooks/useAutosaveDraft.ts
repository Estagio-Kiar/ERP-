import { useEffect, useRef } from 'react'
import { useDraftContext } from '../context/DraftContext'

interface UseAutosaveDraftOptions<T> {
  /** Identificador único do tipo de formulário (ex.: 'crm.cliente'). */
  moduleKey: string
  /** Etiqueta legível usada na notificação de restauro (ex.: nome do cliente). */
  label: string
  /** Rota para onde a notificação deve navegar ao ser clicada. */
  route: string
  entityId?: string
  value: T
  /** Valor de referência usado para detetar se o formulário tem alterações por guardar. */
  baseline: T
  enabled?: boolean
}

/**
 * Regista o estado atual de um formulário junto do DraftContext enquanto
 * este estiver aberto, para que possa ser recuperado como notificação caso
 * a sessão termine por inatividade antes de o utilizador submeter os dados.
 */
export function useAutosaveDraft<T>({
  moduleKey,
  label,
  route,
  entityId,
  value,
  baseline,
  enabled = true,
}: UseAutosaveDraftOptions<T>) {
  const { registerForm } = useDraftContext()
  const valueRef = useRef(value)
  valueRef.current = value
  const baselineRef = useRef(baseline)
  baselineRef.current = baseline
  const labelRef = useRef(label)
  labelRef.current = label

  useEffect(() => {
    if (!enabled) return undefined
    return registerForm({
      moduleKey,
      route,
      entityId,
      get label() {
        return labelRef.current
      },
      getSnapshot: () => valueRef.current,
      isDirty: () => JSON.stringify(valueRef.current) !== JSON.stringify(baselineRef.current),
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, moduleKey, route, entityId, registerForm])
}
