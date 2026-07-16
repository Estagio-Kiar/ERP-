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

const metrics: DashboardMetric[] = [
  { icon: 'UsersThree', label: 'Clientes ativos', value: '312', trend: 8.4 },
  { icon: 'Money', label: 'Receita mensal', value: '18.4M Kz', trend: 5.1 },
  { icon: 'ChartLineUp', label: 'Vendas do mês', value: '146', trend: 12.2 },
  { icon: 'IdentificationBadge', label: 'Colaboradores', value: '58', trend: 1.7 },
]

const recentClients: RecentClient[] = [
  { id: 'cl-01', name: 'Angotêxtil, Lda.', segment: 'Indústria', status: 'active', updatedAt: '2026-07-14' },
  { id: 'cl-02', name: 'Grupo Kianda', segment: 'Retalho', status: 'pending', updatedAt: '2026-07-13' },
  { id: 'cl-03', name: 'Nzinga Serviços', segment: 'Serviços', status: 'active', updatedAt: '2026-07-12' },
  { id: 'cl-04', name: 'Muxima Logística', segment: 'Logística', status: 'active', updatedAt: '2026-07-11' },
  { id: 'cl-05', name: 'Kalunga Tech', segment: 'Tecnologia', status: 'pending', updatedAt: '2026-07-10' },
]

const biIndicators: BiIndicatorSummary[] = [
  { id: 'kpi-01', label: 'Taxa de conversão de leads', value: 28, goal: 35, unit: '%' },
  { id: 'kpi-02', label: 'Satisfação do cliente (CSAT)', value: 4.4, goal: 4.6, unit: '/5' },
  { id: 'kpi-03', label: 'Ciclo médio de venda', value: 21, goal: 18, unit: ' dias' },
  { id: 'kpi-04', label: 'Assiduidade RH', value: 96, goal: 97, unit: '%' },
]

const salesTrend: SalesTrendPoint[] = [
  { month: 'Fev', value: 9.2 },
  { month: 'Mar', value: 10.8 },
  { month: 'Abr', value: 11.4 },
  { month: 'Mai', value: 13.9 },
  { month: 'Jun', value: 15.6 },
  { month: 'Jul', value: 18.4 },
]

function delay<T>(data: T, ms = 300): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms))
}

/** Camada de serviço do Dashboard: agrega indicadores dos vários módulos. */
export const dashboardService = {
  getMetrics: () => delay(metrics),
  getRecentClients: () => delay(recentClients),
  getIndicators: () => delay(biIndicators),
  getSalesTrend: () => delay(salesTrend),
}
