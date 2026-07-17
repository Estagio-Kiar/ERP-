import { createCrudService } from '../../lib/createCrudService'
import { getDadosEmpresa } from '../../data/dataLoader'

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

interface ProdutoJson {
  id: string
  empresa_id: string
  nome: string
  descricao: string
  preco_venda: number
  unidade_medida: string
  status: string
}

interface PropostaJson {
  id: string
  cliente_id: string
  data: string
  valor_total: number
  status: string
}

interface ClienteJson {
  id: string
  entidade_id: string
}

interface EntidadeJson {
  id: string
  nome: string
}

interface FaturaJson {
  id: string
  pedido_venda_id: string
  numero: string
  data_emissao: string
  valor_total: number
  status: string
}

interface PedidoVendaJson {
  id: string
  proposta_id: string | null
}

function mapProduto(p: ProdutoJson): Produto {
  return {
    id: p.id,
    codigo: p.id.toUpperCase(),
    nome: p.nome,
    categoria: p.unidade_medida === 'un' ? 'Serviço' : 'Produto',
    preco: p.preco_venda,
  }
}

function mapProposta(p: PropostaJson, clientes: ClienteJson[], entidades: EntidadeJson[]): Proposta {
  const cliente = clientes.find(c => c.id === p.cliente_id)
  const entidade = entidades.find(e => e.id === cliente?.entidade_id)
  const estadoMap: Record<string, PropostaEstado> = { aceite: 'Fechada', enviada: 'Em análise', rascunho: 'Em análise', rejeitada: 'Perdida' }
  return {
    id: p.id,
    cliente: entidade?.nome ?? 'Desconhecido',
    vendedor: '',
    valor: p.valor_total,
    estado: estadoMap[p.status] ?? 'Em análise',
    data: p.data,
  }
}

function mapFatura(f: FaturaJson, pedidos: PedidoVendaJson[], propostas: PropostaJson[], clientes: ClienteJson[], entidades: EntidadeJson[]): Fatura {
  const pedido = pedidos.find(p => p.id === f.pedido_venda_id)
  const proposta = propostas.find(p => p.id === pedido?.proposta_id)
  const cliente = clientes.find(c => c.id === proposta?.cliente_id)
  const entidade = entidades.find(e => e.id === cliente?.entidade_id)
  const statusMap: Record<string, FaturaStatus> = { paga: 'paid', pendente: 'pending', atrasada: 'overdue' }
  return {
    id: f.id,
    numero: f.numero,
    cliente: entidade?.nome ?? 'Desconhecido',
    valor: f.valor_total,
    estado: statusMap[f.status] ?? 'pending',
    data: f.data_emissao,
  }
}

function loadProdutos(): Produto[] {
  return getDadosEmpresa<ProdutoJson>('vendas', 'produto').map(mapProduto)
}

function loadPropostas(): Proposta[] {
  const propostas = getDadosEmpresa<PropostaJson>('vendas', 'proposta')
  const clientes = getDadosEmpresa<ClienteJson>('crm', 'cliente')
  const entidades = getDadosEmpresa<EntidadeJson>('crm', 'entidade')
  return propostas.map(p => mapProposta(p, clientes, entidades))
}

function loadFaturas(): Fatura[] {
  const faturas = getDadosEmpresa<FaturaJson>('vendas', 'fatura')
  const pedidos = getDadosEmpresa<PedidoVendaJson>('vendas', 'pedido_venda')
  const propostas = getDadosEmpresa<PropostaJson>('vendas', 'proposta')
  const clientes = getDadosEmpresa<ClienteJson>('crm', 'cliente')
  const entidades = getDadosEmpresa<EntidadeJson>('crm', 'entidade')
  return faturas.map(f => mapFatura(f, pedidos, propostas, clientes, entidades))
}

export const vendasMetrics: VendasMetric[] = [
  { icon: 'ChartLineUp', label: 'Vendas do mês', value: '146' },
  { icon: 'Money', label: 'Receita gerada', value: '18.4M Kz' },
  { icon: 'Clock', label: 'Propostas pendentes', value: '2' },
  { icon: 'Target', label: 'Taxa de conversão', value: '38%' },
]

/** Serviço do módulo Vendas. */
export const vendasService = {
  produtos: createCrudService<Produto, ProdutoInput>(loadProdutos(), (input, id) => ({ id, ...input })),
  propostas: createCrudService<Proposta, PropostaInput>(loadPropostas(), (input, id) => ({ id, ...input })),
  faturas: createCrudService<Fatura, FaturaInput>(loadFaturas(), (input, id) => ({ id, ...input })),

  reload() {
    this.produtos.reload(loadProdutos())
    this.propostas.reload(loadPropostas())
    this.faturas.reload(loadFaturas())
  },
}
