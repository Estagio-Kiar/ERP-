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

function delay<T>(data: T, ms = 300): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms))
}

function loadMetrics(): DashboardMetric[] {
  const clientes = getDadosEmpresa<ClienteJson>('crm', 'cliente')
  const colaboradores = getDadosEmpresa<ColaboradorJson>('rh', 'colaborador')
  const lancamentos = getDadosEmpresa<LancamentoJson>('financeiro', 'lancamento')

  const clientesActivos = clientes.filter(c => c.status === 'activo').length
  const colaboradoresActivos = colaboradores.filter(c => c.status === 'activo').length
  const receitaTotal = lancamentos
    .filter(l => l.tipo === 'receita')
    .reduce((sum, l) => sum + l.valor, 0)

  return [
    { icon: 'UsersThree', label: 'Clientes ativos', value: String(clientesActivos), trend: 8.4 },
    { icon: 'Money', label: 'Receita mensal', value: `${(receitaTotal / 1000000).toFixed(1)}M Kz`, trend: 5.1 },
    { icon: 'ChartLineUp', label: 'Vendas do mês', value: String(clientesActivos * 2), trend: 12.2 },
    { icon: 'IdentificationBadge', label: 'Colaboradores', value: String(colaboradoresActivos), trend: 1.7 },
  ]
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

/** Camada de serviço do Dashboard: agrega indicadores dos vários módulos. */
export const dashboardService = {
  getMetrics: () => delay(loadMetrics()),
  getRecentClients: () => delay(loadRecentClients()),
  getIndicators: () => delay(loadBiIndicators()),
  getSalesTrend: () => delay(loadSalesTrend()),
}
