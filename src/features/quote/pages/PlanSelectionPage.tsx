import { useNavigate } from 'react-router-dom'
import { Button } from '../../../shared/components/Button'
import { Card } from '../../../shared/components/Card'
import { ActionFooter } from '../components/ActionFooter'
import { InfoAlert } from '../components/InfoAlert'
import { QuoteLayout } from '../components/QuoteLayout'
import { useQuoteState } from '../store/QuoteContext'

export function PlanSelectionPage() {
  const navigate = useNavigate()
  const { quoteData } = useQuoteState()

  const plan = quoteData.selectedPlan
  const people = 1 + quoteData.beneficiaries.length + quoteData.dependents.length

  if (!plan) {
    return (
      <QuoteLayout
        title="Confirmación de plan"
        subtitle="Selecciona un plan para continuar la cotización."
        currentStep={4}
      >
        <InfoAlert
          type="warning"
          message="No se ha seleccionado un plan. Regresa para escoger uno."
        />
        <Button type="button" onClick={() => navigate('/quote/plans')}>
          Volver a planes
        </Button>
      </QuoteLayout>
    )
  }

  return (
    <QuoteLayout
      title="Plan seleccionado"
      subtitle="Confirma el plan y revisa el total consolidado."
      currentStep={4}
    >
      <Card>
        <h3 style={{ marginTop: 0 }}>{plan.name}</h3>
        <p>{plan.description}</p>
        <div className="inline-row" style={{ marginTop: 8 }}>
          <span className="badge core">Tarifa CORE</span>
          {plan.recommended ? <span className="badge success">Recomendado</span> : null}
        </div>
      </Card>

      <div className="cards-grid">
        <Card>
          <h3 style={{ marginTop: 0 }}>Datos de cotización</h3>
          <p>Producto: {quoteData.selectedProduct?.name || 'N/A'}</p>
          <p>Titular: {quoteData.holder.fullName || 'N/A'}</p>
          <p>Beneficiarios: {quoteData.beneficiaries.length}</p>
          <p>Dependientes: {quoteData.dependents.length}</p>
        </Card>
        <Card>
          <h3 style={{ marginTop: 0 }}>Resumen económico</h3>
          <p>Tarifa PVP por persona: ${(plan.monthlyPrice / people).toFixed(2)}</p>
          <p>Acumulado: ${plan.monthlyPrice.toFixed(2)}</p>
          <p>Impuestos: ${plan.taxes.toFixed(2)}</p>
          <p>
            <strong>Total final: ${quoteData.totalPrice.toFixed(2)}</strong>
          </p>
        </Card>
      </div>

      <Card>
        <h3 style={{ marginTop: 0 }}>Beneficios incluidos</h3>
        <ul className="list-plain">
          {plan.benefits.map((benefit) => (
            <li key={benefit}>{benefit}</li>
          ))}
        </ul>
      </Card>

      <ActionFooter
        onBack={() => navigate('/quote/plans')}
        onCancel={() => navigate('/quote/start')}
        cancelLabel="Volver al inicio"
        onContinue={() => navigate('/quote/compare-decision')}
        continueLabel="Evaluar comparacion"
      />
    </QuoteLayout>
  )
}
