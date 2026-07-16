import type { ReactNode } from 'react'

export type BadgeVariant = 'active' | 'pending' | 'inactive' | 'danger' | 'info'

interface StatusBadgeProps {
  children: ReactNode
  variant?: BadgeVariant
}

const VARIANTS: Record<BadgeVariant, string> = {
  active: 'bg-royal/10 text-royal-dark ring-1 ring-inset ring-royal/20',
  pending: 'bg-pastel/40 text-navy ring-1 ring-inset ring-pastel',
  inactive: 'bg-slate-100 text-slate-blue ring-1 ring-inset ring-slate-200',
  danger: 'bg-red-50 text-red-600 ring-1 ring-inset ring-red-200',
  info: 'bg-blue/10 text-royal ring-1 ring-inset ring-blue/20',
}

/**
 * Badge de estado reutilizável entre módulos (Activo/Pendente/Inactivo,
 * Pago/Em atraso, Fechada/Perdida, etc.), respeitando a paleta azul/branco.
 */
export default function StatusBadge({ children, variant = 'info' }: StatusBadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap ${VARIANTS[variant]}`}>
      {children}
    </span>
  )
}
