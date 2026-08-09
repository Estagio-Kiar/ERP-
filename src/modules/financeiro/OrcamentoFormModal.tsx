import { useEffect, useState } from 'react'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import { useAutosaveDraft } from '../../hooks/useAutosaveDraft'
import type { Orcamento, OrcamentoInput } from './financeiroService'

interface OrcamentoFormModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (input: OrcamentoInput) => Promise<unknown>
  initialValue?: Orcamento | null
}

const EMPTY: OrcamentoInput = { categoria: '', planeado: 0, real: 0 }

/** Modal de criar/editar orçamento por categoria (planeado vs. real). */
export default function OrcamentoFormModal({ open, onClose, onSubmit, initialValue }: OrcamentoFormModalProps) {
  const [form, setForm] = useState<OrcamentoInput>(EMPTY)
  const [saving, setSaving] = useState(false)
  const isEditing = Boolean(initialValue)

  useEffect(() => {
    if (open) setForm(initialValue ? { ...initialValue } : EMPTY)
  }, [open, initialValue])

  useAutosaveDraft({
    moduleKey: 'financeiro.orcamento',
    label: form.categoria.trim() || 'Novo orçamento',
    route: '/financeiro/orcamentos',
    entityId: initialValue?.id,
    value: form,
    baseline: initialValue ?? EMPTY,
    enabled: open,
  })

  const handleSubmit = async () => {
    if (!form.categoria.trim()) return
    setSaving(true)
    await onSubmit(form)
    setSaving(false)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? 'Editar orçamento' : 'Novo orçamento'}
      footer={
        <>
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="button" onClick={handleSubmit} disabled={saving}>
            {saving ? 'A guardar...' : 'Guardar orçamento'}
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input label="Categoria" value={form.categoria} onChange={(e) => setForm({ ...form, categoria: e.target.value })} />
        </div>
        <Input label="Planeado (Kz)" type="number" min={0} value={form.planeado} onChange={(e) => setForm({ ...form, planeado: Number(e.target.value) })} />
        <Input label="Real (Kz)" type="number" min={0} value={form.real} onChange={(e) => setForm({ ...form, real: Number(e.target.value) })} />
      </div>
    </Modal>
  )
}
