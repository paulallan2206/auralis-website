import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'indigo' | 'cyan' | 'violet' | 'gray'
  className?: string
}

const variants = {
  indigo: 'bg-indigo-600/10 text-indigo-400 border-indigo-500/20',
  cyan: 'bg-cyan-600/10 text-cyan-400 border-cyan-500/20',
  violet: 'bg-violet-600/10 text-violet-400 border-violet-500/20',
  gray: 'bg-white/5 text-navy-400 border-white/10',
}

export default function Badge({ children, variant = 'indigo', className }: BadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border font-body',
      variants[variant],
      className
    )}>
      {children}
    </span>
  )
}
