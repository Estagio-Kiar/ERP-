import { createCrudService } from '../../lib/createCrudService'
import { getDadosEmpresa } from '../../data/dataLoader'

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

interface ClienteJson {
  id: string
  entidade_id: string
  data_registro: string
  status: string
}

interface EntidadeJson {
  id: string
  nome: string
  nif: string
  telefone?: string
  email?: string
  endereco?: string
}

interface LeadJson {
  id: string
  entidade_id: string
  pipeline_id: string
  origem: string
  status: string
}

interface QualificacaoLeadJson {
  id: string
  lead_id: string
  score: number
  status: string
}

interface InteracaoJson {
  id: string
  entidade_id: string
  tipo: string
  descricao: string
  data_hora: string
}

function getEntidade(entidades: EntidadeJson[], id: string): EntidadeJson | undefined {
  return entidades.find(e => e.id === id)
}

function sentimentFromStatus(status: string): Sentiment {
  if (status === 'activo' || status === 'aprovado') return 'positive'
  if (status === 'inactivo' || status === 'rejeitado') return 'negative'
  return 'neutral'
}

function mapCliente(c: ClienteJson, entidades: EntidadeJson[]): Cliente {
  const ent = getEntidade(entidades, c.entidade_id)
  return {
    id: c.id,
    name: ent?.nome ?? 'Desconhecido',
    nif: ent?.nif ?? '',
    segment: ent?.endereco ?? '',
    owner: '',
    status: c.status === 'activo' ? 'active' : c.status === 'pendente' ? 'pending' : 'inactive',
    sentiment: sentimentFromStatus(c.status),
  }
}

function mapLead(l: LeadJson, entidades: EntidadeJson[], qualificacoes: QualificacaoLeadJson[]): Lead {
  const ent = getEntidade(entidades, l.entidade_id)
  const qual = qualificacoes.find(q => q.lead_id === l.id)
  const stageMap: Record<string, LeadStage> = { novo: 'Novo', qualificado: 'Qualificado', convertido: 'Qualificado', perdido: 'Novo' }
  return {
    id: l.id,
    name: ent?.nome ?? 'Desconhecido',
    source: l.origem,
    score: qual?.score ?? 0,
    stage: stageMap[l.status] ?? 'Novo',
    owner: '',
  }
}

function mapInteracao(i: InteracaoJson, entidades: EntidadeJson[]): Interacao {
  const ent = getEntidade(entidades, i.entidade_id)
  const typeMap: Record<string, InteracaoType> = { chamada: 'Chamada', email: 'E-mail', reuniao: 'Reunião' }
  return {
    id: i.id,
    client: ent?.nome ?? 'Desconhecido',
    type: typeMap[i.tipo] ?? 'Chamada',
    summary: i.descricao,
    sentiment: sentimentFromStatus('activo'),
    date: i.data_hora.split('T')[0],
  }
}

function loadClientes(): Cliente[] {
  const clientes = getDadosEmpresa<ClienteJson>('crm', 'cliente')
  const entidades = getDadosEmpresa<EntidadeJson>('crm', 'entidade')
  return clientes.map(c => mapCliente(c, entidades))
}

function loadLeads(): Lead[] {
  const leads = getDadosEmpresa<LeadJson>('crm', 'lead')
  const entidades = getDadosEmpresa<EntidadeJson>('crm', 'entidade')
  const qualificacoes = getDadosEmpresa<QualificacaoLeadJson>('crm', 'qualificacao_lead')
  return leads.map(l => mapLead(l, entidades, qualificacoes))
}

function loadInteracoes(): Interacao[] {
  const interacoes = getDadosEmpresa<InteracaoJson>('crm', 'interacao')
  const entidades = getDadosEmpresa<EntidadeJson>('crm', 'entidade')
  return interacoes.map(i => mapInteracao(i, entidades))
}

export const crmService = {
  clientes: createCrudService<Cliente, ClienteInput>(loadClientes(), (input, id) => ({ id, ...input })),
  leads: createCrudService<Lead, LeadInput>(loadLeads(), (input, id) => ({ id, ...input })),
  interacoes: createCrudService<Interacao, InteracaoInput>(loadInteracoes(), (input, id) => ({ id, ...input })),

  reload() {
    this.clientes.reload(loadClientes())
    this.leads.reload(loadLeads())
    this.interacoes.reload(loadInteracoes())
  },
}
