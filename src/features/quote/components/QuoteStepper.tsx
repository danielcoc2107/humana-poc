const quoteSteps = [
  'Inicio',
  'Datos',
  'Productos',
  'Planes',
  'Comparativo',
  'Adicionales',
  'Promociones',
  'Cotización',
  'Venta',
]

interface QuoteStepperProps {
  currentStep: number
}

export function QuoteStepper({ currentStep }: QuoteStepperProps) {
  return (
    <div className="surface stepper">
      {quoteSteps.map((step, index) => {
        const stepNumber = index + 1
        const stateClass =
          currentStep > stepNumber ? 'done' : currentStep === stepNumber ? 'active' : ''

        return (
          <div key={step} className={`stepper__item ${stateClass}`.trim()}>
            <div>{stepNumber}</div>
            <div>{step}</div>
          </div>
        )
      })}
    </div>
  )
}
