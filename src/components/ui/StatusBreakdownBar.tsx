import { motion } from 'framer-motion'

export interface StatusBreakdownItem {
  label: string
  value: number
  color: string
}

interface StatusBreakdownBarProps {
  data: StatusBreakdownItem[]
}

/**
 * Barra horizontal empilhada (parte-todo) com legenda — usada para
 * distribuições por estado (leads, propostas, etc.). A cor identifica o
 * segmento; o texto mantém sempre a tinta neutra, nunca a cor dos dados.
 */
export default function StatusBreakdownBar({ data }: StatusBreakdownBarProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0)

  if (total === 0) {
    return <p className="text-sm text-slate-blue">Sem dados no período.</p>
  }

  return (
    <div>
      <div className="flex h-4 overflow-hidden rounded-full bg-ice">
        {data.map((item, index) => {
          const pct = (item.value / total) * 100
          if (pct === 0) return null
          return (
            <motion.div
              key={item.label}
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.5, delay: index * 0.05, ease: 'easeOut' }}
              className={index < data.length - 1 ? 'mr-0.5 h-full' : 'h-full'}
              style={{ backgroundColor: item.color }}
              title={`${item.label}: ${item.value} (${pct.toFixed(0)}%)`}
            />
          )
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
        {data.map((item) => (
          <div key={item.label} className="flex items-center gap-2 text-sm">
            <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
            <span className="text-navy">{item.label}</span>
            <span className="text-slate-blue">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
