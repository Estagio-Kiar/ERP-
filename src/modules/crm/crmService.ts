import { createCrudService } from '../../lib/createCrudService'

export type ClienteStatus = 'active' | 'pending' | 'inactive'
export type Sentiment = 'positive' | 'neutral' | 'negative'
export type LeadStage = 'Novo' | 'Em análise' | 'Qualificado'
export type InteracaoType = 'Chamada' | 'E-mail' | 'Reunião'

export interface Cliente {
  id: string
  name: string
  nif: string
  segment: string
  owner: string
  status: ClienteStatus
  sentiment: Sentiment
}
export type ClienteInput = Omit<Cliente, 'id'>

export interface Lead {
  id: string
  name: string
  source: string
  score: number
  stage: LeadStage
  owner: string
}
export type LeadInput = Omit<Lead, 'id'>

export interface Interacao {
  id: string
  client: string
  type: InteracaoType
  summary: string
  sentiment: Sentiment
  date: string
}
export type InteracaoInput = Omit<Interacao, 'id'>

const clientesSeed: Cliente[] = [
  { id: 'cli-001', name: 'Angotêxtil, Lda.', nif: '5417896231', segment: 'Indústria', status: 'active', sentiment: 'positive', owner: 'Beatriz Sango' },
  { id: 'cli-002', name: 'Grupo Kianda', nif: '5411002378', segment: 'Retalho', status: 'pending', sentiment: 'neutral', owner: 'Edson Kiala' },
  { id: 'cli-003', name: 'Nzinga Serviços', nif: '5409981245', segment: 'Serviços', status: 'active', sentiment: 'positive', owner: 'Beatriz Sango' },
  { id: 'cli-004', name: 'Muxima Logística', nif: '5433221190', segment: 'Logística', status: 'active', sentiment: 'neutral', owner: 'Edson Kiala' },
  { id: 'cli-005', name: 'Kalunga Tech', nif: '5422341987', segment: 'Tecnologia', status: 'pending', sentiment: 'negative', owner: 'Beatriz Sango' },
  { id: 'cli-006', name: 'Farmácia Kimbo', nif: '5401238877', segment: 'Saúde', status: 'inactive', sentiment: 'neutral', owner: 'Edson Kiala' },
  { id: 'cli-007', name: 'Construtora Talatona', nif: '5419887744', segment: 'Construção', status: 'active', sentiment: 'positive', owner: 'Beatriz Sango' },
]

const leadsSeed: Lead[] = [
  { id: 'lead-001', name: 'Refinaria Cabinda SA', source: 'Website', score: 82, stage: 'Qualificado', owner: 'Edson Kiala' },
  { id: 'lead-002', name: 'Águas do Kwanza', source: 'Indicação', score: 64, stage: 'Em análise', owner: 'Beatriz Sango' },
  { id: 'lead-003', name: 'Padaria Bela Vista', source: 'Feira Comercial', score: 41, stage: 'Novo', owner: 'Edson Kiala' },
  { id: 'lead-004', name: 'Hotel Baía Azul', source: 'LinkedIn', score: 77, stage: 'Qualificado', owner: 'Beatriz Sango' },
  { id: 'lead-005', name: 'Transportes Cassoma', source: 'Website', score: 55, stage: 'Em análise', owner: 'Edson Kiala' },
]

const interacoesSeed: Interacao[] = [
  { id: 'int-001', client: 'Angotêxtil, Lda.', type: 'Chamada', summary: 'Confirmação de renovação de contrato anual.', sentiment: 'positive', date: '2026-07-14' },
  { id: 'int-002', client: 'Grupo Kianda', type: 'E-mail', summary: 'Pedido de esclarecimento sobre fatura em atraso.', sentiment: 'neutral', date: '2026-07-13' },
  { id: 'int-003', client: 'Kalunga Tech', type: 'Reunião', summary: 'Reclamação sobre tempo de resposta do suporte técnico.', sentiment: 'negative', date: '2026-07-12' },
  { id: 'int-004', client: 'Nzinga Serviços', type: 'Chamada', summary: 'Follow-up de proposta comercial enviada.', sentiment: 'positive', date: '2026-07-11' },
  { id: 'int-005', client: 'Muxima Logística', type: 'E-mail', summary: 'Envio de relatório mensal de desempenho.', sentiment: 'neutral', date: '2026-07-10' },
]

/**
 * Serviço do módulo CRM — centraliza o acesso aos dados de Clientes,
 * Leads e Interações. Os componentes de UI nunca acedem aos dados
 * estáticos diretamente, apenas através deste serviço.
 */
export const crmService = {
  clientes: createCrudService<Cliente, ClienteInput>(clientesSeed, (input, id) => ({ id, ...input })),
  leads: createCrudService<Lead, LeadInput>(leadsSeed, (input, id) => ({ id, ...input })),
  interacoes: createCrudService<Interacao, InteracaoInput>(interacoesSeed, (input, id) => ({ id, ...input })),
}
