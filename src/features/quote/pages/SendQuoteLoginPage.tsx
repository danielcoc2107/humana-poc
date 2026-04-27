import { useNavigate } from 'react-router-dom'
import { ActionFooter } from '../components/ActionFooter'
import { LoginCard } from '../components/LoginCard'
import { QuoteLayout } from '../components/QuoteLayout'
import { useQuoteDispatch } from '../store/QuoteContext'

export function SendQuoteLoginPage() {
  const navigate = useNavigate()
  const dispatch = useQuoteDispatch()

  return (
    <QuoteLayout
      title="8.2 Iniciar sesion con credenciales personales"
      subtitle="Valida credenciales para habilitar envio de cotizacion."
      currentStep={8}
    >
      <LoginCard
        title="Credenciales personales"
        subtitle="Usuario y contrasena son obligatorios para continuar."
        submitLabel="Iniciar sesion y enviar cotizacion"
        onSubmit={() => {
          dispatch({ type: 'SET_QUOTE_STATUS', payload: 'SENT' })
          navigate('/quote/send-follow-up')
        }}
      />

      <ActionFooter
        onBack={() => navigate('/quote/final-action')}
        onCancel={() => navigate('/quote/start')}
        cancelLabel="Volver al inicio"
      />
    </QuoteLayout>
  )
}
