import { initialQuoteState } from '../mock/quoteMockData'
import type { QuoteState } from '../types/quote.types'
import type { QuoteAction } from './quoteTypes'

function roundMoney(value: number) {
  return Number(value.toFixed(2))
}

function recalculateState(state: QuoteState): QuoteState {
  const planTotal = state.quoteData.selectedPlan?.totalWithTaxes ?? 0
  const planTaxes = state.quoteData.selectedPlan?.taxes ?? 0
  const additional = state.quoteData.additionalProducts.reduce(
    (sum, product) => sum + product.price,
    0,
  )
  const subtotal = planTotal + additional
  const totalPrice = Math.max(subtotal - state.quoteData.discount, 0)

  return {
    ...state,
    quoteData: {
      ...state.quoteData,
      taxes: roundMoney(planTaxes),
      totalPrice: roundMoney(totalPrice),
    },
  }
}

export function quoteReducer(state: QuoteState, action: QuoteAction): QuoteState {
  switch (action.type) {
    case 'HYDRATE_STATE':
      return recalculateState(action.payload)

    case 'RESET_QUOTE':
      return { ...initialQuoteState }

    case 'SET_HOLDER':
      return {
        ...state,
        quoteData: {
          ...state.quoteData,
          holder: action.payload,
        },
      }

    case 'SET_HOLDER_WITHOUT_BENEFITS':
      return {
        ...state,
        quoteData: {
          ...state.quoteData,
          holderWithoutBenefits: { enabled: action.payload },
        },
      }

    case 'ADD_DEPENDENT':
      return {
        ...state,
        quoteData: {
          ...state.quoteData,
          dependents: [...state.quoteData.dependents, action.payload],
        },
      }

    case 'UPDATE_DEPENDENT':
      return {
        ...state,
        quoteData: {
          ...state.quoteData,
          dependents: state.quoteData.dependents.map((dependent) =>
            dependent.id === action.payload.id ? action.payload : dependent,
          ),
        },
      }

    case 'REMOVE_DEPENDENT':
      return {
        ...state,
        quoteData: {
          ...state.quoteData,
          dependents: state.quoteData.dependents.filter(
            (dependent) => dependent.id !== action.payload,
          ),
        },
      }

    case 'ADD_BENEFICIARY':
      return {
        ...state,
        quoteData: {
          ...state.quoteData,
          beneficiaries: [...state.quoteData.beneficiaries, action.payload],
        },
      }

    case 'UPDATE_BENEFICIARY':
      return {
        ...state,
        quoteData: {
          ...state.quoteData,
          beneficiaries: state.quoteData.beneficiaries.map((beneficiary) =>
            beneficiary.id === action.payload.id ? action.payload : beneficiary,
          ),
        },
      }

    case 'REMOVE_BENEFICIARY':
      return {
        ...state,
        quoteData: {
          ...state.quoteData,
          beneficiaries: state.quoteData.beneficiaries.filter(
            (beneficiary) => beneficiary.id !== action.payload,
          ),
        },
      }

    case 'SET_SELECTED_PRODUCT':
      return {
        ...state,
        quoteData: {
          ...state.quoteData,
          selectedProduct: action.payload,
          quoteStatus: 'PRODUCT_SELECTED',
        },
      }

    case 'SET_SELECTED_PLAN':
      return recalculateState({
        ...state,
        quoteData: {
          ...state.quoteData,
          selectedPlan: action.payload,
          quoteStatus: 'PLAN_SELECTED',
        },
      })

    case 'TOGGLE_COMPARED_PLAN': {
      const alreadySelected = state.quoteData.comparedPlans.find(
        (plan) => plan.id === action.payload.id,
      )

      if (alreadySelected) {
        return {
          ...state,
          quoteData: {
            ...state.quoteData,
            comparedPlans: state.quoteData.comparedPlans.filter(
              (plan) => plan.id !== action.payload.id,
            ),
          },
        }
      }

      if (state.quoteData.comparedPlans.length >= 3) {
        return {
          ...state,
          quoteData: {
            ...state.quoteData,
            comparedPlans: [...state.quoteData.comparedPlans.slice(1), action.payload],
          },
        }
      }

      return {
        ...state,
        quoteData: {
          ...state.quoteData,
          comparedPlans: [...state.quoteData.comparedPlans, action.payload],
        },
      }
    }

    case 'SET_COMPARED_PLANS':
      return {
        ...state,
        quoteData: {
          ...state.quoteData,
          comparedPlans: action.payload.slice(0, 3),
        },
      }

    case 'SET_REQUESTS_ADDITIONAL_PRODUCTS':
      return recalculateState({
        ...state,
        quoteData: {
          ...state.quoteData,
          requestsAdditionalProducts: action.payload,
          additionalProducts: action.payload ? state.quoteData.additionalProducts : [],
        },
      })

    case 'TOGGLE_ADDITIONAL_PRODUCT': {
      const exists = state.quoteData.additionalProducts.some(
        (product) => product.id === action.payload.id,
      )

      const updatedProducts = exists
        ? state.quoteData.additionalProducts.filter(
            (product) => product.id !== action.payload.id,
          )
        : [...state.quoteData.additionalProducts, action.payload]

      return recalculateState({
        ...state,
        quoteData: {
          ...state.quoteData,
          additionalProducts: updatedProducts,
        },
      })
    }

    case 'SET_PROMOTIONS_VIEWED':
      return {
        ...state,
        quoteData: {
          ...state.quoteData,
          promotionsViewed: action.payload,
        },
      }

    case 'SET_PROMOTIONS_APPLIED':
      return recalculateState({
        ...state,
        quoteData: {
          ...state.quoteData,
          promotionsApplied: action.payload,
          quoteStatus: 'PROMOTIONS_APPLIED',
        },
      })

    case 'SET_FINAL_ACTION_SELECTED':
      return {
        ...state,
        quoteData: {
          ...state.quoteData,
          finalActionSelected: action.payload,
        },
      }

    case 'SET_DISCOUNT':
      return recalculateState({
        ...state,
        quoteData: {
          ...state.quoteData,
          discount: roundMoney(action.payload),
        },
      })

    case 'SET_GENERATED_DOCUMENT':
      return {
        ...state,
        quoteData: {
          ...state.quoteData,
          generatedDocuments: {
            ...state.quoteData.generatedDocuments,
            [action.payload.key]: action.payload.value,
          },
        },
      }

    case 'SET_QUOTE_STATUS':
      return {
        ...state,
        quoteData: {
          ...state.quoteData,
          quoteStatus: action.payload,
        },
      }

    case 'SET_FOLLOW_UP_STATUS':
      return {
        ...state,
        quoteData: {
          ...state.quoteData,
          followUpStatus: action.payload,
        },
      }

    case 'SET_SALE_STATUS':
      return {
        ...state,
        quoteData: {
          ...state.quoteData,
          saleStatus: action.payload,
        },
      }

    default:
      return state
  }
}
