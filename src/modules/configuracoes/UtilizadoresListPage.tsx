import { useState } from 'react'
import { UserPlus } from '@phosphor-icons/react'
import DataTable, { type DataTableColumn } from '../../components/ui/DataTable'
import StatusBadge, { type BadgeVariant } from '../../components/ui/StatusBadge'
import Button from '../../components/ui/Button'
import RowActions from '../../components/ui/RowActions'
import { useEntityCrud } from '../../hooks/useEntityCrud'
import { configuracoesService, type Utilizador, type UtilizadorInput } from './configuracoesService'
import UtilizadorFormModal from './UtilizadorFormModal'

const STATUS_VARIANT: Record<Utilizador['estado'], BadgeVariant> = { active: 'active', pending: 'pending', inactive: 'inactive' }
const STATUS_LABEL: Record<Utilizador['estado'], string> = { active: 'Activo', pending: 'Pendente', inactive: 'Inactivo' }

/** Lista de utilizadores com perfil, módulos atribuídos, estado da conta e gestão completa. */
export default function UtilizadoresListPage() {
  const { items, create, update, remove } = useEntityCrud<Utilizador, UtilizadorInput>(configuracoesService.utilizadores)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Utilizador | null>(null)

  const openCreate = () => {
    setEditing(null)
    setModalOpen(true)
  }
  const openEdit = (utilizador: Utilizador) => {
    setEditing(utilizador)
    setModalOpen(true)
  }
  const handleSubmit = (input: UtilizadorInput) => (editing ? update(editing.id, input) : create(input))
  const handleDelete = (utilizador: Utilizador) => {
    if (window.confirm(`Remover o utilizador "${utilizador.nome}"?`)) remove(utilizador.id)
  }

  const columns: DataTableColumn<Utilizador>[] = [
    { key: 'nome', label: 'Utilizador' },
    { key: 'email', label: 'Email' },
    { key: 'perfil', label: 'Perfil' },
    {
      key: 'modulos',
      label: 'Módulos atribuídos',
      render: (row) => (
        <div className="flex flex-wrap justify-end gap-1 sm:justify-start">
          {row.modulos.map((modulo) => (
            <StatusBadge key={modulo} variant="info">
              {modulo}
            </StatusBadge>
          ))}
        </div>
      ),
    },
    { key: 'estado', label: 'Estado', render: (row) => <StatusBadge variant={STATUS_VARIANT[row.estado]}>{STATUS_LABEL[row.estado]}</StatusBadge> },
  ]

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button icon={UserPlus} onClick={openCreate}>
          Novo utilizador
        </Button>
      </div>
      <DataTable
        columns={columns}
        rows={items}
        emptyMessage="Sem utilizadores registados."
        renderActions={(row) => <RowActions onEdit={() => openEdit(row)} onDelete={() => handleDelete(row)} />}
      />
      <UtilizadorFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initialValue={editing} />
    </div>
  )
}
