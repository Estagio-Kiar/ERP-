import { createCrudService } from '../../lib/createCrudService'

export type UtilizadorEstado = 'active' | 'pending' | 'inactive'

export interface Utilizador {
  id: string
  nome: string
  email: string
  perfil: string
  modulos: string[]
  estado: UtilizadorEstado
}
export type UtilizadorInput = Omit<Utilizador, 'id'>

export interface PerfilPermissao {
  perfil: string
  acesso: Record<string, boolean>
}

export interface Empresa {
  nome: string
  nif: string
  setor: string
  morada: string
  telefone: string
  email: string
  site: string
}

export interface Seguranca {
  duploFator: boolean
  expiracaoSessao: string
  politicaPassword: string
}

const utilizadoresSeed: Utilizador[] = [
  { id: 'usr-001', nome: 'Goven Leya', email: 'goven.leya@kiar.ao', perfil: 'Administrador', modulos: ['CRM', 'RH', 'Financeiro', 'Vendas', 'BI', 'Configurações'], estado: 'active' },
  { id: 'usr-002', nome: 'Beatriz Sango', email: 'beatriz.sango@kiar.ao', perfil: 'Gestor de CRM / Vendas', modulos: ['CRM', 'Vendas'], estado: 'active' },
  { id: 'usr-003', nome: 'Iuri Manuel', email: 'iuri.manuel@kiar.ao', perfil: 'Gestor Financeiro', modulos: ['Financeiro', 'BI'], estado: 'active' },
  { id: 'usr-004', nome: 'Cátia Neto', email: 'catia.neto@kiar.ao', perfil: 'Colaborador', modulos: ['RH'], estado: 'pending' },
  { id: 'usr-005', nome: 'Ricardo Paulo', email: 'ricardo.paulo@kiar.ao', perfil: 'Colaborador', modulos: ['Vendas'], estado: 'inactive' },
]

export const MODULOS_PERMISSAO = ['CRM', 'RH', 'Financeiro', 'Vendas', 'BI', 'Configurações']

const perfisPermissaoSeed: PerfilPermissao[] = [
  { perfil: 'Administrador', acesso: { CRM: true, RH: true, Financeiro: true, Vendas: true, BI: true, Configurações: true } },
  { perfil: 'Gestor', acesso: { CRM: true, RH: true, Financeiro: true, Vendas: true, BI: true, Configurações: false } },
  { perfil: 'Gestor Financeiro', acesso: { CRM: false, RH: false, Financeiro: true, Vendas: false, BI: true, Configurações: false } },
  { perfil: 'Gestor de CRM / Vendas', acesso: { CRM: true, RH: false, Financeiro: false, Vendas: true, BI: true, Configurações: false } },
  { perfil: 'Colaborador', acesso: { CRM: false, RH: true, Financeiro: false, Vendas: false, BI: false, Configurações: false } },
]

let empresa: Empresa = {
  nome: 'KIAR, Lda.',
  nif: '5401987632',
  setor: 'Tecnologia e Serviços',
  morada: 'Rua Rainha Ginga, Luanda, Angola',
  telefone: '+244 937 306 305',
  email: 'comercial@kiar.ao',
  site: 'www.kiar.ao',
}

let seguranca: Seguranca = {
  duploFator: true,
  expiracaoSessao: '30 minutos',
  politicaPassword: 'Mínimo 8 caracteres, maiúsculas, números e símbolos',
}

function delay<T>(data: T, ms = 280): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms))
}

/** Serviço do módulo de Configurações / Administração do Sistema. */
export const configuracoesService = {
  utilizadores: createCrudService<Utilizador, UtilizadorInput>(utilizadoresSeed, (input, id) => ({ id, ...input })),

  getPermissoes: () => delay({ perfis: [...perfisPermissaoSeed], modulos: MODULOS_PERMISSAO }),

  getEmpresa: () => delay(empresa),
  updateEmpresa: (input: Empresa) => {
    empresa = { ...input }
    return delay(empresa)
  },

  getSeguranca: () => delay(seguranca),
  updateSeguranca: (input: Seguranca) => {
    seguranca = { ...input }
    return delay(seguranca)
  },
}
