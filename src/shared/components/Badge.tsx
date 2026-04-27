import type { HTMLAttributes } from 'react'

type BadgeVariant = 'core' | 'info' | 'warning' | 'success' | 'error'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

export function Badge({ variant = 'info', className = '', ...props }: BadgeProps) {
  const classes = ['badge', variant, className].filter(Boolean).join(' ')
  return <span className={classes} {...props} />
}
