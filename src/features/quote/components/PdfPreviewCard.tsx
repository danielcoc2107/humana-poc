import { Download, FileText } from 'lucide-react'
import { Button } from '../../../shared/components/Button'
import { Card } from '../../../shared/components/Card'

interface PdfPreviewCardProps {
  fileName: string
  status: string
  generatedAt: string
  onDownload: () => void
  buttonLabel?: string
}

export function PdfPreviewCard({
  fileName,
  status,
  generatedAt,
  onDownload,
  buttonLabel = 'Descargar PDF',
}: PdfPreviewCardProps) {
  return (
    <Card>
      <div className="pdf-preview">
        <div className="pdf-sheet" />
      </div>
      <div className="summary-list" style={{ marginTop: 12 }}>
        <div className="summary-item">
          <strong>Documento</strong>
          <span className="inline-row">
            <FileText size={14} />
            {fileName}
          </span>
        </div>
        <div className="summary-item">
          <strong>Estado</strong>
          <span>{status}</span>
        </div>
        <div className="summary-item">
          <strong>Fecha de generacion</strong>
          <span>{generatedAt}</span>
        </div>
      </div>
      <div style={{ marginTop: 12 }}>
        <Button type="button" onClick={onDownload}>
          <Download size={14} />
          {buttonLabel}
        </Button>
      </div>
    </Card>
  )
}
