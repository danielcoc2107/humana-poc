import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  subtitle?: string
  rightSlot?: ReactNode
}

export function PageHeader({ title, subtitle, rightSlot }: PageHeaderProps) {
  return (
    <header className="header surface">
      <div className="brand">
        <div className="brand__seal" />
        <div>
          <h1 className="brand__title">{title}</h1>
          {subtitle ? <p className="brand__subtitle">{subtitle}</p> : null}
        </div>
      </div>
      {rightSlot}
    </header>
  )
}
