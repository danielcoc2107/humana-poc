import { useNavigate } from 'react-router-dom'
import { Button } from '../../../shared/components/Button'
import { Card } from '../../../shared/components/Card'
import { ActionFooter } from '../components/ActionFooter'
import { InfoAlert } from '../components/InfoAlert'
import { QuoteLayout } from '../components/QuoteLayout'
import { useQuoteState } from '../store/QuoteContext'

export function CompareDecisionPage() {
  const navigate = useNavigate()
  const { quoteData } = useQuoteState()

  if (!quoteData.selectedPlan) {
    return (
      <QuoteLayout
        title="Decision de comparacion"
        subtitle="Primero debes seleccionar un plan a cotizar."
        currentStep={5}
      >
        <InfoAlert
          type="warning"
          message="No hay plan seleccionado. Regresa al paso de seleccion de plan."
        />
        <Button type="button" onClick={() => navigate('/quote/plans')}>
          Volver a planes
        </Button>
      </QuoteLayout>
    )
  }

  return (
    <QuoteLayout
      title="Decision: Quiere comparar?"
      subtitle="Define si deseas comparar planes o continuar con el flujo comercial."
      currentStep={5}
    >
      <Card>
        <h3 style={{ marginTop: 0 }}>Plan elegido para cotizar</h3>
        <p>{quoteData.selectedPlan.name}</p>
        <p>Total estimado: ${quoteData.totalPrice.toFixed(2)}</p>
      </Card>

      <div className="cards-grid">
        <Card selectable onClick={() => navigate('/quote/compare')}>
          <h3 className="plan-title">Si, quiero comparar</h3>
          <p>Ir a 6.1 Seleccionar planes a comparar.</p>
          <div style={{ marginTop: 12 }}>
            <Button type="button" variant="secondary" onClick={() => navigate('/quote/compare')}>
              Ir a comparativo
            </Button>
          </div>
        </Card>
        <Card selectable onClick={() => navigate('/quote/additional-products-decision')}>
          <h3 className="plan-title">No, continuar</h3>
          <p>Ir a decision de productos adicionales.</p>
          <div style={{ marginTop: 12 }}>
            <Button
              type="button"
              onClick={() => navigate('/quote/additional-products-decision')}
            >
              Continuar flujo
            </Button>
          </div>
        </Card>
      </div>

      <ActionFooter
        onBack={() => navigate('/quote/plan-selection')}
        onCancel={() => navigate('/quote/start')}
        cancelLabel="Volver al inicio"
      />
    </QuoteLayout>
  )
}
