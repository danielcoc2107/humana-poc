import type { ReactNode } from 'react'
import { HumanaHeader } from './HumanaHeader'
import { QuoteSummaryCard } from './QuoteSummaryCard'
import { QuoteStepper } from './QuoteStepper'

interface QuoteLayoutProps {
  title: string
  subtitle?: string
  currentStep: number
  children: ReactNode
  showSummary?: boolean
  asideSlot?: ReactNode
}

export function QuoteLayout({
  title,
  subtitle,
  currentStep,
  children,
  showSummary = true,
  asideSlot,
}: QuoteLayoutProps) {
  return (
    <main className="page-container quote-layout">
      <HumanaHeader />
      <QuoteStepper currentStep={currentStep} />
      <div className="content-grid">
        <section className="surface content-main">
          <div className="section-header">
            <h1>{title}</h1>
            {subtitle ? <p>{subtitle}</p> : null}
          </div>
          {children}
        </section>
        {showSummary ? (
          <aside className="surface content-aside">
            <QuoteSummaryCard />
            {asideSlot}
          </aside>
        ) : null}
      </div>
    </main>
  )
}
