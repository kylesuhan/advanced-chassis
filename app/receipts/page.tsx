'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useStore } from '@/lib/store'
import StatusBadge from '@/components/ui/StatusBadge'
import { ReceiptStatus } from '@/lib/types'

const STATUS_FILTERS: { label: string; value: ReceiptStatus | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Submitted', value: 'submitted' },
  { label: 'Needs Review', value: 'needs_review' },
  { label: 'Approved', value: 'approved' },
  { label: 'Ready for QB', value: 'ready_for_qb' },
  { label: 'Synced', value: 'synced' },
  { label: 'Sync Error', value: 'sync_error' },
]

export default function ReceiptsPage() {
  const { receipts } = useStore()
  const [statusFilter, setStatusFilter] = useState<ReceiptStatus | 'all'>('all')
  const [search, setSearch] = useState('')

  const filtered = receipts.filter(r => {
    const matchesStatus = statusFilter === 'all' || r.status === statusFilter
    const matchesSearch =
      search === '' ||
      r.vendorName.toLowerCase().includes(search.toLowerCase()) ||
      r.id.toLowerCase().includes(search.toLowerCase()) ||
      r.submittedBy.toLowerCase().includes(search.toLowerCase())
    return matchesStatus && matchesSearch
  })

  return (
    <div className="p-8">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Receipt Inbox</h1>
          <p className="text-sm text-gray-500 mt-1">{receipts.length} receipts total · {filtered.length} shown</p>
        </div>
        <Link
          href="/submit"
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Submit Receipt
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Search by vendor, receipt ID, or submitter..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
        />
        <div className="flex flex-wrap gap-2">
          {STATUS_FILTERS.map(f => (
            <button
              key={f.value}
              onClick={() => setStatusFilter(f.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                statusFilter === f.value
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="grid grid-cols-[80px_1fr_120px_120px_140px_120px_48px] gap-0 px-4 py-2.5 bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wide">
          <span>ID</span>
          <span>Vendor</span>
          <span>Date</span>
          <span className="text-right">Amount</span>
          <span>Category</span>
          <span>Status</span>
          <span />
        </div>
        {filtered.length === 0 ? (
          <div className="px-4 py-12 text-center text-gray-400 text-sm">No receipts match your filter.</div>
        ) : (
          <div className="divide-y divide-gray-50">
            {filtered.map(r => (
              <Link
                key={r.id}
                href={`/receipts/${r.id}`}
                className="grid grid-cols-[80px_1fr_120px_120px_140px_120px_48px] gap-0 items-center px-4 py-3.5 hover:bg-gray-50 transition-colors"
              >
                <span className="text-xs font-mono text-gray-400">{r.id}</span>
                <div>
                  <p className="text-sm font-medium text-gray-800">{r.vendorName}</p>
                  <p className="text-xs text-gray-400">{r.submittedBy}</p>
                </div>
                <span className="text-sm text-gray-600">{r.date}</span>
                <span className="text-sm font-semibold text-gray-700 text-right">${r.amount.toFixed(2)}</span>
                <span className="text-xs text-gray-500 truncate pr-2">{r.categoryName ?? <span className="text-amber-500 italic">Unassigned</span>}</span>
                <StatusBadge status={r.status} />
                <div className="flex justify-end">
                  <span className="text-gray-300 group-hover:text-gray-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
