import { useEffect, useState } from 'react'
import { Check } from '@phosphor-icons/react'
import Card from '../../components/ui/Card'
import { configuracoesService, type PerfilPermissao } from './configuracoesService'

/**
 * Painel de permissões por módulo, com ativação/desativação por perfil.
 * A alternância é local a esta sessão (dados estáticos), preparada para
 * ligar a um endpoint PATCH quando a API estiver disponível.
 */
export default function PermissoesPage() {
  const [modulos, setModulos] = useState<string[]>([])
  const [perfis, setPerfis] = useState<PerfilPermissao[]>([])

  useEffect(() => {
    configuracoesService.getPermissoes().then(({ perfis, modulos }) => {
      setModulos(modulos)
      setPerfis(perfis)
    })
  }, [])

  const toggle = (perfilIndex: number, modulo: string) => {
    setPerfis((current) =>
      current.map((item, index) => (index === perfilIndex ? { ...item, acesso: { ...item.acesso, [modulo]: !item.acesso[modulo] } } : item)),
    )
  }

  return (
    <Card className="overflow-x-auto p-4 sm:p-5">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-navy/5">
            <th className="px-3 py-3 text-xs font-semibold uppercase tracking-wide text-slate-blue">Perfil</th>
            {modulos.map((modulo) => (
              <th key={modulo} className="px-3 py-3 text-center text-xs font-semibold uppercase tracking-wide text-slate-blue">
                {modulo}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {perfis.map((item, perfilIndex) => (
            <tr key={item.perfil} className="border-b border-navy/5 last:border-0">
              <td className="px-3 py-3 font-medium text-navy">{item.perfil}</td>
              {modulos.map((modulo) => {
                const active = item.acesso[modulo]
                return (
                  <td key={modulo} className="px-3 py-3 text-center">
                    <button
                      type="button"
                      onClick={() => toggle(perfilIndex, modulo)}
                      aria-pressed={active}
                      aria-label={`${active ? 'Desativar' : 'Ativar'} ${modulo} para ${item.perfil}`}
                      className={`mx-auto flex h-6 w-6 items-center justify-center rounded-md transition-colors ${
                        active ? 'bg-royal text-white' : 'bg-ice text-transparent ring-1 ring-inset ring-navy/10'
                      }`}
                    >
                      <Check size={14} weight="bold" />
                    </button>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  )
}
