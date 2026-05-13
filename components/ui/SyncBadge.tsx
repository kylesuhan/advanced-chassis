import { SyncStatus } from '@/lib/types'

const config: Record<SyncStatus, { label: string; className: string }> = {
  not_prepared: { label: 'Not Prepared', className: 'bg-gray-100 text-gray-600 ring-gray-200' },
  ready_to_sync: { label: 'Ready to Sync', className: 'bg-indigo-100 text-indigo-700 ring-indigo-200' },
  synced: { label: 'Synced', className: 'bg-emerald-100 text-emerald-700 ring-emerald-200' },
  sync_error: { label: 'Sync Error', className: 'bg-red-100 text-red-700 ring-red-200' },
}

export default function SyncBadge({ status }: { status: SyncStatus }) {
  const { label, className } = config[status]
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ring-1 ring-inset ${className}`}>
      {label}
    </span>
  )
}
