import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  hint?: string
}

/** Campo de formulário com rótulo integrado, usado em todos os *FormModal do MVP. */
export default function Input({ label, hint, id, className = '', ...props }: InputProps) {
  const inputId = id ?? `field-${label.toLowerCase().replace(/\s+/g, '-')}`
  return (
    <label htmlFor={inputId} className="block text-sm">
      <span className="mb-1.5 block font-medium text-navy">{label}</span>
      <input
        id={inputId}
        className={`w-full rounded-xl border border-navy/10 bg-white px-3 py-2.5 text-navy placeholder:text-slate-blue/60 focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20 ${className}`}
        {...props}
      />
      {hint && <span className="mt-1 block text-xs text-slate-blue">{hint}</span>}
    </label>
  )
}
