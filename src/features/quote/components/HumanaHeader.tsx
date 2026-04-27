import {
  Building2,
  CircleHelp,
  ContactRound,
  LayoutGrid,
  Stethoscope,
  UserRound,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const topLinks = [
  { label: 'Oficinas', icon: Building2 },
  { label: 'Servicio al cliente', icon: CircleHelp },
  { label: 'Portal del Broker', icon: ContactRound },
]

const navItems = [
  'Inicio',
  'Planes',
  'Medihumana',
  'Humana Contigo',
  'Red Humana',
  'Nosotros',
  'MiHumana',
  'Contacto',
  'Cotizar',
]

export function HumanaHeader() {
  const navigate = useNavigate()

  return (
    <header className="humana-header surface">
      <div className="humana-topbar" />
      <div className="humana-header__meta">
        <div className="humana-header__meta-links">
          {topLinks.map(({ label, icon: Icon }) => (
            <button
              key={label}
              type="button"
              className="humana-link-button"
              onClick={() => navigate('/quote/start')}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="humana-brand-wrap">
        <button
          type="button"
          className="humana-logo"
          onClick={() => navigate('/quote/start')}
        >
          humana
        </button>
        <p className="humana-logo-subtitle">Cobertura Medica Integral</p>
      </div>
      <nav className="humana-nav" aria-label="Navegacion principal Humana">
        {navItems.map((item) => {
          const isCotizar = item === 'Cotizar'
          const Icon = isCotizar ? Stethoscope : item === 'MiHumana' ? UserRound : LayoutGrid

          return (
            <button
              key={item}
              type="button"
              className={`humana-nav__item ${isCotizar ? 'is-cotizar' : ''}`}
              onClick={() => navigate('/quote/start')}
            >
              <Icon size={14} />
              {item}
            </button>
          )
        })}
      </nav>
    </header>
  )
}
