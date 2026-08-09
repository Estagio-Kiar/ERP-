import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Wallet, ArrowDown, ArrowUp, Plus } from '@phosphor-icons/react'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import RowActions from '../../components/ui/RowActions'
import { useEntityCrud } from '../../hooks/useEntityCrud'
import { useDraftRestore } from '../../hooks/useDraftRestore'
import { financeiroService, SALDO_CAIXA_BASE, type Orcamento, type OrcamentoInput } from './financeiroService'
import OrcamentoFormModal from './OrcamentoFormModal'
import { formatCurrency } from '../../utils/formatters'

/** Orçamentos por categoria (planeado vs. real) e saldo de caixa. */
export default function OrcamentosPage() {
  const { items, create, update, remove } = useEntityCrud<Orcamento, OrcamentoInput>(financeiroService.orcamentos)
  const { items: contasPagar } = useEntityCrud(financeiroService.contasPagar)
  const { items: contasReceber } = useEntityCrud(financeiroService.contasReceber)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Orcamento | null>(null)

  const restoredDraft = useDraftRestore<OrcamentoInput>('financeiro.orcamento')
  useEffect(() => {
    if (!restoredDraft) return
    setEditing({ id: restoredDraft.entityId ?? '', ...restoredDraft.data } as Orcamento)
    setModalOpen(true)
  }, [restoredDraft])

  const totalPagar = contasPagar.reduce((sum, item) => sum + item.valor, 0)
  const totalReceber = contasReceber.reduce((sum, item) => sum + item.valor, 0)

  const openCreate = () => {
    setEditing(null)
    setModalOpen(true)
  }
  const openEdit = (orcamento: Orcamento) => {
    setEditing(orcamento)
    setModalOpen(true)
  }
  const handleSubmit = (input: OrcamentoInput) => (editing?.id ? update(editing.id, input) : create(input))
  const handleDelete = (orcamento: Orcamento) => {
    if (window.confirm(`Remover o orçamento "${orcamento.categoria}"?`)) remove(orcamento.id)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="flex items-center gap-3 p-4 sm:p-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal/10 text-royal">
            <Wallet size={20} weight="bold" />
          </span>
          <div>
            <p className="text-xs text-slate-blue">Saldo em caixa</p>
            <p className="text-lg font-semibold text-navy">{formatCurrency(SALDO_CAIXA_BASE)}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-3 p-4 sm:p-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-pastel/40 text-navy">
            <ArrowDown size={20} weight="bold" />
          </span>
          <div>
            <p className="text-xs text-slate-blue">Total a pagar</p>
            <p className="text-lg font-semibold text-navy">{formatCurrency(totalPagar)}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-3 p-4 sm:p-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue/10 text-royal">
            <ArrowUp size={20} weight="bold" />
          </span>
          <div>
            <p className="text-xs text-slate-blue">Total a receber</p>
            <p className="text-lg font-semibold text-navy">{formatCurrency(totalReceber)}</p>
          </div>
        </Card>
      </div>

      <Card className="p-4 sm:p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-navy">Orçamento planeado vs. real</h2>
          <Button icon={Plus} variant="secondary" onClick={openCreate}>
            Novo orçamento
          </Button>
        </div>
        <div className="space-y-4">
          {items.map((item, index) => {
            const percentage = Math.min((item.real / item.planeado) * 100, 100)
            const overBudget = item.real > item.planeado
            return (
              <motion.div key={item.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: index * 0.05 }}>
                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-1 text-sm">
                  <span className="text-navy">{item.categoria}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-blue">
                      {formatCurrency(item.real)} <span className="text-slate-blue/70">/ {formatCurrency(item.planeado)}</span>
                    </span>
                    <RowActions onEdit={() => openEdit(item)} onDelete={() => handleDelete(item)} />
                  </div>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-ice">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className={`h-full rounded-full ${overBudget ? 'bg-red-400' : 'bg-royal'}`}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>
      </Card>

      <OrcamentoFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initialValue={editing} />
    </div>
  )
}
