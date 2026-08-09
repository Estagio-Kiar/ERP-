import { useEffect, useState } from 'react'
import { ShieldCheck, Clock, LockKey } from '@phosphor-icons/react'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { configuracoesService, type Seguranca } from './configuracoesService'

interface ToggleRowProps {
  icon: typeof ShieldCheck
  title: string
  description: string
  checked: boolean
  onChange: (value: boolean) => void
}

function ToggleRow({ icon: Icon, title, description, checked, onChange }: ToggleRowProps) {
  return (
    <div className="flex items-start justify-between gap-4 py-4">
      <div className="flex gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal/10 text-royal">
          <Icon size={20} weight="bold" />
        </span>
        <div>
          <p className="text-sm font-medium text-navy">{title}</p>
          <p className="text-sm text-slate-blue">{description}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        aria-pressed={checked}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? 'bg-royal' : 'bg-navy/15'}`}
      >
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : 'translate-x-0.5'}`} />
      </button>
    </div>
  )
}

/** Autenticação de dois fatores, sessões e política de palavra-passe. */
export default function SegurancaPage() {
  const [form, setForm] = useState<Seguranca | null>(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    configuracoesService.getSeguranca().then(setForm)
  }, [])

  if (!form) return null

  const handleSave = async () => {
    setSaving(true)
    await configuracoesService.updateSeguranca(form)
    setSaving(false)
  }

  return (
    <div className="space-y-4">
      <Card className="divide-y divide-navy/5 p-4 sm:p-5">
        <ToggleRow
          icon={ShieldCheck}
          title="Autenticação de dois fatores (2FA)"
          description="Exigir um segundo fator de verificação no login."
          checked={form.duploFator}
          onChange={(value) => setForm({ ...form, duploFator: value })}
        />
        <ToggleRow
          icon={Clock}
          title="Expiração automática de sessão"
          description={`Sessões inativas terminam após ${form.expiracaoSessao}. Os dados por guardar são preservados e devolvidos como notificação no regresso.`}
          checked={form.expiracaoSessaoAtiva}
          onChange={(value) => setForm({ ...form, expiracaoSessaoAtiva: value })}
        />
        <div className="flex items-start gap-3 py-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal/10 text-royal">
            <LockKey size={20} weight="bold" />
          </span>
          <div>
            <p className="text-sm font-medium text-navy">Política de palavra-passe</p>
            <p className="text-sm text-slate-blue">{form.politicaPassword}</p>
          </div>
        </div>
      </Card>
      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={saving}>
          {saving ? 'A guardar...' : 'Guardar definições'}
        </Button>
      </div>
    </div>
  )
}
