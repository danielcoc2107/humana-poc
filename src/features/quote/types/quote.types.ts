export type QuoteSource =
  | 'CORE'
  | 'REGISTRO_CIVIL'
  | 'SRI'
  | 'ADMIN_CONFIG'
  | 'SIMULADO'

export type QuoteStatus =
  | 'DRAFT'
  | 'HOLDER_VALIDATED'
  | 'PRODUCT_SELECTED'
  | 'PLAN_SELECTED'
  | 'PROMOTIONS_APPLIED'
  | 'SENT'
  | 'SALE_STARTED'

export type FollowUpStatus =
  | 'PENDING'
  | 'SENT_EMAIL'
  | 'SENT_SMS'
  | 'SENT_BOTH'
  | 'OPEN_PENDING'
  | 'COMMERCIAL_FOLLOW_UP'

export type SaleStatus = 'PENDING' | 'READY' | 'IN_PROGRESS' | 'STARTED'

export interface Holder {
  documentType: string
  documentNumber: string
  fullName: string
  age: number | null
  gender: string
  province: string
  email: string
  phone: string
}

export interface HolderWithoutBenefits {
  enabled: boolean
}

export interface Dependent {
  id: string
  age: number | null
  gender: string
  relationship: string
  disabilityType: string
}

export interface Beneficiary {
  id: string
  fullName: string
  age: number | null
  gender: string
  relationship: string
  specialCondition: string
  email?: string
  phone?: string
}

export interface Product {
  id: string
  name: string
  description: string
  category: string
  available: boolean
  source: 'CORE'
  tags: string[]
  iconName: string
  benefitHighlight: string
}

export interface Plan {
  id: string
  productId: string
  name: string
  description: string
  monthlyPrice: number
  annualPrice: number
  taxes: number
  totalWithTaxes: number
  benefits: string[]
  coverageHighlights: string[]
  deductible: string
  recommended: boolean
  discount: number
  source: 'CORE'
}

export interface Promotion {
  id: string
  title: string
  description: string
  discountLabel: string
  validUntil: string
  appliesTo: string
  automatic: boolean
  source: 'ADMIN_CONFIG'
}

export interface AdditionalProduct {
  id: string
  name: string
  description: string
  price: number
  applicableBeneficiaries: string
  badge: string
}

export interface GeneratedDocuments {
  summaryPdf: boolean
  fullPdf: boolean
  comparativePdf: boolean
}

export interface QuoteData {
  quoteId: string
  channel: string
  userRole: string
  holder: Holder
  holderWithoutBenefits: HolderWithoutBenefits
  dependents: Dependent[]
  beneficiaries: Beneficiary[]
  selectedProduct: Product | null
  selectedPlan: Plan | null
  comparedPlans: Plan[]
  requestsAdditionalProducts: boolean | null
  additionalProducts: AdditionalProduct[]
  promotionsViewed: boolean
  promotionsApplied: Promotion[]
  finalActionSelected: 'DOWNLOAD' | 'SEND' | 'SALE' | null
  quoteStatus: QuoteStatus
  totalPrice: number
  taxes: number
  discount: number
  generatedDocuments: GeneratedDocuments
  followUpStatus: FollowUpStatus
  saleStatus: SaleStatus
}

export interface QuoteState {
  quoteData: QuoteData
}
