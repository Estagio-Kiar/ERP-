import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import PageHeader from '../../components/ui/PageHeader'
import MetricCard from '../../components/ui/MetricCard'
import Card from '../../components/ui/Card'
import DataTable, { type DataTableColumn } from '../../components/ui/DataTable'
import StatusBadge, { type BadgeVariant } from '../../components/ui/StatusBadge'
import MiniBarChart from '../../components/ui/MiniBarChart'
import StatusBreakdownBar from '../../components/ui/StatusBreakdownBar'
import ProgressStat from '../../components/ui/ProgressStat'
import { useTerminologia } from '../../hooks/useTerminologia'
import { useAuth } from '../../context/AuthContext'
import {
  dashboardService,
  type DashboardMetric,
  type RecentClient,
  type BiIndicatorSummary,
  type SalesTrendPoint,
  type StatusBreakdown,
  type DepartmentHeadcount,
} from './dashboardService'
import { formatDate } from '../../utils/formatters'

const STATUS_VARIANT: Record<RecentClient['status'], BadgeVariant> = { active: 'active', pending: 'pending', inactive: 'inactive' }
const STATUS_LABEL: Record<RecentClient['status'], string> = { active: 'Activo', pending: 'Pendente', inactive: 'Inactivo' }

export default function DashboardPage() {
  const { t } = useTerminologia()
  const { user } = useAuth()
  const modulos = user?.modulos ?? []
  const temCrm = modulos.includes('crm')
  const temFinanceiro = modulos.includes('financeiro')
  const temRh = modulos.includes('rh')
  const temVendas = modulos.includes('vendas')
  const temBi = modulos.includes('bi')

  const [metrics, setMetrics] = useState<DashboardMetric[]>([])
  const [clients, setClients] = useState<RecentClient[]>([])
  const [indicators, setIndicators] = useState<BiIndicatorSummary[]>([])
  const [trend, setTrend] = useState<SalesTrendPoint[]>([])
  const [leadsPorEstado, setLeadsPorEstado] = useState<StatusBreakdown[]>([])
  const [propostasPorEstado, setPropostasPorEstado] = useState<StatusBreakdown[]>([])
  const [colaboradoresPorDepartamento, setColaboradoresPorDepartamento] = useState<DepartmentHeadcount[]>([])

  useEffect(() => {
    dashboardService.getMetrics(modulos).then(setMetrics)
    dashboardService.getRecentClients(modulos).then(setClients)
    dashboardService.getIndicators(modulos).then(setIndicators)
    dashboardService.getSalesTrend(modulos).then(setTrend)
    dashboardService.getLeadsPorEstado(modulos).then(setLeadsPorEstado)
    dashboardService.getPropostasPorEstado(modulos).then(setPropostasPorEstado)
    dashboardService.getColaboradoresPorDepartamento(modulos).then(setColaboradoresPorDepartamento)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id])

  const columns: DataTableColumn<RecentClient>[] = [
    { key: 'name', label: t('clientes') },
    { key: 'segment', label: 'Segmento' },
    { key: 'status', label: 'Estado', render: (row) => <StatusBadge variant={STATUS_VARIANT[row.status]}>{STATUS_LABEL[row.status]}</StatusBadge> },
    { key: 'updatedAt', label: 'Última interação', render: (row) => formatDate(row.updatedAt) },
  ]

  const semModulosAtribuidos = modulos.length === 0

  return (
    <div>
      <PageHeader title="Dashboard" subtitle="Visão geral adaptada ao seu perfil, com os principais indicadores do MVP." />

      {semModulosAtribuidos ? (
        <Card className="mt-6 p-6 text-center text-sm text-slate-blue">
          O seu perfil ainda não tem módulos atribuídos. Contacte um administrador para configurar o seu acesso em Configurações → Permissões.
        </Card>
      ) : (
        <>
          {metrics.length > 0 && (
            <div className="grid grid-cols-1 gap-4 xs:grid-cols-2 xl:grid-cols-4">
              {metrics.map((metric, index) => (
                <MetricCard key={metric.label} {...metric} delay={index * 0.05} />
              ))}
            </div>
          )}

          {(temCrm || temFinanceiro) && (
            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-5">
              {temCrm && (
                <Card className={`p-4 sm:p-5 ${temFinanceiro ? 'lg:col-span-3' : 'lg:col-span-5'}`}>
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-base font-semibold text-navy">{t('dashboard_clientes_recentes')}</h2>
                    <span className="text-xs text-slate-blue">{t('dashboard_modulo_crm')}</span>
                  </div>
                  <DataTable columns={columns} rows={clients} />
                </Card>
              )}

              {temFinanceiro && (
                <Card className={`p-4 sm:p-5 ${temCrm ? 'lg:col-span-2' : 'lg:col-span-5'}`}>
                  <h2 className="mb-4 text-base font-semibold text-navy">Receita mensal (Kz, milhões)</h2>
                  <MiniBarChart data={trend} valueKey="value" labelKey="month" />
                </Card>
              )}
            </div>
          )}

          {(temCrm || temRh || temVendas) && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.1 }}
              className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
            >
              {temCrm && (
                <Card className="p-4 sm:p-5">
                  <h2 className="mb-4 text-base font-semibold text-navy">Leads por Estado</h2>
                  <StatusBreakdownBar data={leadsPorEstado} />
                </Card>
              )}

              {temRh && (
                <Card className="p-4 sm:p-5">
                  <h2 className="mb-4 text-base font-semibold text-navy">Colaboradores por Departamento</h2>
                  <MiniBarChart data={colaboradoresPorDepartamento} valueKey="value" labelKey="department" suffix=" colab." />
                </Card>
              )}

              {temVendas && (
                <Card className="p-4 sm:p-5">
                  <h2 className="mb-4 text-base font-semibold text-navy">Propostas por Estado</h2>
                  <StatusBreakdownBar data={propostasPorEstado} />
                </Card>
              )}
            </motion.div>
          )}

          {temBi && (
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
          )}
        </>
      )}
    </div>
  )
}
