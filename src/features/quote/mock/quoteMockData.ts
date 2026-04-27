import type {
  AdditionalProduct,
  Holder,
  QuoteState,
} from '../types/quote.types'

const emptyHolder: Holder = {
  documentType: 'CEDULA',
  documentNumber: '',
  fullName: '',
  age: null,
  gender: '',
  province: '',
  email: '',
  phone: '',
}

export const additionalProductsMock: AdditionalProduct[] = [
  {
    id: 'add-prosonrisas',
    name: 'Prosonrisas',
    description: 'Cobertura odontológica complementaria.',
    price: 12.5,
    applicableBeneficiaries: 'Titular y beneficiarios',
    badge: 'Cross selling',
  },
  {
    id: 'add-proteger',
    name: 'Proteger',
    description: 'Cobertura para eventos críticos y hospitalarios.',
    price: 18.75,
    applicableBeneficiaries: 'Titular',
    badge: 'Cross selling',
  },
  {
    id: 'add-travel-assistance',
    name: 'Asistencia en viajes',
    description: 'Respaldo médico y logístico en desplazamientos.',
    price: 9.5,
    applicableBeneficiaries: 'Todo el grupo asegurado',
    badge: 'Cross selling',
  },
  {
    id: 'add-life-insurance',
    name: 'Seguro de vida',
    description: 'Protección económica para familia ante eventualidades.',
    price: 14.9,
    applicableBeneficiaries: 'Titular',
    badge: 'Cross selling',
  },
]

export const initialQuoteState: QuoteState = {
  quoteData: {
    quoteId: 'COT-PN-2026-000128',
    channel: 'BROKER',
    userRole: 'BROKER',
    holder: emptyHolder,
    holderWithoutBenefits: {
      enabled: false,
    },
    dependents: [],
    beneficiaries: [],
    selectedProduct: null,
    selectedPlan: null,
    comparedPlans: [],
    requestsAdditionalProducts: null,
    additionalProducts: [],
    promotionsViewed: false,
    promotionsApplied: [],
    finalActionSelected: null,
    quoteStatus: 'DRAFT',
    totalPrice: 0,
    taxes: 0,
    discount: 0,
    generatedDocuments: {
      summaryPdf: false,
      fullPdf: false,
      comparativePdf: false,
    },
    followUpStatus: 'PENDING',
    saleStatus: 'PENDING',
  },
}
