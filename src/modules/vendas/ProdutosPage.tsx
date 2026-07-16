import { useMemo, useState } from 'react'
import { Plus } from '@phosphor-icons/react'
import SearchInput from '../../components/ui/SearchInput'
import DataTable, { type DataTableColumn } from '../../components/ui/DataTable'
import Button from '../../components/ui/Button'
import RowActions from '../../components/ui/RowActions'
import { useEntityCrud } from '../../hooks/useEntityCrud'
import { vendasService, type Produto, type ProdutoInput } from './vendasService'
import ProdutoFormModal from './ProdutoFormModal'
import { formatCurrency } from '../../utils/formatters'

/** Catálogo de produtos e serviços comercializados, com gestão completa. */
export default function ProdutosPage() {
  const { items, create, update, remove } = useEntityCrud<Produto, ProdutoInput>(vendasService.produtos)
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Produto | null>(null)

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return items
    return items.filter((item) => item.nome.toLowerCase().includes(term))
  }, [items, search])

  const openCreate = () => {
    setEditing(null)
    setModalOpen(true)
  }
  const openEdit = (produto: Produto) => {
    setEditing(produto)
    setModalOpen(true)
  }
  const handleSubmit = (input: ProdutoInput) => (editing ? update(editing.id, input) : create(input))
  const handleDelete = (produto: Produto) => {
    if (window.confirm(`Remover o produto "${produto.nome}"?`)) remove(produto.id)
  }

  const columns: DataTableColumn<Produto>[] = [
    { key: 'codigo', label: 'Código' },
    { key: 'nome', label: 'Produto / Serviço' },
    { key: 'categoria', label: 'Categoria' },
    { key: 'preco', label: 'Preço', render: (row) => formatCurrency(row.preco), align: 'right' },
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-blue">{filtered.length} produtos no catálogo</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <SearchInput value={search} onChange={setSearch} placeholder="Pesquisar produto..." />
          <Button icon={Plus} onClick={openCreate}>
            Novo produto
          </Button>
        </div>
      </div>
      <DataTable
        columns={columns}
        rows={filtered}
        emptyMessage="Nenhum produto encontrado."
        renderActions={(row) => <RowActions onEdit={() => openEdit(row)} onDelete={() => handleDelete(row)} />}
      />
      <ProdutoFormModal open={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleSubmit} initialValue={editing} />
    </div>
  )
}
