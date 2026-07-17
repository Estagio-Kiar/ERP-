import { useState } from 'react'
import { Plus } from '@phosphor-icons/react'
import DataTable, { type DataTableColumn } from '../../components/ui/DataTable'
import StatusBadge, { type BadgeVariant } from '../../components/ui/StatusBadge'
import Button from '../../components/ui/Button'
import RowActions from '../../components/ui/RowActions'
import { useEntityCrud } from '../../hooks/useEntityCrud'
import { useTerminologia } from '../../hooks/useTerminologia'
import { rhService, type Presenca, type PresencaInput } from './rhService'
import PresencaFormModal from './PresencaFormModal'
import { formatDate } from '../../utils/formatters'

const STATUS_VARIANT: Record<Presenca['status'], BadgeVariant> = { Presente: 'active', Atraso: 'pending', Falta: 'danger' }

/** Controlo de presenças e assiduidade, base para a folha de pagamento. */
export default function PresencasPage() {
  const { t } = useTerminologia()
  const { items, create, update, remove } = useEntityCrud<Presenca, PresencaInput>(rhService.presencas)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Presenca | null>(null)

  const openCreate = () => {
    setEditing(null)
    setModalOpen(true)
  }
  const openEdit = (presenca: Presenca) => {
    setEditing(presenca)
    setModalOpen(true)
  }
  const handleSubmit = (input: PresencaInput) => (editing ? update(editing.id, input) : create(input))
  const handleDelete = (presenca: Presenca) => {
    if (window.confirm(`Remover o registo de "${presenca.colaborador}"?`)) remove(presenca.id)
  }

  const presLabel = t('presencas').toLowerCase().replace(/s$/, '')

  const columns: DataTableColumn<Presenca>[] = [
    { key: 'colaborador', label: t('colaboradores') },
    { key: 'data', label: 'Data', render: (row) => formatDate(row.data) },
    { key: 'entrada', label: 'Entrada' },
    { key: 'saida', label: 'Saída' },
    { key: 'status', label: 'Estado', render: (row) => <StatusBadge variant={STATUS_VARIANT[row.status]}>{row.status}</StatusBadge> },
  ]

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-blue">Registo diário de {t('presencas').toLowerCase()}</p>
        <Button icon={Plus} onClick={openCreate}>
          Registar {presLabel}
        </Button>
      </div>
      <DataTable
        columns={columns}
        rows={items}
        emptyMessage={`Sem registos de ${presLabel}.`}
        renderActions={(row) => <RowActions onEdit={() => openEdit(row)} onDelete={() => handleDelete(row)} />}
      />
      <PresencaFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initialValue={editing} />
    </div>
  )
}
