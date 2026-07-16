import { motion } from 'framer-motion'

interface MiniBarChartProps<T> {
  data: T[]
  valueKey: keyof T
  labelKey: keyof T
  suffix?: string
}

/** Gráfico de barras minimalista, sem dependências externas de visualização. */
export default function MiniBarChart<T>({ data, valueKey, labelKey, suffix = 'M Kz' }: MiniBarChartProps<T>) {
  const max = Math.max(...data.map((item) => Number(item[valueKey])))

  return (
    <div className="flex h-40 items-end gap-2.5 sm:gap-3">
      {data.map((item, index) => {
        const value = Number(item[valueKey])
        return (
          <div key={String(item[labelKey])} className="flex flex-1 flex-col items-center gap-2">
            <div className="flex h-32 w-full items-end overflow-hidden rounded-md bg-ice">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${(value / max) * 100}%` }}
                transition={{ duration: 0.5, delay: index * 0.05, ease: 'easeOut' }}
                className="w-full rounded-md bg-gradient-to-t from-royal to-blue"
                title={`${value}${suffix}`}
              />
            </div>
            <span className="text-[11px] font-medium text-slate-blue">{String(item[labelKey])}</span>
          </div>
        )
      })}
    </div>
  )
}
