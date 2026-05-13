'use client'

import { useState } from 'react'
import { useStore } from '@/lib/store'
import { TaxPaymentStatus, TaxType } from '@/lib/types'

const paymentStatusConfig: Record<TaxPaymentStatus, { label: string; className: string; dot: string }> = {
  upcoming:  { label: 'Upcoming',  className: 'bg-blue-100 text-blue-700 ring-blue-200',   dot: 'bg-blue-500' },
  due_soon:  { label: 'Due Soon',  className: 'bg-amber-100 text-amber-700 ring-amber-200', dot: 'bg-amber-500' },
  overdue:   { label: 'Overdue',   className: 'bg-red-100 text-red-700 ring-red-200',       dot: 'bg-red-500' },
  paid:      { label: 'Paid',      className: 'bg-emerald-100 text-emerald-700 ring-emerald-200', dot: 'bg-emerald-500' },
}

const filingStatusConfig = {
  upcoming: { label: 'Upcoming',  className: 'bg-blue-100 text-blue-700' },
  due_soon: { label: 'Due Soon',  className: 'bg-amber-100 text-amber-700' },
  overdue:  { label: 'Overdue',   className: 'bg-red-100 text-red-700' },
  filed:    { label: 'Filed',     className: 'bg-emerald-100 text-emerald-700' },
}

const taxTypeLabels: Record<TaxType, string> = {
  federal_payroll:           'Federal Payroll',
  state_payroll:             'State Payroll',
  federal_income_estimate:   'Federal Estimated',
  state_income_estimate:     'State/Franchise',
  sales_tax:                 'Sales Tax',
  futa:                      'FUTA',
  suta:                      'SUTA',
}

