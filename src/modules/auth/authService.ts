import { ROLES } from '../../constants/navigation'
import { getEmpresas, setEmpresaActivaByNome, getEmpresaActiva, getDadosEmpresa } from '../../data/dataLoader'
import { reloadAllServices } from '../../data/reloadServices'
import { getModulosDoPerfil } from '../../lib/permissions'

export interface AuthSession {
  id: string
  name: string
  email: string
  /** Nome do perfil do utilizador (ex: Administrador, Gestor Financeiro, Diretor...). */
  role: string
  /** Ids dos módulos de negócio (crm, rh, financeiro, vendas, bi) a que este utilizador tem acesso. */
  modulos: string[]
  company: string
}

export interface AuthCredentials {
  email: string
  password: string
  empresa: string
}

interface UtilizadorJson {
  id: string
  entidade_id: string
  perfil_id: string
  email: string
  ativo: boolean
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

const TODOS_OS_MODULOS = ['crm', 'rh', 'financeiro', 'vendas', 'bi']

function delay<T>(data: T, ms = 550): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms))
}

export function getEmpresasDisponiveis(): string[] {
  return getEmpresas().map(e => e.sistema.empresa.nome)
}

function nomeFromEmail(email: string): string {
  return email.split('@')[0].replace('.', ' ').replace(/\b\w/g, c => c.toUpperCase())
}

/**
 * Serviço de autenticação do módulo Auth.
 * Resolve o utilizador pelo email dentro da empresa seleccionada e deriva
 * os módulos a que tem acesso a partir do seu perfil e das permissões
 * atribuídas (core.perfil_permissao). Se o email não corresponder a nenhum
 * utilizador conhecido (dados de demonstração), assume acesso total.
 */
export const authService = {
  login: (credentials: AuthCredentials): Promise<AuthSession> => {
    setEmpresaActivaByNome(credentials.empresa)
    reloadAllServices()
    const empresa = getEmpresaActiva()

    const utilizadores = getDadosEmpresa<UtilizadorJson>('core', 'utilizador')
    const entidades = getDadosEmpresa<EntidadeJson>('crm', 'entidade')
    const perfis = getDadosEmpresa<PerfilJson>('core', 'perfil')

    const utilizador = utilizadores.find(u => u.email.toLowerCase() === credentials.email.toLowerCase())
    const perfil = utilizador ? perfis.find(p => p.id === utilizador.perfil_id) : undefined
    const entidade = utilizador ? entidades.find(e => e.id === utilizador.entidade_id) : undefined

    return delay({
      id: utilizador?.id ?? `usr-${Date.now()}`,
      name: entidade?.nome ?? nomeFromEmail(credentials.email),
      email: credentials.email,
      role: perfil?.nome ?? ROLES.ADMINISTRADOR,
      modulos: perfil ? getModulosDoPerfil(perfil.id) : TODOS_OS_MODULOS,
      company: empresa.sistema.empresa.nome,
    })
  },
}
