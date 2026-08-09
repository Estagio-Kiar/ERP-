import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from '@phosphor-icons/react'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import PageContainer from './PageContainer'
import SessionGuard from '../session/SessionGuard'

/**
 * Layout principal da aplicação autenticada.
 * Desktop (lg+): sidebar fixa + conteúdo.
 * Tablet/Mobile: sidebar em drawer deslizante + barra inferior de atalhos.
 */
export default function AppLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <div className="min-h-dvh bg-ice lg:grid lg:grid-cols-[17rem_1fr]">
      <SessionGuard />
      <aside className="hidden lg:block">
        <div className="sticky top-0 h-dvh">
          <Sidebar />
        </div>
      </aside>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-30 bg-navy/40 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="fixed inset-y-0 left-0 z-40 w-72 max-w-[80vw] lg:hidden"
            >
              <div className="relative h-full">
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="absolute right-3 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-white/70 hover:bg-white/10"
                  aria-label="Fechar menu"
                >
                  <X size={18} />
                </button>
                <Sidebar onNavigate={() => setDrawerOpen(false)} />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="flex min-h-dvh flex-col">
        <Topbar onOpenMenu={() => setDrawerOpen(true)} />
        <PageContainer>
          <Outlet />
        </PageContainer>
      </div>
    </div>
  )
}
