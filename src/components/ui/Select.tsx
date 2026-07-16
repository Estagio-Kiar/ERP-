import type { SelectHTMLAttributes } from 'react'

export interface SelectOption {
  value: string
  label: string
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  options: SelectOption[]
}

export default function Select({ label, options, id, className = '', ...props }: SelectProps) {
  const fieldId = id ?? `field-${label.toLowerCase().replace(/\s+/g, '-')}`
  return (
    <label htmlFor={fieldId} className="block text-sm">
      <span className="mb-1.5 block font-medium text-navy">{label}</span>
      <select
        id={fieldId}
        className={`w-full rounded-xl border border-navy/10 bg-white px-3 py-2.5 text-navy focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20 ${className}`}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
