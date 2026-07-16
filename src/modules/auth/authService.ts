import { ROLES, type Role } from '../../constants/navigation'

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
}

const DEMO_USER: AuthSession = {
  id: 'usr-001',
  name: 'Goven Leya',
  email: 'goven.leya@kiar.ao',
  role: ROLES.ADMINISTRADOR,
  company: 'KIAR, Lda.',
}

function delay<T>(data: T, ms = 550): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms))
}

/**
 * Serviço de autenticação do módulo Auth.
 * Nesta fase simula um login válido para qualquer credencial preenchida,
 * mantendo a mesma assinatura assíncrona que a futura API JWT + 2FA terá.
 */
export const authService = {
  login: (credentials: AuthCredentials): Promise<AuthSession> => {
    return delay({ ...DEMO_USER, email: credentials.email || DEMO_USER.email })
  },
}
