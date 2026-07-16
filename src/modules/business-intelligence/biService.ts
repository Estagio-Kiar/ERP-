import { createCrudService } from '../../lib/createCrudService'

export type RelatorioFormato = 'PDF' | 'Excel' | 'CSV'
export type RelatorioAgendamento = 'Diário' | 'Semanal' | 'Mensal'

export interface Widget {
  id: string
  title: string
  value: string
  trend: number
}

export interface Relatorio {
  id: string
  nome: string
  modulo: string
  formato: RelatorioFormato
  agendamento: RelatorioAgendamento
  ultimaGeracao: string
}
export type RelatorioInput = Omit<Relatorio, 'id'>

export interface Indicador {
  id: string
  label: string
  value: number
  goal: number
  unit: string
}
export type IndicadorInput = Omit<Indicador, 'id'>

const widgetsSeed: Widget[] = [
  { id: 'w-01', title: 'Receita acumulada (YTD)', value: '112.6M Kz', trend: 9.8 },
  { id: 'w-02', title: 'Novos clientes (mês)', value: '24', trend: 14.2 },
  { id: 'w-03', title: 'Ticket médio', value: '312K Kz', trend: -2.4 },
  { id: 'w-04', title: 'Colaboradores ativos', value: '58', trend: 0 },
]

const relatoriosSeed: Relatorio[] = [
  { id: 'rel-001', nome: 'Desempenho Comercial Mensal', modulo: 'CRM / Vendas', formato: 'PDF', agendamento: 'Mensal', ultimaGeracao: '2026-07-01' },
  { id: 'rel-002', nome: 'Fluxo de Caixa Semanal', modulo: 'Financeiro', formato: 'Excel', agendamento: 'Semanal', ultimaGeracao: '2026-07-13' },
  { id: 'rel-003', nome: 'Assiduidade e Presenças', modulo: 'Recursos Humanos', formato: 'CSV', agendamento: 'Semanal', ultimaGeracao: '2026-07-14' },
  { id: 'rel-004', nome: 'Pipeline de Vendas', modulo: 'Vendas', formato: 'PDF', agendamento: 'Diário', ultimaGeracao: '2026-07-15' },
]

const indicadoresSeed: Indicador[] = [
  { id: 'ind-01', label: 'Taxa de conversão de leads', value: 28, goal: 35, unit: '%' },
  { id: 'ind-02', label: 'Satisfação do cliente (CSAT)', value: 4.4, goal: 4.6, unit: '/5' },
  { id: 'ind-03', label: 'Ciclo médio de venda', value: 21, goal: 18, unit: ' dias' },
  { id: 'ind-04', label: 'Assiduidade RH', value: 96, goal: 97, unit: '%' },
  { id: 'ind-05', label: 'Margem operacional', value: 22, goal: 25, unit: '%' },
  { id: 'ind-06', label: 'Cumprimento orçamental', value: 91, goal: 95, unit: '%' },
]

function delay<T>(data: T, ms = 280): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms))
}

/** Serviço do módulo Business Intelligence. */
export const biService = {
  getWidgets: () => delay(widgetsSeed),
  relatorios: createCrudService<Relatorio, RelatorioInput>(relatoriosSeed, (input, id) => ({ id, ...input })),
  indicadores: createCrudService<Indicador, IndicadorInput>(indicadoresSeed, (input, id) => ({ id, ...input })),
}
