import { PencilSimple, TrashSimple } from '@phosphor-icons/react'

interface RowActionsProps {
  onEdit?: () => void
  onDelete?: () => void
  editLabel?: string
  deleteLabel?: string
}

/** Ações de editar/remover usadas nas linhas do DataTable em todos os módulos. */
export default function RowActions({ onEdit, onDelete, editLabel = 'Editar', deleteLabel = 'Remover' }: RowActionsProps) {
  return (
    <div className="flex items-center gap-1">
      {onEdit && (
        <button
          type="button"
          onClick={onEdit}
          aria-label={editLabel}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-blue hover:bg-ice hover:text-royal"
        >
          <PencilSimple size={16} />
        </button>
      )}
      {onDelete && (
        <button
          type="button"
          onClick={onDelete}
          aria-label={deleteLabel}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-blue hover:bg-red-50 hover:text-red-600"
        >
          <TrashSimple size={16} />
        </button>
      )}
    </div>
  )
}
