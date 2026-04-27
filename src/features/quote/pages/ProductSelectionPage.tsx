import { useNavigate } from 'react-router-dom'
import { Button } from '../../../shared/components/Button'
import { Card } from '../../../shared/components/Card'
import { ActionFooter } from '../components/ActionFooter'
import { InfoAlert } from '../components/InfoAlert'
import { QuoteLayout } from '../components/QuoteLayout'
import { useQuoteState } from '../store/QuoteContext'

export function ProductSelectionPage() {
  const navigate = useNavigate()
  const { quoteData } = useQuoteState()

  if (!quoteData.selectedProduct) {
    return (
      <QuoteLayout
        title="Producto seleccionado"
        subtitle="Confirma el producto a cotizar."
        currentStep={3}
      >
        <InfoAlert
          type="warning"
          message="No hay un producto seleccionado. Regresa para elegir uno."
        />
        <Button type="button" onClick={() => navigate('/quote/products')}>
          Ir a productos
        </Button>
      </QuoteLayout>
    )
  }

  const totalPeople =
    1 + quoteData.beneficiaries.length + quoteData.dependents.length

  return (
    <QuoteLayout
      title="Confirmación de producto"
      subtitle="Producto validado correctamente contra reglas del CORE."
      currentStep={3}
    >
      <Card>
        <h3 style={{ marginTop: 0 }}>{quoteData.selectedProduct.name}</h3>
        <p>{quoteData.selectedProduct.description}</p>
        <div className="inline-row" style={{ marginTop: 8 }}>
          <span className="badge success">Producto validado</span>
          <span className="badge core">CORE</span>
        </div>
      </Card>

      <div className="cards-grid">
        <Card>
          <h3 style={{ marginTop: 0 }}>Titular</h3>
          <p>{quoteData.holder.fullName || 'Pendiente'}</p>
          <p>
            {quoteData.holder.documentType} {quoteData.holder.documentNumber}
          </p>
        </Card>
        <Card>
          <h3 style={{ marginTop: 0 }}>Grupo incluido</h3>
          <p>Beneficiarios: {quoteData.beneficiaries.length}</p>
          <p>Dependientes: {quoteData.dependents.length}</p>
          <p>Total personas: {totalPeople}</p>
        </Card>
      </div>

      <InfoAlert
        type="success"
        message="El producto fue validado correctamente contra reglas del CORE."
      />

      <ActionFooter
        onBack={() => navigate('/quote/products')}
        onCancel={() => navigate('/quote/start')}
        cancelLabel="Volver al inicio"
        onContinue={() => navigate('/quote/plans')}
        continueLabel="Consultar planes"
      />
    </QuoteLayout>
  )
}
