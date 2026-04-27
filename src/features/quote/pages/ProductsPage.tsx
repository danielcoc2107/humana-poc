import { useNavigate } from 'react-router-dom'
import { ActionFooter } from '../components/ActionFooter'
import { InfoAlert } from '../components/InfoAlert'
import { ProductCard } from '../components/ProductCard'
import { QuoteLayout } from '../components/QuoteLayout'
import { productsMock } from '../mock/productsMock'
import { useQuoteDispatch, useQuoteState } from '../store/QuoteContext'
import type { Product } from '../types/quote.types'

export function ProductsPage() {
  const navigate = useNavigate()
  const dispatch = useQuoteDispatch()
  const { quoteData } = useQuoteState()

  const selectProduct = (product: Product) => {
    dispatch({ type: 'SET_SELECTED_PRODUCT', payload: product })
    navigate('/quote/product-selection')
  }

  return (
    <QuoteLayout
      title="Productos disponibles"
      subtitle="Productos disponibles según datos del titular y beneficiarios."
      currentStep={3}
    >
      <InfoAlert
        type="info"
        title="Consultando CORE"
        message="Información de productos y elegibilidad simulada desde CORE."
      />

      <div className="cards-grid cards-grid--three">
        {productsMock.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            selected={quoteData.selectedProduct?.id === product.id}
            onSelect={selectProduct}
          />
        ))}
      </div>

      <ActionFooter
        onBack={() =>
          navigate(
            quoteData.holderWithoutBenefits.enabled
              ? '/quote/dependents'
              : '/quote/beneficiaries',
          )
        }
        onCancel={() => navigate('/quote/start')}
        cancelLabel="Volver al inicio"
        onContinue={() =>
          quoteData.selectedProduct
            ? navigate('/quote/product-selection')
            : navigate('/quote/products')
        }
        continueDisabled={!quoteData.selectedProduct}
      />
    </QuoteLayout>
  )
}
