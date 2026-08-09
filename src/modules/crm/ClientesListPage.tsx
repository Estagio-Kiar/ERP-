import { useEffect, useMemo, useState } from 'react'
import { Plus, Smiley, SmileyMeh, SmileySad } from '@phosphor-icons/react'
import SearchInput from '../../components/ui/SearchInput'
import DataTable, { type DataTableColumn } from '../../components/ui/DataTable'
import StatusBadge, { type BadgeVariant } from '../../components/ui/StatusBadge'
import Button from '../../components/ui/Button'
import RowActions from '../../components/ui/RowActions'
import { useEntityCrud } from '../../hooks/useEntityCrud'
import { useTerminologia } from '../../hooks/useTerminologia'
import { useDraftRestore } from '../../hooks/useDraftRestore'
import { crmService, type Cliente, type ClienteInput, type Sentiment } from './crmService'
import ClienteFormModal from './ClienteFormModal'

const STATUS_VARIANT: Record<Cliente['status'], BadgeVariant> = { active: 'active', pending: 'pending', inactive: 'inactive' }
const STATUS_LABEL: Record<Cliente['status'], string> = { active: 'Activo', pending: 'Pendente', inactive: 'Inactivo' }
const SENTIMENT_ICON: Record<Sentiment, typeof Smiley> = { positive: Smiley, neutral: SmileyMeh, negative: SmileySad }
const SENTIMENT_COLOR: Record<Sentiment, string> = { positive: 'text-royal', neutral: 'text-slate-blue', negative: 'text-red-500' }

/**
 * Listagem de clientes com pesquisa por nome ou NIF, indicador de
 * sentimento (IA) e gestão completa (criar, editar, remover).
 */
export default function ClientesListPage() {
  const { t } = useTerminologia()
  const { items, create, update, remove } = useEntityCrud<Cliente, ClienteInput>(crmService.clientes)
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Cliente | null>(null)

  const restoredDraft = useDraftRestore<ClienteInput>('crm.cliente')
  useEffect(() => {
    if (!restoredDraft) return
    setEditing({ id: restoredDraft.entityId ?? '', ...restoredDraft.data } as Cliente)
    setModalOpen(true)
  }, [restoredDraft])

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return items
    return items.filter((client) => client.name.toLowerCase().includes(term) || client.nif.includes(term))
  }, [items, search])

  const openCreate = () => {
    setEditing(null)
    setModalOpen(true)
  }

  const openEdit = (cliente: Cliente) => {
    setEditing(cliente)
    setModalOpen(true)
  }

  const handleSubmit = (input: ClienteInput) => (editing?.id ? update(editing.id, input) : create(input))

  const handleDelete = (cliente: Cliente) => {
    if (window.confirm(`Remover o ${t('clientes').toLowerCase()} "${cliente.name}"?`)) {
      remove(cliente.id)
    }
  }

  const columns: DataTableColumn<Cliente>[] = [
    { key: 'name', label: t('clientes') },
    { key: 'nif', label: 'NIF' },
    { key: 'segment', label: 'Segmento' },
    { key: 'owner', label: 'Gestor de conta' },
    {
      key: 'sentiment',
      label: 'Sentimento',
      render: (row) => {
        const Icon = SENTIMENT_ICON[row.sentiment]
        return (
          <span className={`inline-flex items-center gap-1.5 ${SENTIMENT_COLOR[row.sentiment]}`}>
            <Icon size={18} weight="fill" />
          </span>
        )
      },
    },
    { key: 'status', label: 'Estado', render: (row) => <StatusBadge variant={STATUS_VARIANT[row.status]}>{STATUS_LABEL[row.status]}</StatusBadge> },
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-blue">{filtered.length} {t('clientes').toLowerCase()} encontrados</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <SearchInput value={search} onChange={setSearch} placeholder={`Pesquisar por nome ou NIF...`} />
          <Button icon={Plus} onClick={openCreate}>
            Novo {t('clientes').toLowerCase().replace(/s$/, '')}
          </Button>
        </div>
      </div>

      <DataTable
        columns={columns}
        rows={filtered}
        emptyMessage={`Nenhum ${t('clientes').toLowerCase().replace(/s$/, '')} corresponde à pesquisa.`}
        renderActions={(row) => <RowActions onEdit={() => openEdit(row)} onDelete={() => handleDelete(row)} />}
      />

      <ClienteFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initialValue={editing} />
    </div>
  )
}
