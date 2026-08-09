import { useEffect, useState } from 'react'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Button from '../../components/ui/Button'
import { useAutosaveDraft } from '../../hooks/useAutosaveDraft'
import type { Colaborador, ColaboradorInput } from './rhService'

interface ColaboradorFormModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (input: ColaboradorInput) => Promise<unknown>
  initialValue?: Colaborador | null
}

const EMPTY: ColaboradorInput = { name: '', cargo: '', departamento: '', status: 'active', attendance: 100 }

/** Modal de criar/editar colaborador. */
export default function ColaboradorFormModal({ open, onClose, onSubmit, initialValue }: ColaboradorFormModalProps) {
  const [form, setForm] = useState<ColaboradorInput>(EMPTY)
  const [saving, setSaving] = useState(false)
  const isEditing = Boolean(initialValue)

  useEffect(() => {
    if (open) setForm(initialValue ? { ...initialValue } : EMPTY)
  }, [open, initialValue])

  useAutosaveDraft({
    moduleKey: 'rh.colaborador',
    label: form.name.trim() || 'Novo colaborador',
    route: '/rh/colaboradores',
    entityId: initialValue?.id,
    value: form,
    baseline: initialValue ?? EMPTY,
    enabled: open,
  })

  const handleSubmit = async () => {
    if (!form.name.trim()) return
    setSaving(true)
    await onSubmit(form)
    setSaving(false)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? 'Editar colaborador' : 'Novo colaborador'}
      footer={
        <>
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="button" onClick={handleSubmit} disabled={saving}>
            {saving ? 'A guardar...' : 'Guardar colaborador'}
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input label="Nome completo" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <Input label="Cargo" value={form.cargo} onChange={(e) => setForm({ ...form, cargo: e.target.value })} />
        <Input label="Departamento" value={form.departamento} onChange={(e) => setForm({ ...form, departamento: e.target.value })} />
        <Input
          label="Assiduidade (%)"
          type="number"
          min={0}
          max={100}
          value={form.attendance}
          onChange={(e) => setForm({ ...form, attendance: Number(e.target.value) })}
        />
        <Select
          label="Estado"
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value as ColaboradorInput['status'] })}
          options={[
            { value: 'active', label: 'Activo' },
            { value: 'inactive', label: 'Inactivo' },
          ]}
        />
      </div>
    </Modal>
  )
}
