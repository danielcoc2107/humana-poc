import { useEffect } from 'react'

interface ToastProps {
  message: string
  visible: boolean
  onHide: () => void
  durationMs?: number
}

export function Toast({
  message,
  visible,
  onHide,
  durationMs = 2200,
}: ToastProps) {
  useEffect(() => {
    if (!visible) {
      return
    }

    const timer = window.setTimeout(onHide, durationMs)
    return () => window.clearTimeout(timer)
  }, [durationMs, onHide, visible])

  if (!visible) {
    return null
  }

  return <div className="toast">{message}</div>
}
