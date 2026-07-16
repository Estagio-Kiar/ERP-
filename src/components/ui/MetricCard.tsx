import { motion } from 'framer-motion'
import { getIcon, ICONS } from '../../constants/icons'
import Card from './Card'

interface MetricCardProps {
  icon?: string
  label: string
  value: string
  trend?: number
  trendLabel?: string
  delay?: number
}

/** Cartão de indicador usado nos dashboards do MVP. */
export default function MetricCard({ icon = 'ChartLineUp', label, value, trend, trendLabel, delay = 0 }: MetricCardProps) {
  const Icon = getIcon(icon, ICONS.ChartLineUp)
  const isPositive = typeof trend === 'number' ? trend >= 0 : true

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay }}>
      <Card className="flex items-start justify-between gap-3 p-4 sm:p-5">
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-slate-blue sm:text-sm">{label}</p>
          <p className="mt-1.5 text-xl font-semibold text-navy sm:text-2xl">{value}</p>
          {trend !== undefined && (
            <p className={`mt-1.5 flex items-center gap-1 text-xs font-medium ${isPositive ? 'text-royal' : 'text-red-500'}`}>
              <ICONS.ArrowUpRight size={14} weight="bold" className={isPositive ? '' : 'rotate-90'} />
              {trendLabel ?? `${trend}%`}
            </p>
          )}
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal/10 text-royal sm:h-12 sm:w-12">
          <Icon size={22} weight="bold" />
        </span>
      </Card>
    </motion.div>
  )
}
