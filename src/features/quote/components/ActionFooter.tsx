import { Button } from '../../../shared/components/Button'

interface ActionFooterProps {
  onBack?: () => void
  onContinue?: () => void
  onCancel?: () => void
  backLabel?: string
  continueLabel?: string
  cancelLabel?: string
  continueDisabled?: boolean
}

export function ActionFooter({
  onBack,
  onContinue,
  onCancel,
  backLabel = 'Atrás',
  continueLabel = 'Continuar',
  cancelLabel = 'Cancelar',
  continueDisabled = false,
}: ActionFooterProps) {
  return (
    <div className="action-footer">
      <div className="action-footer__group">
        {onBack ? (
          <Button type="button" variant="ghost" onClick={onBack}>
            {backLabel}
          </Button>
        ) : null}
        {onCancel ? (
          <Button type="button" variant="danger" onClick={onCancel}>
            {cancelLabel}
          </Button>
        ) : null}
      </div>
      <div className="action-footer__group">
        {onContinue ? (
          <Button type="button" onClick={onContinue} disabled={continueDisabled}>
            {continueLabel}
          </Button>
        ) : null}
      </div>
    </div>
  )
}
