import { useNavigate } from 'react-router-dom'
import { Button } from '../../../shared/components/Button'
import { Card } from '../../../shared/components/Card'
import { ActionFooter } from '../components/ActionFooter'
import { QuoteLayout } from '../components/QuoteLayout'
import { useQuoteDispatch, useQuoteState } from '../store/QuoteContext'

const actions = [
  {
    id: 'download',
    icon: 'PDF',
    title: 'Descargar cotizacion',
    description: '8.1 Descargar PDF resumido o completo y finalizar flujo.',
    route: '/quote/download',
    selectedValue: 'DOWNLOAD' as const,
  },
  {
    id: 'send',
    icon: 'ENV',
    title: 'Enviar cotizacion y dar seguimiento',
    description: '8.2 Login personal y 8.2.1 envio con seguimiento.',
    route: '/quote/send-login',
    selectedValue: 'SEND' as const,
  },
  {
    id: 'sale',
    icon: 'VTA',
    title: 'Iniciar venta',
    description: '8.3 Iniciar venta, login y etapa de venta.',
    route: '/quote/start-sale',
    selectedValue: 'SALE' as const,
  },
]

export function FinalActionPage() {
  const navigate = useNavigate()
  const dispatch = useQuoteDispatch()
  const { quoteData } = useQuoteState()

  return (
    <QuoteLayout
      title="Decision final: Que desea hacer?"
      subtitle="Elige la accion final oficial del diagrama."
      currentStep={8}
      asideSlot={
        <Card>
          <h3 style={{ marginTop: 0 }}>Resumen final</h3>
          <p>Cotizacion: {quoteData.quoteId}</p>
          <p>Cliente: {quoteData.holder.fullName || 'Pendiente'}</p>
          <p>Producto: {quoteData.selectedProduct?.name || 'N/A'}</p>
          <p>Plan: {quoteData.selectedPlan?.name || 'N/A'}</p>
          <p>Total: ${quoteData.totalPrice.toFixed(2)}</p>
          <p>Promociones: {quoteData.promotionsApplied.length}</p>
          <p>Estado: {quoteData.quoteStatus}</p>
        </Card>
      }
    >
      <div className="cards-grid cards-grid--three">
        {actions.map((action) => (
          <Card key={action.id}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                display: 'grid',
                placeItems: 'center',
                fontWeight: 800,
                color: '#fff',
                background: 'linear-gradient(130deg,#0079C8,#00B5E2)',
                marginBottom: 10,
              }}
            >
              {action.icon}
            </div>
            <h3 className="plan-title">{action.title}</h3>
            <p>{action.description}</p>
            <div style={{ marginTop: 12 }}>
              <Button
                type="button"
                onClick={() => {
                  dispatch({
                    type: 'SET_FINAL_ACTION_SELECTED',
                    payload: action.selectedValue,
                  })
                  navigate(action.route)
                }}
              >
                Ir
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <ActionFooter
        onBack={() => navigate('/quote/promotions')}
        onCancel={() => navigate('/quote/start')}
        cancelLabel="Volver al inicio"
      />
    </QuoteLayout>
  )
}
