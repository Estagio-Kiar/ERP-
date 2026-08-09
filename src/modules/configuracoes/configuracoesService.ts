import { createCrudService } from '../../lib/createCrudService'
import { getEmpresaActiva, getDadosEmpresa, type EmpresaConfig } from '../../data/dataLoader'
import { MODULE_ID_TO_PERMISSAO_CODE } from '../../lib/permissions'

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
  expiracaoSessaoAtiva: boolean
  politicaPassword: string
}

export const MODULOS_PERMISSAO = getEmpresaActiva()
  ? Object.values(getEmpresaActiva().configuracao_modulos.modulos).map(m => m.nome)
  : ['CRM', 'RH', 'Financeiro', 'Vendas', 'BI', 'Configurações']

interface UtilizadorJson {
  id: string
  entidade_id: string
  empresa_id: string
  perfil_id: string
  email: string
  password_hash: string
  ativo: boolean
  data_criacao: string
}

interface EntidadeJson {
  id: string
  nome: string
  email: string
}

interface PerfilJson {
  id: string
  nome: string
}

function mapUtilizador(u: UtilizadorJson, entidades: EntidadeJson[], perfis: PerfilJson[], empresaConfig: EmpresaConfig): Utilizador {
  const entidade = entidades.find(e => e.id === u.entidade_id)
  const perfil = perfis.find(p => p.id === u.perfil_id)
  const modulosAtivos = Object.entries(empresaConfig.configuracao_modulos.modulos)
    .filter(([, v]) => v.ativo)
    .map(([k]) => empresaConfig.configuracao_modulos.modulos[k].nome)
  return {
    id: u.id,
    nome: entidade?.nome ?? 'Desconhecido',
    email: u.email,
    perfil: perfil?.nome ?? 'Sem perfil',
    modulos: modulosAtivos,
    estado: u.ativo ? 'active' : 'inactive',
  }
}

function loadUtilizadores(): Utilizador[] {
  const empresa = getEmpresaActiva()
  const raw = getDadosEmpresa<UtilizadorJson>('core', 'utilizador')
  const entidades = getDadosEmpresa<EntidadeJson>('crm', 'entidade')
  const perfis = getDadosEmpresa<PerfilJson>('core', 'perfil')
  return raw.map(u => mapUtilizador(u, entidades, perfis, empresa))
}

function loadPermissoes(): PerfilPermissao[] {
  const empresa = getEmpresaActiva()
  const perfis = getDadosEmpresa<PerfilJson>('core', 'perfil')
  const permissoes = getDadosEmpresa<{ id: string; nome: string; modulo: string; acao: string }>('core', 'permissao')
  const perfilPermissao = getDadosEmpresa<{ perfil_id: string; permissao_id: string }>('core', 'perfil_permissao')

  return perfis.map(perfil => {
    const permIds = perfilPermissao
      .filter(pp => pp.perfil_id === perfil.id)
      .map(pp => pp.permissao_id)
    const permissoesDoPerfil = permissoes.filter(p => permIds.includes(p.id))

    const modulos = empresa.configuracao_modulos.modulos
    const acesso: Record<string, boolean> = {}
    Object.keys(modulos).forEach(key => {
      const nomeModulo = modulos[key].nome
      const codigoPermissao = MODULE_ID_TO_PERMISSAO_CODE[key]
      acesso[nomeModulo] = codigoPermissao ? permissoesDoPerfil.some(p => p.modulo === codigoPermissao) : false
    })

    return { perfil: perfil.nome, acesso }
  })
}

function loadEmpresa(): Empresa {
  const empresa = getEmpresaActiva()
  return {
    nome: empresa.sistema.empresa.nome,
    nif: empresa.sistema.empresa.nif,
    setor: empresa.sistema.empresa.setor,
    morada: empresa.sistema.empresa.morada,
    telefone: empresa.sistema.empresa.telefone,
    email: empresa.sistema.empresa.email,
    site: empresa.sistema.empresa.site,
  }
}

function loadSeguranca(): Seguranca {
  const empresa = getEmpresaActiva()
  return { ...empresa.sistema.seguranca }
}

let empresaState = loadEmpresa()
let segurancaState = loadSeguranca()

function delay<T>(data: T, ms = 280): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms))
}

const utilizadoresCrud = createCrudService<Utilizador, UtilizadorInput>(
  loadUtilizadores(),
  (input, id) => ({ id, ...input })
)

/** Serviço do módulo de Configurações / Administração do Sistema. */
export const configuracoesService = {
  utilizadores: utilizadoresCrud,

  getPermissoes: () => delay({ perfis: loadPermissoes(), modulos: Object.values(getEmpresaActiva().configuracao_modulos.modulos).map(m => m.nome) }),

  getEmpresa: () => delay(empresaState),
  updateEmpresa: (input: Empresa) => {
    empresaState = { ...input }
    return delay(empresaState)
  },

  getSeguranca: () => delay(segurancaState),
  updateSeguranca: (input: Seguranca) => {
    segurancaState = { ...input }
    return delay(segurancaState)
  },

  reload() {
    empresaState = loadEmpresa()
    segurancaState = loadSeguranca()
    this.utilizadores.reload(loadUtilizadores())
  },
}
