import { useEffect, useState } from 'react'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Button from '../../components/ui/Button'
import { todayIso } from '../../utils/formatters'
import type { Lancamento, LancamentoInput } from './financeiroService'

interface LancamentoFormModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (input: LancamentoInput) => Promise<unknown>
  initialValue?: Lancamento | null
  entityLabel: string
}

const buildEmpty = (): LancamentoInput => ({ entidade: '', descricao: '', valor: 0, vencimento: todayIso(), status: 'pending' })

/** Modal de lançamento financeiro, partilhado por Contas a Pagar e Contas a Receber. */
export default function LancamentoFormModal({ open, onClose, onSubmit, initialValue, entityLabel }: LancamentoFormModalProps) {
  const [form, setForm] = useState<LancamentoInput>(buildEmpty())
  const [saving, setSaving] = useState(false)
  const isEditing = Boolean(initialValue)

  useEffect(() => {
    if (open) setForm(initialValue ? { ...initialValue } : buildEmpty())
  }, [open, initialValue])

  const handleSubmit = async () => {
    if (!form.entidade.trim() || !form.descricao.trim()) return
    setSaving(true)
    await onSubmit(form)
    setSaving(false)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? 'Editar lançamento' : 'Novo lançamento'}
      footer={
        <>
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="button" onClick={handleSubmit} disabled={saving}>
            {saving ? 'A guardar...' : 'Guardar lançamento'}
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input label={entityLabel} value={form.entidade} onChange={(e) => setForm({ ...form, entidade: e.target.value })} />
        </div>
        <div className="sm:col-span-2">
          <Input label="Descrição" value={form.descricao} onChange={(e) => setForm({ ...form, descricao: e.target.value })} />
        </div>
        <Input
          label="Valor (Kz)"
          type="number"
          min={0}
          value={form.valor}
          onChange={(e) => setForm({ ...form, valor: Number(e.target.value) })}
        />
        <Input label="Vencimento" type="date" value={form.vencimento} onChange={(e) => setForm({ ...form, vencimento: e.target.value })} />
        <Select
          label="Estado"
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value as LancamentoInput['status'] })}
          options={[
            { value: 'paid', label: 'Pago' },
            { value: 'pending', label: 'Pendente' },
            { value: 'overdue', label: 'Em atraso' },
          ]}
        />
      </div>
    </Modal>
  )
}
