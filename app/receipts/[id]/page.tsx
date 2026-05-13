'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useStore } from '@/lib/store'
import StatusBadge from '@/components/ui/StatusBadge'
import SyncBadge from '@/components/ui/SyncBadge'
import { ReceiptStatus } from '@/lib/types'

export default function ReceiptDetailPage({ params }: { params: { id: string } }) {
  const { id } = params
  const router = useRouter()
  const { receipts, vendors, expenseCategories, bankTransactions, updateReceipt } = useStore()

  const receipt = receipts.find(r => r.id === id)
  const [editing, setEditing] = useState(false)
  const [editForm, setEditForm] = useState({
    vendorId: receipt?.vendorId ?? '',
    categoryId: receipt?.categoryId ?? '',
    notes: receipt?.notes ?? '',
    paymentMethod: receipt?.paymentMethod ?? '',
  })

  if (!receipt) {
    return (
      <div className="p-8">
        <p className="text-gray-500">Receipt not found.</p>
        <Link href="/receipts" className="text-blue-600 text-sm mt-2 inline-block">← Back to inbox</Link>
      </div>
    )
  }

  const matchedTransaction = bankTransactions.find(t => t.id === receipt.transactionId)

  function saveEdits() {
    if (!receipt) return
    const vendor = vendors.find(v => v.id === editForm.vendorId)
    const category = expenseCategories.find(c => c.id === editForm.categoryId)
    updateReceipt(receipt.id, {
      vendorId: editForm.vendorId || null,
      vendorName: vendor?.name ?? receipt.vendorName,
      vendorMatchStatus: vendor ? 'matched' : 'unmatched',
      categoryId: editForm.categoryId || null,
      categoryName: category?.name ?? null,
      notes: editForm.notes,
      paymentMethod: editForm.paymentMethod,
      activityLog: [
        ...receipt.activityLog,
        { timestamp: new Date().toLocaleString(), action: 'Receipt details updated', user: 'Admin' },
      ],
    })
    setEditing(false)
  }

  function transitionStatus(newStatus: ReceiptStatus) {
    if (!receipt) return
    const actionMap: Record<string, string> = {
      needs_review: 'Flagged for review',
      approved: 'Receipt approved',
      ready_for_qb: 'Marked ready for QuickBooks',
      synced: 'Synced to QuickBooks',
      sync_error: 'Sync error reported',
    }
    updateReceipt(receipt.id, {
      status: newStatus,
      syncStatus: newStatus === 'synced' ? 'synced' : newStatus === 'ready_for_qb' ? 'ready_to_sync' : receipt.syncStatus,
      activityLog: [
        ...receipt.activityLog,
        {
          timestamp: new Date().toLocaleString(),
          action: actionMap[newStatus] ?? `Status changed to ${newStatus}`,
          user: 'Admin',
        },
      ],
    })
  }

  function matchTransaction(txnId: string) {
    if (!receipt) return
    updateReceipt(receipt.id, {
      transactionId: txnId,
      transactionMatchStatus: 'matched',
      activityLog: [
        ...receipt.activityLog,
        { timestamp: new Date().toLocaleString(), action: `Matched to transaction ${txnId}`, user: 'Admin' },
      ],
    })
  }

  const unmatchedTransactions = bankTransactions.filter(t => !t.matched && t.amount === receipt.amount)
  const nearTransactions = bankTransactions.filter(t => !t.matched && Math.abs(t.amount - receipt.amount) < 50)

  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/receipts" className="text-gray-400 hover:text-gray-600">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-gray-900">{receipt.vendorName}</h1>
            <StatusBadge status={receipt.status} />
            <SyncBadge status={receipt.syncStatus} />
          </div>
          <p className="text-xs text-gray-400 mt-0.5">{receipt.id} · Submitted by {receipt.submittedBy} on {receipt.date}</p>
        </div>
        <div className="ml-auto flex gap-2">
          <button
            onClick={() => setEditing(!editing)}
            className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50"
          >
            {editing ? 'Cancel' : 'Edit'}
          </button>
          {editing && (
            <button
              onClick={saveEdits}
              className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Save Changes
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">Receipt Details</h2>
            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              <div>
                <p className="text-xs text-gray-400">Receipt ID</p>
                <p className="text-sm font-mono text-gray-700">{receipt.id}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Amount</p>
                <p className="text-xl font-bold text-gray-900">${receipt.amount.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Vendor</p>
                {editing ? (
                  <select
                    value={editForm.vendorId}
                    onChange={e => setEditForm(prev => ({ ...prev, vendorId: e.target.value }))}
                    className="w-full px-2 py-1.5 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">— Select vendor —</option>
                    {vendors.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
                  </select>
                ) : (
                  <div className="flex items-center gap-2">
                    <p className="text-sm text-gray-800">{receipt.vendorName}</p>
                    <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${
                      receipt.vendorMatchStatus === 'matched' ? 'bg-green-100 text-green-700' :
                      receipt.vendorMatchStatus === 'needs_review' ? 'bg-amber-100 text-amber-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {receipt.vendorMatchStatus === 'matched' ? 'Matched' :
                       receipt.vendorMatchStatus === 'needs_review' ? 'Needs Review' : 'Unmatched'}
                    </span>
                  </div>
                )}
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Expense Category</p>
                {editing ? (
                  <select
                    value={editForm.categoryId}
                    onChange={e => setEditForm(prev => ({ ...prev, categoryId: e.target.value }))}
                    className="w-full px-2 py-1.5 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">— Select category —</option>
                    {expenseCategories.map(c => <option key={c.id} value={c.id}>{c.name} ({c.accountCode})</option>)}
                  </select>
                ) : (
                  <p className={`text-sm ${receipt.categoryName ? 'text-gray-800' : 'text-amber-500 italic'}`}>
                    {receipt.categoryName ?? 'Not assigned'}
                  </p>
                )}
              </div>
              <div>
                <p className="text-xs text-gray-400">Date</p>
                <p className="text-sm text-gray-800">{receipt.date}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Payment Method</p>
                {editing ? (
                  <input
                    value={editForm.paymentMethod}
                    onChange={e => setEditForm(prev => ({ ...prev, paymentMethod: e.target.value }))}
                    className="w-full px-2 py-1.5 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-sm text-gray-800">{receipt.paymentMethod || '—'}</p>
                )}
              </div>
              <div className="col-span-2">
                <p className="text-xs text-gray-400 mb-1">Notes</p>
                {editing ? (
                  <textarea
                    value={editForm.notes}
                    onChange={e => setEditForm(prev => ({ ...prev, notes: e.target.value }))}
                    rows={2}
                    className="w-full px-2 py-1.5 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                ) : (
                  <p className="text-sm text-gray-800">{receipt.notes || '—'}</p>
                )}
              </div>
              <div>
                <p className="text-xs text-gray-400">Attachment</p>
                <p className={`text-sm ${receipt.hasAttachment ? 'text-green-600' : 'text-gray-400 italic'}`}>
                  {receipt.hasAttachment ? 'Receipt image linked' : 'No attachment'}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Submitted By</p>
                <p className="text-sm text-gray-800">{receipt.submittedBy}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-3">Transaction Match</h2>
            {receipt.transactionMatchStatus === 'matched' && matchedTransaction ? (
              <div className="flex items-center gap-4 p-3 bg-green-50 rounded-lg border border-green-200">
                <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-green-800">{matchedTransaction.vendor}</p>
                  <p className="text-xs text-green-600">{matchedTransaction.date} · {matchedTransaction.account}</p>
                </div>
                <span className="text-sm font-semibold text-green-800">${matchedTransaction.amount.toFixed(2)}</span>
                <span className="text-xs text-green-600 font-medium">{receipt.transactionId}</span>
              </div>
            ) : receipt.transactionMatchStatus === 'exception' ? (
              <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 text-sm text-amber-700">
                Transaction match exception — amount discrepancy flagged for manual review.
              </div>
            ) : (
              <div>
                <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 text-sm text-gray-500 mb-3">
                  No transaction matched yet.
                </div>
                {(unmatchedTransactions.length > 0 || nearTransactions.length > 0) && (
                  <div>
                    <p className="text-xs font-semibold text-gray-500 mb-2">Possible matches from bank transactions:</p>
                    <div className="space-y-1.5">
                      {[...unmatchedTransactions, ...nearTransactions.filter(t => !unmatchedTransactions.includes(t))].map(t => (
                        <div key={t.id} className="flex items-center justify-between p-2.5 border border-gray-200 rounded-lg hover:border-blue-300">
                          <div>
                            <p className="text-sm font-medium text-gray-700">{t.vendor}</p>
                            <p className="text-xs text-gray-400">{t.date} · {t.account} · {t.id}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-gray-700">${t.amount.toFixed(2)}</span>
                            <button
                              onClick={() => matchTransaction(t.id)}
                              className="px-2.5 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
                            >
                              Match
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-3">Activity Log</h2>
            <div className="space-y-2">
              {receipt.activityLog.map((entry, i) => (
                <div key={i} className="flex gap-3 text-sm">
                  <span className="text-xs text-gray-400 whitespace-nowrap pt-0.5 w-36">{entry.timestamp}</span>
                  <div>
                    <span className="text-gray-700">{entry.action}</span>
                    <span className="text-gray-400 ml-1">· {entry.user}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-3">Review Actions</h2>
            <div className="space-y-2">
              {receipt.status !== 'needs_review' && (
                <button
                  onClick={() => transitionStatus('needs_review')}
                  className="w-full px-3 py-2 text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg hover:bg-amber-100 transition-colors text-left"
                >
                  Flag for Review
                </button>
              )}
              {(receipt.status === 'submitted' || receipt.status === 'needs_review') && (
                <button
                  onClick={() => transitionStatus('approved')}
                  disabled={!receipt.categoryName}
                  className="w-full px-3 py-2 text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors text-left disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {receipt.categoryName ? 'Approve Receipt' : 'Approve (assign category first)'}
                </button>
              )}
              {receipt.status === 'approved' && (
                <button
                  onClick={() => transitionStatus('ready_for_qb')}
                  className="w-full px-3 py-2 text-sm text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-lg hover:bg-indigo-100 transition-colors text-left"
                >
                  Mark Ready for QuickBooks
                </button>
              )}
              {receipt.status === 'ready_for_qb' && (
                <button
                  onClick={() => transitionStatus('synced')}
                  className="w-full px-3 py-2 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors text-left"
                >
                  Simulate Sync to QB
                </button>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-3">Status Checklist</h2>
            <div className="space-y-2">
              {[
                { label: 'Vendor matched', done: receipt.vendorMatchStatus === 'matched' },
                { label: 'Category assigned', done: !!receipt.categoryName },
                { label: 'Transaction matched', done: receipt.transactionMatchStatus === 'matched' },
                { label: 'Attachment linked', done: receipt.hasAttachment },
                { label: 'Approved', done: ['approved','matched','ready_for_qb','synced'].includes(receipt.status) },
                { label: 'Ready for QB', done: ['ready_for_qb','synced'].includes(receipt.status) },
                { label: 'Synced to QB', done: receipt.status === 'synced' },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-2 text-sm">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${item.done ? 'bg-green-500' : 'bg-gray-200'}`}>
                    {item.done && (
                      <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className={item.done ? 'text-gray-700' : 'text-gray-400'}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-3">QB Handoff Preview</h2>
            <div className="space-y-2 text-xs">
              {[
                { label: 'Vendor', value: receipt.vendorName },
                { label: 'Date', value: receipt.date },
                { label: 'Amount', value: `$${receipt.amount.toFixed(2)}` },
                { label: 'Account', value: receipt.categoryName ?? '—' },
                { label: 'Payment', value: receipt.paymentMethod || '—' },
                { label: 'Memo', value: receipt.notes || '—' },
                { label: 'Attachment', value: receipt.hasAttachment ? 'Yes' : 'No' },
              ].map(row => (
                <div key={row.label} className="flex justify-between">
                  <span className="text-gray-400">{row.label}</span>
                  <span className="text-gray-700 font-medium text-right max-w-36 truncate">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
