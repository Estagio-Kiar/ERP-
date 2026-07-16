/**
 * Registo explícito dos ícones Phosphor usados de forma dinâmica
 * (por nome, vindo de configuração de navegação ou de dados).
 * Evita "import * as Icons", mantendo o bundle final pequeno através
 * de tree-shaking (importações nomeadas e explícitas).
 */
import {
  SquaresFour,
  UsersThree,
  IdentificationBadge,
  Wallet,
  ChartLineUp,
  ChartBar,
  GearSix,
  Money,
  Clock,
  Target,
  ArrowUpRight,
  Lightning,
  DotsThreeOutline,
  type IconWeight,
} from '@phosphor-icons/react'
import type { ComponentType } from 'react'

export interface PhosphorIconProps {
  size?: number | string
  weight?: IconWeight
  className?: string
}

export const ICONS: Record<string, ComponentType<PhosphorIconProps>> = {
  SquaresFour,
  UsersThree,
  IdentificationBadge,
  Wallet,
  ChartLineUp,
  ChartBar,
  GearSix,
  Money,
  Clock,
  Target,
  ArrowUpRight,
  Lightning,
  DotsThreeOutline,
}

export function getIcon(name: string, fallback: ComponentType<PhosphorIconProps> = SquaresFour) {
  return ICONS[name] ?? fallback
}
