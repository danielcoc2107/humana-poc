import type { HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  selectable?: boolean
  selected?: boolean
}

export function Card({
  selectable = false,
  selected = false,
  className = '',
  ...props
}: CardProps) {
  const classes = [
    'card',
    selectable ? 'card--selectable' : '',
    selected ? 'card--selected' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return <div className={classes} {...props} />
}
