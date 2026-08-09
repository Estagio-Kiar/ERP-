import { useEffect, useState } from 'react'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Button from '../../components/ui/Button'
import { todayIso } from '../../utils/formatters'
import { useAutosaveDraft } from '../../hooks/useAutosaveDraft'
import type { Proposta, PropostaInput } from './vendasService'

interface PropostaFormModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (input: PropostaInput) => Promise<unknown>
  initialValue?: Proposta | null
}

const EMPTY: PropostaInput = { cliente: '', vendedor: '', valor: 0, estado: 'Em análise', data: todayIso() }

/** Modal de criar/editar proposta comercial. */
export default function PropostaFormModal({ open, onClose, onSubmit, initialValue }: PropostaFormModalProps) {
  const [form, setForm] = useState<PropostaInput>(EMPTY)
  const [saving, setSaving] = useState(false)
  const isEditing = Boolean(initialValue)

  useEffect(() => {
    if (open) setForm(initialValue ? { ...initialValue } : { ...EMPTY, data: todayIso() })
  }, [open, initialValue])

  useAutosaveDraft({
    moduleKey: 'vendas.proposta',
    label: form.cliente.trim() ? `Proposta: ${form.cliente}` : 'Nova proposta comercial',
    route: '/vendas/propostas',
    entityId: initialValue?.id,
    value: form,
    baseline: initialValue ?? EMPTY,
    enabled: open,
  })

  const handleSubmit = async () => {
    if (!form.cliente.trim()) return
    setSaving(true)
    await onSubmit(form)
    setSaving(false)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? 'Editar proposta' : 'Nova proposta comercial'}
      footer={
        <>
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="button" onClick={handleSubmit} disabled={saving}>
            {saving ? 'A guardar...' : 'Guardar proposta'}
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input label="Cliente" value={form.cliente} onChange={(e) => setForm({ ...form, cliente: e.target.value })} />
        </div>
        <Input label="Vendedor" value={form.vendedor} onChange={(e) => setForm({ ...form, vendedor: e.target.value })} />
        <Input label="Valor (Kz)" type="number" min={0} value={form.valor} onChange={(e) => setForm({ ...form, valor: Number(e.target.value) })} />
        <Input label="Data" type="date" value={form.data} onChange={(e) => setForm({ ...form, data: e.target.value })} />
        <Select
          label="Estado"
          value={form.estado}
          onChange={(e) => setForm({ ...form, estado: e.target.value as PropostaInput['estado'] })}
          options={[
            { value: 'Em análise', label: 'Em análise' },
            { value: 'Fechada', label: 'Fechada' },
            { value: 'Perdida', label: 'Perdida' },
          ]}
        />
      </div>
    </Modal>
  )
}
