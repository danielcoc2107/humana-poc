import { HeartPulse, ShieldCheck, Smile } from 'lucide-react'
import { Button } from '../../../shared/components/Button'
import { Card } from '../../../shared/components/Card'
import type { Product } from '../types/quote.types'
import { CoreBadge } from './CoreBadge'

interface ProductCardProps {
  product: Product
  selected?: boolean
  onSelect: (product: Product) => void
}

function getProductIcon(iconName: string) {
  if (iconName === 'smile') {
    return <Smile size={18} />
  }
  if (iconName === 'heart-protect') {
    return <HeartPulse size={18} />
  }
  return <ShieldCheck size={18} />
}

export function ProductCard({ product, selected = false, onSelect }: ProductCardProps) {
  return (
    <Card selected={selected}>
      <div className="inline-row" style={{ justifyContent: 'space-between' }}>
        <div className="inline-row">
          <span className="icon-bubble">{getProductIcon(product.iconName)}</span>
          <h3 className="product-title">{product.name}</h3>
        </div>
        <CoreBadge source={product.source} />
      </div>
      <p>{product.description}</p>
      <div className="inline-row" style={{ margin: '10px 0' }}>
        {product.tags.map((tag) => (
          <span className="badge success" key={tag}>
            {tag}
          </span>
        ))}
      </div>
      <p>
        <strong>Beneficio principal:</strong> {product.benefitHighlight}
      </p>
      <div style={{ marginTop: 12 }}>
        <Button type="button" onClick={() => onSelect(product)}>
          Seleccionar
        </Button>
      </div>
    </Card>
  )
}
