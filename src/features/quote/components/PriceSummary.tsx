import { Card } from '../../../shared/components/Card'

interface PriceSummaryProps {
  productName?: string
  includedPeople: number
  taxes: number
  discount: number
  total: number
}

export function PriceSummary({
  productName,
  includedPeople,
  taxes,
  discount,
  total,
}: PriceSummaryProps) {
  return (
    <Card>
      <h3 style={{ marginTop: 0 }}>Resumen económico</h3>
      <div className="summary-list">
        <div className="summary-item">
          <strong>Producto</strong>
          <span>{productName || 'Pendiente'}</span>
        </div>
        <div className="summary-item">
          <strong>Personas incluidas</strong>
          <span>{includedPeople}</span>
        </div>
        <div className="summary-item">
          <strong>Impuestos</strong>
          <span>${taxes.toFixed(2)}</span>
        </div>
        <div className="summary-item">
          <strong>Descuentos</strong>
          <span>${discount.toFixed(2)}</span>
        </div>
        <div className="summary-item">
          <strong>Total estimado</strong>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>
    </Card>
  )
}
