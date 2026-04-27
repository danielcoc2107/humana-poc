import { useNavigate } from 'react-router-dom'
import { Button } from '../../../shared/components/Button'
import { Card } from '../../../shared/components/Card'
import { ActionFooter } from '../components/ActionFooter'
import { InfoAlert } from '../components/InfoAlert'
import { QuoteLayout } from '../components/QuoteLayout'
import { useQuoteDispatch, useQuoteState } from '../store/QuoteContext'

export function StartSalePage() {
  const navigate = useNavigate()
  const dispatch = useQuoteDispatch()
  const { quoteData } = useQuoteState()

  return (
    <QuoteLayout
      title="8.3 Dar clic en Iniciar Venta"
      subtitle="La cotizacion esta lista para iniciar la etapa de venta."
      currentStep={9}
    >
      <Card>
        <h3 style={{ marginTop: 0 }}>Resumen de cotizacion seleccionada</h3>
        <p>Cotizacion: {quoteData.quoteId}</p>
        <p>Cliente: {quoteData.holder.fullName || 'Pendiente'}</p>
        <p>Producto: {quoteData.selectedProduct?.name || 'N/A'}</p>
        <p>Plan: {quoteData.selectedPlan?.name || 'N/A'}</p>
        <p>
          <strong>Total: ${quoteData.totalPrice.toFixed(2)}</strong>
        </p>
      </Card>

      <InfoAlert type="success" message="Estado: lista para iniciar venta." />

      <Button
        type="button"
        onClick={() => {
          dispatch({ type: 'SET_SALE_STATUS', payload: 'READY' })
          navigate('/quote/sale-login')
        }}
      >
        Iniciar venta
      </Button>

      <ActionFooter
        onBack={() => navigate('/quote/final-action')}
        onCancel={() => navigate('/quote/start')}
        cancelLabel="Volver al inicio"
      />
    </QuoteLayout>
  )
}
