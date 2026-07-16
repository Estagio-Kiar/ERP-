import type { ButtonHTMLAttributes } from 'react'
import type { PhosphorIconProps } from '../../constants/icons'
import type { ComponentType } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  icon?: ComponentType<PhosphorIconProps>
}

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-royal text-white hover:bg-royal-dark',
  secondary: 'bg-white text-navy ring-1 ring-inset ring-navy/10 hover:bg-ice',
  ghost: 'text-navy hover:bg-navy/5',
  danger: 'bg-white text-red-600 ring-1 ring-inset ring-red-200 hover:bg-red-50',
}

export default function Button({ children, variant = 'primary', className = '', icon: Icon, ...props }: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {Icon && <Icon size={18} weight="bold" />}
      {children}
    </button>
  )
}
