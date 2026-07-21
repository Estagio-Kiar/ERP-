import { getDadosEmpresa, getEmpresaActiva } from '../../data/dataLoader'
import { getModulosDoPerfil } from '../../lib/permissions'
import type { AuthSession } from '../auth/authService'

export interface MeuPerfil {
  id: string
  nome: string
  email: string
  telefone: string
  nif: string
  endereco: string
  perfil: string
  perfilDescricao: string
  empresa: string
  modulos: string[]
  estado: 'active' | 'inactive'
  dataCriacao: string
}

export type MeuPerfilInput = Pick<MeuPerfil, 'nome' | 'telefone' | 'endereco'>

interface UtilizadorJson {
  id: string
  entidade_id: string
  perfil_id: string
  email: string
  ativo: boolean
  data_criacao: string
}

interface EntidadeJson {
  id: string
  nome: string
  email: string
  telefone: string
  nif: string
  endereco: string
}

interface PerfilJson {
  id: string
  nome: string
  descricao: string
}

function delay<T>(data: T, ms = 250): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms))
}

function findRegistos(session: AuthSession) {
  const utilizadores = getDadosEmpresa<UtilizadorJson>('core', 'utilizador')
  const entidades = getDadosEmpresa<EntidadeJson>('crm', 'entidade')
  const perfis = getDadosEmpresa<PerfilJson>('core', 'perfil')

  const utilizador = utilizadores.find((u) => u.id === session.id)
  const entidade = utilizador ? entidades.find((e) => e.id === utilizador.entidade_id) : undefined
  const perfil = utilizador
    ? perfis.find((p) => p.id === utilizador.perfil_id)
    : perfis.find((p) => p.nome === session.role)

  return { utilizador, entidade, perfil }
}

function toMeuPerfil(session: AuthSession, { utilizador, entidade, perfil }: ReturnType<typeof findRegistos>): MeuPerfil {
  const empresa = getEmpresaActiva()
  return {
    id: session.id,
    nome: entidade?.nome ?? session.name,
    email: utilizador?.email ?? session.email,
    telefone: entidade?.telefone ?? '',
    nif: entidade?.nif ?? '',
    endereco: entidade?.endereco ?? '',
    perfil: perfil?.nome ?? session.role,
    perfilDescricao: perfil?.descricao ?? '',
    empresa: empresa.sistema.empresa.nome,
    modulos: perfil ? getModulosDoPerfil(perfil.id) : session.modulos,
    estado: (utilizador?.ativo ?? true) ? 'active' : 'inactive',
    dataCriacao: utilizador?.data_criacao ?? '',
  }
}

let sessaoAtual: AuthSession | null = null

/**
 * Serviço do módulo "Meu Perfil": junta os dados pessoais (entidade),
 * o perfil de acesso e os módulos atribuídos do utilizador com sessão
 * iniciada, prontos a apresentar sem cálculos adicionais no frontend.
 */
export const perfilService = {
  getMeuPerfil: (session: AuthSession): Promise<MeuPerfil> => {
    sessaoAtual = session
    return delay(toMeuPerfil(session, findRegistos(session)))
  },
  updateMeuPerfil: (input: MeuPerfilInput): Promise<MeuPerfil> => {
    if (!sessaoAtual) throw new Error('Perfil ainda não foi carregado.')
    const registos = findRegistos(sessaoAtual)
    // Actualiza a entidade directamente nos dados em memória, tal como os
    // restantes serviços mock, para que uma nova leitura reflicta a edição.
    if (registos.entidade) {
      registos.entidade.nome = input.nome
      registos.entidade.telefone = input.telefone
      registos.entidade.endereco = input.endereco
    }
    return delay(toMeuPerfil(sessaoAtual, registos))
  },
}
