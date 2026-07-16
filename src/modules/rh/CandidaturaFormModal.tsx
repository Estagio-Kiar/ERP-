import { useEffect, useState } from 'react'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Button from '../../components/ui/Button'
import { todayIso } from '../../utils/formatters'
import type { Candidatura, CandidaturaInput } from './rhService'

interface CandidaturaFormModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (input: CandidaturaInput) => Promise<unknown>
  initialValue?: Candidatura | null
}

const EMPTY: CandidaturaInput = { nome: '', vaga: '', etapa: 'Recebida', data: todayIso() }

/** Modal de registo/atualização de candidaturas do processo de recrutamento. */
export default function CandidaturaFormModal({ open, onClose, onSubmit, initialValue }: CandidaturaFormModalProps) {
  const [form, setForm] = useState<CandidaturaInput>(EMPTY)
  const [saving, setSaving] = useState(false)
  const isEditing = Boolean(initialValue)

  useEffect(() => {
    if (open) setForm(initialValue ? { ...initialValue } : { ...EMPTY, data: todayIso() })
  }, [open, initialValue])

  const handleSubmit = async () => {
    if (!form.nome.trim() || !form.vaga.trim()) return
    setSaving(true)
    await onSubmit(form)
    setSaving(false)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? 'Editar candidatura' : 'Nova candidatura'}
      footer={
        <>
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="button" onClick={handleSubmit} disabled={saving}>
            {saving ? 'A guardar...' : 'Guardar candidatura'}
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input label="Candidato" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
        </div>
        <Input label="Vaga" value={form.vaga} onChange={(e) => setForm({ ...form, vaga: e.target.value })} />
        <Input label="Data de candidatura" type="date" value={form.data} onChange={(e) => setForm({ ...form, data: e.target.value })} />
        <Select
          label="Etapa"
          value={form.etapa}
          onChange={(e) => setForm({ ...form, etapa: e.target.value as CandidaturaInput['etapa'] })}
          options={[
            { value: 'Recebida', label: 'Recebida' },
            { value: 'Em análise', label: 'Em análise' },
            { value: 'Entrevista', label: 'Entrevista' },
            { value: 'Aprovado', label: 'Aprovado' },
            { value: 'Rejeitado', label: 'Rejeitado' },
          ]}
        />
      </div>
    </Modal>
  )
}
