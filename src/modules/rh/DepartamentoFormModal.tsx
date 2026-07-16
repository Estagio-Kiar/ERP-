import { useEffect, useState } from 'react'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import type { Departamento, DepartamentoInput } from './rhService'

interface DepartamentoFormModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (input: DepartamentoInput) => Promise<unknown>
  initialValue?: Departamento | null
}

const EMPTY: DepartamentoInput = { nome: '', cargos: 0, colaboradores: 0 }

/** Modal de criar/editar departamento e a sua estrutura de cargos. */
export default function DepartamentoFormModal({ open, onClose, onSubmit, initialValue }: DepartamentoFormModalProps) {
  const [form, setForm] = useState<DepartamentoInput>(EMPTY)
  const [saving, setSaving] = useState(false)
  const isEditing = Boolean(initialValue)

  useEffect(() => {
    if (open) setForm(initialValue ? { ...initialValue } : EMPTY)
  }, [open, initialValue])

  const handleSubmit = async () => {
    if (!form.nome.trim()) return
    setSaving(true)
    await onSubmit(form)
    setSaving(false)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? 'Editar departamento' : 'Novo departamento'}
      footer={
        <>
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="button" onClick={handleSubmit} disabled={saving}>
            {saving ? 'A guardar...' : 'Guardar departamento'}
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input label="Nome do departamento" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
        </div>
        <Input label="Nº de cargos" type="number" min={0} value={form.cargos} onChange={(e) => setForm({ ...form, cargos: Number(e.target.value) })} />
        <Input
          label="Nº de colaboradores"
          type="number"
          min={0}
          value={form.colaboradores}
          onChange={(e) => setForm({ ...form, colaboradores: Number(e.target.value) })}
        />
      </div>
    </Modal>
  )
}
