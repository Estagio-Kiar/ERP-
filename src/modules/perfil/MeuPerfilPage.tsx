import { useEffect, useRef, useState } from 'react'
import { IdentificationCard } from '@phosphor-icons/react'
import PageHeader from '../../components/ui/PageHeader'
import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import StatusBadge from '../../components/ui/StatusBadge'
import { useAuth } from '../../context/AuthContext'
import { getNavModulesWithTerms } from '../../constants/navigation'
import { initials, formatDate } from '../../utils/formatters'
import { useAutosaveDraft } from '../../hooks/useAutosaveDraft'
import { useDraftRestore } from '../../hooks/useDraftRestore'
import { perfilService, type MeuPerfil, type MeuPerfilInput } from './perfilService'

/** Página de auto-gestão do utilizador com sessão iniciada: dados pessoais, perfil de acesso e módulos atribuídos. */
export default function MeuPerfilPage() {
  const { user, updateUser } = useAuth()
  const [perfil, setPerfil] = useState<MeuPerfil | null>(null)
  const [form, setForm] = useState<MeuPerfilInput>({ nome: '', telefone: '', endereco: '' })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const baselineRef = useRef<MeuPerfilInput>({ nome: '', telefone: '', endereco: '' })

  useEffect(() => {
    if (!user) return
    perfilService.getMeuPerfil(user).then((data) => {
      const baseline = { nome: data.nome, telefone: data.telefone, endereco: data.endereco }
      setPerfil(data)
      baselineRef.current = baseline
      setForm(baseline)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id])

  const restoredDraft = useDraftRestore<MeuPerfilInput>('perfil.meu-perfil')
  useEffect(() => {
    if (!restoredDraft || !perfil) return
    setForm(restoredDraft.data)
  }, [restoredDraft, perfil])

  useAutosaveDraft({
    moduleKey: 'perfil.meu-perfil',
    label: 'Meu perfil',
    route: '/perfil',
    value: form,
    baseline: baselineRef.current,
    enabled: Boolean(perfil),
  })

  if (!perfil) return null

  const moduloLabels = getNavModulesWithTerms()
  const modulosAtribuidos = perfil.modulos.map((id) => moduloLabels.find((m) => m.id === id)?.label ?? id)

  const handleSave = async () => {
    setSaving(true)
    const updated = await perfilService.updateMeuPerfil(form)
    setPerfil(updated)
    baselineRef.current = { nome: updated.nome, telefone: updated.telefone, endereco: updated.endereco }
    updateUser({ name: updated.nome })
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div>
      <PageHeader title="Meu Perfil" subtitle="Os seus dados pessoais e o resumo do seu acesso ao sistema." />

      <Card className="p-4 sm:p-6">
        <div className="mb-6 flex items-center gap-4">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-navy text-lg font-semibold text-white">
            {initials(perfil.nome)}
          </span>
          <div>
            <p className="font-semibold text-navy">{perfil.nome}</p>
            <p className="text-sm text-slate-blue">{perfil.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Input label="Nome completo" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
          </div>
          <Input label="Email" value={perfil.email} disabled className="cursor-not-allowed bg-ice text-slate-blue" />
          <Input label="NIF" value={perfil.nif} disabled className="cursor-not-allowed bg-ice text-slate-blue" />
          <Input label="Telefone" value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} />
          <Input label="Endereço" value={form.endereco} onChange={(e) => setForm({ ...form, endereco: e.target.value })} />
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          {saved && <span className="text-sm text-royal">Alterações guardadas.</span>}
          <Button onClick={handleSave} disabled={saving}>
            {saving ? 'A guardar...' : 'Guardar alterações'}
          </Button>
        </div>
      </Card>

      <Card className="mt-6 p-4 sm:p-6">
        <div className="mb-4 flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal/10 text-royal">
            <IdentificationCard size={20} weight="bold" />
          </span>
          <div>
            <p className="text-sm font-medium text-navy">Acesso ao sistema</p>
            <p className="text-sm text-slate-blue">Definido pelo administrador em Configurações → Permissões.</p>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-slate-blue">Empresa</dt>
            <dd className="font-medium text-navy">{perfil.empresa}</dd>
          </div>
          <div>
            <dt className="text-slate-blue">Estado da conta</dt>
            <dd><StatusBadge variant={perfil.estado === 'active' ? 'active' : 'inactive'}>{perfil.estado === 'active' ? 'Activo' : 'Inactivo'}</StatusBadge></dd>
          </div>
          <div>
            <dt className="text-slate-blue">Perfil</dt>
            <dd className="font-medium text-navy">{perfil.perfil}</dd>
            {perfil.perfilDescricao && <dd className="text-xs text-slate-blue">{perfil.perfilDescricao}</dd>}
          </div>
          <div>
            <dt className="text-slate-blue">Membro desde</dt>
            <dd className="font-medium text-navy">{perfil.dataCriacao ? formatDate(perfil.dataCriacao) : '—'}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="mb-2 text-slate-blue">Módulos atribuídos</dt>
            <dd className="flex flex-wrap gap-2">
              {modulosAtribuidos.length > 0 ? (
                modulosAtribuidos.map((label) => (
                  <span key={label} className="rounded-full bg-royal/10 px-3 py-1 text-xs font-medium text-royal">
                    {label}
                  </span>
                ))
              ) : (
                <span className="text-sm text-slate-blue">Nenhum módulo atribuído.</span>
              )}
            </dd>
          </div>
        </dl>
      </Card>
    </div>
  )
}
