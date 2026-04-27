import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { ActionFooter } from '../components/ActionFooter'
import { InfoAlert } from '../components/InfoAlert'
import { PlanCard } from '../components/PlanCard'
import { PriceSummary } from '../components/PriceSummary'
import { QuoteLayout } from '../components/QuoteLayout'
import { plansMock } from '../mock/plansMock'
import { useQuoteDispatch, useQuoteState } from '../store/QuoteContext'
import type { Plan } from '../types/quote.types'

export function PlansPage() {
  const navigate = useNavigate()
  const dispatch = useQuoteDispatch()
  const { quoteData } = useQuoteState()

  const displayedPlans = useMemo(() => {
    if (!quoteData.selectedProduct) {
      return plansMock
    }

    const filtered = plansMock.filter(
      (plan) => plan.productId === quoteData.selectedProduct?.id,
    )

    return filtered.length >= 2 ? filtered : plansMock
  }, [quoteData.selectedProduct])

  const includedPeople =
    1 + quoteData.beneficiaries.length + quoteData.dependents.length

  const selectPlan = (plan: Plan) => {
    dispatch({ type: 'SET_SELECTED_PLAN', payload: plan })
    navigate('/quote/plan-selection')
  }

  return (
    <QuoteLayout
      title="Planes disponibles"
      subtitle="Tarifas calculadas según producto, titular y beneficiarios."
      currentStep={4}
      asideSlot={
        <PriceSummary
          productName={quoteData.selectedProduct?.name}
          includedPeople={includedPeople}
          taxes={quoteData.taxes}
          discount={quoteData.discount}
          total={quoteData.totalPrice}
        />
      }
    >
      <InfoAlert
        type="info"
        title="Tarifas CORE"
        message="Valores de prima e impuestos calculados en simulación CORE."
      />

      <div className="cards-grid cards-grid--one">
        {displayedPlans.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            selected={quoteData.selectedPlan?.id === plan.id}
            compared={quoteData.comparedPlans.some((item) => item.id === plan.id)}
            onSelect={selectPlan}
            onToggleCompare={(selectedPlan) =>
              dispatch({ type: 'TOGGLE_COMPARED_PLAN', payload: selectedPlan })
            }
          />
        ))}
      </div>

      <ActionFooter
        onBack={() => navigate('/quote/product-selection')}
        onCancel={() => navigate('/quote/start')}
        cancelLabel="Volver al inicio"
      />
    </QuoteLayout>
  )
}
