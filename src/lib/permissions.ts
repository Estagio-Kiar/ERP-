import { getDadosEmpresa } from '../data/dataLoader'
import { ROLES } from '../constants/navigation'

/**
 * Liga o id do módulo (usado em NAV_MODULES / dataLoader) ao código usado
 * na tabela `permissao` (campo `modulo`). Os dois nem sempre coincidem com
 * o nome apresentado em configuracao_modulos (ex: 'rh' -> 'RH', não
 * 'Recursos Humanos').
 */
export const MODULE_ID_TO_PERMISSAO_CODE: Record<string, string> = {
  crm: 'CRM',
  rh: 'RH',
  financeiro: 'Financeiro',
  vendas: 'Vendas',
  bi: 'BI',
}

interface PermissaoJson {
  id: string
  modulo: string
}

interface PerfilPermissaoJson {
  perfil_id: string
  permissao_id: string
}

/**
 * Módulos (ids como em NAV_MODULES) a que um perfil tem acesso, com base
 * nas permissões atribuídas em perfil_permissao. 'core' não é avaliado
 * aqui porque é sempre obrigatório/activo.
 */
export function getModulosDoPerfil(perfilId: string): string[] {
  const permissoes = getDadosEmpresa<PermissaoJson>('core', 'permissao')
  const perfilPermissao = getDadosEmpresa<PerfilPermissaoJson>('core', 'perfil_permissao')

  const permissoesIdsDoPerfil = new Set(
    perfilPermissao.filter((pp) => pp.perfil_id === perfilId).map((pp) => pp.permissao_id),
  )
  const codigosModuloPermitidos = new Set(
    permissoes.filter((p) => permissoesIdsDoPerfil.has(p.id)).map((p) => p.modulo),
  )

  return Object.entries(MODULE_ID_TO_PERMISSAO_CODE)
    .filter(([, codigo]) => codigosModuloPermitidos.has(codigo))
    .map(([moduloId]) => moduloId)
}

export function isAdministrador(role: string): boolean {
  return role === ROLES.ADMINISTRADOR
}
