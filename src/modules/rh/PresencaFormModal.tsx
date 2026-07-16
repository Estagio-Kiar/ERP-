import { useEffect, useState } from 'react'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Button from '../../components/ui/Button'
import { todayIso } from '../../utils/formatters'
import type { Presenca, PresencaInput } from './rhService'

interface PresencaFormModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (input: PresencaInput) => Promise<unknown>
  initialValue?: Presenca | null
}

const EMPTY: PresencaInput = { colaborador: '', data: todayIso(), entrada: '', saida: '', status: 'Presente' }

/** Modal de registo diário de presença de um colaborador. */
export default function PresencaFormModal({ open, onClose, onSubmit, initialValue }: PresencaFormModalProps) {
  const [form, setForm] = useState<PresencaInput>(EMPTY)
  const [saving, setSaving] = useState(false)
  const isEditing = Boolean(initialValue)

  useEffect(() => {
    if (open) setForm(initialValue ? { ...initialValue } : { ...EMPTY, data: todayIso() })
  }, [open, initialValue])

  const handleSubmit = async () => {
    if (!form.colaborador.trim()) return
    setSaving(true)
    await onSubmit(form)
    setSaving(false)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? 'Editar presença' : 'Registar presença'}
      footer={
        <>
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="button" onClick={handleSubmit} disabled={saving}>
            {saving ? 'A guardar...' : 'Guardar registo'}
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input label="Colaborador" value={form.colaborador} onChange={(e) => setForm({ ...form, colaborador: e.target.value })} />
        </div>
        <Input label="Data" type="date" value={form.data} onChange={(e) => setForm({ ...form, data: e.target.value })} />
        <Select
          label="Estado"
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value as PresencaInput['status'] })}
          options={[
            { value: 'Presente', label: 'Presente' },
            { value: 'Atraso', label: 'Atraso' },
            { value: 'Falta', label: 'Falta' },
          ]}
        />
        <Input label="Entrada" placeholder="08:00" value={form.entrada} onChange={(e) => setForm({ ...form, entrada: e.target.value })} />
        <Input label="Saída" placeholder="17:00" value={form.saida} onChange={(e) => setForm({ ...form, saida: e.target.value })} />
      </div>
    </Modal>
  )
}
