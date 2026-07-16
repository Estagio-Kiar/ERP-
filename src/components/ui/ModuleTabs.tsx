import { NavLink } from 'react-router-dom'
import type { NavTab } from '../../constants/navigation'

interface ModuleTabsProps {
  basePath: string
  tabs: NavTab[]
}

/** Sub-navegação de um módulo (ex.: CRM -> Clientes / Leads / Interações). */
export default function ModuleTabs({ basePath, tabs }: ModuleTabsProps) {
  return (
    <div className="scrollbar-none mb-5 flex gap-1 overflow-x-auto rounded-xl bg-white p-1 shadow-sm ring-1 ring-navy/5 sm:mb-6 sm:inline-flex sm:w-auto">
      {tabs.map((tab) => (
        <NavLink
          key={tab.path}
          to={`${basePath}/${tab.path}`}
          className={({ isActive }) =>
            `shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
              isActive ? 'bg-royal text-white' : 'text-slate-blue hover:bg-ice hover:text-navy'
            }`
          }
        >
          {tab.label}
        </NavLink>
      ))}
    </div>
  )
}
