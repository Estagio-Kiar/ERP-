import { Routes, Route, Navigate } from 'react-router-dom'
import PrivateRoute from './PrivateRoute'
import AppLayout from '../components/layout/AppLayout'
import ModuleShell from '../components/layout/ModuleShell'
import { getNavModulesWithTerms } from '../constants/navigation'
import { getModulosAtivos, getTerminologia } from '../data/dataLoader'
import { useAuth } from '../context/AuthContext'
import { isAdministrador } from '../lib/permissions'

import LoginPage from '../modules/auth/LoginPage'
import DashboardPage from '../modules/dashboard/DashboardPage'
import MeuPerfilPage from '../modules/perfil/MeuPerfilPage'

import ClientesListPage from '../modules/crm/ClientesListPage'
import LeadsPage from '../modules/crm/LeadsPage'
import InteracoesPage from '../modules/crm/InteracoesPage'

import ColaboradoresListPage from '../modules/rh/ColaboradoresListPage'
import CargosDepartamentosPage from '../modules/rh/CargosDepartamentosPage'
import PresencasPage from '../modules/rh/PresencasPage'
import CandidaturasPage from '../modules/rh/CandidaturasPage'

import ContasPagarPage from '../modules/financeiro/ContasPagarPage'
import ContasReceberPage from '../modules/financeiro/ContasReceberPage'
import OrcamentosPage from '../modules/financeiro/OrcamentosPage'

import ProdutosPage from '../modules/vendas/ProdutosPage'
import PropostasPage from '../modules/vendas/PropostasPage'
import FaturacaoPage from '../modules/vendas/FaturacaoPage'

import DashboardsBiPage from '../modules/business-intelligence/DashboardsBiPage'
import RelatoriosPage from '../modules/business-intelligence/RelatoriosPage'
import IndicadoresPage from '../modules/business-intelligence/IndicadoresPage'

import UtilizadoresListPage from '../modules/configuracoes/UtilizadoresListPage'
import PermissoesPage from '../modules/configuracoes/PermissoesPage'
import SegurancaPage from '../modules/configuracoes/SegurancaPage'
import PerfilEmpresaPage from '../modules/configuracoes/PerfilEmpresaPage'

function tabsFor(id: string) {
  const navModules = getNavModulesWithTerms()
  const module = navModules.find((item) => item.id === id)
  if (!module?.tabs) {
    throw new Error(`Módulo de navegação "${id}" não tem sub-navegação definida.`)
  }
  return module.tabs
}

const MODULO_ID_MAP: Record<string, string> = {
  dashboard: 'core',
  configuracoes: 'core',
  crm: 'crm',
  rh: 'rh',
  financeiro: 'financeiro',
  vendas: 'vendas',
  bi: 'bi',
}

function isModuloVisivel(moduloId: string): boolean {
  const modulosAtivos = getModulosAtivos()
  const moduloKey = MODULO_ID_MAP[moduloId] ?? moduloId
  return modulosAtivos.includes(moduloKey)
}

function getModuleTitle(id: string): string {
  const navModules = getNavModulesWithTerms()
  return navModules.find((m) => m.id === id)?.label ?? id
}

function getModuleSubtitle(id: string): string {
  const termKey = `subtitulo_${id}`
  return getTerminologia(termKey)
}

/**
 * Definição de rotas da aplicação, incluindo rotas protegidas.
 * Apenas módulos activos da empresa seleccionada são renderizados.
 */
export default function AppRoutes() {
  const { user } = useAuth()
  const isAdmin = isAdministrador(user?.role ?? '')

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route element={<PrivateRoute />}>
        <Route element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="perfil" element={<MeuPerfilPage />} />

          {isModuloVisivel('crm') && (
            <Route path="crm" element={<ModuleShell title={getModuleTitle('crm')} subtitle={getModuleSubtitle('crm')} basePath="/crm" tabs={tabsFor('crm')} />}>
              <Route index element={<Navigate to="clientes" replace />} />
              <Route path="clientes" element={<ClientesListPage />} />
              <Route path="leads" element={<LeadsPage />} />
              <Route path="interacoes" element={<InteracoesPage />} />
            </Route>
          )}

          {isModuloVisivel('rh') && (
            <Route
              path="rh"
              element={<ModuleShell title={getModuleTitle('rh')} subtitle={getModuleSubtitle('rh')} basePath="/rh" tabs={tabsFor('rh')} />}
            >
              <Route index element={<Navigate to="colaboradores" replace />} />
              <Route path="colaboradores" element={<ColaboradoresListPage />} />
              <Route path="cargos-departamentos" element={<CargosDepartamentosPage />} />
              <Route path="presencas" element={<PresencasPage />} />
              <Route path="candidaturas" element={<CandidaturasPage />} />
            </Route>
          )}

          {isModuloVisivel('financeiro') && (
            <Route
              path="financeiro"
              element={<ModuleShell title={getModuleTitle('financeiro')} subtitle={getModuleSubtitle('financeiro')} basePath="/financeiro" tabs={tabsFor('financeiro')} />}
            >
              <Route index element={<Navigate to="contas-a-pagar" replace />} />
              <Route path="contas-a-pagar" element={<ContasPagarPage />} />
              <Route path="contas-a-receber" element={<ContasReceberPage />} />
              <Route path="orcamentos" element={<OrcamentosPage />} />
            </Route>
          )}

          {isModuloVisivel('vendas') && (
            <Route path="vendas" element={<ModuleShell title={getModuleTitle('vendas')} subtitle={getModuleSubtitle('vendas')} basePath="/vendas" tabs={tabsFor('vendas')} />}>
              <Route index element={<Navigate to="produtos" replace />} />
              <Route path="produtos" element={<ProdutosPage />} />
              <Route path="propostas" element={<PropostasPage />} />
              <Route path="faturacao" element={<FaturacaoPage />} />
            </Route>
          )}

          {isModuloVisivel('bi') && (
            <Route
              path="bi"
              element={<ModuleShell title={getModuleTitle('bi')} subtitle={getModuleSubtitle('bi')} basePath="/bi" tabs={tabsFor('bi')} />}
            >
              <Route index element={<Navigate to="dashboards" replace />} />
              <Route path="dashboards" element={<DashboardsBiPage />} />
              <Route path="relatorios" element={<RelatoriosPage />} />
              <Route path="indicadores" element={<IndicadoresPage />} />
            </Route>
          )}

          {isModuloVisivel('configuracoes') && isAdmin && (
            <Route
              path="configuracoes"
              element={
                <ModuleShell
                  title="Configurações"
                  subtitle="Utilizadores, permissões e dados da empresa."
                  basePath="/configuracoes"
                  tabs={tabsFor('configuracoes')}
                />
              }
            >
              <Route index element={<Navigate to="utilizadores" replace />} />
              <Route path="utilizadores" element={<UtilizadoresListPage />} />
              <Route path="permissoes" element={<PermissoesPage />} />
              <Route path="seguranca" element={<SegurancaPage />} />
              <Route path="perfil-empresa" element={<PerfilEmpresaPage />} />
            </Route>
          )}
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
