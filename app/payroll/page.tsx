'use client'

import Link from 'next/link'
import { useStore } from '@/lib/store'
import { PayRunStatus } from '@/lib/types'

const payRunStatusConfig: Record<PayRunStatus, { label: string; className: string }> = {
  draft:            { label: 'Draft',            className: 'bg-gray-100 text-gray-600 ring-gray-200' },
  pending_approval: { label: 'Pending Approval', className: 'bg-amber-100 text-amber-700 ring-amber-200' },
  approved:         { label: 'Approved',          className: 'bg-blue-100 text-blue-700 ring-blue-200' },
  processing:       { label: 'Processing',        className: 'bg-indigo-100 text-indigo-700 ring-indigo-200' },
  paid:             { label: 'Paid',              className: 'bg-emerald-100 text-emerald-700 ring-emerald-200' },
}

function PayRunBadge({ status }: { status: PayRunStatus }) {
  const { label, className } = payRunStatusConfig[status]
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ring-1 ring-inset ${className}`}>
      {label}
    </span>
  )
}

export default function PayrollPage() {
  const { employees, payRuns, updatePayRun } = useStore()

  const activeEmployees = employees.filter(e => e.status === 'active')
  const upcomingRun = payRuns.find(p => p.status === 'draft' || p.status === 'pending_approval' || p.status === 'approved')
  const paidRuns = payRuns.filter(p => p.status === 'paid')

  const ytdGross = paidRuns.reduce((sum, r) => sum + r.totalGross, 0)
  const ytdTaxes = paidRuns.reduce((sum, r) => sum + r.totalTaxes, 0)

  function advanceStatus(id: string, current: PayRunStatus) {
    const next: Partial<Record<PayRunStatus, PayRunStatus>> = {
      draft: 'pending_approval',
      pending_approval: 'approved',
      approved: 'processing',
      processing: 'paid',
    }
    if (next[current]) updatePayRun(id, { status: next[current] })
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Payroll</h1>
        <p className="text-sm text-gray-500 mt-1">Pay runs, employee roster, and payroll summary</p>
      </div>

      {/* Summary metrics */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl border-2 border-blue-200 bg-blue-50 p-5">
          <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide">Active Employees</p>
          <p className="text-3xl font-bold text-blue-700 mt-1">{activeEmployees.length}</p>
        </div>
        <div className="bg-white rounded-xl border-2 border-indigo-200 bg-indigo-50 p-5">
          <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wide">Next Pay Date</p>
          <p className="text-xl font-bold text-indigo-700 mt-1">{upcomingRun ? upcomingRun.payDate : '—'}</p>
          {upcomingRun && <p className="text-xs text-indigo-500 mt-0.5">{upcomingRun.periodLabel}</p>}
        </div>
        <div className="bg-white rounded-xl border-2 border-emerald-200 bg-emerald-50 p-5">
          <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wide">YTD Gross Payroll</p>
          <p className="text-2xl font-bold text-emerald-700 mt-1">${ytdGross.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
        </div>
        <div className="bg-white rounded-xl border-2 border-amber-200 bg-amber-50 p-5">
          <p className="text-xs font-semibold text-amber-600 uppercase tracking-wide">YTD Payroll Taxes</p>
          <p className="text-2xl font-bold text-amber-700 mt-1">${ytdTaxes.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-4">
          {/* Upcoming pay run */}
          {upcomingRun && (
            <div className="bg-white rounded-xl border-2 border-indigo-200 overflow-hidden">
              <div className="px-5 py-3.5 bg-indigo-50 border-b border-indigo-200 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-semibold text-indigo-900">Upcoming Pay Run</h2>
                  <p className="text-xs text-indigo-600 mt-0.5">{upcomingRun.periodLabel} · Pay date {upcomingRun.payDate}</p>
                </div>
                <PayRunBadge status={upcomingRun.status} />
              </div>
              <div className="p-5">
                <div className="grid grid-cols-3 gap-4 mb-4">
                  {[
                    { label: 'Gross Pay', value: `$${upcomingRun.totalGross.toLocaleString()}` },
                    { label: 'Total Taxes', value: `$${upcomingRun.totalTaxes.toLocaleString()}` },
                    { label: 'Net Pay', value: `$${upcomingRun.totalNet.toLocaleString()}` },
                  ].map(m => (
                    <div key={m.label} className="text-center p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500">{m.label}</p>
                      <p className="text-lg font-bold text-gray-800 mt-0.5">{m.value}</p>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Link
                    href={`/payroll/${upcomingRun.id}`}
                    className="px-4 py-2 text-sm border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50"
                  >
                    View Details
                  </Link>
                  {upcomingRun.status !== 'paid' && (
                    <button
                      onClick={() => advanceStatus(upcomingRun.id, upcomingRun.status)}
                      className="px-4 py-2 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                      {upcomingRun.status === 'draft' ? 'Submit for Approval' :
                       upcomingRun.status === 'pending_approval' ? 'Approve Pay Run' :
                       upcomingRun.status === 'approved' ? 'Process Payroll' : 'Mark as Paid'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Pay run history */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-gray-100 bg-gray-50">
              <h2 className="text-sm font-semibold text-gray-700">Pay Run History</h2>
            </div>
            <div className="divide-y divide-gray-50">
              {paidRuns.map(run => (
                <Link
                  key={run.id}
                  href={`/payroll/${run.id}`}
                  className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50 transition-colors"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-800">{run.periodLabel}</p>
                    <p className="text-xs text-gray-400">Pay date {run.payDate} · {run.employeeCount} employees</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-700">${run.totalGross.toLocaleString()}</p>
                      <p className="text-xs text-gray-400">gross</p>
                    </div>
                    <PayRunBadge status={run.status} />
                    <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Employee roster */}
        <div>
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-700">Employee Roster</h2>
              <span className="text-xs text-gray-400">{activeEmployees.length} active</span>
            </div>
            <div className="divide-y divide-gray-50">
              {employees.map(emp => (
                <div key={emp.id} className="px-4 py-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 text-xs font-semibold flex-shrink-0">
                        {emp.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">{emp.name}</p>
                        <p className="text-xs text-gray-400">{emp.role}</p>
                      </div>
                    </div>
                    <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium flex-shrink-0 ${emp.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                      {emp.status}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs text-gray-500 pl-9">
                    <span>{emp.payType === 'hourly' ? `$${emp.payRate}/hr · ${emp.hoursPerWeek}h/wk` : `$${emp.payRate.toLocaleString()}/yr`}</span>
                    <span className="text-gray-400">{emp.department}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
