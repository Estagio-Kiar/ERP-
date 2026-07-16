import type { ElementType, ReactNode, HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
  className?: string
  as?: ElementType
}

export default function Card({ children, className = '', as: Component = 'div', ...props }: CardProps) {
  return (
    <Component className={`rounded-2xl bg-white shadow-sm ring-1 ring-navy/5 ${className}`} {...props}>
      {children}
    </Component>
  )
}
