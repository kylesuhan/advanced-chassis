interface MetricCardProps {
  label: string
  value: number | string
  color?: 'default' | 'amber' | 'green' | 'red' | 'indigo' | 'blue'
  description?: string
}

const colors = {
  default: 'border-gray-200',
  amber: 'border-amber-300 bg-amber-50',
  green: 'border-green-300 bg-green-50',
  red: 'border-red-300 bg-red-50',
  indigo: 'border-indigo-300 bg-indigo-50',
  blue: 'border-blue-300 bg-blue-50',
}

const valueColors = {
  default: 'text-gray-900',
  amber: 'text-amber-700',
  green: 'text-green-700',
  red: 'text-red-700',
  indigo: 'text-indigo-700',
  blue: 'text-blue-700',
}

export default function MetricCard({ label, value, color = 'default', description }: MetricCardProps) {
  return (
    <div className={`bg-white rounded-xl border-2 ${colors[color]} p-5 flex flex-col gap-1`}>
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</p>
      <p className={`text-3xl font-bold ${valueColors[color]}`}>{value}</p>
      {description && <p className="text-xs text-gray-400 mt-1">{description}</p>}
    </div>
  )
}
