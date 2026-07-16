import { Outlet } from 'react-router-dom'
import PageHeader from '../ui/PageHeader'
import ModuleTabs from '../ui/ModuleTabs'
import type { NavTab } from '../../constants/navigation'

interface ModuleShellProps {
  title: string
  subtitle?: string
  basePath: string
  tabs: NavTab[]
}

/**
 * Estrutura partilhada por todos os módulos de negócio (CRM, RH,
 * Financeiro, Vendas, BI, Configurações): cabeçalho + sub-navegação +
 * conteúdo da secção ativa.
 */
export default function ModuleShell({ title, subtitle, basePath, tabs }: ModuleShellProps) {
  return (
    <div>
      <PageHeader title={title} subtitle={subtitle} />
      <ModuleTabs basePath={basePath} tabs={tabs} />
      <Outlet />
    </div>
  )
}
