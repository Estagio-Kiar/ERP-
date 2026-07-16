import { AuthProvider } from './context/AuthContext'
import AppRoutes from './routes/AppRoutes'

/** Componente raiz da aplicação: monta os providers globais e as rotas. */
export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}
