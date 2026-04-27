import { useNavigate } from 'react-router-dom'
import { ActionFooter } from '../components/ActionFooter'
import { LoginCard } from '../components/LoginCard'
import { QuoteLayout } from '../components/QuoteLayout'
import { useQuoteDispatch } from '../store/QuoteContext'

export function SaleLoginPage() {
  const navigate = useNavigate()
  const dispatch = useQuoteDispatch()

  return (
    <QuoteLayout
      title="8.3.1 Iniciar sesion con credenciales personales"
      subtitle="Login requerido para continuar a la etapa de venta."
      currentStep={9}
    >
      <LoginCard
        title="Credenciales de venta"
        subtitle="Se requiere autenticacion personal para continuar."
        submitLabel="Continuar a etapa de venta"
        onSubmit={() => {
          dispatch({ type: 'SET_SALE_STATUS', payload: 'IN_PROGRESS' })
          navigate('/quote/sale-stage')
        }}
      />

      <ActionFooter
        onBack={() => navigate('/quote/start-sale')}
        onCancel={() => navigate('/quote/start')}
        cancelLabel="Volver al inicio"
      />
    </QuoteLayout>
  )
}
