export interface QuoteOption {
  value: string
  label: string
}

export const DEPENDENT_RELATIONSHIP_OPTIONS: QuoteOption[] = [
  { value: '', label: 'Selecciona' },
  { value: 'Hijo/a', label: 'Hijo/a' },
  { value: 'Hijastro/a', label: 'Hijastro/a' },
  { value: 'Nieto/a', label: 'Nieto/a' },
  { value: 'Sobrino/a', label: 'Sobrino/a' },
  { value: 'Hermano/a menor', label: 'Hermano/a menor' },
  { value: 'Otro dependiente menor', label: 'Otro dependiente menor' },
]

export const BENEFICIARY_RELATIONSHIP_OPTIONS: QuoteOption[] = [
  { value: '', label: 'Selecciona' },
  { value: 'Cónyuge', label: 'Cónyuge' },
  { value: 'Conviviente', label: 'Conviviente' },
  { value: 'Hijo/a', label: 'Hijo/a' },
  { value: 'Padre', label: 'Padre' },
  { value: 'Madre', label: 'Madre' },
  { value: 'Hermano/a', label: 'Hermano/a' },
  { value: 'Abuelo/a', label: 'Abuelo/a' },
  { value: 'Nieto/a', label: 'Nieto/a' },
  { value: 'Otro', label: 'Otro' },
]

export const DISABILITY_OPTIONS: QuoteOption[] = [
  { value: 'No aplica', label: 'No aplica' },
  { value: 'Discapacidad física', label: 'Discapacidad física' },
  { value: 'Discapacidad visual', label: 'Discapacidad visual' },
  { value: 'Discapacidad auditiva', label: 'Discapacidad auditiva' },
  { value: 'Discapacidad intelectual', label: 'Discapacidad intelectual' },
  { value: 'Discapacidad psicosocial', label: 'Discapacidad psicosocial' },
  { value: 'Discapacidad múltiple', label: 'Discapacidad múltiple' },
]

export const BENEFICIARY_CONDITION_OPTIONS: QuoteOption[] = [
  { value: 'No aplica', label: 'No aplica' },
  { value: 'Discapacidad física', label: 'Discapacidad física' },
  { value: 'Discapacidad visual', label: 'Discapacidad visual' },
  { value: 'Discapacidad auditiva', label: 'Discapacidad auditiva' },
  { value: 'Discapacidad intelectual', label: 'Discapacidad intelectual' },
  { value: 'Discapacidad psicosocial', label: 'Discapacidad psicosocial' },
  { value: 'Discapacidad múltiple', label: 'Discapacidad múltiple' },
  { value: 'Enfermedad preexistente', label: 'Enfermedad preexistente' },
  { value: 'Embarazo en curso', label: 'Embarazo en curso' },
  { value: 'Adulto mayor', label: 'Adulto mayor' },
]
