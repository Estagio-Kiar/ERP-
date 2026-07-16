import { useEffect, useState } from 'react'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import type { Indicador, IndicadorInput } from './biService'

interface IndicadorFormModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (input: IndicadorInput) => Promise<unknown>
  initialValue?: Indicador | null
}

const EMPTY: IndicadorInput = { label: '', value: 0, goal: 0, unit: '%' }

/** Modal de definição de indicador (KPI) e respetiva meta. */
export default function IndicadorFormModal({ open, onClose, onSubmit, initialValue }: IndicadorFormModalProps) {
  const [form, setForm] = useState<IndicadorInput>(EMPTY)
  const [saving, setSaving] = useState(false)
  const isEditing = Boolean(initialValue)

  useEffect(() => {
    if (open) setForm(initialValue ? { ...initialValue } : EMPTY)
  }, [open, initialValue])

  const handleSubmit = async () => {
    if (!form.label.trim()) return
    setSaving(true)
    await onSubmit(form)
    setSaving(false)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? 'Editar indicador' : 'Novo indicador'}
      description="Definição de indicador (KPI) e meta a atingir."
      footer={
        <>
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="button" onClick={handleSubmit} disabled={saving}>
            {saving ? 'A guardar...' : 'Guardar indicador'}
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input label="Indicador" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} />
        </div>
        <Input label="Valor atual" type="number" value={form.value} onChange={(e) => setForm({ ...form, value: Number(e.target.value) })} />
        <Input label="Meta" type="number" value={form.goal} onChange={(e) => setForm({ ...form, goal: Number(e.target.value) })} />
        <Input label="Unidade" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} placeholder="%, dias, /5..." />
      </div>
    </Modal>
  )
}
