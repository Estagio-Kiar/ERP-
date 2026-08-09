import { AuthProvider } from './context/AuthContext'
import { DraftProvider } from './context/DraftContext'
import { NotificationProvider } from './context/NotificationContext'
import AppRoutes from './routes/AppRoutes'

/** Componente raiz da aplicação: monta os providers globais e as rotas. */
export default function App() {
  return (
    <AuthProvider>
      <DraftProvider>
        <NotificationProvider>
          <AppRoutes />
        </NotificationProvider>
      </DraftProvider>
    </AuthProvider>
  )
}
