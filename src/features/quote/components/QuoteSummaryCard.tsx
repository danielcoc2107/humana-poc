import { useQuoteState } from '../store/QuoteContext'

export function QuoteSummaryCard() {
  const { quoteData } = useQuoteState()

  const peopleIncluded =
    1 +
    quoteData.beneficiaries.length +
    quoteData.dependents.length +
    (quoteData.holderWithoutBenefits.enabled ? 0 : 0)

  return (
    <div className="card">
      <h3 style={{ marginTop: 0, marginBottom: 12 }}>Resumen de cotización</h3>
      <div className="summary-list">
        <div className="summary-item">
          <strong>Código</strong>
          <span>{quoteData.quoteId}</span>
        </div>
        <div className="summary-item">
          <strong>Titular</strong>
          <span>{quoteData.holder.fullName || 'Pendiente'}</span>
        </div>
        <div className="summary-item">
          <strong>Producto</strong>
          <span>{quoteData.selectedProduct?.name ?? 'Sin selección'}</span>
        </div>
        <div className="summary-item">
          <strong>Plan</strong>
          <span>{quoteData.selectedPlan?.name ?? 'Sin selección'}</span>
        </div>
        <div className="summary-item">
          <strong>Personas incluidas</strong>
          <span>{peopleIncluded}</span>
        </div>
        <div className="summary-item">
          <strong>Total estimado</strong>
          <span>${quoteData.totalPrice.toFixed(2)}</span>
        </div>
        <div className="summary-item">
          <strong>Estado</strong>
          <span>{quoteData.quoteStatus}</span>
        </div>
      </div>
    </div>
  )
}
