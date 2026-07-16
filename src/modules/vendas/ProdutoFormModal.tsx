import { useEffect, useState } from 'react'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import type { Produto, ProdutoInput } from './vendasService'

interface ProdutoFormModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (input: ProdutoInput) => Promise<unknown>
  initialValue?: Produto | null
}

const EMPTY: ProdutoInput = { codigo: '', nome: '', categoria: '', preco: 0 }

/** Modal de criar/editar produto ou serviço do catálogo comercial. */
export default function ProdutoFormModal({ open, onClose, onSubmit, initialValue }: ProdutoFormModalProps) {
  const [form, setForm] = useState<ProdutoInput>(EMPTY)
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
      title={isEditing ? 'Editar produto' : 'Novo produto'}
      footer={
        <>
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="button" onClick={handleSubmit} disabled={saving}>
            {saving ? 'A guardar...' : 'Guardar produto'}
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input label="Código" value={form.codigo} onChange={(e) => setForm({ ...form, codigo: e.target.value })} />
        <Input label="Categoria" value={form.categoria} onChange={(e) => setForm({ ...form, categoria: e.target.value })} />
        <div className="sm:col-span-2">
          <Input label="Nome do produto / serviço" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
        </div>
        <Input label="Preço (Kz)" type="number" min={0} value={form.preco} onChange={(e) => setForm({ ...form, preco: Number(e.target.value) })} />
      </div>
    </Modal>
  )
}
