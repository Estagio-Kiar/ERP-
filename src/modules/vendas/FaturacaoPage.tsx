import { useEffect, useState } from 'react'
import { Plus } from '@phosphor-icons/react'
import DataTable, { type DataTableColumn } from '../../components/ui/DataTable'
import StatusBadge, { type BadgeVariant } from '../../components/ui/StatusBadge'
import Button from '../../components/ui/Button'
import RowActions from '../../components/ui/RowActions'
import { useEntityCrud } from '../../hooks/useEntityCrud'
import { useTerminologia } from '../../hooks/useTerminologia'
import { useDraftRestore } from '../../hooks/useDraftRestore'
import { vendasService, type Fatura, type FaturaInput } from './vendasService'
import FaturaFormModal from './FaturaFormModal'
import { formatCurrency, formatDate } from '../../utils/formatters'

const STATUS_VARIANT: Record<Fatura['estado'], BadgeVariant> = { paid: 'active', pending: 'pending', overdue: 'danger' }
const STATUS_LABEL: Record<Fatura['estado'], string> = { paid: 'Paga', pending: 'Pendente', overdue: 'Em atraso' }

/** Faturação gerada a partir dos pedidos de venda, com emissão manual. */
export default function FaturacaoPage() {
  const { t } = useTerminologia()
  const { items, create, update, remove } = useEntityCrud<Fatura, FaturaInput>(vendasService.faturas)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Fatura | null>(null)

  const restoredDraft = useDraftRestore<FaturaInput>('vendas.fatura')
  useEffect(() => {
    if (!restoredDraft) return
    setEditing({ id: restoredDraft.entityId ?? '', ...restoredDraft.data } as Fatura)
    setModalOpen(true)
  }, [restoredDraft])

  const openCreate = () => {
    setEditing(null)
    setModalOpen(true)
  }
  const openEdit = (fatura: Fatura) => {
    setEditing(fatura)
    setModalOpen(true)
  }
  const handleSubmit = (input: FaturaInput) => (editing?.id ? update(editing.id, input) : create(input))
  const handleDelete = (fatura: Fatura) => {
    if (window.confirm(`Remover a ${t('faturas').toLowerCase().replace(/s$/, '')} "${fatura.numero}"?`)) remove(fatura.id)
  }

  const fatLabel = t('faturas').toLowerCase().replace(/s$/, '')

  const columns: DataTableColumn<Fatura>[] = [
    { key: 'numero', label: t('faturas') },
    { key: 'cliente', label: t('clientes') },
    { key: 'valor', label: 'Valor', render: (row) => formatCurrency(row.valor), align: 'right' },
    { key: 'data', label: 'Emissão', render: (row) => formatDate(row.data) },
    { key: 'estado', label: 'Estado', render: (row) => <StatusBadge variant={STATUS_VARIANT[row.estado]}>{STATUS_LABEL[row.estado]}</StatusBadge> },
  ]

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button icon={Plus} onClick={openCreate}>
          Emitir {fatLabel}
        </Button>
      </div>
      <DataTable
        columns={columns}
        rows={items}
        emptyMessage={`Sem ${t('faturas').toLowerCase()} emitidas.`}
        renderActions={(row) => <RowActions onEdit={() => openEdit(row)} onDelete={() => handleDelete(row)} />}
      />
      <FaturaFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initialValue={editing} />
    </div>
  )
}
