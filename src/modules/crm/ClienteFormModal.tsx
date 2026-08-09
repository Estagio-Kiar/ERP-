import { useEffect, useState } from 'react'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Button from '../../components/ui/Button'
import { useAutosaveDraft } from '../../hooks/useAutosaveDraft'
import type { Cliente, ClienteInput } from './crmService'

interface ClienteFormModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (input: ClienteInput) => Promise<unknown>
  initialValue?: Cliente | null
}

const EMPTY: ClienteInput = { name: '', nif: '', segment: '', owner: '', status: 'pending', sentiment: 'neutral' }

/** Modal de criar/editar cliente do módulo CRM. */
export default function ClienteFormModal({ open, onClose, onSubmit, initialValue }: ClienteFormModalProps) {
  const [form, setForm] = useState<ClienteInput>(EMPTY)
  const [saving, setSaving] = useState(false)
  const isEditing = Boolean(initialValue)

  useEffect(() => {
    if (open) {
      setForm(initialValue ? { ...initialValue } : EMPTY)
    }
  }, [open, initialValue])

  useAutosaveDraft({
    moduleKey: 'crm.cliente',
    label: form.name.trim() || 'Novo cliente',
    route: '/crm/clientes',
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
      title={isEditing ? 'Editar cliente' : 'Novo cliente'}
      description="Dados do cliente para o registo comercial no CRM."
      footer={
        <>
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="button" onClick={handleSubmit} disabled={saving}>
            {saving ? 'A guardar...' : 'Guardar cliente'}
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input label="Nome da empresa" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ex.: Angotêxtil, Lda." />
        </div>
        <Input label="NIF" value={form.nif} onChange={(e) => setForm({ ...form, nif: e.target.value })} placeholder="5401987632" />
        <Input label="Segmento" value={form.segment} onChange={(e) => setForm({ ...form, segment: e.target.value })} placeholder="Indústria, Retalho..." />
        <Input label="Gestor de conta" value={form.owner} onChange={(e) => setForm({ ...form, owner: e.target.value })} placeholder="Nome do responsável" />
        <Select
          label="Estado"
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value as ClienteInput['status'] })}
          options={[
            { value: 'active', label: 'Activo' },
            { value: 'pending', label: 'Pendente' },
            { value: 'inactive', label: 'Inactivo' },
          ]}
        />
        <Select
          label="Sentimento (IA)"
          value={form.sentiment}
          onChange={(e) => setForm({ ...form, sentiment: e.target.value as ClienteInput['sentiment'] })}
          options={[
            { value: 'positive', label: 'Positivo' },
            { value: 'neutral', label: 'Neutro' },
            { value: 'negative', label: 'Negativo' },
          ]}
        />
      </div>
    </Modal>
  )
}
