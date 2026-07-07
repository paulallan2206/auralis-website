import { cn } from '@/lib/utils'

interface SectionLabelProps {
  children: React.ReactNode
  className?: string
}

export default function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <div className={cn('inline-flex items-center gap-2 mb-4', className)}>
      <span className="w-6 h-px bg-gradient-to-r from-indigo-500 to-cyan-500" />
      <span className="text-xs font-semibold tracking-[0.2em] uppercase text-indigo-400 font-body">
        {children}
      </span>
      <span className="w-6 h-px bg-gradient-to-l from-indigo-500 to-cyan-500" />
    </div>
  )
}
