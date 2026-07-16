import { useState } from 'react'
import { Plus } from '@phosphor-icons/react'
import DataTable, { type DataTableColumn } from '../../components/ui/DataTable'
import StatusBadge, { type BadgeVariant } from '../../components/ui/StatusBadge'
import Button from '../../components/ui/Button'
import RowActions from '../../components/ui/RowActions'
import { useEntityCrud } from '../../hooks/useEntityCrud'
import { rhService, type Candidatura, type CandidaturaInput } from './rhService'
import CandidaturaFormModal from './CandidaturaFormModal'
import { formatDate } from '../../utils/formatters'

const STAGE_VARIANT: Record<Candidatura['etapa'], BadgeVariant> = {
  Recebida: 'inactive',
  'Em análise': 'pending',
  Entrevista: 'info',
  Aprovado: 'active',
  Rejeitado: 'danger',
}

/** Gestão de candidaturas do processo de recrutamento. */
export default function CandidaturasPage() {
  const { items, create, update, remove } = useEntityCrud<Candidatura, CandidaturaInput>(rhService.candidaturas)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Candidatura | null>(null)

  const openCreate = () => {
    setEditing(null)
    setModalOpen(true)
  }
  const openEdit = (candidatura: Candidatura) => {
    setEditing(candidatura)
    setModalOpen(true)
  }
  const handleSubmit = (input: CandidaturaInput) => (editing ? update(editing.id, input) : create(input))
  const handleDelete = (candidatura: Candidatura) => {
    if (window.confirm(`Remover a candidatura de "${candidatura.nome}"?`)) remove(candidatura.id)
  }

  const columns: DataTableColumn<Candidatura>[] = [
    { key: 'nome', label: 'Candidato' },
    { key: 'vaga', label: 'Vaga' },
    { key: 'data', label: 'Data de candidatura', render: (row) => formatDate(row.data) },
    { key: 'etapa', label: 'Etapa', render: (row) => <StatusBadge variant={STAGE_VARIANT[row.etapa]}>{row.etapa}</StatusBadge> },
  ]

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button icon={Plus} onClick={openCreate}>
          Nova candidatura
        </Button>
      </div>
      <DataTable
        columns={columns}
        rows={items}
        emptyMessage="Sem candidaturas em curso."
        renderActions={(row) => <RowActions onEdit={() => openEdit(row)} onDelete={() => handleDelete(row)} />}
      />
      <CandidaturaFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initialValue={editing} />
    </div>
  )
}
