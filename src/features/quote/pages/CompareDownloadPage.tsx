import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Toast } from '../../../shared/components/Toast'
import { ActionFooter } from '../components/ActionFooter'
import { PdfPreviewCard } from '../components/PdfPreviewCard'
import { QuoteLayout } from '../components/QuoteLayout'
import { useQuoteDispatch, useQuoteState } from '../store/QuoteContext'
import { formatDate } from '../utils/quoteUtils'

export function CompareDownloadPage() {
  const navigate = useNavigate()
  const dispatch = useQuoteDispatch()
  const { quoteData } = useQuoteState()
  const [showToast, setShowToast] = useState(false)

  const fileName = `comparativo_planes_${quoteData.quoteId}.pdf`
  const dateLabel = formatDate(new Date())

  return (
    <QuoteLayout
      title="6.2 Descargar comparativo"
      subtitle="Documento comparativo generado correctamente para presentacion visual."
      currentStep={5}
    >
      <PdfPreviewCard
        fileName={fileName}
        status="Documento generado correctamente"
        generatedAt={dateLabel}
        onDownload={() => {
          dispatch({
            type: 'SET_GENERATED_DOCUMENT',
            payload: { key: 'comparativePdf', value: true },
          })
          setShowToast(true)
        }}
      />

      <ActionFooter
        onBack={() => navigate('/quote/compare')}
        onCancel={() => navigate('/quote/start')}
        cancelLabel="Volver al inicio"
        onContinue={() => navigate('/quote/end')}
        continueLabel="Finalizar flujo"
      />

      <Toast
        message="Comparativo descargado correctamente"
        visible={showToast}
        onHide={() => setShowToast(false)}
      />
    </QuoteLayout>
  )
}
