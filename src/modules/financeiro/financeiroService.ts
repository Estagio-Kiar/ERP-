import { createCrudService } from '../../lib/createCrudService'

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

const contasPagarSeed: Lancamento[] = [
  { id: 'cp-001', entidade: 'Fornecedor Kixi Materiais', descricao: 'Compra de material de escritório', valor: 245000, vencimento: '2026-07-20', status: 'pending' },
  { id: 'cp-002', entidade: 'Condomínio Torres do Kilamba', descricao: 'Renda do escritório — Julho', valor: 890000, vencimento: '2026-07-05', status: 'overdue' },
  { id: 'cp-003', entidade: 'Unitel', descricao: 'Serviços de telecomunicações', valor: 156000, vencimento: '2026-07-18', status: 'pending' },
  { id: 'cp-004', entidade: 'ENDE', descricao: 'Fatura de energia elétrica', valor: 210500, vencimento: '2026-07-02', status: 'paid' },
  { id: 'cp-005', entidade: 'Segurança Kwanza Norte', descricao: 'Serviço de segurança mensal', valor: 320000, vencimento: '2026-07-25', status: 'pending' },
]

const contasReceberSeed: Lancamento[] = [
  { id: 'cr-001', entidade: 'Angotêxtil, Lda.', descricao: 'Fatura FT 2026/104', valor: 1240000, vencimento: '2026-07-22', status: 'pending' },
  { id: 'cr-002', entidade: 'Grupo Kianda', descricao: 'Fatura FT 2026/098', valor: 780000, vencimento: '2026-07-08', status: 'overdue' },
  { id: 'cr-003', entidade: 'Nzinga Serviços', descricao: 'Fatura FT 2026/110', valor: 495000, vencimento: '2026-07-28', status: 'pending' },
  { id: 'cr-004', entidade: 'Muxima Logística', descricao: 'Fatura FT 2026/091', valor: 1620000, vencimento: '2026-06-30', status: 'paid' },
  { id: 'cr-005', entidade: 'Construtora Talatona', descricao: 'Fatura FT 2026/106', valor: 2100000, vencimento: '2026-07-19', status: 'pending' },
]

const orcamentosSeed: Orcamento[] = [
  { id: 'orc-001', categoria: 'Marketing e Comercial', planeado: 3200000, real: 2850000 },
  { id: 'orc-002', categoria: 'Recursos Humanos', planeado: 8600000, real: 8450000 },
  { id: 'orc-003', categoria: 'Tecnologia e Infraestrutura', planeado: 2100000, real: 2380000 },
  { id: 'orc-004', categoria: 'Operações Gerais', planeado: 1500000, real: 1320000 },
]

export const SALDO_CAIXA_BASE = 24680000

/** Serviço do módulo Financeiro. */
export const financeiroService = {
  contasPagar: createCrudService<Lancamento, LancamentoInput>(contasPagarSeed, (input, id) => ({ id, ...input })),
  contasReceber: createCrudService<Lancamento, LancamentoInput>(contasReceberSeed, (input, id) => ({ id, ...input })),
  orcamentos: createCrudService<Orcamento, OrcamentoInput>(orcamentosSeed, (input, id) => ({ id, ...input })),
}
