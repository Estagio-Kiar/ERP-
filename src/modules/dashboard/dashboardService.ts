import { getDadosEmpresa } from '../../data/dataLoader'

export interface DashboardMetric {
  icon: string
  label: string
  value: string
  trend: number
}

export interface RecentClient {
  id: string
  name: string
  segment: string
  status: 'active' | 'pending' | 'inactive'
  updatedAt: string
}

export interface BiIndicatorSummary {
  id: string
  label: string
  value: number
  goal: number
  unit: string
}

export interface SalesTrendPoint {
  month: string
  value: number
}

export interface StatusBreakdown {
  label: string
  value: number
  color: string
}

export interface DepartmentHeadcount {
  department: string
  value: number
}

interface ClienteJson {
  id: string
  entidade_id: string
  data_registro: string
  status: string
}

interface EntidadeJson {
  id: string
  nome: string
  endereco?: string
}

interface ColaboradorJson {
  id: string
  status: string
}

interface LancamentoJson {
  tipo: string
  valor: number
}

interface IndicadorJson {
  id: string
  nome: string
}

interface ValorIndicadorJson {
  indicador_id: string
  valor: number
}

interface MetaIndicadorJson {
  indicador_id: string
  valor_meta: number
}

interface LeadJson {
  status: string
}

interface PropostaJson {
  status: string
}

interface DepartamentoJson {
  id: string
  nome: string
}

/**
 * Cor por estado, partilhada entre leads (CRM) e propostas (Vendas): âmbar
 * para o que aguarda ação, azul para o que está em curso, verde para o
 * sucesso e vermelho para o que falhou — o mesmo vocabulário visual nos
 * dois módulos.
 */
const ESTADO_CORES: Record<string, string> = {
  novo: '#F59E0B',
  qualificado: '#3B82F6',
  convertido: '#10B981',
  perdido: '#DC2626',
  rascunho: '#F59E0B',
  enviada: '#3B82F6',
  aceite: '#10B981',
  rejeitada: '#DC2626',
}

const ESTADO_LABELS: Record<string, string> = {
  novo: 'Novo',
  qualificado: 'Qualificado',
  convertido: 'Convertido',
  perdido: 'Perdido',
  rascunho: 'Rascunho',
  enviada: 'Enviada',
  aceite: 'Aceite',
  rejeitada: 'Rejeitada',
}

function porEstado(itens: { status: string }[], ordem: string[]): StatusBreakdown[] {
  return ordem
    .map((estado) => ({
      label: ESTADO_LABELS[estado] ?? estado,
      value: itens.filter((item) => item.status === estado).length,
      color: ESTADO_CORES[estado] ?? '#64748B',
    }))
    .filter((item) => item.value > 0)
}

function delay<T>(data: T, ms = 300): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms))
}

function loadMetrics(modulos: string[]): DashboardMetric[] {
  const metrics: DashboardMetric[] = []

  if (modulos.includes('crm')) {
    const clientes = getDadosEmpresa<ClienteJson>('crm', 'cliente')
    const clientesActivos = clientes.filter(c => c.status === 'activo').length
    metrics.push({ icon: 'UsersThree', label: 'Clientes ativos', value: String(clientesActivos), trend: 8.4 })
  }

  if (modulos.includes('financeiro')) {
    const lancamentos = getDadosEmpresa<LancamentoJson>('financeiro', 'lancamento')
    const receitaTotal = lancamentos.filter(l => l.tipo === 'receita').reduce((sum, l) => sum + l.valor, 0)
    metrics.push({ icon: 'Money', label: 'Receita mensal', value: `${(receitaTotal / 1000000).toFixed(1)}M Kz`, trend: 5.1 })
  }

  if (modulos.includes('vendas')) {
    const clientes = getDadosEmpresa<ClienteJson>('crm', 'cliente')
    const clientesActivos = clientes.filter(c => c.status === 'activo').length
    metrics.push({ icon: 'ChartLineUp', label: 'Vendas do mês', value: String(clientesActivos * 2), trend: 12.2 })
  }

  if (modulos.includes('rh')) {
    const colaboradores = getDadosEmpresa<ColaboradorJson>('rh', 'colaborador')
    const colaboradoresActivos = colaboradores.filter(c => c.status === 'activo').length
    metrics.push({ icon: 'IdentificationBadge', label: 'Colaboradores', value: String(colaboradoresActivos), trend: 1.7 })
  }

  return metrics
}

