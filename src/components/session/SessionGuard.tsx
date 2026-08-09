import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useDraftContext } from '../../context/DraftContext'
import { useIdleTimer } from '../../hooks/useIdleTimer'
import { configuracoesService } from '../../modules/configuracoes/configuracoesService'
import { IDLE_LOGOUT_FLAG } from '../../modules/auth/idleLogout'

function parseMinutos(expiracaoSessao: string): number {
  const match = expiracaoSessao.match(/\d+/)
  return match ? Number(match[0]) : 5
}

/**
 * Monitoriza a inatividade do utilizador com sessão iniciada e, decorrido o
 * tempo definido em Configurações → Segurança, guarda os rascunhos por
 * submeter dos formulários abertos (DraftContext) e termina a sessão.
 *
 * O redirecionamento para /login é deixado ao PrivateRoute (reage sozinho à
 * mudança de autenticação); aqui apenas se assinala em sessionStorage que o
 * motivo foi inatividade, para a LoginPage poder mostrar o aviso — usar
 * `navigate()` diretamente competiria com o redirecionamento do PrivateRoute
 * e podia perder a corrida, apagando o motivo.
 */
export default function SessionGuard() {
  const { user, logout } = useAuth()
  const { flushDrafts } = useDraftContext()
  const [config, setConfig] = useState({ ativa: true, minutos: 5 })

  useEffect(() => {
    configuracoesService.getSeguranca().then((seguranca) => {
      setConfig({ ativa: seguranca.expiracaoSessaoAtiva, minutos: parseMinutos(seguranca.expiracaoSessao) })
    })
  }, [user?.id])

  useIdleTimer({
    timeoutMs: config.minutos * 60 * 1000,
    enabled: Boolean(user) && config.ativa,
    onIdle: () => {
      if (!user) return
      flushDrafts(user.id)
      window.sessionStorage.setItem(IDLE_LOGOUT_FLAG, '1')
      logout()
    },
  })

  return null
}
