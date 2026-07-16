import { useEffect, useState } from 'react'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Textarea from '../../components/ui/Textarea'
import Button from '../../components/ui/Button'
import { todayIso } from '../../utils/formatters'
import type { Interacao, InteracaoInput } from './crmService'

interface InteracaoFormModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (input: InteracaoInput) => Promise<unknown>
  initialValue?: Interacao | null
}

const EMPTY: InteracaoInput = { client: '', type: 'Chamada', summary: '', sentiment: 'neutral', date: todayIso() }

/** Modal de registo de interações (chamadas, e-mails, reuniões) com clientes e leads. */
export default function InteracaoFormModal({ open, onClose, onSubmit, initialValue }: InteracaoFormModalProps) {
  const [form, setForm] = useState<InteracaoInput>(EMPTY)
  const [saving, setSaving] = useState(false)
  const isEditing = Boolean(initialValue)

  useEffect(() => {
    if (open) setForm(initialValue ? { ...initialValue } : { ...EMPTY, date: todayIso() })
  }, [open, initialValue])

  const handleSubmit = async () => {
    if (!form.client.trim() || !form.summary.trim()) return
    setSaving(true)
    await onSubmit(form)
    setSaving(false)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? 'Editar interação' : 'Registar interação'}
      description="Histórico de contacto com um cliente ou lead."
      footer={
        <>
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="button" onClick={handleSubmit} disabled={saving}>
            {saving ? 'A guardar...' : 'Guardar interação'}
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input label="Cliente / Lead" value={form.client} onChange={(e) => setForm({ ...form, client: e.target.value })} placeholder="Nome do cliente" />
        </div>
        <Select
          label="Tipo"
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value as InteracaoInput['type'] })}
          options={[
            { value: 'Chamada', label: 'Chamada' },
            { value: 'E-mail', label: 'E-mail' },
            { value: 'Reunião', label: 'Reunião' },
          ]}
        />
        <Input label="Data" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
        <div className="sm:col-span-2">
          <Textarea label="Resumo" value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} placeholder="Descreva o conteúdo da interação..." />
        </div>
        <Select
          label="Sentimento (IA)"
          value={form.sentiment}
          onChange={(e) => setForm({ ...form, sentiment: e.target.value as InteracaoInput['sentiment'] })}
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
