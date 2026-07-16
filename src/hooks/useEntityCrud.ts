import { useCallback, useEffect, useState } from 'react'
import type { CrudService } from '../lib/createCrudService'

/**
 * Hook partilhado por todas as páginas de listagem do MVP.
 * Liga uma página a um CrudService, gerindo o estado da lista e
 * expondo create/update/remove já refletidos na UI, sem cada módulo
 * repetir a mesma lógica de carregamento e sincronização de estado.
 */
export function useEntityCrud<TEntity extends { id: string }, TInput>(
  service: CrudService<TEntity, TInput>,
) {
  const [items, setItems] = useState<TEntity[]>([])
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(() => {
    setLoading(true)
    return service.list().then((data) => {
      setItems(data)
      setLoading(false)
      return data
    })
  }, [service])

  useEffect(() => {
    refresh()
  }, [refresh])

  const create = useCallback(
    async (input: TInput) => {
      const entity = await service.create(input)
      setItems((current) => [entity, ...current])
      return entity
    },
    [service],
  )

  const update = useCallback(
    async (id: string, input: TInput) => {
      const entity = await service.update(id, input)
      setItems((current) => current.map((item) => (item.id === id ? entity : item)))
      return entity
    },
    [service],
  )

  const remove = useCallback(
    async (id: string) => {
      await service.remove(id)
      setItems((current) => current.filter((item) => item.id !== id))
    },
    [service],
  )

  return { items, loading, refresh, create, update, remove }
}
