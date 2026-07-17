import { createCrudService } from '../../lib/createCrudService'
import { getDadosEmpresa } from '../../data/dataLoader'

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

interface WidgetDashboardJson {
  id: string
  dashboard_id: string
  indicador_id: string
  tipo_grafico: string
  ordem: number
}

interface IndicadorJson {
  id: string
  empresa_id: string
  nome: string
  descricao: string
  formula: string
  unidade: string
  ativo: boolean
}

interface ValorIndicadorJson {
  id: string
  indicador_id: string
  data_referencia: string
  valor: number
}

interface MetaIndicadorJson {
  id: string
  indicador_id: string
  periodo_inicio: string
  periodo_fim: string
  valor_meta: number
}

function mapWidget(w: WidgetDashboardJson, indicadores: IndicadorJson[], valores: ValorIndicadorJson[]): Widget {
  const ind = indicadores.find(i => i.id === w.indicador_id)
  const val = valores.find(v => v.indicador_id === w.indicador_id)
  return {
    id: w.id,
    title: ind?.nome ?? 'Sem nome',
    value: val ? `${val.valor}${ind?.unidade ?? ''}` : '0',
    trend: 0,
  }
}

function mapIndicador(i: IndicadorJson, valores: ValorIndicadorJson[], metas: MetaIndicadorJson[]): Indicador {
  const val = valores.find(v => v.indicador_id === i.id)
  const meta = metas.find(m => m.indicador_id === i.id)
  return {
    id: i.id,
    label: i.nome,
    value: val?.valor ?? 0,
    goal: meta?.valor_meta ?? 0,
    unit: i.unidade,
  }
}

function loadWidgets(): Widget[] {
  const widgets = getDadosEmpresa<WidgetDashboardJson>('bi', 'widget_dashboard')
  const indicadores = getDadosEmpresa<IndicadorJson>('bi', 'indicador')
  const valores = getDadosEmpresa<ValorIndicadorJson>('bi', 'valor_indicador')
  return widgets.map(w => mapWidget(w, indicadores, valores))
}

function loadIndicadores(): Indicador[] {
  const indicadores = getDadosEmpresa<IndicadorJson>('bi', 'indicador')
  const valores = getDadosEmpresa<ValorIndicadorJson>('bi', 'valor_indicador')
  const metas = getDadosEmpresa<MetaIndicadorJson>('bi', 'meta_indicador')
  return indicadores.map(i => mapIndicador(i, valores, metas))
}

function delay<T>(data: T, ms = 280): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms))
}

/** Serviço do módulo Business Intelligence. */
export const biService = {
  getWidgets: () => delay(loadWidgets()),
  relatorios: createCrudService<Relatorio, RelatorioInput>([], (input, id) => ({ id, ...input })),
  indicadores: createCrudService<Indicador, IndicadorInput>(loadIndicadores(), (input, id) => ({ id, ...input })),

  reload() {
    this.relatorios.reload([])
    this.indicadores.reload(loadIndicadores())
  },
}
