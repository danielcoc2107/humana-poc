import { useMemo, useState } from 'react'
import { Button } from '../../../shared/components/Button'
import { Card } from '../../../shared/components/Card'
import { Input } from '../../../shared/components/Input'

export interface LoginPayload {
  username: string
  password: string
  name: string
  email: string
  phone: string
  brokerName: string
  commercial: string
  acceptTerms: boolean
}

interface LoginCardProps {
  title: string
  subtitle: string
  submitLabel: string
  onSubmit: (payload: LoginPayload) => void
}

const initialLoginPayload: LoginPayload = {
  username: '',
  password: '',
  name: '',
  email: '',
  phone: '',
  brokerName: '',
  commercial: '',
  acceptTerms: false,
}

export function LoginCard({
  title,
  subtitle,
  submitLabel,
  onSubmit,
}: LoginCardProps) {
  const [form, setForm] = useState<LoginPayload>(initialLoginPayload)
  const [showError, setShowError] = useState(false)

  const canSubmit = useMemo(
    () => form.username.trim() && form.password.trim() && form.acceptTerms,
    [form.acceptTerms, form.password, form.username],
  )

  const update = (key: keyof LoginPayload, value: string | boolean) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  return (
    <Card>
      <div className="section-header">
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
      <div className="form-grid">
        <Input
          label="Usuario"
          id="username"
          value={form.username}
          onChange={(event) => update('username', event.target.value)}
        />
        <Input
          label="Contraseña"
          id="password"
          type="password"
          value={form.password}
          onChange={(event) => update('password', event.target.value)}
        />
        <Input
          label="Nombre"
          id="name"
          value={form.name}
          onChange={(event) => update('name', event.target.value)}
        />
        <Input
          label="Correo electrónico"
          id="email"
          value={form.email}
          onChange={(event) => update('email', event.target.value)}
        />
        <Input
          label="Teléfono"
          id="phone"
          value={form.phone}
          onChange={(event) => update('phone', event.target.value)}
        />
        <Input
          label="Nombre del bróker"
          id="broker"
          value={form.brokerName}
          onChange={(event) => update('brokerName', event.target.value)}
        />
        <Input
          label="Comercial"
          id="commercial"
          value={form.commercial}
          onChange={(event) => update('commercial', event.target.value)}
        />
      </div>
      <div style={{ marginTop: 12 }}>
        <label style={{ display: 'flex', gap: 8, fontSize: '0.88rem' }}>
          <input
            type="checkbox"
            checked={form.acceptTerms}
            onChange={(event) => update('acceptTerms', event.target.checked)}
          />
          Acepto términos y condiciones
        </label>
        <a
          href="#"
          style={{ fontSize: '0.82rem' }}
          onClick={(event) => event.preventDefault()}
        >
          Ayuda en el sistema
        </a>
      </div>
      {showError && !canSubmit ? (
        <p className="field__error" style={{ marginTop: 8 }}>
          Debes ingresar usuario, contraseña y aceptar términos para continuar.
        </p>
      ) : null}
      <div style={{ marginTop: 12 }}>
        <Button
          type="button"
          onClick={() => {
            if (!canSubmit) {
              setShowError(true)
              return
            }
            onSubmit(form)
          }}
        >
          {submitLabel}
        </Button>
      </div>
    </Card>
  )
}
