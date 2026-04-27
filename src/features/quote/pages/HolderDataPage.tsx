import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../../shared/components/Button'
import { Input } from '../../../shared/components/Input'
import { Modal } from '../../../shared/components/Modal'
import { Select } from '../../../shared/components/Select'
import { ActionFooter } from '../components/ActionFooter'
import { CoreBadge } from '../components/CoreBadge'
import { InfoAlert } from '../components/InfoAlert'
import { QuoteLayout } from '../components/QuoteLayout'
import { useQuoteDispatch, useQuoteState } from '../store/QuoteContext'
import type { Holder } from '../types/quote.types'
import { holderEmailRegex } from '../utils/quoteUtils'

type HolderErrors = Partial<Record<keyof Holder, string>> & {
  terms?: string
}

const provinceOptions = [
  'Pichincha',
  'Guayas',
  'Azuay',
  'Manabi',
  'Tungurahua',
  'El Oro',
]

export function HolderDataPage() {
  const navigate = useNavigate()
  const dispatch = useQuoteDispatch()
  const { quoteData } = useQuoteState()

  const [holder, setHolder] = useState<Holder>(quoteData.holder)
  const [withoutBenefits, setWithoutBenefits] = useState(
    quoteData.holderWithoutBenefits.enabled ? 'SI' : 'NO',
  )
  const [showTermsModal, setShowTermsModal] = useState(false)
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [errors, setErrors] = useState<HolderErrors>({})

  const coreValidationStatus = useMemo(
    () => [
      'Identificación validada',
      'Datos consultados en Registro Civil',
      'Cliente sin mora en simulación SRI/Buró',
    ],
    [],
  )

  const updateHolder = (key: keyof Holder, value: string) => {
    setHolder((prev) => ({
      ...prev,
      [key]: key === 'age' ? (value ? Number(value) : null) : value,
    }))
  }

  const validate = () => {
    const nextErrors: HolderErrors = {}

    if (!holder.fullName.trim()) nextErrors.fullName = 'Nombre requerido.'
    if (!holder.age || holder.age <= 0) nextErrors.age = 'Edad requerida.'
    if (!holder.gender) nextErrors.gender = 'Sexo requerido.'
    if (!holder.province) nextErrors.province = 'Provincia requerida.'
    if (!holder.phone.trim()) nextErrors.phone = 'Teléfono requerido.'
    if (!holderEmailRegex.test(holder.email)) {
      nextErrors.email = 'Correo con formato inválido.'
    }
    if (!termsAccepted) nextErrors.terms = 'Debes aceptar condiciones.'

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const onContinue = () => {
    if (!validate()) {
      return
    }

    dispatch({ type: 'SET_HOLDER', payload: holder })
    dispatch({
      type: 'SET_HOLDER_WITHOUT_BENEFITS',
      payload: withoutBenefits === 'SI',
    })
    dispatch({ type: 'SET_QUOTE_STATUS', payload: 'HOLDER_VALIDATED' })

    navigate(
      withoutBenefits === 'SI'
        ? '/quote/dependents'
        : '/quote/beneficiaries',
    )
  }

  return (
    <QuoteLayout
      title="Datos del asegurado titular"
      subtitle="Ingresa la información y valida condiciones de consulta simulada."
      currentStep={2}
    >
      <div className="inline-row">
        <CoreBadge source="CORE" />
        <CoreBadge source="REGISTRO_CIVIL" />
        <CoreBadge source="SRI" />
        <span className="badge info">
          Validación simulada CORE / Registro Civil / SRI
        </span>
      </div>

      <div className="form-grid">
        <Select
          id="documentType"
          label="Tipo de identificación"
          value={holder.documentType}
          onChange={(event) => updateHolder('documentType', event.target.value)}
          options={[
            { value: 'CEDULA', label: 'Cédula' },
            { value: 'PASAPORTE', label: 'Pasaporte' },
            { value: 'RUC', label: 'RUC' },
          ]}
        />
        <Input
          id="documentNumber"
          label="Número de identificación"
          value={holder.documentNumber}
          onChange={(event) => updateHolder('documentNumber', event.target.value)}
        />
        <Input
          id="fullName"
          label="Nombre completo"
          value={holder.fullName}
          onChange={(event) => updateHolder('fullName', event.target.value)}
          error={errors.fullName}
        />
        <Input
          id="age"
          label="Edad"
          type="number"
          min={0}
          value={holder.age ?? ''}
          onChange={(event) => updateHolder('age', event.target.value)}
          error={errors.age}
        />
        <Select
          id="gender"
          label="Sexo"
          value={holder.gender}
          onChange={(event) => updateHolder('gender', event.target.value)}
          options={[
            { value: '', label: 'Selecciona' },
            { value: 'F', label: 'Femenino' },
            { value: 'M', label: 'Masculino' },
            { value: 'N/A', label: 'Prefiero no informar' },
          ]}
          error={errors.gender}
        />
        <Select
          id="province"
          label="Provincia"
          value={holder.province}
          onChange={(event) => updateHolder('province', event.target.value)}
          options={[
            { value: '', label: 'Selecciona' },
            ...provinceOptions.map((province) => ({
              value: province,
              label: province,
            })),
          ]}
          error={errors.province}
        />
        <Input
          id="email"
          label="Correo electrónico"
          value={holder.email}
          onChange={(event) => updateHolder('email', event.target.value)}
          error={errors.email}
        />
        <Input
          id="phone"
          label="Teléfono celular"
          value={holder.phone}
          onChange={(event) => updateHolder('phone', event.target.value)}
          error={errors.phone}
        />
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>¿Titular sin beneficios?</h3>
        <div className="radio-group">
          <label>
            <input
              type="radio"
              checked={withoutBenefits === 'SI'}
              onChange={() => setWithoutBenefits('SI')}
            />{' '}
            Sí
          </label>
          <label>
            <input
              type="radio"
              checked={withoutBenefits === 'NO'}
              onChange={() => setWithoutBenefits('NO')}
            />{' '}
            No
          </label>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>Condiciones de consulta de datos</h3>
        <p>
          Ley de Protección de Datos, Registro Civil, Buró de Crédito y SRI.
        </p>
        <div className="inline-row" style={{ marginTop: 10 }}>
          <Button type="button" variant="secondary" onClick={() => setShowTermsModal(true)}>
            Ver y aceptar condiciones
          </Button>
          {termsAccepted ? (
            <span className="badge success">Condiciones aceptadas</span>
          ) : (
            <span className="badge warning">Pendiente aceptación</span>
          )}
        </div>
        {errors.terms ? (
          <p className="field__error" style={{ marginTop: 8 }}>
            {errors.terms}
          </p>
        ) : null}
      </div>

      <div className="cards-grid">
        {coreValidationStatus.map((status) => (
          <InfoAlert key={status} type="success" message={status} />
        ))}
      </div>

      <ActionFooter
        onBack={() => navigate('/quote/start')}
        onContinue={onContinue}
        continueLabel="Registrar datos del titular"
      />

      <Modal
        open={showTermsModal}
        title="Autorización de tratamiento de datos"
        onClose={() => setShowTermsModal(false)}
        footer={
          <Button
            type="button"
            onClick={() => {
              setTermsAccepted(true)
              setShowTermsModal(false)
            }}
          >
            Aceptar condiciones
          </Button>
        }
      >
        <ul className="list-plain">
          <li>
            Autorizo el uso de datos para validación de identidad y consulta contra
            Registro Civil.
          </li>
          <li>
            Autorizo la revisión simulada de alertas de crédito y comportamiento
            financiero.
          </li>
          <li>Autorizo consulta tributaria referencial en SRI para fines de PoC.</li>
          <li>
            Acepto que esta información se usa únicamente para simulación del flujo.
          </li>
        </ul>
      </Modal>
    </QuoteLayout>
  )
}
