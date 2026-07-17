import { useMemo } from 'react'
import { getTerminologia } from '../data/dataLoader'

export type TermKey =
  | 'clientes' | 'leads' | 'interacoes'
  | 'colaboradores' | 'departamentos' | 'cargos' | 'presencas' | 'candidaturas'
  | 'produtos' | 'propostas' | 'faturas' | 'lancamentos' | 'orcamentos'
  | 'indicadores' | 'relatorios' | 'utilizadores' | 'permissoes'
  | 'modulo_crm' | 'modulo_rh' | 'modulo_financeiro' | 'modulo_vendas' | 'modulo_bi'
  | 'subtitulo_crm' | 'subtitulo_rh' | 'subtitulo_financeiro' | 'subtitulo_vendas' | 'subtitulo_bi'
  | 'dashboard_clientes_recentes' | 'dashboard_modulo_crm' | 'dashboard_indicadores' | 'dashboard_metas'

export function useTerminologia() {
  return useMemo(() => {
    function t(chave: TermKey | string): string {
      return getTerminologia(chave)
    }
    return { t }
  }, [])
}
