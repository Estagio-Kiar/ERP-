import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus } from '@phosphor-icons/react'
import DataTable, { type DataTableColumn } from '../../components/ui/DataTable'
import StatusBadge, { type BadgeVariant } from '../../components/ui/StatusBadge'
import Button from '../../components/ui/Button'
import RowActions from '../../components/ui/RowActions'
import { useEntityCrud } from '../../hooks/useEntityCrud'
import { useTerminologia } from '../../hooks/useTerminologia'
import { crmService, type Lead, type LeadInput } from './crmService'
import LeadFormModal from './LeadFormModal'

const STAGE_VARIANT: Record<Lead['stage'], BadgeVariant> = { Novo: 'inactive', 'Em análise': 'pending', Qualificado: 'active' }

function ScoreBar({ score }: { score: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-ice">
        <motion.div initial={{ width: 0 }} animate={{ width: `${score}%` }} transition={{ duration: 0.5 }} className="h-full rounded-full bg-royal" />
      </div>
      <span className="text-xs font-medium text-navy">{score}</span>
    </div>
  )
}

/** Pipeline de leads com etapas personalizáveis, score de qualificação e gestão completa. */
export default function LeadsPage() {
  const { t } = useTerminologia()
  const { items, create, update, remove } = useEntityCrud<Lead, LeadInput>(crmService.leads)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Lead | null>(null)

  const openCreate = () => {
    setEditing(null)
    setModalOpen(true)
  }

  const openEdit = (lead: Lead) => {
    setEditing(lead)
    setModalOpen(true)
  }

  const handleSubmit = (input: LeadInput) => (editing ? update(editing.id, input) : create(input))

  const handleDelete = (lead: Lead) => {
    if (window.confirm(`Remover o ${t('leads').toLowerCase()} "${lead.name}"?`)) remove(lead.id)
  }

  const leadLabel = t('leads').toLowerCase().replace(/s$/, '')

  const columns: DataTableColumn<Lead>[] = [
    { key: 'name', label: t('leads') },
    { key: 'source', label: 'Origem' },
    { key: 'owner', label: 'Responsável' },
    { key: 'score', label: 'Qualificação', render: (row) => <ScoreBar score={row.score} /> },
    { key: 'stage', label: 'Etapa', render: (row) => <StatusBadge variant={STAGE_VARIANT[row.stage]}>{row.stage}</StatusBadge> },
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-blue">{items.length} {t('leads').toLowerCase()} em pipeline</p>
        <Button icon={Plus} onClick={openCreate}>
          Novo {leadLabel}
        </Button>
      </div>
      <DataTable
        columns={columns}
        rows={items}
        emptyMessage={`Sem ${t('leads').toLowerCase()} registados.`}
        renderActions={(row) => <RowActions onEdit={() => openEdit(row)} onDelete={() => handleDelete(row)} />}
      />
      <LeadFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initialValue={editing} />
    </div>
  )
}
