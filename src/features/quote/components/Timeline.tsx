interface TimelineItem {
  label: string
  status: 'done' | 'current' | 'pending'
}

interface TimelineProps {
  items: TimelineItem[]
}

export function Timeline({ items }: TimelineProps) {
  return (
    <div className="timeline">
      {items.map((item) => (
        <div key={item.label} className={`timeline__item ${item.status}`}>
          <span className="timeline__dot" />
          <span className="timeline__label">{item.label}</span>
        </div>
      ))}
    </div>
  )
}
