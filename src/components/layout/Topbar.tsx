import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { List, Bell, CaretDown, SignOut, User } from '@phosphor-icons/react'
import { useAuth } from '../../context/AuthContext'
import { initials } from '../../utils/formatters'

interface TopbarProps {
  onOpenMenu: () => void
}

export default function Topbar({ onOpenMenu }: TopbarProps) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const goToPerfil = () => {
    setMenuOpen(false)
    navigate('/perfil')
  }

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-navy/5 bg-white/90 px-4 py-3 backdrop-blur sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMenu}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-navy hover:bg-ice lg:hidden"
          aria-label="Abrir menu"
        >
          <List size={22} />
        </button>
        <div>
          <p className="text-sm font-semibold text-navy sm:text-base">{user?.company ?? 'KIAR ERP'}</p>
          <p className="text-xs text-slate-blue">Bem-vindo(a) de volta, {user?.name.split(' ')[0]}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          className="relative flex h-9 w-9 items-center justify-center rounded-lg text-navy hover:bg-ice"
          aria-label="Notificações"
        >
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-royal" />
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-ice"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-royal/10 text-xs font-semibold text-royal">
              {initials(user?.name ?? 'KIAR ERP')}
            </span>
            <span className="hidden text-left text-sm leading-tight sm:block">
              <span className="block font-medium text-navy">{user?.name}</span>
              <span className="block text-xs text-slate-blue">{user?.role}</span>
            </span>
            <CaretDown size={14} className="hidden text-slate-blue sm:block" />
          </button>

          <AnimatePresence>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 z-20 mt-2 w-52 overflow-hidden rounded-xl bg-white p-1.5 shadow-lg ring-1 ring-navy/10"
                >
                  <div className="border-b border-navy/5 px-3 py-2 sm:hidden">
                    <p className="text-sm font-medium text-navy">{user?.name}</p>
                    <p className="text-xs text-slate-blue">{user?.role}</p>
                  </div>
                  <button
                    type="button"
                    onClick={goToPerfil}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-navy hover:bg-ice"
                  >
                    <User size={16} /> O meu perfil
                  </button>
                  <button
                    onClick={logout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                  >
                    <SignOut size={16} /> Terminar sessão
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}
