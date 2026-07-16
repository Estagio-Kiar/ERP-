import { useState } from 'react'
import { Plus } from '@phosphor-icons/react'
import DataTable, { type DataTableColumn } from '../../components/ui/DataTable'
import StatusBadge, { type BadgeVariant } from '../../components/ui/StatusBadge'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import RowActions from '../../components/ui/RowActions'
import { useEntityCrud } from '../../hooks/useEntityCrud'
import { formatCurrency, formatDate } from '../../utils/formatters'
import type { CrudService } from '../../lib/createCrudService'
import type { Lancamento, LancamentoInput } from './financeiroService'
import LancamentoFormModal from './LancamentoFormModal'

const STATUS_VARIANT: Record<Lancamento['status'], BadgeVariant> = { paid: 'active', pending: 'pending', overdue: 'danger' }
const STATUS_LABEL: Record<Lancamento['status'], string> = { paid: 'Pago', pending: 'Pendente', overdue: 'Em atraso' }

interface ContasListProps {
  service: CrudService<Lancamento, LancamentoInput>
  entityLabel: string
  totalLabel: string
  newLabel: string
}

/**
 * Lista partilhada entre Contas a Pagar e Contas a Receber — mesma
 * forma de dados (entidade, descrição, valor, vencimento, estado),
 * evitando duplicação de UI, com gestão completa de lançamentos.
 */
export default function ContasList({ service, entityLabel, totalLabel, newLabel }: ContasListProps) {
  const { items, create, update, remove } = useEntityCrud<Lancamento, LancamentoInput>(service)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Lancamento | null>(null)

  const total = items.reduce((sum, item) => sum + item.valor, 0)

  const openCreate = () => {
    setEditing(null)
    setModalOpen(true)
  }
  const openEdit = (lancamento: Lancamento) => {
    setEditing(lancamento)
    setModalOpen(true)
  }
  const handleSubmit = (input: LancamentoInput) => (editing ? update(editing.id, input) : create(input))
  const handleDelete = (lancamento: Lancamento) => {
    if (window.confirm(`Remover o lançamento "${lancamento.descricao}"?`)) remove(lancamento.id)
  }

  const columns: DataTableColumn<Lancamento>[] = [
    { key: 'entidade', label: entityLabel },
    { key: 'descricao', label: 'Descrição' },
    { key: 'valor', label: 'Valor', render: (row) => formatCurrency(row.valor), align: 'right' },
    { key: 'vencimento', label: 'Vencimento', render: (row) => formatDate(row.vencimento) },
    { key: 'status', label: 'Estado', render: (row) => <StatusBadge variant={STATUS_VARIANT[row.status]}>{STATUS_LABEL[row.status]}</StatusBadge> },
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Card className="flex flex-1 flex-col justify-between gap-1 p-4 sm:flex-row sm:items-center sm:p-5">
          <p className="text-sm text-slate-blue">{totalLabel}</p>
          <p className="text-xl font-semibold text-navy">{formatCurrency(total)}</p>
        </Card>
        <Button icon={Plus} onClick={openCreate}>
          {newLabel}
        </Button>
      </div>
      <DataTable
        columns={columns}
        rows={items}
        emptyMessage="Sem lançamentos registados."
        renderActions={(row) => <RowActions onEdit={() => openEdit(row)} onDelete={() => handleDelete(row)} />}
      />
      <LancamentoFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initialValue={editing} entityLabel={entityLabel} />
    </div>
  )
}
