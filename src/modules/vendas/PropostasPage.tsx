import { useEffect, useState } from 'react'
import { Plus } from '@phosphor-icons/react'
import DataTable, { type DataTableColumn } from '../../components/ui/DataTable'
import StatusBadge, { type BadgeVariant } from '../../components/ui/StatusBadge'
import MetricCard from '../../components/ui/MetricCard'
import Button from '../../components/ui/Button'
import RowActions from '../../components/ui/RowActions'
import { useEntityCrud } from '../../hooks/useEntityCrud'
import { useTerminologia } from '../../hooks/useTerminologia'
import { useDraftRestore } from '../../hooks/useDraftRestore'
import { vendasService, vendasMetrics, type Proposta, type PropostaInput } from './vendasService'
import PropostaFormModal from './PropostaFormModal'
import { formatCurrency, formatDate } from '../../utils/formatters'

const STATE_VARIANT: Record<Proposta['estado'], BadgeVariant> = { Fechada: 'active', 'Em análise': 'pending', Perdida: 'danger' }

/** Propostas comerciais, com estado e controlo de comissões por vendedor. */
export default function PropostasPage() {
  const { t } = useTerminologia()
  const { items, create, update, remove } = useEntityCrud<Proposta, PropostaInput>(vendasService.propostas)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Proposta | null>(null)

  const restoredDraft = useDraftRestore<PropostaInput>('vendas.proposta')
  useEffect(() => {
    if (!restoredDraft) return
    setEditing({ id: restoredDraft.entityId ?? '', ...restoredDraft.data } as Proposta)
    setModalOpen(true)
  }, [restoredDraft])

  const openCreate = () => {
    setEditing(null)
    setModalOpen(true)
  }
  const openEdit = (proposta: Proposta) => {
    setEditing(proposta)
    setModalOpen(true)
  }
  const handleSubmit = (input: PropostaInput) => (editing?.id ? update(editing.id, input) : create(input))
  const handleDelete = (proposta: Proposta) => {
    if (window.confirm(`Remover a ${t('propostas').toLowerCase().replace(/s$/, '')} de "${proposta.cliente}"?`)) remove(proposta.id)
  }

  const propLabel = t('propostas').toLowerCase().replace(/s$/, '')

  const columns: DataTableColumn<Proposta>[] = [
    { key: 'cliente', label: t('clientes') },
    { key: 'vendedor', label: 'Vendedor' },
    { key: 'valor', label: 'Valor', render: (row) => formatCurrency(row.valor), align: 'right' },
    { key: 'data', label: 'Data', render: (row) => formatDate(row.data) },
    { key: 'estado', label: 'Estado', render: (row) => <StatusBadge variant={STATE_VARIANT[row.estado]}>{row.estado}</StatusBadge> },
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 xs:grid-cols-2 xl:grid-cols-4">
        {vendasMetrics.map((metric, index) => (
          <MetricCard key={metric.label} {...metric} delay={index * 0.05} />
        ))}
      </div>
      <div className="flex justify-end">
        <Button icon={Plus} onClick={openCreate}>
          Nova {propLabel}
        </Button>
      </div>
      <DataTable
        columns={columns}
        rows={items}
        emptyMessage={`Sem ${t('propostas').toLowerCase()} registadas.`}
        renderActions={(row) => <RowActions onEdit={() => openEdit(row)} onDelete={() => handleDelete(row)} />}
      />
      <PropostaFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initialValue={editing} />
    </div>
  )
}
