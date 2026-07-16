import { useState } from 'react'
import { FilePdf, FileXls, FileCsv, DownloadSimple, Plus } from '@phosphor-icons/react'
import DataTable, { type DataTableColumn } from '../../components/ui/DataTable'
import StatusBadge from '../../components/ui/StatusBadge'
import Button from '../../components/ui/Button'
import RowActions from '../../components/ui/RowActions'
import { useEntityCrud } from '../../hooks/useEntityCrud'
import { biService, type Relatorio, type RelatorioInput } from './biService'
import RelatorioFormModal from './RelatorioFormModal'
import { formatDate } from '../../utils/formatters'

const FORMAT_ICON: Record<Relatorio['formato'], typeof FilePdf> = { PDF: FilePdf, Excel: FileXls, CSV: FileCsv }

/** Relatórios dinâmicos com agendamento automático e gestão completa. */
export default function RelatoriosPage() {
  const { items, create, update, remove } = useEntityCrud<Relatorio, RelatorioInput>(biService.relatorios)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Relatorio | null>(null)

  const openCreate = () => {
    setEditing(null)
    setModalOpen(true)
  }
  const openEdit = (relatorio: Relatorio) => {
    setEditing(relatorio)
    setModalOpen(true)
  }
  const handleSubmit = (input: RelatorioInput) => (editing ? update(editing.id, input) : create(input))
  const handleDelete = (relatorio: Relatorio) => {
    if (window.confirm(`Remover o relatório "${relatorio.nome}"?`)) remove(relatorio.id)
  }

  const columns: DataTableColumn<Relatorio>[] = [
    { key: 'nome', label: 'Relatório' },
    { key: 'modulo', label: 'Módulo' },
    {
      key: 'formato',
      label: 'Formato',
      render: (row) => {
        const Icon = FORMAT_ICON[row.formato]
        return (
          <span className="inline-flex items-center gap-1.5 text-navy">
            <Icon size={16} /> {row.formato}
          </span>
        )
      },
    },
    { key: 'agendamento', label: 'Agendamento', render: (row) => <StatusBadge variant="info">{row.agendamento}</StatusBadge> },
    { key: 'ultimaGeracao', label: 'Última geração', render: (row) => formatDate(row.ultimaGeracao) },
    {
      key: 'download',
      label: '',
      hideOnMobileCard: true,
      render: () => (
        <button type="button" className="text-royal hover:text-royal-dark" aria-label="Descarregar relatório">
          <DownloadSimple size={18} />
        </button>
      ),
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button icon={Plus} onClick={openCreate}>
          Novo relatório
        </Button>
      </div>
      <DataTable
        columns={columns}
        rows={items}
        emptyMessage="Sem relatórios configurados."
        renderActions={(row) => <RowActions onEdit={() => openEdit(row)} onDelete={() => handleDelete(row)} />}
      />
      <RelatorioFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initialValue={editing} />
    </div>
  )
}
