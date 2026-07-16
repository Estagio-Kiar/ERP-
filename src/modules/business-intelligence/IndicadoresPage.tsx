import { useState } from 'react'
import { Plus } from '@phosphor-icons/react'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import RowActions from '../../components/ui/RowActions'
import ProgressStat from '../../components/ui/ProgressStat'
import { useEntityCrud } from '../../hooks/useEntityCrud'
import { biService, type Indicador, type IndicadorInput } from './biService'
import IndicadorFormModal from './IndicadorFormModal'

/** Indicadores (KPIs) com metas definidas por área, geríveis pelo Administrador/Gestor. */
export default function IndicadoresPage() {
  const { items, create, update, remove } = useEntityCrud<Indicador, IndicadorInput>(biService.indicadores)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Indicador | null>(null)

  const openCreate = () => {
    setEditing(null)
    setModalOpen(true)
  }
  const openEdit = (indicador: Indicador) => {
    setEditing(indicador)
    setModalOpen(true)
  }
  const handleSubmit = (input: IndicadorInput) => (editing ? update(editing.id, input) : create(input))
  const handleDelete = (indicador: Indicador) => {
    if (window.confirm(`Remover o indicador "${indicador.label}"?`)) remove(indicador.id)
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button icon={Plus} onClick={openCreate}>
          Definir indicador
        </Button>
      </div>
      <Card className="p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
          {items.map((item) => (
            <div key={item.id} className="flex items-center gap-3">
              <div className="flex-1">
                <ProgressStat label={item.label} value={item.value} goal={item.goal} unit={item.unit} />
              </div>
              <RowActions onEdit={() => openEdit(item)} onDelete={() => handleDelete(item)} />
            </div>
          ))}
        </div>
      </Card>
      <IndicadorFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initialValue={editing} />
    </div>
  )
}
