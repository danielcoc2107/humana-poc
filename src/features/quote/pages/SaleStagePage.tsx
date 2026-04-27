import { useNavigate } from 'react-router-dom'
import { Card } from '../../../shared/components/Card'
import { ActionFooter } from '../components/ActionFooter'
import { InfoAlert } from '../components/InfoAlert'
import { QuoteLayout } from '../components/QuoteLayout'
import { useQuoteDispatch, useQuoteState } from '../store/QuoteContext'

const nextSteps = [
  'Validar informacion contractual',
  'Registrar gestion comercial',
  'Consolidar expediente inicial',
  'Enviar informacion al CORE',
]

export function SaleStagePage() {
  const navigate = useNavigate()
  const dispatch = useQuoteDispatch()
  const { quoteData } = useQuoteState()

  const finalizeFlow = () => {
    dispatch({ type: 'SET_SALE_STATUS', payload: 'STARTED' })
    navigate('/quote/end')
  }

  return (
    <QuoteLayout
      title="ETAPA DE VENTA"
      subtitle="La venta fue iniciada correctamente dentro del alcance de la PoC."
      currentStep={9}
    >
      <Card>
        <h3 style={{ marginTop: 0 }}>Resumen de venta</h3>
        <p>Codigo de cotizacion: {quoteData.quoteId}</p>
        <p>Cliente: {quoteData.holder.fullName || 'Pendiente'}</p>
        <p>Producto: {quoteData.selectedProduct?.name || 'N/A'}</p>
        <p>Plan: {quoteData.selectedPlan?.name || 'N/A'}</p>
        <p>
          <strong>Total: ${quoteData.totalPrice.toFixed(2)}</strong>
        </p>
      </Card>

      <InfoAlert type="success" message="Venta iniciada correctamente." />

      <Card>
        <h3 style={{ marginTop: 0 }}>Siguientes pasos visuales</h3>
        <ol className="list-plain">
          {nextSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </Card>

      <InfoAlert
        type="info"
        message="Esta etapa representa el inicio de venta. El flujo posterior detallado queda fuera del alcance de esta PoC."
      />

      <ActionFooter
        onBack={() => navigate('/quote/sale-login')}
        onCancel={() => navigate('/quote/start')}
        cancelLabel="Volver al inicio"
        onContinue={finalizeFlow}
        continueLabel="Finalizar flujo"
      />
    </QuoteLayout>
  )
}
