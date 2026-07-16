import { MagnifyingGlass } from '@phosphor-icons/react'

interface SearchInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export default function SearchInput({ value, onChange, placeholder = 'Pesquisar...' }: SearchInputProps) {
  return (
    <label className="relative flex w-full items-center sm:w-72">
      <MagnifyingGlass size={18} className="pointer-events-none absolute left-3 text-slate-blue" />
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-navy/10 bg-white py-2.5 pl-9 pr-3 text-sm text-navy placeholder:text-slate-blue/70 focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20"
      />
    </label>
  )
}
