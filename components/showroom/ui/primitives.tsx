import { cn } from '@/lib/utils'

interface SectionLabelProps {
  children: React.ReactNode
  className?: string
}

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <p className={cn('text-subheading text-stone-400', className)}>
      {children}
    </p>
  )
}

interface StatCardProps {
  value: string | number
  label: string
  className?: string
}

export function StatCard({ value, label, className }: StatCardProps) {
  return (
    <div className={cn('rounded-lg bg-stone-50 p-3 text-center', className)}>
      <p className="text-lg font-semibold text-stone-900">{value}</p>
      <p className="text-caption text-stone-400 mt-0.5">{label}</p>
    </div>
  )
}

interface FilterChipProps {
  active?: boolean
  children: React.ReactNode
  onClick?: () => void
  className?: string
}

export function FilterChip({ active, children, onClick, className }: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'rounded-lg px-3 py-1.5 text-caption font-medium transition-all',
        active
          ? 'bg-stone-900 text-white'
          : 'bg-stone-100 text-stone-600 hover:bg-stone-200',
        className,
      )}
    >
      {children}
    </button>
  )
}

interface ActionButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'brand'
  size?: 'sm' | 'md'
  children: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  className?: string
}

export function ActionButton({
  variant = 'primary',
  size = 'md',
  children,
  onClick,
  disabled,
  className,
}: ActionButtonProps) {
  const variants = {
    primary: 'bg-stone-900 text-white hover:bg-stone-800',
    secondary: 'border border-stone-200 bg-white text-stone-700 hover:bg-stone-50',
    ghost: 'text-stone-500 hover:text-stone-700 hover:bg-stone-100',
    brand: 'bg-brand text-white hover:bg-brand-light',
  }
  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2.5 text-sm',
  }
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'flex items-center justify-center gap-2 rounded-lg font-medium transition-colors',
        variants[variant],
        sizes[size],
        disabled && 'opacity-50 cursor-not-allowed',
        className,
      )}
    >
      {children}
    </button>
  )
}

interface StatusBadgeProps {
  status: 'available' | 'reserved' | 'sold'
  className?: string
}

const statusStyles = {
  available: 'bg-emerald-50 text-emerald-700',
  reserved: 'bg-amber-50 text-amber-700',
  sold: 'bg-stone-100 text-stone-500',
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const labels = {
    available: 'Disponible',
    reserved: 'Reservado',
    sold: 'Vendido',
  }
  return (
    <span
      className={cn(
        'inline-block rounded-full px-2.5 py-0.5 text-[11px] font-medium',
        statusStyles[status],
        className,
      )}
    >
      {labels[status]}
    </span>
  )
}