function TaxBadge({ status }: { status: TaxPaymentStatus }) {
  const { label, className } = paymentStatusConfig[status]
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ring-1 ring-inset ${className}`}>
      {label}
    </span>
  )
}

export default function TaxesPage() {
  const { taxPayments, taxFilingDeadlines, markTaxPaid } = useStore()
  const [filter, setFilter] = useState<TaxPaymentStatus | 'all'>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const filtered = filter === 'all' ? taxPayments : taxPayments.filter(t => t.status === filter)
  const selected = taxPayments.find(t => t.id === selectedId)

  const overdue = taxPayments.filter(t => t.status === 'overdue')
  const dueSoon = taxPayments.filter(t => t.status === 'due_soon')
  const upcoming = taxPayments.filter(t => t.status === 'upcoming')
  const paid = taxPayments.filter(t => t.status === 'paid')

  const overdueAmount = overdue.reduce((s, t) => s + t.amount, 0)
  const dueSoonAmount = dueSoon.reduce((s, t) => s + t.amount, 0)
  const ytdPaid = paid.reduce((s, t) => s + t.amount, 0)

  // Group YTD by type for summary
  const ytdByType = taxPayments.reduce<Record<string, number>>((acc, t) => {
    const key = taxTypeLabels[t.type]
    acc[key] = (acc[key] ?? 0) + t.amount
    return acc
  }, {})

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Taxes</h1>
        <p className="text-sm text-gray-500 mt-1">Tax payment schedule, upcoming deadlines, and filing calendar</p>
      </div>

      {/* Alert banner for overdue items */}
      {overdue.length > 0 && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
          <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <div>
            <p className="text-sm font-semibold text-red-800">{overdue.length} overdue tax payment{overdue.length > 1 ? 's' : ''} — ${overdueAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })} total</p>
            <p className="text-xs text-red-600 mt-0.5">Overdue payments may incur penalties and interest. Review and resolve as soon as possible.</p>
          </div>
        </div>
      )}

      {/* Metrics */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl border-2 border-red-200 bg-red-50 p-5">
          <p className="text-xs font-semibold text-red-600 uppercase tracking-wide">Overdue</p>
          <p className="text-3xl font-bold text-red-700 mt-1">{overdue.length}</p>
          <p className="text-xs text-red-500 mt-0.5">${overdueAmount.toLocaleString()} owed</p>
        </div>
        <div className="bg-white rounded-xl border-2 border-amber-200 bg-amber-50 p-5">
          <p className="text-xs font-semibold text-amber-600 uppercase tracking-wide">Due Soon (≤7 days)</p>
          <p className="text-3xl font-bold text-amber-700 mt-1">{dueSoon.length}</p>
          <p className="text-xs text-amber-500 mt-0.5">${dueSoonAmount.toLocaleString()} due</p>
        </div>
        <div className="bg-white rounded-xl border-2 border-blue-200 bg-blue-50 p-5">
          <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide">Upcoming</p>
          <p className="text-3xl font-bold text-blue-700 mt-1">{upcoming.length}</p>
          <p className="text-xs text-blue-500 mt-0.5">scheduled payments</p>
        </div>
        <div className="bg-white rounded-xl border-2 border-emerald-200 bg-emerald-50 p-5">
          <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wide">Paid YTD</p>
          <p className="text-2xl font-bold text-emerald-700 mt-1">${ytdPaid.toLocaleString()}</p>
          <p className="text-xs text-emerald-500 mt-0.5">{paid.length} payments</p>
        </div>
      </div>

      <div className="flex gap-6">
        <div className="flex-1 space-y-4">
          {/* Payment list */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-700">Tax Payment Schedule</h2>
              <div className="flex gap-1.5">
                {(['all', 'overdue', 'due_soon', 'upcoming', 'paid'] as const).map(f => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                      filter === f ? 'bg-slate-800 text-white' : 'text-gray-500 hover:bg-gray-100'
                    }`}
                  >
                    {f === 'all' ? 'All' : f === 'due_soon' ? 'Due Soon' : f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <div className="divide-y divide-gray-50">
              {filtered.length === 0 ? (
                <div className="px-5 py-8 text-center text-sm text-gray-400">No payments in this category.</div>
              ) : (
                filtered.map(t => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedId(selectedId === t.id ? null : t.id)}
                    className={`w-full flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 transition-colors text-left ${selectedId === t.id ? 'bg-blue-50' : ''}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full flex-shrink-0 ${paymentStatusConfig[t.status].dot}`} />
                      <div>
                        <p className="text-sm font-medium text-gray-800">{t.label}</p>
                        <p className="text-xs text-gray-400">{t.period} · Due {t.dueDate}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-gray-700">${t.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      <TaxBadge status={t.status} />
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Filing deadlines calendar */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-gray-100 bg-gray-50">
              <h2 className="text-sm font-semibold text-gray-700">Filing Deadlines Calendar</h2>
            </div>
            <div className="divide-y divide-gray-50">
              {taxFilingDeadlines.map(d => (
                <div key={d.id} className="flex items-center justify-between px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="text-center w-10">
                      <p className="text-xs text-gray-400">{d.dueDate.split('-')[1]}/{d.dueDate.split('-')[2]}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">{d.label}</p>
                      <p className="text-xs text-gray-400">Form {d.form} · {d.notes}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${filingStatusConfig[d.status].className}`}>
                    {filingStatusConfig[d.status].label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right panel: detail + YTD summary */}
        <div className="w-80 flex-shrink-0 space-y-4">
          {selected && (
            <div className="bg-white rounded-xl border border-gray-200">
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-gray-800">Payment Detail</h2>
                <button onClick={() => setSelectedId(null)} className="text-gray-400 hover:text-gray-600">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="p-5 space-y-3">
                {[
                  { label: 'Payment ID', value: selected.id },
                  { label: 'Type', value: taxTypeLabels[selected.type] },
                  { label: 'Period', value: selected.period },
                  { label: 'Amount Due', value: `$${selected.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}` },
                  { label: 'Due Date', value: selected.dueDate },
                  { label: 'Paid Date', value: selected.paidDate ?? '—' },
                ].map(row => (
                  <div key={row.label} className="flex justify-between text-sm">
                    <span className="text-gray-400">{row.label}</span>
                    <span className="font-medium text-gray-800 text-right">{row.value}</span>
                  </div>
                ))}
                <div className="flex justify-between text-sm items-center">
                  <span className="text-gray-400">Status</span>
                  <TaxBadge status={selected.status} />
                </div>
                <p className="text-xs text-gray-500 pt-1 border-t border-gray-100">{selected.notes}</p>
              </div>
              {(selected.status === 'overdue' || selected.status === 'due_soon') && (
                <div className="px-5 pb-5">
                  <button
                    onClick={() => { markTaxPaid(selected.id); setSelectedId(null) }}
                    className="w-full px-4 py-2.5 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors"
                  >
                    Mark as Paid
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">YTD Tax Summary by Type</h2>
            <div className="space-y-2.5">
              {Object.entries(ytdByType).map(([type, amount]) => (
                <div key={type} className="flex justify-between text-sm">
                  <span className="text-gray-500">{type}</span>
                  <span className="font-semibold text-gray-800">${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                </div>
              ))}
              <div className="pt-2 border-t border-gray-100 flex justify-between text-sm">
                <span className="font-semibold text-gray-700">Total YTD</span>
                <span className="font-bold text-gray-900">
                  ${taxPayments.reduce((s, t) => s + t.amount, 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl border border-slate-200 p-4">
            <p className="text-xs font-semibold text-slate-700 mb-2">Prototype Note</p>
            <p className="text-xs text-slate-500">Tax amounts are illustrative estimates for demo purposes. Actual liabilities depend on QuickBooks payroll configuration and a licensed tax professional's review.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
