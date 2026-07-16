import { useEffect, useState } from 'react'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Button from '../../components/ui/Button'
import { todayIso } from '../../utils/formatters'
import type { Relatorio, RelatorioInput } from './biService'

interface RelatorioFormModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (input: RelatorioInput) => Promise<unknown>
  initialValue?: Relatorio | null
}

const EMPTY: RelatorioInput = { nome: '', modulo: '', formato: 'PDF', agendamento: 'Mensal', ultimaGeracao: todayIso() }

/** Modal de criação/edição de relatório dinâmico com agendamento. */
export default function RelatorioFormModal({ open, onClose, onSubmit, initialValue }: RelatorioFormModalProps) {
  const [form, setForm] = useState<RelatorioInput>(EMPTY)
  const [saving, setSaving] = useState(false)
  const isEditing = Boolean(initialValue)

  useEffect(() => {
    if (open) setForm(initialValue ? { ...initialValue } : { ...EMPTY, ultimaGeracao: todayIso() })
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
      title={isEditing ? 'Editar relatório' : 'Novo relatório'}
      footer={
        <>
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="button" onClick={handleSubmit} disabled={saving}>
            {saving ? 'A guardar...' : 'Guardar relatório'}
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input label="Nome do relatório" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
        </div>
        <Input label="Módulo de origem" value={form.modulo} onChange={(e) => setForm({ ...form, modulo: e.target.value })} placeholder="CRM, Financeiro..." />
        <Select
          label="Formato"
          value={form.formato}
          onChange={(e) => setForm({ ...form, formato: e.target.value as RelatorioInput['formato'] })}
          options={[
            { value: 'PDF', label: 'PDF' },
            { value: 'Excel', label: 'Excel' },
            { value: 'CSV', label: 'CSV' },
          ]}
        />
        <Select
          label="Agendamento"
          value={form.agendamento}
          onChange={(e) => setForm({ ...form, agendamento: e.target.value as RelatorioInput['agendamento'] })}
          options={[
            { value: 'Diário', label: 'Diário' },
            { value: 'Semanal', label: 'Semanal' },
            { value: 'Mensal', label: 'Mensal' },
          ]}
        />
      </div>
    </Modal>
  )
}
