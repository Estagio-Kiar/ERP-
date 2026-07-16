import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

export interface DataTableColumn<T> {
  key: string
  label: string
  render?: (row: T) => ReactNode
  align?: 'left' | 'right'
  hideOnMobileCard?: boolean
}

interface DataTableProps<T> {
  columns: DataTableColumn<T>[]
  rows: T[]
  keyField?: keyof T
  emptyMessage?: string
  /** Ações por linha (editar/remover) — renderizadas na última coluna e no cartão mobile. */
  renderActions?: (row: T) => ReactNode
}

function cellValue<T>(row: T, key: string): ReactNode {
  return (row as unknown as Record<string, ReactNode>)[key]
}

/**
 * Tabela de dados genérica e reutilizável entre módulos.
 * Em ecrãs pequenos (telemóvel) transforma cada linha num cartão,
 * evitando scroll horizontal forçado; em tablet/desktop mantém a
 * tabela tradicional. Suporta uma coluna opcional de ações (editar/remover).
 */
export default function DataTable<T extends { id: string | number }>({
  columns,
  rows,
  keyField = 'id' as keyof T,
  emptyMessage = 'Sem registos para mostrar.',
  renderActions,
}: DataTableProps<T>) {
  if (!rows.length) {
    return (
      <div className="rounded-2xl border border-dashed border-navy/10 bg-white/60 p-8 text-center text-sm text-slate-blue">
        {emptyMessage}
      </div>
    )
  }

  return (
    <>
      {/* Vista em tabela — tablet e desktop */}
      <div className="hidden overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-navy/5 sm:block">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead>
            <tr className="border-b border-navy/5 bg-ice/70">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-blue ${col.align === 'right' ? 'text-right' : 'text-left'}`}
                >
                  {col.label}
                </th>
              ))}
              {renderActions && <th className="px-4 py-3" />}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <motion.tr
                key={String(row[keyField])}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.3) }}
                className="border-b border-navy/5 last:border-0 hover:bg-ice/60"
              >
                {columns.map((col) => (
                  <td key={col.key} className={`px-4 py-3 align-middle text-navy ${col.align === 'right' ? 'text-right' : 'text-left'}`}>
                    {col.render ? col.render(row) : cellValue(row, col.key)}
                  </td>
                ))}
                {renderActions && (
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-1">{renderActions(row)}</div>
                  </td>
                )}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Vista em cartões — telemóvel */}
      <div className="space-y-3 sm:hidden">
        {rows.map((row, index) => (
          <motion.div
            key={String(row[keyField])}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: Math.min(index * 0.04, 0.3) }}
            className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-navy/5"
          >
            <dl className="space-y-2">
              {columns
                .filter((col) => !col.hideOnMobileCard)
                .map((col) => (
                  <div key={col.key} className="flex items-center justify-between gap-3">
                    <dt className="text-xs font-medium uppercase tracking-wide text-slate-blue">{col.label}</dt>
                    <dd className="truncate text-right text-sm font-medium text-navy">{col.render ? col.render(row) : cellValue(row, col.key)}</dd>
                  </div>
                ))}
            </dl>
            {renderActions && <div className="mt-3 flex justify-end gap-1 border-t border-navy/5 pt-3">{renderActions(row)}</div>}
          </motion.div>
        ))}
      </div>
    </>
  )
}
