'use client'

import Link from 'next/link'
import { useStore } from '@/lib/store'
import MetricCard from '@/components/ui/MetricCard'
import StatusBadge from '@/components/ui/StatusBadge'

export default function DashboardPage() {
  const { receipts } = useStore()

  const total = receipts.length
  const awaitingReview = receipts.filter(r => r.status === 'needs_review' || r.status === 'submitted').length
  const approved = receipts.filter(r => r.status === 'approved').length
  const readyForQb = receipts.filter(r => r.status === 'ready_for_qb').length
  const synced = receipts.filter(r => r.status === 'synced').length
  const unmatched = receipts.filter(r => r.vendorMatchStatus !== 'matched').length
  const exceptions = receipts.filter(r => r.status === 'sync_error' || r.transactionMatchStatus === 'exception').length

  const recent = receipts.slice(0, 5)

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Receipt capture and expense workflow overview</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <MetricCard label="Total Receipts" value={total} color="blue" description="All time submissions" />
        <MetricCard label="Awaiting Review" value={awaitingReview} color="amber" description="Submitted or needs review" />
        <MetricCard label="Approved" value={approved} color="green" description="Reviewed and cleared" />
        <MetricCard label="Ready for QB" value={readyForQb} color="indigo" description="Queued for QuickBooks entry" />
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <MetricCard label="Synced to QB" value={synced} color="green" description="Successfully entered" />
        <MetricCard label="Unmatched Vendors" value={unmatched} color="amber" description="No vendor record found" />
        <MetricCard label="Exceptions / Errors" value={exceptions} color="red" description="Need manual attention" />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-8">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-semibold text-gray-900">Recent Receipts</h2>
          <Link href="/receipts" className="text-sm text-blue-600 hover:text-blue-700 font-medium">View all →</Link>
        </div>
        <div className="divide-y divide-gray-50">
          {recent.map(r => (
            <Link
              key={r.id}
              href={`/receipts/${r.id}`}
              className="flex items-center justify-between px-6 py-3.5 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <span className="text-xs text-gray-400 font-mono w-20">{r.id}</span>
                <div>
                  <p className="text-sm font-medium text-gray-800">{r.vendorName}</p>
                  <p className="text-xs text-gray-400">{r.date} · {r.submittedBy}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold text-gray-700">${r.amount.toFixed(2)}</span>
                <StatusBadge status={r.status} />
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Workflow Status Overview</h2>
        <div className="space-y-3">
          {[
            { label: 'Submitted', count: receipts.filter(r => r.status === 'submitted').length, color: 'bg-blue-500' },
            { label: 'Needs Review', count: receipts.filter(r => r.status === 'needs_review').length, color: 'bg-amber-400' },
            { label: 'Approved', count: receipts.filter(r => r.status === 'approved').length, color: 'bg-green-500' },
            { label: 'Ready for QB', count: receipts.filter(r => r.status === 'ready_for_qb').length, color: 'bg-indigo-500' },
            { label: 'Synced', count: receipts.filter(r => r.status === 'synced').length, color: 'bg-emerald-500' },
            { label: 'Sync Error', count: receipts.filter(r => r.status === 'sync_error').length, color: 'bg-red-500' },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-3">
              <span className="text-xs text-gray-500 w-28">{item.label}</span>
              <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full rounded-full ${item.color}`}
                  style={{ width: total ? `${(item.count / total) * 100}%` : '0%' }}
                />
              </div>
              <span className="text-xs font-semibold text-gray-700 w-4 text-right">{item.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
