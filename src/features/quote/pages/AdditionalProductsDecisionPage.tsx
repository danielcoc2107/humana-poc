import { useNavigate } from 'react-router-dom'
import { Button } from '../../../shared/components/Button'
import { Card } from '../../../shared/components/Card'
import { ActionFooter } from '../components/ActionFooter'
import { QuoteLayout } from '../components/QuoteLayout'
import { useQuoteDispatch } from '../store/QuoteContext'

export function AdditionalProductsDecisionPage() {
  const navigate = useNavigate()
  const dispatch = useQuoteDispatch()

  const goWithAdditionalProducts = () => {
    dispatch({ type: 'SET_REQUESTS_ADDITIONAL_PRODUCTS', payload: true })
    navigate('/quote/additional-products')
  }

  const goWithoutAdditionalProducts = () => {
    dispatch({ type: 'SET_REQUESTS_ADDITIONAL_PRODUCTS', payload: false })
    navigate('/quote/promotions')
  }

  return (
    <QuoteLayout
      title="Decision: Solicita productos adicionales?"
      subtitle="Define si deseas incluir cross selling antes de visualizar promociones."
      currentStep={6}
    >
      <div className="cards-grid">
        <Card selectable onClick={goWithAdditionalProducts}>
          <h3 className="plan-title">Si, solicitar adicionales</h3>
          <p>Ir a 7. Seleccionar planes y beneficiarios para adicionales.</p>
          <div style={{ marginTop: 12 }}>
            <Button type="button" onClick={goWithAdditionalProducts}>
              Continuar con adicionales
            </Button>
          </div>
        </Card>
        <Card selectable onClick={goWithoutAdditionalProducts}>
          <h3 className="plan-title">No, continuar sin adicionales</h3>
          <p>Ir directo a 8. Visualizar promociones.</p>
          <div style={{ marginTop: 12 }}>
            <Button type="button" variant="secondary" onClick={goWithoutAdditionalProducts}>
              Ir a promociones
            </Button>
          </div>
        </Card>
      </div>

      <ActionFooter
        onBack={() => navigate('/quote/compare-decision')}
        onCancel={() => navigate('/quote/start')}
        cancelLabel="Volver al inicio"
      />
    </QuoteLayout>
  )
}
