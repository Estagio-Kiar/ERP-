import { useMemo, useState } from 'react'
import { Plus } from '@phosphor-icons/react'
import SearchInput from '../../components/ui/SearchInput'
import DataTable, { type DataTableColumn } from '../../components/ui/DataTable'
import StatusBadge, { type BadgeVariant } from '../../components/ui/StatusBadge'
import Button from '../../components/ui/Button'
import RowActions from '../../components/ui/RowActions'
import { useEntityCrud } from '../../hooks/useEntityCrud'
import { rhService, type Colaborador, type ColaboradorInput } from './rhService'
import ColaboradorFormModal from './ColaboradorFormModal'

const STATUS_VARIANT: Record<Colaborador['status'], BadgeVariant> = { active: 'active', inactive: 'inactive' }
const STATUS_LABEL: Record<Colaborador['status'], string> = { active: 'Activo', inactive: 'Inactivo' }

/** Lista de colaboradores com cargo, departamento, assiduidade e gestão completa. */
export default function ColaboradoresListPage() {
  const { items, create, update, remove } = useEntityCrud<Colaborador, ColaboradorInput>(rhService.colaboradores)
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Colaborador | null>(null)

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return items
    return items.filter((item) => item.name.toLowerCase().includes(term))
  }, [items, search])

  const openCreate = () => {
    setEditing(null)
    setModalOpen(true)
  }
  const openEdit = (colaborador: Colaborador) => {
    setEditing(colaborador)
    setModalOpen(true)
  }
  const handleSubmit = (input: ColaboradorInput) => (editing ? update(editing.id, input) : create(input))
  const handleDelete = (colaborador: Colaborador) => {
    if (window.confirm(`Remover o colaborador "${colaborador.name}"?`)) remove(colaborador.id)
  }

  const columns: DataTableColumn<Colaborador>[] = [
    { key: 'name', label: 'Colaborador' },
    { key: 'cargo', label: 'Cargo' },
    { key: 'departamento', label: 'Departamento' },
    { key: 'attendance', label: 'Assiduidade', render: (row) => `${row.attendance}%` },
    { key: 'status', label: 'Estado', render: (row) => <StatusBadge variant={STATUS_VARIANT[row.status]}>{STATUS_LABEL[row.status]}</StatusBadge> },
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-blue">{filtered.length} colaboradores</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <SearchInput value={search} onChange={setSearch} placeholder="Pesquisar colaborador..." />
          <Button icon={Plus} onClick={openCreate}>
            Novo colaborador
          </Button>
        </div>
      </div>
      <DataTable
        columns={columns}
        rows={filtered}
        emptyMessage="Nenhum colaborador encontrado."
        renderActions={(row) => <RowActions onEdit={() => openEdit(row)} onDelete={() => handleDelete(row)} />}
      />
      <ColaboradorFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initialValue={editing} />
    </div>
  )
}
