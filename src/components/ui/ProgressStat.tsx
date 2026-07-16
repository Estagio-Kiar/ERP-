import { motion } from 'framer-motion'

interface ProgressStatProps {
  label: string
  value: number
  goal: number
  unit?: string
}

/** Indicador com barra de progresso (valor atual vs. meta). */
export default function ProgressStat({ label, value, goal, unit = '' }: ProgressStatProps) {
  const percentage = Math.min((value / goal) * 100, 100)
  const onTarget = value >= goal

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="text-navy">{label}</span>
        <span className="font-medium text-navy">
          {value}
          {unit} <span className="text-slate-blue">/ meta {goal}{unit}</span>
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-ice">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className={`h-full rounded-full ${onTarget ? 'bg-royal' : 'bg-pastel'}`}
        />
      </div>
    </div>
  )
}
