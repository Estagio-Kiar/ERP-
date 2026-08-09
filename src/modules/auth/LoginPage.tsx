import { useState, type FormEvent } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Envelope, Lock, Eye, EyeSlash, Lightning, ShieldCheck, Buildings, ClockCountdown } from '@phosphor-icons/react'
import { useAuth } from '../../context/AuthContext'
import { getEmpresasDisponiveis } from '../auth/authService'
import { IDLE_LOGOUT_FLAG } from '../auth/idleLogout'

interface LocationState {
  from?: { pathname: string }
}

function consumeIdleLogoutFlag(): boolean {
  const flagged = window.sessionStorage.getItem(IDLE_LOGOUT_FLAG) === '1'
  if (flagged) window.sessionStorage.removeItem(IDLE_LOGOUT_FLAG)
  return flagged
}

/**
 * Ecrã de entrada do sistema — Autenticação e Autorização.
 * Login seguro por email/palavra-passe, selector de empresa,
 * opção "Manter sessão" e indicação de preparação para 2FA.
 */
export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const empresas = getEmpresasDisponiveis()
  const locationState = location.state as LocationState | undefined
  const [sessionExpired] = useState(consumeIdleLogoutFlag)

  const [email, setEmail] = useState('goven.leya@kiar.ao')
  const [password, setPassword] = useState('')
  const [empresa, setEmpresa] = useState(empresas[0] ?? '')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email || !password || !empresa) {
      setError('Preencha o email, palavra-passe e selecione a empresa.')
      return
    }
    setError('')
    setLoading(true)
    await login({ email, password, empresa }, remember)
    setLoading(false)
    navigate(locationState?.from?.pathname ?? '/', { replace: true })
  }

  return (
    <div className="flex min-h-dvh flex-col bg-navy lg:flex-row">
      <div className="relative hidden overflow-hidden bg-navy px-10 py-12 lg:flex lg:w-1/2 lg:flex-col lg:justify-between xl:px-16">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-royal/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-blue/10 blur-3xl" />

        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="relative flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal text-white">
            <Lightning size={22} weight="fill" />
          </span>
          <span className="text-lg font-semibold text-white">KIAR ERP</span>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="relative max-w-md">
          <h1 className="text-3xl font-semibold leading-tight text-white xl:text-4xl">
            O seu sistema de gestão empresarial, num único lugar.
          </h1>
          <p className="mt-4 text-sm text-white/60">
            CRM, Recursos Humanos, Financeiro, Vendas e Business Intelligence integrados
            numa plataforma modular, adaptável ao crescimento da sua empresa.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.2 }} className="relative text-xs text-white/40">
          KIAR ERP · www.kiar.ao
        </motion.div>
      </div>

      <div className="flex flex-1 items-center justify-center bg-ice px-5 py-10 sm:px-8 lg:w-1/2 lg:rounded-l-[2.5rem]">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-royal text-white">
              <Lightning size={20} weight="fill" />
            </span>
            <span className="text-base font-semibold text-navy">KIAR ERP</span>
          </div>

          <h2 className="text-2xl font-semibold text-navy">Entrar na sua conta</h2>
          <p className="mt-1.5 text-sm text-slate-blue">Introduza as suas credenciais para aceder ao sistema.</p>

          {sessionExpired && (
            <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 px-3.5 py-3 text-xs text-amber-800">
              <ClockCountdown size={18} className="mt-0.5 shrink-0 text-amber-600" />
              <span>
                A sua sessão anterior terminou por inatividade. Os dados que não tinha guardado foram preservados e
                estão disponíveis como notificações após iniciar sessão novamente.
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label htmlFor="empresa" className="mb-1.5 block text-sm font-medium text-navy">
                Empresa
              </label>
              <div className="relative">
                <Buildings size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-blue" />
                <select
                  id="empresa"
                  value={empresa}
                  onChange={(event) => setEmpresa(event.target.value)}
                  className="w-full appearance-none rounded-xl border border-navy/10 bg-white py-2.5 pl-10 pr-3 text-sm text-navy focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20"
                >
                  {empresas.map((nome) => (
                    <option key={nome} value={nome}>{nome}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy">
                Email
              </label>
              <div className="relative">
                <Envelope size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-blue" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="nome@empresa.ao"
                  className="w-full rounded-xl border border-navy/10 bg-white py-2.5 pl-10 pr-3 text-sm text-navy placeholder:text-slate-blue/60 focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-navy">
                Palavra-passe
              </label>
              <div className="relative">
                <Lock size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-blue" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-navy/10 bg-white py-2.5 pl-10 pr-10 text-sm text-navy placeholder:text-slate-blue/60 focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-blue hover:text-navy"
                  aria-label={showPassword ? 'Ocultar palavra-passe' : 'Mostrar palavra-passe'}
                >
                  {showPassword ? <EyeSlash size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-navy">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(event) => setRemember(event.target.checked)}
                  className="h-4 w-4 rounded border-navy/20 text-royal focus:ring-royal/30"
                />
                Manter sessão
              </label>
              <button type="button" className="font-medium text-royal hover:text-royal-dark">
                Esqueceu a palavra-passe?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-royal py-3 text-sm font-semibold text-white transition-colors hover:bg-royal-dark disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? 'A autenticar...' : 'Entrar'}
            </button>
          </form>

          <div className="mt-6 flex items-center gap-2 rounded-xl bg-royal/5 px-3.5 py-3 text-xs text-slate-blue">
            <ShieldCheck size={18} className="shrink-0 text-royal" />
            Este sistema está preparado para autenticação de dois fatores (2FA).
          </div>

          <p className="mt-8 text-center text-xs text-slate-blue">
            Dados apresentados nesta versão são estáticos, para demonstração da interface.
          </p>
        </motion.div>
      </div>
    </div>
  )
}
