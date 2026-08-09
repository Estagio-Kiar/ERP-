import { useEffect, useState } from 'react'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Button from '../../components/ui/Button'
import { todayIso } from '../../utils/formatters'
import { useAutosaveDraft } from '../../hooks/useAutosaveDraft'
import type { Fatura, FaturaInput } from './vendasService'

interface FaturaFormModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (input: FaturaInput) => Promise<unknown>
  initialValue?: Fatura | null
}

const EMPTY: FaturaInput = { numero: '', cliente: '', valor: 0, estado: 'pending', data: todayIso() }

/** Modal de emissão/edição de fatura. */
export default function FaturaFormModal({ open, onClose, onSubmit, initialValue }: FaturaFormModalProps) {
  const [form, setForm] = useState<FaturaInput>(EMPTY)
  const [saving, setSaving] = useState(false)
  const isEditing = Boolean(initialValue)

  useEffect(() => {
    if (open) setForm(initialValue ? { ...initialValue } : { ...EMPTY, data: todayIso() })
  }, [open, initialValue])

  useAutosaveDraft({
    moduleKey: 'vendas.fatura',
    label: form.numero.trim() ? `Fatura ${form.numero}` : 'Nova fatura',
    route: '/vendas/faturacao',
    entityId: initialValue?.id,
    value: form,
    baseline: initialValue ?? EMPTY,
    enabled: open,
  })

  const handleSubmit = async () => {
    if (!form.numero.trim() || !form.cliente.trim()) return
    setSaving(true)
    await onSubmit(form)
    setSaving(false)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? 'Editar fatura' : 'Emitir fatura'}
      footer={
        <>
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="button" onClick={handleSubmit} disabled={saving}>
            {saving ? 'A guardar...' : 'Guardar fatura'}
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input label="Número" value={form.numero} onChange={(e) => setForm({ ...form, numero: e.target.value })} placeholder="FT 2026/000" />
        <Input label="Cliente" value={form.cliente} onChange={(e) => setForm({ ...form, cliente: e.target.value })} />
        <Input label="Valor (Kz)" type="number" min={0} value={form.valor} onChange={(e) => setForm({ ...form, valor: Number(e.target.value) })} />
        <Input label="Emissão" type="date" value={form.data} onChange={(e) => setForm({ ...form, data: e.target.value })} />
        <Select
          label="Estado"
          value={form.estado}
          onChange={(e) => setForm({ ...form, estado: e.target.value as FaturaInput['estado'] })}
          options={[
            { value: 'pending', label: 'Pendente' },
            { value: 'paid', label: 'Paga' },
            { value: 'overdue', label: 'Em atraso' },
          ]}
        />
      </div>
    </Modal>
  )
}
