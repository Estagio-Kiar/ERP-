/**
 * Definição central de navegação do KIAR ERP.
 * Cada módulo de negócio do MVP corresponde a uma entrada com as suas
 * sub-secções (submódulos), conforme o relatório de arquitetura técnica.
 */

import { getTerminologia } from '../data/dataLoader'

export interface NavTab {
  label: string
  path: string
}

export interface NavModule {
  id: string
  label: string
  icon: string
  path: string
  exact?: boolean
  tabs?: NavTab[]
}

export const NAV_MODULES: NavModule[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'SquaresFour',
    path: '/',
    exact: true,
  },
  {
    id: 'crm',
    label: 'CRM',
    icon: 'UsersThree',
    path: '/crm',
    tabs: [
      { label: 'Clientes', path: 'clientes' },
      { label: 'Leads', path: 'leads' },
      { label: 'Interações', path: 'interacoes' },
    ],
  },
  {
    id: 'rh',
    label: 'Recursos Humanos',
    icon: 'IdentificationBadge',
    path: '/rh',
    tabs: [
      { label: 'Colaboradores', path: 'colaboradores' },
      { label: 'Cargos e Departamentos', path: 'cargos-departamentos' },
      { label: 'Presenças', path: 'presencas' },
      { label: 'Candidaturas', path: 'candidaturas' },
    ],
  },
  {
    id: 'financeiro',
    label: 'Financeiro',
    icon: 'Wallet',
    path: '/financeiro',
    tabs: [
      { label: 'Contas a Pagar', path: 'contas-a-pagar' },
      { label: 'Contas a Receber', path: 'contas-a-receber' },
      { label: 'Orçamentos', path: 'orcamentos' },
    ],
  },
  {
    id: 'vendas',
    label: 'Vendas',
    icon: 'ChartLineUp',
    path: '/vendas',
    tabs: [
      { label: 'Produtos', path: 'produtos' },
      { label: 'Propostas Comerciais', path: 'propostas' },
      { label: 'Faturação', path: 'faturacao' },
    ],
  },
  {
    id: 'bi',
    label: 'Business Intelligence',
    icon: 'ChartBar',
    path: '/bi',
    tabs: [
      { label: 'Dashboards', path: 'dashboards' },
      { label: 'Relatórios', path: 'relatorios' },
      { label: 'Indicadores', path: 'indicadores' },
    ],
  },
  {
    id: 'configuracoes',
    label: 'Configurações',
    icon: 'GearSix',
    path: '/configuracoes',
    tabs: [
      { label: 'Utilizadores', path: 'utilizadores' },
      { label: 'Permissões', path: 'permissoes' },
      { label: 'Segurança', path: 'seguranca' },
      { label: 'Perfil da Empresa', path: 'perfil-empresa' },
    ],
  },
]

const TAB_LABEL_MAP: Record<string, string> = {
  'clientes': 'clientes',
  'leads': 'leads',
  'interacoes': 'interacoes',
  'colaboradores': 'colaboradores',
  'presencas': 'presencas',
  'candidaturas': 'candidaturas',
  'produtos': 'produtos',
  'propostas': 'propostas',
  'faturas': 'faturas',
  'indicadores': 'indicadores',
  'relatorios': 'relatorios',
  'utilizadores': 'utilizadores',
  'permissoes': 'permissoes',
}

const MODULE_LABEL_MAP: Record<string, string> = {
  'crm': 'modulo_crm',
  'rh': 'modulo_rh',
  'financeiro': 'modulo_financeiro',
  'vendas': 'modulo_vendas',
  'bi': 'modulo_bi',
}

/**
 * Retorna NAV_MODULES com labels substituídos pela terminologia da empresa activa.
 */
export function getNavModulesWithTerms(): NavModule[] {
  return NAV_MODULES.map((module) => {
    const termKey = MODULE_LABEL_MAP[module.id]
    const label = termKey ? getTerminologia(termKey) : module.label
    const tabs = module.tabs?.map((tab) => {
      const tabTermKey = TAB_LABEL_MAP[tab.path]
      return {
        ...tab,
        label: tabTermKey ? getTerminologia(tabTermKey) : tab.label,
      }
    })
    return { ...module, label, tabs }
  })
}

/** Perfis funcionais definidos no MVP do KIAR ERP. */
export const ROLES = {
  ADMINISTRADOR: 'Administrador',
  GESTOR: 'Gestor',
  GESTOR_FINANCEIRO: 'Gestor Financeiro',
  GESTOR_CRM: 'Gestor de CRM / Vendas',
  COLABORADOR: 'Colaborador',
} as const

export type Role = (typeof ROLES)[keyof typeof ROLES]
