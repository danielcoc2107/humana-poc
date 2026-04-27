import type {
  AdditionalProduct,
  Beneficiary,
  Dependent,
  GeneratedDocuments,
  Holder,
  Plan,
  Product,
  Promotion,
  QuoteState,
  QuoteStatus,
  FollowUpStatus,
  SaleStatus,
} from '../types/quote.types'

export type QuoteAction =
  | { type: 'HYDRATE_STATE'; payload: QuoteState }
  | { type: 'RESET_QUOTE' }
  | { type: 'SET_HOLDER'; payload: Holder }
  | { type: 'SET_HOLDER_WITHOUT_BENEFITS'; payload: boolean }
  | { type: 'ADD_DEPENDENT'; payload: Dependent }
  | { type: 'UPDATE_DEPENDENT'; payload: Dependent }
  | { type: 'REMOVE_DEPENDENT'; payload: string }
  | { type: 'ADD_BENEFICIARY'; payload: Beneficiary }
  | { type: 'UPDATE_BENEFICIARY'; payload: Beneficiary }
  | { type: 'REMOVE_BENEFICIARY'; payload: string }
  | { type: 'SET_SELECTED_PRODUCT'; payload: Product }
  | { type: 'SET_SELECTED_PLAN'; payload: Plan }
  | { type: 'TOGGLE_COMPARED_PLAN'; payload: Plan }
  | { type: 'SET_COMPARED_PLANS'; payload: Plan[] }
  | { type: 'SET_REQUESTS_ADDITIONAL_PRODUCTS'; payload: boolean }
  | { type: 'TOGGLE_ADDITIONAL_PRODUCT'; payload: AdditionalProduct }
  | { type: 'SET_PROMOTIONS_VIEWED'; payload: boolean }
  | { type: 'SET_PROMOTIONS_APPLIED'; payload: Promotion[] }
  | {
      type: 'SET_FINAL_ACTION_SELECTED'
      payload: 'DOWNLOAD' | 'SEND' | 'SALE' | null
    }
  | { type: 'SET_DISCOUNT'; payload: number }
  | {
      type: 'SET_GENERATED_DOCUMENT'
      payload: {
        key: keyof GeneratedDocuments
        value: boolean
      }
    }
  | { type: 'SET_QUOTE_STATUS'; payload: QuoteStatus }
  | { type: 'SET_FOLLOW_UP_STATUS'; payload: FollowUpStatus }
  | { type: 'SET_SALE_STATUS'; payload: SaleStatus }
