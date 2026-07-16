import type { TextareaHTMLAttributes } from 'react'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
}

export default function Textarea({ label, id, className = '', ...props }: TextareaProps) {
  const fieldId = id ?? `field-${label.toLowerCase().replace(/\s+/g, '-')}`
  return (
    <label htmlFor={fieldId} className="block text-sm">
      <span className="mb-1.5 block font-medium text-navy">{label}</span>
      <textarea
        id={fieldId}
        rows={3}
        className={`w-full rounded-xl border border-navy/10 bg-white px-3 py-2.5 text-navy placeholder:text-slate-blue/60 focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20 ${className}`}
        {...props}
      />
    </label>
  )
}
