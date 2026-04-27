import { Building2, ShieldCheck, UserRound } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../../shared/components/Button'
import { Card } from '../../../shared/components/Card'
import { InfoAlert } from '../components/InfoAlert'
import { QuoteLayout } from '../components/QuoteLayout'

export function StartQuotePage() {
  const navigate = useNavigate()
  const [target, setTarget] = useState<'PERSONA_NATURAL' | 'EMPRESA' | null>(null)

  const canStart = target === 'PERSONA_NATURAL'

  return (
    <QuoteLayout
      title="Cotizador Persona Natural"
      subtitle="Genera cotizaciones de forma rapida, clara y segura."
      currentStep={1}
      showSummary={false}
    >
      <section className="humana-hero">
        <div className="humana-hero__content">
          <span className="badge info">Portal Bróker</span>
          <h2>Cotizador Persona Natural</h2>
          <p>
            Flujo visual empresarial para cotizar, comparar planes y avanzar a
            venta con experiencia institucional Humana.
          </p>
        </div>
        <div className="humana-hero__icon">
          <ShieldCheck size={48} />
        </div>
      </section>

      <Card>
        <h3 style={{ marginTop: 0, marginBottom: 14 }}>
          1. Seleccionar a quien cotizar
        </h3>
        <div className="cards-grid">
          <Card
            selectable
            selected={target === 'PERSONA_NATURAL'}
            onClick={() => setTarget('PERSONA_NATURAL')}
          >
            <div className="inline-row">
              <UserRound size={18} />
              <h3 className="product-title">Persona Natural</h3>
            </div>
            <p>Cotizacion para titular, beneficiarios y dependientes.</p>
            <span className="badge success">Habilitado</span>
          </Card>
          <Card aria-disabled="true">
            <div className="inline-row">
              <Building2 size={18} />
              <h3 className="product-title">Empresa</h3>
            </div>
            <p>Modulo corporativo para polizas masivas.</p>
            <span className="badge warning">Proximamente</span>
          </Card>
        </div>
      </Card>

      <Card>
        <h3 style={{ marginTop: 0 }}>Resumen del proceso</h3>
        <div className="cards-grid cards-grid--three">
          <div className="summary-item">
            <strong>1. Ingresar informacion</strong>
            <span>Titular, beneficiarios o dependientes y validaciones externas.</span>
          </div>
          <div className="summary-item">
            <strong>2. Seleccionar plan</strong>
            <span>Producto, tarifa CORE, beneficios y comparativo.</span>
          </div>
          <div className="summary-item">
            <strong>3. Generar cotizacion</strong>
            <span>Descarga, envio o avance a etapa de venta.</span>
          </div>
        </div>
      </Card>

      <InfoAlert
        type="info"
        title="Canal seleccionado"
        message="Usuario Bróker con flujo Persona Natural habilitado."
      />

      <div className="inline-row">
        <Button
          type="button"
          onClick={() => navigate('/quote/holder')}
          disabled={!canStart}
        >
          Iniciar cotizacion
        </Button>
      </div>
    </QuoteLayout>
  )
}
