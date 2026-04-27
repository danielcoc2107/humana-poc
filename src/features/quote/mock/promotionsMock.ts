import type { Promotion } from '../types/quote.types'

export const promotionsMock: Promotion[] = [
  {
    id: 'promo-annual-10',
    title: '10% de descuento por pronto pago anual',
    description:
      'Aplica al pago anual anticipado y se refleja en la tarifa total de cotización.',
    discountLabel: '10% anual',
    validUntil: '2026-12-31',
    appliesTo: 'Planes anuales',
    automatic: false,
    source: 'ADMIN_CONFIG',
  },
  {
    id: 'promo-first-month',
    title: 'Primer mes con tarifa preferencial',
    description: 'Descuento inmediato aplicado durante el primer mes de vigencia.',
    discountLabel: '-$25 primer mes',
    validUntil: '2026-10-31',
    appliesTo: 'Nuevas cotizaciones',
    automatic: true,
    source: 'ADMIN_CONFIG',
  },
  {
    id: 'promo-prosonrisas-extra',
    title: 'Beneficio adicional en Prosonrisas',
    description:
      'Incluye limpieza odontológica adicional al contratar cobertura dental.',
    discountLabel: 'Beneficio + $15',
    validUntil: '2026-09-30',
    appliesTo: 'Producto Prosonrisas',
    automatic: false,
    source: 'ADMIN_CONFIG',
  },
  {
    id: 'promo-family-3plus',
    title: 'Promoción familiar por más de 3 integrantes',
    description:
      'Tarifa preferencial para cotizaciones con titular y tres o más beneficiarios/dependientes.',
    discountLabel: '-$35 familiar',
    validUntil: '2026-12-15',
    appliesTo: 'Núcleo familiar ampliado',
    automatic: false,
    source: 'ADMIN_CONFIG',
  },
]
