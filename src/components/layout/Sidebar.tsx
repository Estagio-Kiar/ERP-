import { NavLink, useLocation } from 'react-router-dom'
import { getIcon, ICONS } from '../../constants/icons'
import { NAV_MODULES, type NavModule } from '../../constants/navigation'

interface NavItemProps {
  module: NavModule
  onNavigate?: () => void
}

function NavItem({ module, onNavigate }: NavItemProps) {
  const location = useLocation()
  const Icon = getIcon(module.icon)
  const isActive = module.exact ? location.pathname === module.path : location.pathname.startsWith(module.path)

  return (
    <NavLink
      to={module.path}
      onClick={onNavigate}
      className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
        isActive ? 'bg-royal text-white shadow-sm shadow-royal/30' : 'text-white/70 hover:bg-white/10 hover:text-white'
      }`}
    >
      <Icon size={20} weight={isActive ? 'fill' : 'regular'} />
      <span className="truncate">{module.label}</span>
    </NavLink>
  )
}

interface SidebarProps {
  onNavigate?: () => void
}

/**
 * Menu lateral com acesso direto a todos os módulos do MVP.
 * Usado como coluna fixa em desktop e como conteúdo do drawer em mobile/tablet.
 */
export default function Sidebar({ onNavigate }: SidebarProps) {
  return (
    <div className="flex h-full flex-col bg-navy px-3 py-5">
      <div className="mb-6 flex items-center gap-2.5 px-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-royal text-white">
          <ICONS.Lightning size={20} weight="fill" />
        </span>
        <div className="min-w-0 leading-tight">
          <p className="truncate text-base font-semibold text-white">
            KIAR ERP
          </p>
          <p className="truncate text-[11px] text-white/50">
            Gestão Empresarial
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto scrollbar-none">
        {NAV_MODULES.map((module) => (
          <NavItem key={module.id} module={module} onNavigate={onNavigate} />
        ))}
      </nav>

      
    </div>
  );
}
