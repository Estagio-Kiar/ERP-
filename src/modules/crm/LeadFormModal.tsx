import { useEffect, useState } from 'react'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Button from '../../components/ui/Button'
import type { Lead, LeadInput } from './crmService'

interface LeadFormModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (input: LeadInput) => Promise<unknown>
  initialValue?: Lead | null
}

const EMPTY: LeadInput = { name: '', source: '', score: 50, stage: 'Novo', owner: '' }

/** Modal de criar/editar lead do pipeline comercial. */
export default function LeadFormModal({ open, onClose, onSubmit, initialValue }: LeadFormModalProps) {
  const [form, setForm] = useState<LeadInput>(EMPTY)
  const [saving, setSaving] = useState(false)
  const isEditing = Boolean(initialValue)

  useEffect(() => {
    if (open) setForm(initialValue ? { ...initialValue } : EMPTY)
  }, [open, initialValue])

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
      title={isEditing ? 'Editar lead' : 'Novo lead'}
      description="Potencial cliente a acompanhar no pipeline comercial."
      footer={
        <>
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="button" onClick={handleSubmit} disabled={saving}>
            {saving ? 'A guardar...' : 'Guardar lead'}
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input label="Nome / Empresa" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ex.: Refinaria Cabinda SA" />
        </div>
        <Input label="Origem" value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} placeholder="Website, Indicação..." />
        <Input label="Responsável" value={form.owner} onChange={(e) => setForm({ ...form, owner: e.target.value })} placeholder="Nome do vendedor" />
        <Input
          label="Qualificação (0-100)"
          type="number"
          min={0}
          max={100}
          value={form.score}
          onChange={(e) => setForm({ ...form, score: Number(e.target.value) })}
        />
        <Select
          label="Etapa"
          value={form.stage}
          onChange={(e) => setForm({ ...form, stage: e.target.value as LeadInput['stage'] })}
          options={[
            { value: 'Novo', label: 'Novo' },
            { value: 'Em análise', label: 'Em análise' },
            { value: 'Qualificado', label: 'Qualificado' },
          ]}
        />
      </div>
    </Modal>
  )
}
