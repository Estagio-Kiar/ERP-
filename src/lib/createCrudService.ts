/**
 * Fábrica de serviços CRUD em memória.
 *
 * Nesta fase (frontend com dados estáticos) cada serviço de módulo usa
 * esta fábrica para simular uma API real: mantém uma lista em memória e
 * expõe list/get/create/update/remove com a mesma assinatura assíncrona
 * que terão os futuros pedidos Axios à API REST do KIAR ERP. Quando a
 * API estiver disponível, basta substituir a implementação interna
 * mantendo a mesma interface — as páginas e formulários não mudam.
 */

export interface CrudService<TEntity extends { id: string }, TInput> {
  list: () => Promise<TEntity[]>
  get: (id: string) => Promise<TEntity | undefined>
  create: (input: TInput) => Promise<TEntity>
  update: (id: string, input: TInput) => Promise<TEntity>
  remove: (id: string) => Promise<void>
  reload: (newSeed: TEntity[]) => void
}

function delay<T>(data: T, ms = 280): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms))
}

export function generateId(prefix = 'id'): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return `${prefix}-${crypto.randomUUID()}`
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function createCrudService<TEntity extends { id: string }, TInput>(
  seed: TEntity[],
  buildEntity: (input: TInput, id: string, existing?: TEntity) => TEntity,
): CrudService<TEntity, TInput> {
  let records: TEntity[] = [...seed]

  return {
    list: () => delay([...records]),

    get: (id) => delay(records.find((record) => record.id === id)),

    create: (input) => {
      const entity = buildEntity(input, generateId())
      records = [entity, ...records]
      return delay(entity)
    },

    update: (id, input) => {
      const existing = records.find((record) => record.id === id)
      const entity = buildEntity(input, id, existing)
      records = records.map((record) => (record.id === id ? entity : record))
      return delay(entity)
    },

    remove: (id) => {
      records = records.filter((record) => record.id !== id)
      return delay(undefined)
    },

    reload: (newSeed) => {
      records = [...newSeed]
    },
  }
}
