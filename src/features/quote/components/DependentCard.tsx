import { Button } from '../../../shared/components/Button'
import { Card } from '../../../shared/components/Card'
import type { Dependent } from '../types/quote.types'

interface DependentCardProps {
  dependent: Dependent
  onEdit: (dependent: Dependent) => void
  onDelete: (id: string) => void
}

export function DependentCard({ dependent, onEdit, onDelete }: DependentCardProps) {
  return (
    <Card>
      <div className="inline-row" style={{ justifyContent: 'space-between' }}>
        <h3 className="product-title">Dependiente {dependent.id.slice(-4)}</h3>
        <span className="badge info">{dependent.relationship || 'Parentesco'}</span>
      </div>
      <p>
        Edad: {dependent.age ?? 'N/A'} | Sexo: {dependent.gender || 'N/A'}
      </p>
      <p>Tipo de discapacidad: {dependent.disabilityType || 'No aplica'}</p>
      <div className="inline-row" style={{ marginTop: 10 }}>
        <Button type="button" variant="secondary" onClick={() => onEdit(dependent)}>
          Editar
        </Button>
        <Button type="button" variant="danger" onClick={() => onDelete(dependent.id)}>
          Eliminar
        </Button>
      </div>
    </Card>
  )
}
