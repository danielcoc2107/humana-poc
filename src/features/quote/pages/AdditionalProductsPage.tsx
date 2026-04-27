import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '../../../shared/components/Card'
import { ActionFooter } from '../components/ActionFooter'
import { QuoteLayout } from '../components/QuoteLayout'
import { additionalProductsMock } from '../mock/quoteMockData'
import { useQuoteDispatch, useQuoteState } from '../store/QuoteContext'
import type { AdditionalProduct } from '../types/quote.types'

export function AdditionalProductsPage() {
  const navigate = useNavigate()
  const dispatch = useQuoteDispatch()
  const { quoteData } = useQuoteState()

  useEffect(() => {
    dispatch({ type: 'SET_REQUESTS_ADDITIONAL_PRODUCTS', payload: true })
  }, [dispatch])

  const isSelected = (productId: string) =>
    quoteData.additionalProducts.some((product) => product.id === productId)

  const basePlanTotal = quoteData.selectedPlan?.totalWithTaxes ?? 0
  const additionalTotal = quoteData.additionalProducts.reduce(
    (sum, product) => sum + product.price,
    0,
  )

  const toggleProduct = (product: AdditionalProduct) => {
    dispatch({ type: 'TOGGLE_ADDITIONAL_PRODUCT', payload: product })
  }

  return (
    <QuoteLayout
      title="7. Seleccionar planes y beneficiarios"
      subtitle="Seleccion de productos adicionales para cross selling."
      currentStep={6}
    >
      <div className="cards-grid cards-grid--one">
        {additionalProductsMock.map((product) => (
          <Card
            key={product.id}
            selectable
            selected={isSelected(product.id)}
            onClick={() => toggleProduct(product)}
          >
            <div className="inline-row" style={{ justifyContent: 'space-between' }}>
              <h3 className="plan-title">{product.name}</h3>
              <span className="badge warning">{product.badge}</span>
            </div>
            <p>{product.description}</p>
            <p>Precio adicional: ${product.price.toFixed(2)}</p>
            <p>Beneficiarios aplicables: {product.applicableBeneficiaries}</p>
            <label style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <input
                type="checkbox"
                checked={isSelected(product.id)}
                onClick={(event) => event.stopPropagation()}
                onChange={() => toggleProduct(product)}
              />
              Seleccionar producto adicional
            </label>
          </Card>
        ))}
      </div>

      <Card>
        <h3 style={{ marginTop: 0 }}>Impacto en total</h3>
        <p>Total plan base: ${basePlanTotal.toFixed(2)}</p>
        <p>Total adicionales: ${additionalTotal.toFixed(2)}</p>
        <p>
          <strong>Total actual estimado: ${quoteData.totalPrice.toFixed(2)}</strong>
        </p>
      </Card>

      <ActionFooter
        onBack={() => navigate('/quote/additional-products-decision')}
        onCancel={() => navigate('/quote/start')}
        cancelLabel="Volver al inicio"
        onContinue={() => navigate('/quote/promotions')}
        continueLabel="Visualizar promociones"
      />
    </QuoteLayout>
  )
}
