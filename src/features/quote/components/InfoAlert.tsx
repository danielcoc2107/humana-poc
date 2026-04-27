type AlertType = 'info' | 'success' | 'warning' | 'error'

interface InfoAlertProps {
  type?: AlertType
  title?: string
  message: string
}

export function InfoAlert({ type = 'info', title, message }: InfoAlertProps) {
  return (
    <div className={`info-alert ${type}`}>
      {title ? <strong style={{ display: 'block', marginBottom: 4 }}>{title}</strong> : null}
      <span>{message}</span>
    </div>
  )
}
