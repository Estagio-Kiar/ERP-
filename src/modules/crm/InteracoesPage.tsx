import { useState } from 'react'
import { Phone, EnvelopeSimple, UsersThree, Plus } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import Card from '../../components/ui/Card'
import StatusBadge, { type BadgeVariant } from '../../components/ui/StatusBadge'
import Button from '../../components/ui/Button'
import RowActions from '../../components/ui/RowActions'
import { useEntityCrud } from '../../hooks/useEntityCrud'
import { useTerminologia } from '../../hooks/useTerminologia'
import { crmService, type Interacao, type InteracaoInput } from './crmService'
import InteracaoFormModal from './InteracaoFormModal'
import { formatDate } from '../../utils/formatters'

const TYPE_ICON: Record<Interacao['type'], typeof Phone> = { Chamada: Phone, 'E-mail': EnvelopeSimple, Reunião: UsersThree }
const SENTIMENT_VARIANT: Record<Interacao['sentiment'], BadgeVariant> = { positive: 'active', neutral: 'inactive', negative: 'danger' }
const SENTIMENT_LABEL: Record<Interacao['sentiment'], string> = { positive: 'Positivo', neutral: 'Neutro', negative: 'Negativo' }

/** Histórico de interações com clientes e leads, com registo manual. */
export default function InteracoesPage() {
  const { t } = useTerminologia()
  const { items, create, update, remove } = useEntityCrud<Interacao, InteracaoInput>(crmService.interacoes)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Interacao | null>(null)

  const openCreate = () => {
    setEditing(null)
    setModalOpen(true)
  }

  const openEdit = (interacao: Interacao) => {
    setEditing(interacao)
    setModalOpen(true)
  }

  const handleSubmit = (input: InteracaoInput) => (editing ? update(editing.id, input) : create(input))

  const handleDelete = (interacao: Interacao) => {
    if (window.confirm(`Remover este registo de ${t('interacoes').toLowerCase().replace(/s$/, '')}?`)) remove(interacao.id)
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button icon={Plus} onClick={openCreate}>
          Registar {t('interacoes').toLowerCase().replace(/s$/, '')}
        </Button>
      </div>

      <div className="space-y-3">
        {items.map((item, index) => {
          const Icon = TYPE_ICON[item.type] ?? UsersThree
          return (
            <motion.div key={item.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: index * 0.04 }}>
              <Card className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:gap-4 sm:p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal/10 text-royal">
                  <Icon size={20} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-medium text-navy">{item.client}</p>
                    <span className="text-xs text-slate-blue">{formatDate(item.date)}</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-blue">{item.summary}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <StatusBadge variant="info">{item.type}</StatusBadge>
                    <StatusBadge variant={SENTIMENT_VARIANT[item.sentiment]}>{SENTIMENT_LABEL[item.sentiment]}</StatusBadge>
                  </div>
                </div>
                <RowActions onEdit={() => openEdit(item)} onDelete={() => handleDelete(item)} />
              </Card>
            </motion.div>
          )
        })}
      </div>

      <InteracaoFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initialValue={editing} />
    </div>
  )
}
