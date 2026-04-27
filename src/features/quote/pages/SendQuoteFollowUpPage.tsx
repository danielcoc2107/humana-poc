import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../../shared/components/Button'
import { ActionFooter } from '../components/ActionFooter'
import { InfoAlert } from '../components/InfoAlert'
import { QuoteLayout } from '../components/QuoteLayout'
import { Timeline } from '../components/Timeline'
import { useQuoteDispatch, useQuoteState } from '../store/QuoteContext'

export function SendQuoteFollowUpPage() {
  const navigate = useNavigate()
  const dispatch = useQuoteDispatch()
  const { quoteData } = useQuoteState()
  const [sentStatus, setSentStatus] = useState<'NONE' | 'EMAIL' | 'SMS' | 'BOTH'>(
    'NONE',
  )

  const timelineItems = useMemo(() => {
    return [
      { label: 'Cotizacion generada', status: 'done' as const },
      {
        label: 'Cotizacion enviada',
        status: sentStatus === 'NONE' ? ('current' as const) : ('done' as const),
      },
      {
        label: 'Pendiente de apertura por cliente',
        status: sentStatus === 'NONE' ? ('pending' as const) : ('current' as const),
      },
      {
        label: 'Seguimiento comercial',
        status: sentStatus === 'NONE' ? ('pending' as const) : ('pending' as const),
      },
    ]
  }, [sentStatus])

  const applyStatus = (status: 'EMAIL' | 'SMS' | 'BOTH') => {
    setSentStatus(status)
    dispatch({
      type: 'SET_FOLLOW_UP_STATUS',
      payload:
        status === 'EMAIL'
          ? 'SENT_EMAIL'
          : status === 'SMS'
            ? 'SENT_SMS'
            : 'SENT_BOTH',
    })
  }

  return (
    <QuoteLayout
      title="8.2.1 Enviar cotizacion y dar seguimiento"
      subtitle="Envia por correo o celular y revisa el estado comercial."
      currentStep={8}
    >
      <div className="cards-grid">
        <div className="summary-item">
          <strong>Correo del cliente</strong>
          <span>{quoteData.holder.email || 'correo@cliente.com'}</span>
        </div>
        <div className="summary-item">
          <strong>Celular del cliente</strong>
          <span>{quoteData.holder.phone || '0990000000'}</span>
        </div>
      </div>

      <div className="inline-row">
        <Button type="button" onClick={() => applyStatus('EMAIL')}>
          Enviar por correo
        </Button>
        <Button type="button" variant="secondary" onClick={() => applyStatus('SMS')}>
          Enviar por celular
        </Button>
        <Button type="button" variant="ghost" onClick={() => applyStatus('BOTH')}>
          Enviar por ambos
        </Button>
      </div>

      <Timeline items={timelineItems} />

      <InfoAlert
        type={sentStatus === 'NONE' ? 'info' : 'success'}
        message={
          sentStatus === 'NONE'
            ? 'Pendiente de envio al cliente.'
            : 'Cotizacion enviada correctamente.'
        }
      />

      <ActionFooter
        onBack={() => navigate('/quote/send-login')}
        onCancel={() => navigate('/quote/start')}
        cancelLabel="Volver al inicio"
        onContinue={() => navigate('/quote/end')}
        continueLabel="Finalizar flujo"
      />
    </QuoteLayout>
  )
}
