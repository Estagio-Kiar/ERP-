import { createCrudService } from '../../lib/createCrudService'
import { getDadosEmpresa } from '../../data/dataLoader'

export type LancamentoStatus = 'paid' | 'pending' | 'overdue'

export interface Lancamento {
  id: string
  entidade: string
  descricao: string
  valor: number
  vencimento: string
  status: LancamentoStatus
}
export type LancamentoInput = Omit<Lancamento, 'id'>

export interface Orcamento {
  id: string
  categoria: string
  planeado: number
  real: number
}
export type OrcamentoInput = Omit<Orcamento, 'id'>

interface LancamentoJson {
  id: string
  conta_id: string
  categoria_id: string
  centro_custo_id: string
  periodo_fiscal_id: string
  data: string
  descricao: string
  tipo: string
  valor: number
  referencia: string
}

interface CategoriaFinanceiraJson {
  id: string
  nome: string
  tipo: string
}

function mapLancamento(l: LancamentoJson, categorias: CategoriaFinanceiraJson[]): Lancamento {
  const cat = categorias.find(c => c.id === l.categoria_id)
  return {
    id: l.id,
    entidade: cat?.nome ?? l.descricao,
    descricao: l.descricao,
    valor: l.tipo === 'despesa' ? -l.valor : l.valor,
    vencimento: l.data,
    status: 'pending',
  }
}

function loadContasPagar(): Lancamento[] {
  const lancamentos = getDadosEmpresa<LancamentoJson>('financeiro', 'lancamento')
  const categorias = getDadosEmpresa<CategoriaFinanceiraJson>('financeiro', 'categoria_financeira')
  return lancamentos
    .filter(l => l.tipo === 'despesa')
    .map(l => mapLancamento(l, categorias))
}

function loadContasReceber(): Lancamento[] {
  const lancamentos = getDadosEmpresa<LancamentoJson>('financeiro', 'lancamento')
  const categorias = getDadosEmpresa<CategoriaFinanceiraJson>('financeiro', 'categoria_financeira')
  return lancamentos
    .filter(l => l.tipo === 'receita')
    .map(l => mapLancamento(l, categorias))
}

export const SALDO_CAIXA_BASE = 24680000

export const financeiroService = {
  contasPagar: createCrudService<Lancamento, LancamentoInput>(loadContasPagar(), (input, id) => ({ id, ...input })),
  contasReceber: createCrudService<Lancamento, LancamentoInput>(loadContasReceber(), (input, id) => ({ id, ...input })),
  orcamentos: createCrudService<Orcamento, OrcamentoInput>([], (input, id) => ({ id, ...input })),

  reload() {
    this.contasPagar.reload(loadContasPagar())
    this.contasReceber.reload(loadContasReceber())
    this.orcamentos.reload([])
  },
}
