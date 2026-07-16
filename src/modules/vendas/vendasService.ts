import { createCrudService } from '../../lib/createCrudService'

export type PropostaEstado = 'Fechada' | 'Em análise' | 'Perdida'
export type FaturaStatus = 'paid' | 'pending' | 'overdue'

export interface Produto {
  id: string
  codigo: string
  nome: string
  categoria: string
  preco: number
}
export type ProdutoInput = Omit<Produto, 'id'>

export interface Proposta {
  id: string
  cliente: string
  vendedor: string
  valor: number
  estado: PropostaEstado
  data: string
}
export type PropostaInput = Omit<Proposta, 'id'>

export interface Fatura {
  id: string
  numero: string
  cliente: string
  valor: number
  estado: FaturaStatus
  data: string
}
export type FaturaInput = Omit<Fatura, 'id'>

export interface VendasMetric {
  icon: string
  label: string
  value: string
}

const produtosSeed: Produto[] = [
  { id: 'prod-001', codigo: 'KR-001', nome: 'Licença KIAR ERP — Essencial', categoria: 'Software', preco: 185000 },
  { id: 'prod-002', codigo: 'KR-002', nome: 'Licença KIAR ERP — Profissional', categoria: 'Software', preco: 320000 },
  { id: 'prod-003', codigo: 'KR-003', nome: 'Módulo BI adicional', categoria: 'Add-on', preco: 95000 },
  { id: 'prod-004', codigo: 'KR-004', nome: 'Implementação e formação', categoria: 'Serviços', preco: 450000 },
  { id: 'prod-005', codigo: 'KR-005', nome: 'Suporte Premium (mensal)', categoria: 'Serviços', preco: 60000 },
]

const propostasSeed: Proposta[] = [
  { id: 'prop-001', cliente: 'Angotêxtil, Lda.', vendedor: 'Edson Kiala', valor: 1240000, estado: 'Fechada', data: '2026-07-10' },
  { id: 'prop-002', cliente: 'Grupo Kianda', vendedor: 'Beatriz Sango', valor: 780000, estado: 'Em análise', data: '2026-07-12' },
  { id: 'prop-003', cliente: 'Refinaria Cabinda SA', vendedor: 'Edson Kiala', valor: 2650000, estado: 'Em análise', data: '2026-07-13' },
  { id: 'prop-004', cliente: 'Kalunga Tech', vendedor: 'Beatriz Sango', valor: 540000, estado: 'Perdida', data: '2026-07-08' },
  { id: 'prop-005', cliente: 'Hotel Baía Azul', vendedor: 'Edson Kiala', valor: 970000, estado: 'Fechada', data: '2026-07-05' },
]

const faturasSeed: Fatura[] = [
  { id: 'fat-001', numero: 'FT 2026/104', cliente: 'Angotêxtil, Lda.', valor: 1240000, estado: 'paid', data: '2026-07-10' },
  { id: 'fat-002', numero: 'FT 2026/106', cliente: 'Construtora Talatona', valor: 2100000, estado: 'pending', data: '2026-07-14' },
  { id: 'fat-003', numero: 'FT 2026/098', cliente: 'Grupo Kianda', valor: 780000, estado: 'overdue', data: '2026-06-28' },
  { id: 'fat-004', numero: 'FT 2026/110', cliente: 'Nzinga Serviços', valor: 495000, estado: 'pending', data: '2026-07-15' },
]

export const vendasMetrics: VendasMetric[] = [
  { icon: 'ChartLineUp', label: 'Vendas do mês', value: '146' },
  { icon: 'Money', label: 'Receita gerada', value: '18.4M Kz' },
  { icon: 'Clock', label: 'Propostas pendentes', value: '2' },
  { icon: 'Target', label: 'Taxa de conversão', value: '38%' },
]

/** Serviço do módulo Vendas. */
export const vendasService = {
  produtos: createCrudService<Produto, ProdutoInput>(produtosSeed, (input, id) => ({ id, ...input })),
  propostas: createCrudService<Proposta, PropostaInput>(propostasSeed, (input, id) => ({ id, ...input })),
  faturas: createCrudService<Fatura, FaturaInput>(faturasSeed, (input, id) => ({ id, ...input })),
}
