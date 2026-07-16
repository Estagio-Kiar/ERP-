import { useEffect, useState } from 'react'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Button from '../../components/ui/Button'
import { MODULOS_PERMISSAO, type Utilizador, type UtilizadorInput } from './configuracoesService'
import { ROLES } from '../../constants/navigation'

interface UtilizadorFormModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (input: UtilizadorInput) => Promise<unknown>
  initialValue?: Utilizador | null
}

const EMPTY: UtilizadorInput = { nome: '', email: '', perfil: ROLES.COLABORADOR, modulos: [], estado: 'pending' }

const PERFIS = Object.values(ROLES)

/** Modal de criar/editar utilizador, com atribuição de perfil e módulos. */
export default function UtilizadorFormModal({ open, onClose, onSubmit, initialValue }: UtilizadorFormModalProps) {
  const [form, setForm] = useState<UtilizadorInput>(EMPTY)
  const [saving, setSaving] = useState(false)
  const isEditing = Boolean(initialValue)

  useEffect(() => {
    if (open) setForm(initialValue ? { ...initialValue, modulos: [...initialValue.modulos] } : EMPTY)
  }, [open, initialValue])

  const toggleModulo = (modulo: string) => {
    setForm((current) => ({
      ...current,
      modulos: current.modulos.includes(modulo) ? current.modulos.filter((item) => item !== modulo) : [...current.modulos, modulo],
    }))
  }

  const handleSubmit = async () => {
    if (!form.nome.trim() || !form.email.trim()) return
    setSaving(true)
    await onSubmit(form)
    setSaving(false)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? 'Editar utilizador' : 'Novo utilizador'}
      footer={
        <>
          <Button variant="secondary" type="button" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="button" onClick={handleSubmit} disabled={saving}>
            {saving ? 'A guardar...' : 'Guardar utilizador'}
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input label="Nome completo" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
        </div>
        <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <Select
          label="Perfil"
          value={form.perfil}
          onChange={(e) => setForm({ ...form, perfil: e.target.value })}
          options={PERFIS.map((perfil) => ({ value: perfil, label: perfil }))}
        />
        <Select
          label="Estado da conta"
          value={form.estado}
          onChange={(e) => setForm({ ...form, estado: e.target.value as UtilizadorInput['estado'] })}
          options={[
            { value: 'active', label: 'Activo' },
            { value: 'pending', label: 'Pendente' },
            { value: 'inactive', label: 'Inactivo' },
          ]}
        />
        <div className="sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium text-navy">Módulos atribuídos</span>
          <div className="flex flex-wrap gap-2">
            {MODULOS_PERMISSAO.map((modulo) => {
              const active = form.modulos.includes(modulo)
              return (
                <button
                  key={modulo}
                  type="button"
                  onClick={() => toggleModulo(modulo)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    active ? 'bg-royal text-white' : 'bg-ice text-slate-blue ring-1 ring-inset ring-navy/10'
                  }`}
                >
                  {modulo}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </Modal>
  )
}
