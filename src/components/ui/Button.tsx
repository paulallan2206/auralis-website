'use client'

import { forwardRef } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  loading?: boolean
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
}

const variants = {
  primary: 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white hover:shadow-glow-indigo hover:scale-[1.02] active:scale-[0.98]',
  secondary: 'bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20',
  ghost: 'text-navy-300 hover:text-white hover:bg-white/5',
  outline: 'border border-indigo-500/50 text-indigo-400 hover:bg-indigo-600/10 hover:border-indigo-500',
}

const sizes = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-6 py-3 text-sm gap-2',
  lg: 'px-8 py-4 text-base gap-2.5',
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', href, loading, icon, iconPosition = 'right', className, children, disabled, ...props }, ref) => {
    const classes = cn(
      'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 font-body focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
      variants[variant],
      sizes[size],
      (disabled || loading) && 'opacity-50 cursor-not-allowed pointer-events-none',
      className
    )

    const content = (
      <>
        {loading && <Loader2 className="w-4 h-4 animate-spin" />}
        {!loading && icon && iconPosition === 'left' && icon}
        {children}
        {!loading && icon && iconPosition === 'right' && icon}
      </>
    )

    if (href) {
      return <Link href={href} className={classes}>{content}</Link>
    }

    return (
      <button ref={ref} className={classes} disabled={disabled || loading} {...props}>
        {content}
      </button>
    )
  }
)

Button.displayName = 'Button'
export default Button
