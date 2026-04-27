import { useNavigate } from 'react-router-dom'
import { Button } from '../../../shared/components/Button'
import { Card } from '../../../shared/components/Card'
import { QuoteLayout } from '../components/QuoteLayout'
import { useQuoteDispatch, useQuoteState } from '../store/QuoteContext'

export function EndPage() {
  const navigate = useNavigate()
  const dispatch = useQuoteDispatch()
  const { quoteData } = useQuoteState()

  return (
    <QuoteLayout
      title="Fin del flujo"
      subtitle="La ruta del diagrama se completo correctamente en esta PoC."
      currentStep={8}
      showSummary={false}
    >
      <Card>
        <h3 style={{ marginTop: 0 }}>Resultado</h3>
        <p>Cotizacion: {quoteData.quoteId}</p>
        <p>Estado cotizacion: {quoteData.quoteStatus}</p>
        <p>Estado seguimiento: {quoteData.followUpStatus}</p>
        <p>Estado venta: {quoteData.saleStatus}</p>
      </Card>

      <div className="inline-row">
        <Button
          type="button"
          onClick={() => {
            dispatch({ type: 'RESET_QUOTE' })
            navigate('/quote/start')
          }}
        >
          Iniciar nueva cotizacion
        </Button>
      </div>
    </QuoteLayout>
  )
}
