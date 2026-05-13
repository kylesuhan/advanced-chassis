import { ReceiptStatus } from '@/lib/types'

const config: Record<ReceiptStatus, { label: string; className: string }> = {
  submitted: { label: 'Submitted', className: 'bg-blue-100 text-blue-700 ring-blue-200' },
  needs_review: { label: 'Needs Review', className: 'bg-amber-100 text-amber-700 ring-amber-200' },
  approved: { label: 'Approved', className: 'bg-green-100 text-green-700 ring-green-200' },
  matched: { label: 'Matched', className: 'bg-teal-100 text-teal-700 ring-teal-200' },
  ready_for_qb: { label: 'Ready for QB', className: 'bg-indigo-100 text-indigo-700 ring-indigo-200' },
  synced: { label: 'Synced to QB', className: 'bg-emerald-100 text-emerald-700 ring-emerald-200' },
  sync_error: { label: 'Sync Error', className: 'bg-red-100 text-red-700 ring-red-200' },
}

export default function StatusBadge({ status }: { status: ReceiptStatus }) {
  const { label, className } = config[status]
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ring-1 ring-inset ${className}`}>
      {label}
    </span>
  )
}
