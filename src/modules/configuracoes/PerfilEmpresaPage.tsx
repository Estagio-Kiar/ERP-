import { useEffect, useRef, useState } from 'react'
import { Buildings } from '@phosphor-icons/react'
import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import { useAutosaveDraft } from '../../hooks/useAutosaveDraft'
import { useDraftRestore } from '../../hooks/useDraftRestore'
import { configuracoesService, type Empresa } from './configuracoesService'

const FIELDS: { key: keyof Empresa; label: string }[] = [
  { key: 'nome', label: 'Nome da empresa' },
  { key: 'nif', label: 'NIF' },
  { key: 'setor', label: 'Setor de atividade' },
  { key: 'morada', label: 'Morada' },
  { key: 'telefone', label: 'Telefone' },
  { key: 'email', label: 'Email' },
  { key: 'site', label: 'Website' },
]

/** Dados gerais da empresa e identidade visual do tenant. */
export default function PerfilEmpresaPage() {
  const [empresa, setEmpresa] = useState<Empresa | null>(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const baselineRef = useRef<Empresa | null>(null)

  useEffect(() => {
    configuracoesService.getEmpresa().then((data) => {
      baselineRef.current = data
      setEmpresa(data)
    })
  }, [])

  const restoredDraft = useDraftRestore<Empresa>('configuracoes.perfil-empresa')
  useEffect(() => {
    if (!restoredDraft || !empresa) return
    setEmpresa(restoredDraft.data)
  }, [restoredDraft, empresa])

  useAutosaveDraft({
    moduleKey: 'configuracoes.perfil-empresa',
    label: 'Perfil da empresa',
    route: '/configuracoes/perfil-empresa',
    value: empresa ?? ({} as Empresa),
    baseline: baselineRef.current ?? ({} as Empresa),
    enabled: Boolean(empresa),
  })

  if (!empresa) return null

  const handleSave = async () => {
    setSaving(true)
    await configuracoesService.updateEmpresa(empresa)
    baselineRef.current = empresa
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <Card className="p-4 sm:p-6">
      <div className="mb-6 flex items-center gap-4">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-navy text-white">
          <Buildings size={28} weight="bold" />
        </span>
        <div>
          <p className="font-semibold text-navy">{empresa.nome}</p>
          <p className="text-sm text-slate-blue">{empresa.setor}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {FIELDS.map((field) => (
          <Input
            key={field.key}
            label={field.label}
            value={empresa[field.key]}
            onChange={(e) => setEmpresa({ ...empresa, [field.key]: e.target.value })}
          />
        ))}
      </div>

      <div className="mt-6 flex items-center justify-end gap-3">
        {saved && <span className="text-sm text-royal">Alterações guardadas.</span>}
        <Button onClick={handleSave} disabled={saving}>
          {saving ? 'A guardar...' : 'Guardar alterações'}
        </Button>
      </div>
    </Card>
  )
}
