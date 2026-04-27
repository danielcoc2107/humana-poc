import { Badge } from '../../../shared/components/Badge'
import type { QuoteSource } from '../types/quote.types'

interface CoreBadgeProps {
  source: QuoteSource | 'REGISTRO_CIVIL' | 'ADMIN_CONFIG' | 'SIMULADO'
}

const sourceToVariant: Record<CoreBadgeProps['source'], 'core' | 'info'> = {
  CORE: 'core',
  REGISTRO_CIVIL: 'info',
  SRI: 'info',
  ADMIN_CONFIG: 'info',
  SIMULADO: 'info',
}

export function CoreBadge({ source }: CoreBadgeProps) {
  return <Badge variant={sourceToVariant[source]}>{source}</Badge>
}
