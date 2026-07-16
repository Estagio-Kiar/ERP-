import { Routes, Route, Navigate } from 'react-router-dom'
import PrivateRoute from './PrivateRoute'
import AppLayout from '../components/layout/AppLayout'
import ModuleShell from '../components/layout/ModuleShell'
import { NAV_MODULES } from '../constants/navigation'

import LoginPage from '../modules/auth/LoginPage'
import DashboardPage from '../modules/dashboard/DashboardPage'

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
  const module = NAV_MODULES.find((item) => item.id === id)
  if (!module?.tabs) {
    throw new Error(`Módulo de navegação "${id}" não tem sub-navegação definida.`)
  }
  return module.tabs
}

/**
 * Definição de rotas da aplicação, incluindo rotas protegidas.
 * Cada módulo de negócio usa o mesmo padrão: um ModuleShell com
 * sub-navegação e páginas próprias, espelhando a estrutura de pastas
 * do frontend por funcionalidade.
 */
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route element={<PrivateRoute />}>
        <Route element={<AppLayout />}>
          <Route index element={<DashboardPage />} />

          <Route path="crm" element={<ModuleShell title="CRM" subtitle="Clientes, leads e interações comerciais." basePath="/crm" tabs={tabsFor('crm')} />}>
            <Route index element={<Navigate to="clientes" replace />} />
            <Route path="clientes" element={<ClientesListPage />} />
            <Route path="leads" element={<LeadsPage />} />
            <Route path="interacoes" element={<InteracoesPage />} />
          </Route>

          <Route
            path="rh"
            element={<ModuleShell title="Recursos Humanos" subtitle="Colaboradores, estrutura organizacional e assiduidade." basePath="/rh" tabs={tabsFor('rh')} />}
          >
            <Route index element={<Navigate to="colaboradores" replace />} />
            <Route path="colaboradores" element={<ColaboradoresListPage />} />
            <Route path="cargos-departamentos" element={<CargosDepartamentosPage />} />
            <Route path="presencas" element={<PresencasPage />} />
            <Route path="candidaturas" element={<CandidaturasPage />} />
          </Route>

          <Route
            path="financeiro"
            element={<ModuleShell title="Financeiro" subtitle="Contas, orçamentos e fluxo de caixa." basePath="/financeiro" tabs={tabsFor('financeiro')} />}
          >
            <Route index element={<Navigate to="contas-a-pagar" replace />} />
            <Route path="contas-a-pagar" element={<ContasPagarPage />} />
            <Route path="contas-a-receber" element={<ContasReceberPage />} />
            <Route path="orcamentos" element={<OrcamentosPage />} />
          </Route>

          <Route path="vendas" element={<ModuleShell title="Vendas" subtitle="Produtos, propostas comerciais e faturação." basePath="/vendas" tabs={tabsFor('vendas')} />}>
            <Route index element={<Navigate to="produtos" replace />} />
            <Route path="produtos" element={<ProdutosPage />} />
            <Route path="propostas" element={<PropostasPage />} />
            <Route path="faturacao" element={<FaturacaoPage />} />
          </Route>

          <Route
            path="bi"
            element={<ModuleShell title="Business Intelligence" subtitle="Dashboards, relatórios e indicadores de desempenho." basePath="/bi" tabs={tabsFor('bi')} />}
          >
            <Route index element={<Navigate to="dashboards" replace />} />
            <Route path="dashboards" element={<DashboardsBiPage />} />
            <Route path="relatorios" element={<RelatoriosPage />} />
            <Route path="indicadores" element={<IndicadoresPage />} />
          </Route>

          <Route
            path="configuracoes"
            element={<ModuleShell title="Configurações" subtitle="Utilizadores, permissões e dados da empresa." basePath="/configuracoes" tabs={tabsFor('configuracoes')} />}
          >
            <Route index element={<Navigate to="utilizadores" replace />} />
            <Route path="utilizadores" element={<UtilizadoresListPage />} />
            <Route path="permissoes" element={<PermissoesPage />} />
            <Route path="seguranca" element={<SegurancaPage />} />
            <Route path="perfil-empresa" element={<PerfilEmpresaPage />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
