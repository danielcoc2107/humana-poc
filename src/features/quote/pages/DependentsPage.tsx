import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../../shared/components/Button'
import { Input } from '../../../shared/components/Input'
import { Select } from '../../../shared/components/Select'
import { ActionFooter } from '../components/ActionFooter'
import { DependentCard } from '../components/DependentCard'
import { InfoAlert } from '../components/InfoAlert'
import { QuoteLayout } from '../components/QuoteLayout'
import {
  DEPENDENT_RELATIONSHIP_OPTIONS,
  DISABILITY_OPTIONS,
} from '../constants/quoteOptions'
import { useQuoteDispatch, useQuoteState } from '../store/QuoteContext'
import type { Dependent } from '../types/quote.types'
import { generateId } from '../utils/quoteUtils'

const emptyDependent: Omit<Dependent, 'id'> = {
  age: null,
  gender: '',
  relationship: '',
  disabilityType: 'No aplica',
}

export function DependentsPage() {
  const navigate = useNavigate()
  const dispatch = useQuoteDispatch()
  const { quoteData } = useQuoteState()

  const [form, setForm] = useState(emptyDependent)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [error, setError] = useState('')

  const resetForm = () => {
    setForm(emptyDependent)
    setEditingId(null)
    setError('')
  }

  const saveDependent = () => {
    if (!form.age || form.age <= 0) {
      setError('La edad es obligatoria.')
      return
    }
    if (form.age >= 18) {
      setError('Solo se permiten dependientes menores de edad para este flujo.')
      return
    }
    if (!form.gender || !form.relationship) {
      setError('Completa sexo y parentesco.')
      return
    }

    const payload: Dependent = {
      id: editingId ?? generateId('dep'),
      age: form.age,
      gender: form.gender,
      relationship: form.relationship,
      disabilityType: form.disabilityType,
    }

    if (editingId) {
      dispatch({ type: 'UPDATE_DEPENDENT', payload })
    } else {
      dispatch({ type: 'ADD_DEPENDENT', payload })
    }

    resetForm()
  }

  return (
    <QuoteLayout
      title="Dependientes menores de edad"
      subtitle="Registra, edita o elimina dependientes de forma dinámica."
      currentStep={2}
    >
      <InfoAlert
        type="info"
        message="Tipo de discapacidad: No aplica / Dependiente menor de edad no aplica."
      />
      <div className="form-grid">
        <Input
          id="dep-age"
          label="Edad"
          type="number"
          min={0}
          value={form.age ?? ''}
          onChange={(event) =>
            setForm((prev) => ({
              ...prev,
              age: event.target.value ? Number(event.target.value) : null,
            }))
          }
        />
        <Select
          id="dep-gender"
          label="Sexo"
          value={form.gender}
          onChange={(event) =>
            setForm((prev) => ({
              ...prev,
              gender: event.target.value,
            }))
          }
          options={[
            { value: '', label: 'Selecciona' },
            { value: 'F', label: 'Femenino' },
            { value: 'M', label: 'Masculino' },
          ]}
        />
        <Select
          id="dep-relationship"
          label="Parentesco"
          value={form.relationship}
          onChange={(event) =>
            setForm((prev) => ({
              ...prev,
              relationship: event.target.value,
            }))
          }
          options={DEPENDENT_RELATIONSHIP_OPTIONS}
        />
        <Select
          id="dep-disability"
          label="Tipo de discapacidad"
          value={form.disabilityType}
          onChange={(event) =>
            setForm((prev) => ({
              ...prev,
              disabilityType: event.target.value,
            }))
          }
          options={DISABILITY_OPTIONS}
        />
      </div>
      {error ? <p className="field__error">{error}</p> : null}
      <div className="inline-row">
        <Button type="button" onClick={saveDependent}>
          {editingId ? 'Actualizar dependiente' : 'Agregar dependiente'}
        </Button>
        {editingId ? (
          <Button type="button" variant="ghost" onClick={resetForm}>
            Cancelar edición
          </Button>
        ) : null}
      </div>

      {quoteData.dependents.length === 0 ? (
        <InfoAlert
          type="warning"
          message="Aún no has agregado dependientes. Puedes continuar para demo fluida."
        />
      ) : (
        <div className="cards-grid cards-grid--one">
          {quoteData.dependents.map((dependent) => (
            <DependentCard
              key={dependent.id}
              dependent={dependent}
              onEdit={(selectedDependent) => {
                setEditingId(selectedDependent.id)
                setForm({
                  age: selectedDependent.age,
                  gender: selectedDependent.gender,
                  relationship: selectedDependent.relationship,
                  disabilityType: selectedDependent.disabilityType,
                })
              }}
              onDelete={(id) => dispatch({ type: 'REMOVE_DEPENDENT', payload: id })}
            />
          ))}
        </div>
      )}

      <ActionFooter
        onBack={() => navigate('/quote/holder')}
        onCancel={() => navigate('/quote/start')}
        cancelLabel="Volver al inicio"
        onContinue={() => navigate('/quote/products')}
      />
    </QuoteLayout>
  )
}
