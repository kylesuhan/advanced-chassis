'use client'

import { useState } from 'react'
import { useStore } from '@/lib/store'
import SyncBadge from '@/components/ui/SyncBadge'
import StatusBadge from '@/components/ui/StatusBadge'
import { DraftExpense } from '@/lib/types'

export default function QuickBooksPage() {
  const { receipts, draftExpenses, updateDraftExpense } = useStore()
  const [selected, setSelected] = useState<DraftExpense | null>(null)

  const readyReceipts = receipts.filter(
    r => r.status === 'ready_for_qb' || r.status === 'approved' || r.status === 'synced'
  )

  function handleSync(draftId: string) {
    updateDraftExpense(draftId, { syncStatus: 'synced' })
    if (selected?.id === draftId) {
      setSelected(prev => prev ? { ...prev, syncStatus: 'synced' } : null)
    }
  }

  const qbPayload = (d: DraftExpense) => JSON.stringify({
    vendor: d.vendorName,
    txn_date: d.date,
    amount: d.amount,
    account: d.categoryName,
    payment_account: d.paymentAccount,
    memo: d.memo,
    attachment: d.attachmentLinked ? 'linked' : 'none',
    sync_status: d.syncStatus,
  }, null, 2)

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">QuickBooks Readiness</h1>
        <p className="text-sm text-gray-500 mt-1">Approved receipts ready for QuickBooks entry</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Ready to Sync', count: draftExpenses.filter(d => d.syncStatus === 'ready_to_sync').length, color: 'text-indigo-700 bg-indigo-50 border-indigo-200' },
          { label: 'Synced to QB', count: draftExpenses.filter(d => d.syncStatus === 'synced').length, color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
          { label: 'Sync Errors', count: draftExpenses.filter(d => d.syncStatus === 'sync_error').length, color: 'text-red-700 bg-red-50 border-red-200' },
        ].map(m => (
          <div key={m.label} className={`rounded-xl border-2 p-5 ${m.color}`}>
            <p className="text-xs font-semibold uppercase tracking-wide opacity-70">{m.label}</p>
            <p className="text-3xl font-bold mt-1">{m.count}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-6">
        <div className="flex-1">
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-gray-100 bg-gray-50">
              <h2 className="text-sm font-semibold text-gray-700">Draft Expense Records</h2>
            </div>
            <div className="divide-y divide-gray-50">
              {draftExpenses.map(d => {
                const receipt = receipts.find(r => r.id === d.receiptId)
                return (
                  <button
                    key={d.id}
                    onClick={() => setSelected(d)}
                    className={`w-full flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 transition-colors text-left ${selected?.id === d.id ? 'bg-indigo-50' : ''}`}
                  >
                    <div className="flex items-center gap-4">
                      <div>
                        <p className="text-sm font-medium text-gray-800">{d.vendorName}</p>
                        <p className="text-xs text-gray-400">{d.id} · {receipt?.id}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-gray-700">${d.amount.toFixed(2)}</span>
                      <SyncBadge status={d.syncStatus} />
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mt-4">
            <div className="px-5 py-3.5 border-b border-gray-100 bg-gray-50">
              <h2 className="text-sm font-semibold text-gray-700">Approved Receipts — QB Eligible</h2>
            </div>
            <div className="divide-y divide-gray-50">
              {readyReceipts.map(r => (
                <div key={r.id} className="flex items-center justify-between px-5 py-3 text-sm">
                  <div>
                    <p className="font-medium text-gray-800">{r.vendorName}</p>
                    <p className="text-xs text-gray-400">{r.id} · {r.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-gray-700">${r.amount.toFixed(2)}</span>
                    <StatusBadge status={r.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {selected && (
          <div className="w-96 flex-shrink-0">
            <div className="bg-white rounded-xl border border-gray-200 sticky top-8">
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-gray-800">Draft Expense Detail</h2>
                <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="p-5 space-y-3">
                {[
                  { label: 'Draft ID', value: selected.id },
                  { label: 'Linked Receipt', value: selected.receiptId },
                  { label: 'Vendor', value: selected.vendorName },
                  { label: 'Transaction Date', value: selected.date },
                  { label: 'Amount', value: `$${selected.amount.toFixed(2)}` },
                  { label: 'Expense Account', value: selected.categoryName },
                  { label: 'Payment Account', value: selected.paymentAccount },
                  { label: 'Memo', value: selected.memo },
                  { label: 'Attachment', value: selected.attachmentLinked ? 'Linked' : 'Not linked' },
                ].map(row => (
                  <div key={row.label} className="flex justify-between text-sm">
                    <span className="text-gray-500">{row.label}</span>
                    <span className="font-medium text-gray-800 text-right max-w-48 truncate">{row.value}</span>
                  </div>
                ))}
                <div className="flex justify-between text-sm items-center">
                  <span className="text-gray-500">Sync Status</span>
                  <SyncBadge status={selected.syncStatus} />
                </div>
              </div>

              <div className="px-5 pb-5">
                <div className="bg-gray-50 rounded-lg p-3 mb-4">
                  <p className="text-xs font-semibold text-gray-500 mb-2">QB Export Payload Preview</p>
                  <pre className="text-xs text-gray-600 overflow-auto max-h-40">{qbPayload(selected)}</pre>
                </div>
                {selected.syncStatus === 'ready_to_sync' && (
                  <button
                    onClick={() => handleSync(selected.id)}
                    className="w-full px-4 py-2.5 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors"
                  >
                    Simulate Sync to QuickBooks
                  </button>
                )}
                {selected.syncStatus === 'synced' && (
                  <div className="w-full px-4 py-2.5 bg-emerald-50 text-emerald-700 text-sm font-medium rounded-lg text-center border border-emerald-200">
                    Synced to QuickBooks
                  </div>
                )}
                {selected.syncStatus === 'sync_error' && (
                  <div className="w-full px-4 py-2.5 bg-red-50 text-red-700 text-sm font-medium rounded-lg text-center border border-red-200">
                    Sync Error — Resolve in Review
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
