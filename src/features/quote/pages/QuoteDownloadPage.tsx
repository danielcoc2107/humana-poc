import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Toast } from '../../../shared/components/Toast'
import { ActionFooter } from '../components/ActionFooter'
import { PdfPreviewCard } from '../components/PdfPreviewCard'
import { QuoteLayout } from '../components/QuoteLayout'
import { useQuoteDispatch, useQuoteState } from '../store/QuoteContext'
import { formatDate } from '../utils/quoteUtils'

export function QuoteDownloadPage() {
  const navigate = useNavigate()
  const dispatch = useQuoteDispatch()
  const { quoteData } = useQuoteState()
  const [showToast, setShowToast] = useState(false)

  const generatedDate = useMemo(() => formatDate(new Date()), [])
  const expirationDate = useMemo(() => {
    const date = new Date()
    date.setDate(date.getDate() + 30)
    return formatDate(date)
  }, [])

  const onDownload = (documentKey: 'summaryPdf' | 'fullPdf') => {
    dispatch({
      type: 'SET_GENERATED_DOCUMENT',
      payload: {
        key: documentKey,
        value: true,
      },
    })
    setShowToast(true)
  }

  return (
    <QuoteLayout
      title="8.1 Dar clic en Descargar PDF y realizar seguimiento"
      subtitle="Descarga cotizacion resumida o completa en PDF simulado."
      currentStep={8}
    >
      <div className="summary-list">
        <div className="summary-item">
          <strong>Codigo de cotizacion</strong>
          <span>{quoteData.quoteId}</span>
        </div>
        <div className="summary-item">
          <strong>Cliente</strong>
          <span>{quoteData.holder.fullName || 'Pendiente'}</span>
        </div>
        <div className="summary-item">
          <strong>Producto / Plan</strong>
          <span>
            {quoteData.selectedProduct?.name || 'N/A'} /{' '}
            {quoteData.selectedPlan?.name || 'N/A'}
          </span>
        </div>
        <div className="summary-item">
          <strong>Total</strong>
          <span>${quoteData.totalPrice.toFixed(2)}</span>
        </div>
        <div className="summary-item">
          <strong>Fecha generacion</strong>
          <span>{generatedDate}</span>
        </div>
        <div className="summary-item">
          <strong>Fecha caducidad</strong>
          <span>{expirationDate}</span>
        </div>
      </div>

      <div className="cards-grid">
        <PdfPreviewCard
          fileName={`cotizacion_resumida_${quoteData.quoteId}.pdf`}
          status="Documento listo para descarga"
          generatedAt={generatedDate}
          buttonLabel="Descargar PDF resumido"
          onDownload={() => onDownload('summaryPdf')}
        />
        <PdfPreviewCard
          fileName={`cotizacion_completa_${quoteData.quoteId}.pdf`}
          status="Documento listo para descarga"
          generatedAt={generatedDate}
          buttonLabel="Descargar PDF completo"
          onDownload={() => onDownload('fullPdf')}
        />
      </div>

      <ActionFooter
        onBack={() => navigate('/quote/final-action')}
        onCancel={() => navigate('/quote/start')}
        cancelLabel="Volver al inicio"
        onContinue={() => navigate('/quote/end')}
        continueLabel="Finalizar flujo"
      />

      <Toast
        message="PDF generado correctamente"
        visible={showToast}
        onHide={() => setShowToast(false)}
      />
    </QuoteLayout>
  )
}
