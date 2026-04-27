import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../../shared/components/Button'
import { Card } from '../../../shared/components/Card'
import { Input } from '../../../shared/components/Input'
import { Select } from '../../../shared/components/Select'
import { ActionFooter } from '../components/ActionFooter'
import { BeneficiaryCard } from '../components/BeneficiaryCard'
import { InfoAlert } from '../components/InfoAlert'
import { QuoteLayout } from '../components/QuoteLayout'
import {
  BENEFICIARY_CONDITION_OPTIONS,
  BENEFICIARY_RELATIONSHIP_OPTIONS,
} from '../constants/quoteOptions'
import { useQuoteDispatch, useQuoteState } from '../store/QuoteContext'
import type { Beneficiary } from '../types/quote.types'
import { generateId } from '../utils/quoteUtils'

const emptyBeneficiary: Omit<Beneficiary, 'id'> = {
  fullName: '',
  age: null,
  gender: '',
  relationship: '',
  specialCondition: 'No aplica',
  email: '',
  phone: '',
}

export function BeneficiariesPage() {
  const navigate = useNavigate()
  const dispatch = useQuoteDispatch()
  const { quoteData } = useQuoteState()

  const [form, setForm] = useState(emptyBeneficiary)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [error, setError] = useState('')

  const resetForm = () => {
    setForm(emptyBeneficiary)
    setEditingId(null)
    setError('')
  }

  const saveBeneficiary = () => {
    if (!form.fullName.trim() || !form.age || !form.gender || !form.relationship) {
      setError('Nombre, edad, sexo y parentesco son obligatorios.')
      return
    }

    const payload: Beneficiary = {
      id: editingId ?? generateId('ben'),
      fullName: form.fullName,
      age: form.age,
      gender: form.gender,
      relationship: form.relationship,
      specialCondition: form.specialCondition,
      email: form.email?.trim() ? form.email : undefined,
      phone: form.phone?.trim() ? form.phone : undefined,
    }

    if (editingId) {
      dispatch({ type: 'UPDATE_BENEFICIARY', payload })
    } else {
      dispatch({ type: 'ADD_BENEFICIARY', payload })
    }

    resetForm()
  }

  return (
    <QuoteLayout
      title="Beneficiarios del titular"
      subtitle="Agrega beneficiarios, edita registros o continúa sin beneficiarios."
      currentStep={2}
      asideSlot={
        <Card>
          <h3 style={{ marginTop: 0 }}>Resumen titular</h3>
          <p>
            <strong>{quoteData.holder.fullName || 'Titular pendiente'}</strong>
          </p>
          <p>Beneficiarios registrados: {quoteData.beneficiaries.length}</p>
        </Card>
      }
    >
      <div className="form-grid">
        <Input
          id="ben-name"
          label="Nombre"
          value={form.fullName}
          onChange={(event) =>
            setForm((prev) => ({
              ...prev,
              fullName: event.target.value,
            }))
          }
        />
        <Input
          id="ben-age"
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
          id="ben-gender"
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
          id="ben-relationship"
          label="Parentesco"
          value={form.relationship}
          onChange={(event) =>
            setForm((prev) => ({
              ...prev,
              relationship: event.target.value,
            }))
          }
          options={BENEFICIARY_RELATIONSHIP_OPTIONS}
        />
        <Select
          id="ben-condition"
          label="Condición especial o discapacidad"
          value={form.specialCondition}
          onChange={(event) =>
            setForm((prev) => ({
              ...prev,
              specialCondition: event.target.value,
            }))
          }
          options={BENEFICIARY_CONDITION_OPTIONS}
        />
        <Input
          id="ben-email"
          label="Correo opcional"
          value={form.email}
          onChange={(event) =>
            setForm((prev) => ({
              ...prev,
              email: event.target.value,
            }))
          }
        />
        <Input
          id="ben-phone"
          label="Teléfono opcional"
          value={form.phone}
          onChange={(event) =>
            setForm((prev) => ({
              ...prev,
              phone: event.target.value,
            }))
          }
        />
      </div>
      {error ? <p className="field__error">{error}</p> : null}
      <div className="inline-row">
        <Button type="button" onClick={saveBeneficiary}>
          {editingId ? 'Actualizar beneficiario' : 'Agregar beneficiario'}
        </Button>
        {editingId ? (
          <Button type="button" variant="ghost" onClick={resetForm}>
            Cancelar edición
          </Button>
        ) : null}
        <Button type="button" variant="secondary" onClick={() => navigate('/quote/products')}>
          Continuar sin beneficiarios
        </Button>
      </div>

      {quoteData.beneficiaries.length === 0 ? (
        <InfoAlert
          type="info"
          message="Aún no hay beneficiarios registrados. Puedes continuar de todas maneras."
        />
      ) : (
        <div className="cards-grid cards-grid--one">
          {quoteData.beneficiaries.map((beneficiary) => (
            <BeneficiaryCard
              key={beneficiary.id}
              beneficiary={beneficiary}
              onEdit={(selectedBeneficiary) => {
                setEditingId(selectedBeneficiary.id)
                setForm({
                  fullName: selectedBeneficiary.fullName,
                  age: selectedBeneficiary.age,
                  gender: selectedBeneficiary.gender,
                  relationship: selectedBeneficiary.relationship,
                  specialCondition: selectedBeneficiary.specialCondition,
                  email: selectedBeneficiary.email ?? '',
                  phone: selectedBeneficiary.phone ?? '',
                })
              }}
              onDelete={(id) =>
                dispatch({
                  type: 'REMOVE_BENEFICIARY',
                  payload: id,
                })
              }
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
