import { ROLES, type Role } from '../../constants/navigation'
import { getEmpresas, setEmpresaActivaByNome, getEmpresaActiva } from '../../data/dataLoader'
import { reloadAllServices } from '../../data/reloadServices'

export interface AuthSession {
  id: string
  name: string
  email: string
  role: Role
  company: string
}

export interface AuthCredentials {
  email: string
  password: string
  empresa: string
}

function delay<T>(data: T, ms = 550): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms))
}

export function getEmpresasDisponiveis(): string[] {
  return getEmpresas().map(e => e.sistema.empresa.nome)
}

/**
 * Serviço de autenticação do módulo Auth.
 * Simula login com empresa seleccionada.
 */
export const authService = {
  login: (credentials: AuthCredentials): Promise<AuthSession> => {
    setEmpresaActivaByNome(credentials.empresa)
    reloadAllServices()
    const empresa = getEmpresaActiva()
    const nome = credentials.email.split('@')[0].replace('.', ' ').replace(/\b\w/g, c => c.toUpperCase())
    return delay({
      id: `usr-${Date.now()}`,
      name: nome,
      email: credentials.email,
      role: ROLES.ADMINISTRADOR,
      company: empresa.sistema.empresa.nome,
    })
  },
}
