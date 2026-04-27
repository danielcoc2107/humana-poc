import type { Product } from '../types/quote.types'

export const productsMock: Product[] = [
  {
    id: 'individual-familiar',
    name: 'Individual o Familiar',
    description:
      'Cobertura de salud integral para una persona o su grupo familiar con acceso nacional.',
    category: 'Salud',
    available: true,
    source: 'CORE',
    tags: ['Disponible', 'Top venta'],
    iconName: 'shield-family',
    benefitHighlight: 'Cobertura nacional y red médica amplia.',
  },
  {
    id: 'prosonrisas',
    name: 'Prosonrisas',
    description:
      'Plan odontológico con limpiezas, consultas y procedimientos preventivos.',
    category: 'Odontológico',
    available: true,
    source: 'CORE',
    tags: ['Disponible', 'Odonto'],
    iconName: 'smile',
    benefitHighlight: 'Atención odontológica y controles preventivos.',
  },
  {
    id: 'proteger',
    name: 'Proteger',
    description:
      'Protección complementaria para eventos críticos y contingencias de salud.',
    category: 'Protección',
    available: true,
    source: 'CORE',
    tags: ['Disponible', 'Protección'],
    iconName: 'heart-protect',
    benefitHighlight: 'Soporte económico en casos de alto impacto.',
  },
]
