import { BadgePercent } from 'lucide-react'
import { Card } from '../../../shared/components/Card'
import type { Promotion } from '../types/quote.types'
import { CoreBadge } from './CoreBadge'

interface PromotionCardProps {
  promotion: Promotion
  selected: boolean
  onToggle: (promotion: Promotion) => void
}

export function PromotionCard({ promotion, selected, onToggle }: PromotionCardProps) {
  return (
    <Card className="promo-banner">
      <div className="inline-row" style={{ justifyContent: 'space-between' }}>
        <div className="inline-row">
          <span className="icon-bubble">
            <BadgePercent size={16} />
          </span>
          <h3 className="plan-title">{promotion.title}</h3>
        </div>
        <CoreBadge source={promotion.source} />
      </div>
      <p>{promotion.description}</p>
      <div className="inline-row" style={{ marginTop: 10 }}>
        <span className="badge warning">{promotion.discountLabel}</span>
        <span className="badge info">Vigencia: {promotion.validUntil}</span>
        {promotion.automatic ? <span className="badge success">Automatica</span> : null}
      </div>
      <div style={{ marginTop: 12 }}>
        <label style={{ fontSize: '0.88rem', display: 'flex', gap: 8 }}>
          <input
            type="checkbox"
            checked={selected}
            disabled={promotion.automatic}
            onChange={() => onToggle(promotion)}
          />
          {promotion.automatic ? 'Aplicada automaticamente' : 'Aplicar promocion'}
        </label>
      </div>
    </Card>
  )
}
