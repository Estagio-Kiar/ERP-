import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import PageHeader from '../../components/ui/PageHeader'
import MetricCard from '../../components/ui/MetricCard'
import Card from '../../components/ui/Card'
import DataTable, { type DataTableColumn } from '../../components/ui/DataTable'
import StatusBadge, { type BadgeVariant } from '../../components/ui/StatusBadge'
import MiniBarChart from '../../components/ui/MiniBarChart'
import ProgressStat from '../../components/ui/ProgressStat'
import { useTerminologia } from '../../hooks/useTerminologia'
import {
  dashboardService,
  type DashboardMetric,
  type RecentClient,
  type BiIndicatorSummary,
  type SalesTrendPoint,
} from './dashboardService'
import { formatDate } from '../../utils/formatters'

const STATUS_VARIANT: Record<RecentClient['status'], BadgeVariant> = { active: 'active', pending: 'pending', inactive: 'inactive' }
const STATUS_LABEL: Record<RecentClient['status'], string> = { active: 'Activo', pending: 'Pendente', inactive: 'Inactivo' }

export default function DashboardPage() {
  const { t } = useTerminologia()
  const [metrics, setMetrics] = useState<DashboardMetric[]>([])
  const [clients, setClients] = useState<RecentClient[]>([])
  const [indicators, setIndicators] = useState<BiIndicatorSummary[]>([])
  const [trend, setTrend] = useState<SalesTrendPoint[]>([])

  useEffect(() => {
    dashboardService.getMetrics().then(setMetrics)
    dashboardService.getRecentClients().then(setClients)
    dashboardService.getIndicators().then(setIndicators)
    dashboardService.getSalesTrend().then(setTrend)
  }, [])

  const columns: DataTableColumn<RecentClient>[] = [
    { key: 'name', label: t('clientes') },
    { key: 'segment', label: 'Segmento' },
    { key: 'status', label: 'Estado', render: (row) => <StatusBadge variant={STATUS_VARIANT[row.status]}>{STATUS_LABEL[row.status]}</StatusBadge> },
    { key: 'updatedAt', label: 'Última interação', render: (row) => formatDate(row.updatedAt) },
  ]

  return (
    <div>
      <PageHeader title="Dashboard" subtitle="Visão geral adaptada ao seu perfil, com os principais indicadores do MVP." />

      <div className="grid grid-cols-1 gap-4 xs:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric, index) => (
          <MetricCard key={metric.label} {...metric} delay={index * 0.05} />
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-5">
        <Card className="p-4 sm:p-5 lg:col-span-3">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold text-navy">{t('dashboard_clientes_recentes')}</h2>
            <span className="text-xs text-slate-blue">{t('dashboard_modulo_crm')}</span>
          </div>
          <DataTable columns={columns} rows={clients} />
        </Card>

        <Card className="p-4 sm:p-5 lg:col-span-2">
          <h2 className="mb-4 text-base font-semibold text-navy">Receita mensal (Kz, milhões)</h2>
          <MiniBarChart data={trend} valueKey="value" labelKey="month" />
        </Card>
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.15 }} className="mt-6">
        <Card className="p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold text-navy">{t('dashboard_indicadores')}</h2>
            <span className="text-xs text-slate-blue">{t('dashboard_metas')}</span>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
            {indicators.map((indicator) => (
              <ProgressStat key={indicator.id} label={indicator.label} value={indicator.value} goal={indicator.goal} unit={indicator.unit} />
            ))}
          </div>
        </Card>
      </motion.div>
    </div>
  )
}
