import { Button } from '../../../shared/components/Button'
import { Card } from '../../../shared/components/Card'
import type { Beneficiary } from '../types/quote.types'

interface BeneficiaryCardProps {
  beneficiary: Beneficiary
  onEdit: (beneficiary: Beneficiary) => void
  onDelete: (id: string) => void
}

export function BeneficiaryCard({
  beneficiary,
  onEdit,
  onDelete,
}: BeneficiaryCardProps) {
  return (
    <Card>
      <div className="inline-row" style={{ justifyContent: 'space-between' }}>
        <h3 className="product-title">{beneficiary.fullName}</h3>
        <span className="badge info">{beneficiary.relationship}</span>
      </div>
      <p>
        Edad: {beneficiary.age ?? 'N/A'} | Sexo: {beneficiary.gender || 'N/A'}
      </p>
      <p>Condición especial: {beneficiary.specialCondition || 'No aplica'}</p>
      <div className="inline-row" style={{ marginTop: 10 }}>
        <Button type="button" variant="secondary" onClick={() => onEdit(beneficiary)}>
          Editar
        </Button>
        <Button type="button" variant="danger" onClick={() => onDelete(beneficiary.id)}>
          Eliminar
        </Button>
      </div>
    </Card>
  )
}
