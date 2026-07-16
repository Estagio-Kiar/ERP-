import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Card from '../../components/ui/Card'
import { biService, type Widget } from './biService'

/** Painéis personalizáveis por perfil, com indicadores agregados. */
export default function DashboardsBiPage() {
  const [widgets, setWidgets] = useState<Widget[]>([])

  useEffect(() => {
    biService.getWidgets().then(setWidgets)
  }, [])

  return (
    <div className="grid grid-cols-1 gap-4 xs:grid-cols-2 xl:grid-cols-4">
      {widgets.map((widget, index) => {
        const isPositive = widget.trend >= 0
        return (
          <motion.div key={widget.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: index * 0.05 }}>
            <Card className="p-5">
              <p className="text-xs font-medium text-slate-blue">{widget.title}</p>
              <p className="mt-2 text-2xl font-semibold text-navy">{widget.value}</p>
              <p className={`mt-1.5 text-xs font-medium ${isPositive ? 'text-royal' : 'text-red-500'}`}>
                {isPositive ? '▲' : '▼'} {Math.abs(widget.trend)}% vs. período anterior
              </p>
            </Card>
          </motion.div>
        )
      })}
    </div>
  )
}
