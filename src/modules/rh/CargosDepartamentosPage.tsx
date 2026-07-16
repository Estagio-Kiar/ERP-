import { useState } from 'react'
import { Buildings, Plus } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import RowActions from '../../components/ui/RowActions'
import { useEntityCrud } from '../../hooks/useEntityCrud'
import { rhService, type Departamento, type DepartamentoInput } from './rhService'
import DepartamentoFormModal from './DepartamentoFormModal'

/** Estrutura organizacional: departamentos e respetivos cargos. */
export default function CargosDepartamentosPage() {
  const { items, create, update, remove } = useEntityCrud<Departamento, DepartamentoInput>(rhService.departamentos)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Departamento | null>(null)

  const openCreate = () => {
    setEditing(null)
    setModalOpen(true)
  }
  const openEdit = (departamento: Departamento) => {
    setEditing(departamento)
    setModalOpen(true)
  }
  const handleSubmit = (input: DepartamentoInput) => (editing ? update(editing.id, input) : create(input))
  const handleDelete = (departamento: Departamento) => {
    if (window.confirm(`Remover o departamento "${departamento.nome}"?`)) remove(departamento.id)
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button icon={Plus} onClick={openCreate}>
          Novo departamento
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((dep, index) => (
          <motion.div key={dep.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: index * 0.05 }}>
            <Card className="p-5">
              <div className="flex items-start justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal/10 text-royal">
                  <Buildings size={20} weight="bold" />
                </span>
                <RowActions onEdit={() => openEdit(dep)} onDelete={() => handleDelete(dep)} />
              </div>
              <p className="mt-3 font-semibold text-navy">{dep.nome}</p>
              <div className="mt-3 flex items-center justify-between text-sm text-slate-blue">
                <span>{dep.cargos} cargos</span>
                <span>{dep.colaboradores} colaboradores</span>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <DepartamentoFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initialValue={editing} />
    </div>
  )
}
