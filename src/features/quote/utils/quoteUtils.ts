import type { Promotion, QuoteState } from '../types/quote.types'

export const holderEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function generateId(prefix: string) {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return `${prefix}-${crypto.randomUUID()}`
  }
  return `${prefix}-${Date.now()}`
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('es-EC', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date)
}

export function calculatePromotionsDiscount(
  promotions: Promotion[],
  state: QuoteState,
) {
  const plan = state.quoteData.selectedPlan
  if (!plan) {
    return 0
  }

  const peopleCount =
    1 + state.quoteData.beneficiaries.length + state.quoteData.dependents.length
  const selectedProductId = state.quoteData.selectedProduct?.id
  const additionalIds = state.quoteData.additionalProducts.map((item) => item.id)

  return Number(
    promotions
      .reduce((discount, promotion) => {
        switch (promotion.id) {
          case 'promo-annual-10':
            return discount + plan.annualPrice * 0.1 * 0.083
          case 'promo-first-month':
            return discount + 25
          case 'promo-prosonrisas-extra':
            if (
              selectedProductId === 'prosonrisas' ||
              additionalIds.includes('add-prosonrisas')
            ) {
              return discount + 15
            }
            return discount
          case 'promo-family-3plus':
            return peopleCount > 3 ? discount + 35 : discount
          default:
            return discount
        }
      }, 0)
      .toFixed(2),
  )
}
