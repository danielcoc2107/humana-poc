import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../../shared/components/Button'
import { ActionFooter } from '../components/ActionFooter'
import { InfoAlert } from '../components/InfoAlert'
import { QuoteLayout } from '../components/QuoteLayout'
import { plansMock } from '../mock/plansMock'
import { useQuoteDispatch, useQuoteState } from '../store/QuoteContext'
import type { Plan } from '../types/quote.types'

const rows = [
  'Precio mensual',
  'Precio anual',
  'Impuestos',
  'Consultas medicas',
  'Hospitalizacion',
  'Emergencias',
  'Medicamentos',
  'Laboratorio',
  'Imagenologia',
  'Cobertura nacional',
  'Asistencia en viaje',
  'Deducible',
]

function rowValue(plan: Plan, row: string) {
  switch (row) {
    case 'Precio mensual':
      return `$${plan.monthlyPrice.toFixed(2)}`
    case 'Precio anual':
      return `$${plan.annualPrice.toFixed(2)}`
    case 'Impuestos':
      return `$${plan.taxes.toFixed(2)}`
    case 'Deducible':
      return plan.deductible
    default:
      return [...plan.benefits, ...plan.coverageHighlights].some((item) => {
        const feature = item.toLowerCase()
        const rowText = row.toLowerCase()
        return feature.includes(rowText) || rowText.includes(feature)
      })
        ? 'Incluye'
        : 'No incluye'
  }
}

export function ComparePlansPage() {
  const navigate = useNavigate()
  const dispatch = useQuoteDispatch()
  const { quoteData } = useQuoteState()

  const plansToCompare = useMemo(() => {
    const compared = quoteData.comparedPlans.slice(0, 3)
    if (compared.length >= 2) {
      return compared
    }
    return plansMock.slice(0, 3)
  }, [quoteData.comparedPlans])

  const [favoritePlanId, setFavoritePlanId] = useState(
    quoteData.selectedPlan?.id ?? plansToCompare[0]?.id ?? '',
  )

  useEffect(() => {
    if (quoteData.comparedPlans.length < 2) {
      dispatch({ type: 'SET_COMPARED_PLANS', payload: plansToCompare })
    }
  }, [dispatch, plansToCompare, quoteData.comparedPlans.length])

  const favoritePlan = plansToCompare.find((plan) => plan.id === favoritePlanId)

  return (
    <QuoteLayout
      title="6.1 Seleccionar planes a comparar"
      subtitle="Compara minimo 2 y maximo 3 planes antes de descargar el comparativo."
      currentStep={5}
    >
      <InfoAlert
        type="info"
        message="Tabla comparativa visual de cobertura, tarifas e impuestos."
      />

      <div className="table-wrap">
        <table className="compare-table">
          <thead>
            <tr>
              <th>Caracteristica</th>
              {plansToCompare.map((plan) => (
                <th
                  key={plan.id}
                  className={plan.recommended ? 'recommended-col' : ''}
                >
                  {plan.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row}>
                <td>{row}</td>
                {plansToCompare.map((plan) => (
                  <td
                    key={`${plan.id}-${row}`}
                    className={plan.recommended ? 'recommended-col' : ''}
                  >
                    {rowValue(plan, row)}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td>Plan favorito</td>
              {plansToCompare.map((plan) => (
                <td
                  key={`${plan.id}-favorite`}
                  className={plan.recommended ? 'recommended-col' : ''}
                >
                  <label>
                    <input
                      type="radio"
                      name="favorite-plan"
                      checked={favoritePlanId === plan.id}
                      onChange={() => setFavoritePlanId(plan.id)}
                    />{' '}
                    Seleccionar
                  </label>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="inline-row">
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            if (!favoritePlan) {
              return
            }
            dispatch({ type: 'SET_SELECTED_PLAN', payload: favoritePlan })
          }}
        >
          Guardar plan preferido
        </Button>
        <Button type="button" onClick={() => navigate('/quote/compare-download')}>
          Continuar a descargar comparativo
        </Button>
      </div>

      <ActionFooter
        onBack={() => navigate('/quote/compare-decision')}
        onCancel={() => navigate('/quote/start')}
        cancelLabel="Volver al inicio"
      />
    </QuoteLayout>
  )
}
