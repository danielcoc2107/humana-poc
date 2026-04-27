import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '../../../shared/components/Card'
import { ActionFooter } from '../components/ActionFooter'
import { PromotionCard } from '../components/PromotionCard'
import { QuoteLayout } from '../components/QuoteLayout'
import { promotionsMock } from '../mock/promotionsMock'
import { useQuoteDispatch, useQuoteState } from '../store/QuoteContext'
import type { Promotion } from '../types/quote.types'
import { calculatePromotionsDiscount } from '../utils/quoteUtils'

export function PromotionsPage() {
  const navigate = useNavigate()
  const dispatch = useQuoteDispatch()
  const state = useQuoteState()
  const { quoteData } = state

  useEffect(() => {
    dispatch({ type: 'SET_PROMOTIONS_VIEWED', payload: true })
  }, [dispatch])

  const automaticIds = useMemo(
    () => promotionsMock.filter((promotion) => promotion.automatic).map((promotion) => promotion.id),
    [],
  )

  const [selectedIds, setSelectedIds] = useState<string[]>(
    quoteData.promotionsApplied.length
      ? quoteData.promotionsApplied.map((promotion) => promotion.id)
      : automaticIds,
  )

  const togglePromotion = (promotion: Promotion) => {
    if (promotion.automatic) {
      return
    }

    setSelectedIds((prev) =>
      prev.includes(promotion.id)
        ? prev.filter((id) => id !== promotion.id)
        : [...prev, promotion.id],
    )
  }

  const selectedPromotions = promotionsMock.filter((promotion) =>
    selectedIds.includes(promotion.id),
  )
  const discount = calculatePromotionsDiscount(selectedPromotions, state)
  const totalBefore =
    (quoteData.selectedPlan?.totalWithTaxes ?? 0) +
    quoteData.additionalProducts.reduce((sum, product) => sum + product.price, 0)
  const totalAfter = Math.max(totalBefore - discount, 0)

  return (
    <QuoteLayout
      title="Promociones disponibles"
      subtitle="Promociones configuradas por administrador para esta cotización."
      currentStep={7}
    >
      <div className="inline-row">
        <span className="badge info">Configurado por administrador</span>
      </div>
      <div className="cards-grid cards-grid--one">
        {promotionsMock.map((promotion) => (
          <PromotionCard
            key={promotion.id}
            promotion={promotion}
            selected={selectedIds.includes(promotion.id)}
            onToggle={togglePromotion}
          />
        ))}
      </div>

      <Card>
        <h3 style={{ marginTop: 0 }}>Resumen del descuento aplicado</h3>
        <p>Total antes de promociones: ${totalBefore.toFixed(2)}</p>
        <p>Descuento aplicado: ${discount.toFixed(2)}</p>
        <p>
          <strong>Total después de promociones: ${totalAfter.toFixed(2)}</strong>
        </p>
      </Card>

      <ActionFooter
        onBack={() =>
          navigate(
            quoteData.requestsAdditionalProducts
              ? '/quote/additional-products'
              : '/quote/additional-products-decision',
          )
        }
        onCancel={() => navigate('/quote/start')}
        cancelLabel="Volver al inicio"
        onContinue={() => {
          dispatch({ type: 'SET_PROMOTIONS_APPLIED', payload: selectedPromotions })
          dispatch({ type: 'SET_DISCOUNT', payload: discount })
          navigate('/quote/final-action')
        }}
      />
    </QuoteLayout>
  )
}