function loadRecentClients(): RecentClient[] {
  const clientes = getDadosEmpresa<ClienteJson>('crm', 'cliente')
  const entidades = getDadosEmpresa<EntidadeJson>('crm', 'entidade')

  return clientes.slice(0, 5).map(c => {
    const ent = entidades.find(e => e.id === c.entidade_id)
    return {
      id: c.id,
      name: ent?.nome ?? 'Desconhecido',
      segment: ent?.endereco ?? '',
      status: c.status === 'activo' ? 'active' : c.status === 'pendente' ? 'pending' : 'inactive',
      updatedAt: c.data_registro,
    }
  })
}

function loadLeadsPorEstado(): StatusBreakdown[] {
  const leads = getDadosEmpresa<LeadJson>('crm', 'lead')
  return porEstado(leads, ['novo', 'qualificado', 'convertido', 'perdido'])
}

function loadPropostasPorEstado(): StatusBreakdown[] {
  const propostas = getDadosEmpresa<PropostaJson>('vendas', 'proposta')
  return porEstado(propostas, ['rascunho', 'enviada', 'aceite', 'rejeitada'])
}

function loadColaboradoresPorDepartamento(): DepartmentHeadcount[] {
  const colaboradores = getDadosEmpresa<{ departamento_id: string }>('rh', 'colaborador')
  const departamentos = getDadosEmpresa<DepartamentoJson>('rh', 'departamento')

  return departamentos
    .map((dep) => ({
      department: dep.nome,
      value: colaboradores.filter((c) => c.departamento_id === dep.id).length,
    }))
    .filter((item) => item.value > 0)
}

function loadBiIndicators(): BiIndicatorSummary[] {
  const indicadores = getDadosEmpresa<IndicadorJson>('bi', 'indicador')
  const valores = getDadosEmpresa<ValorIndicadorJson>('bi', 'valor_indicador')
  const metas = getDadosEmpresa<MetaIndicadorJson>('bi', 'meta_indicador')

  return indicadores.slice(0, 4).map(i => {
    const val = valores.find(v => v.indicador_id === i.id)
    const meta = metas.find(m => m.indicador_id === i.id)
    return {
      id: i.id,
      label: i.nome,
      value: val?.valor ?? 0,
      goal: meta?.valor_meta ?? 0,
      unit: '',
    }
  })
}

function loadSalesTrend(): SalesTrendPoint[] {
  const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']
  const lancamentos = getDadosEmpresa<LancamentoJson>('financeiro', 'lancamento')
  const receitas = lancamentos.filter(l => l.tipo === 'receita')

  return meses.slice(0, 6).map((mes, i) => ({
    month: mes,
    value: receitas.length > 0 ? Math.floor(receitas.reduce((sum, l) => sum + l.valor, 0) / (i + 1) / 1000000) : 0,
  }))
}

/**
 * Camada de serviço do Dashboard: agrega indicadores dos vários módulos,
 * apenas para os módulos (`modulos`) a que o utilizador logado tem acesso.
 */
export const dashboardService = {
  getMetrics: (modulos: string[]) => delay(loadMetrics(modulos)),
  getRecentClients: (modulos: string[]) => delay(modulos.includes('crm') ? loadRecentClients() : []),
  getLeadsPorEstado: (modulos: string[]) => delay(modulos.includes('crm') ? loadLeadsPorEstado() : []),
  getIndicators: (modulos: string[]) => delay(modulos.includes('bi') ? loadBiIndicators() : []),
  getSalesTrend: (modulos: string[]) => delay(modulos.includes('financeiro') ? loadSalesTrend() : []),
  getPropostasPorEstado: (modulos: string[]) => delay(modulos.includes('vendas') ? loadPropostasPorEstado() : []),
  getColaboradoresPorDepartamento: (modulos: string[]) => delay(modulos.includes('rh') ? loadColaboradoresPorDepartamento() : []),
}
