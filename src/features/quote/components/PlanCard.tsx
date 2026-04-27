import { BadgeCheck, CheckCircle2, ShieldCheck } from 'lucide-react'
import { Button } from '../../../shared/components/Button'
import { Card } from '../../../shared/components/Card'
import type { Plan } from '../types/quote.types'
import { CoreBadge } from './CoreBadge'

interface PlanCardProps {
  plan: Plan
  selected: boolean
  compared: boolean
  onSelect: (plan: Plan) => void
  onToggleCompare: (plan: Plan) => void
}

export function PlanCard({
  plan,
  selected,
  compared,
  onSelect,
  onToggleCompare,
}: PlanCardProps) {
  return (
    <Card
      selected={selected}
      className={plan.recommended ? 'plan-card--recommended' : ''}
    >
      <div className="inline-row" style={{ justifyContent: 'space-between' }}>
        <div className="inline-row">
          <span className="icon-bubble">
            <ShieldCheck size={18} />
          </span>
          <h3 className="plan-title">{plan.name}</h3>
        </div>
        <div className="inline-row">
          <CoreBadge source={plan.source} />
          {plan.recommended ? (
            <span className="badge success">
              <BadgeCheck size={13} />
              Recomendado
            </span>
          ) : null}
        </div>
      </div>
      <p>{plan.description}</p>
      <div className="price-kpi" style={{ marginTop: 10 }}>
        <div className="card">
          Mensual
          <span className="kpi-value">${plan.monthlyPrice.toFixed(2)}</span>
        </div>
        <div className="card">
          Anual
          <span className="kpi-value">${plan.annualPrice.toFixed(2)}</span>
        </div>
        <div className="card">
          Impuestos
          <span className="kpi-value">${plan.taxes.toFixed(2)}</span>
        </div>
      </div>
      {plan.discount > 0 ? (
        <div style={{ marginTop: 10 }}>
          <span className="badge warning">Descuento {plan.discount}%</span>
        </div>
      ) : null}
      <ul className="list-plain" style={{ marginTop: 10 }}>
        {plan.benefits.slice(0, 5).map((benefit) => (
          <li key={benefit} className="benefit-item">
            <CheckCircle2 size={14} />
            {benefit}
          </li>
        ))}
      </ul>
      <div className="inline-row" style={{ marginTop: 12, justifyContent: 'space-between' }}>
        <Button type="button" onClick={() => onSelect(plan)}>
          Seleccionar plan
        </Button>
        <label style={{ fontSize: '0.86rem', display: 'flex', gap: 6 }}>
          <input
            type="checkbox"
            checked={compared}
            onChange={() => onToggleCompare(plan)}
          />
          Comparar
        </label>
      </div>
    </Card>
  )
}
