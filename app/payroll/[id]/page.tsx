'use client'

import Link from 'next/link'
import { useStore } from '@/lib/store'
import { PayRunStatus } from '@/lib/types'

const statusConfig: Record<PayRunStatus, { label: string; className: string }> = {
  draft:            { label: 'Draft',            className: 'bg-gray-100 text-gray-600 ring-gray-200' },
  pending_approval: { label: 'Pending Approval', className: 'bg-amber-100 text-amber-700 ring-amber-200' },
  approved:         { label: 'Approved',          className: 'bg-blue-100 text-blue-700 ring-blue-200' },
  processing:       { label: 'Processing',        className: 'bg-indigo-100 text-indigo-700 ring-indigo-200' },
  paid:             { label: 'Paid',              className: 'bg-emerald-100 text-emerald-700 ring-emerald-200' },
}

export default function PayRunDetailPage({ params }: { params: { id: string } }) {
  const { payRuns, updatePayRun } = useStore()
  const run = payRuns.find(p => p.id === params.id)

  if (!run) {
    return (
      <div className="p-8">
        <p className="text-gray-500">Pay run not found.</p>
        <Link href="/payroll" className="text-blue-600 text-sm mt-2 inline-block">← Back to Payroll</Link>
      </div>
    )
  }

  function advanceStatus() {
    if (!run) return
    const next: Partial<Record<PayRunStatus, PayRunStatus>> = {
      draft: 'pending_approval',
      pending_approval: 'approved',
      approved: 'processing',
      processing: 'paid',
    }
    if (next[run.status]) updatePayRun(run.id, { status: next[run.status] })
  }

  const { label, className } = statusConfig[run.status]
  const totalSS = run.stubs.reduce((s, e) => s + e.socialSecurity, 0)
  const totalMedicare = run.stubs.reduce((s, e) => s + e.medicare, 0)
  const totalFederal = run.stubs.reduce((s, e) => s + e.federalTax, 0)
  const totalState = run.stubs.reduce((s, e) => s + e.stateTax, 0)

  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/payroll" className="text-gray-400 hover:text-gray-600">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-gray-900">{run.periodLabel}</h1>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ring-1 ring-inset ${className}`}>{label}</span>
          </div>
          <p className="text-xs text-gray-400 mt-0.5">{run.id} · Pay date {run.payDate} · {run.employeeCount} employees</p>
        </div>
        {run.status !== 'paid' && (
          <button
            onClick={advanceStatus}
            className="px-4 py-2 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            {run.status === 'draft' ? 'Submit for Approval' :
             run.status === 'pending_approval' ? 'Approve Pay Run' :
             run.status === 'approved' ? 'Process Payroll' : 'Mark as Paid'}
          </button>
        )}
      </div>

      {/* Summary totals */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Gross Pay', value: `$${run.totalGross.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, color: 'text-gray-900' },
          { label: 'Total Taxes Withheld', value: `$${run.totalTaxes.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, color: 'text-amber-700' },
          { label: 'Total Net Pay', value: `$${run.totalNet.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, color: 'text-emerald-700' },
          { label: 'Employees', value: run.employeeCount.toString(), color: 'text-gray-700' },
        ].map(m => (
          <div key={m.label} className="bg-white rounded-xl border border-gray-200 p-5">
            <p className="text-xs text-gray-400 uppercase tracking-wide font-medium">{m.label}</p>
            <p className={`text-2xl font-bold mt-1 ${m.color}`}>{m.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          {/* Employee stubs */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-4">
            <div className="px-5 py-3.5 bg-gray-50 border-b border-gray-100">
              <h2 className="text-sm font-semibold text-gray-700">Employee Pay Breakdown</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left border-b border-gray-100">
                    {['Employee', 'Hours', 'Gross', 'Fed Tax', 'State', 'SS', 'Medicare', 'Net Pay'].map(h => (
                      <th key={h} className="px-4 py-2.5 text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {run.stubs.map(stub => (
                    <tr key={stub.employeeId} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <p className="font-medium text-gray-800">{stub.employeeName}</p>
                        <p className="text-xs text-gray-400">{stub.role}</p>
                      </td>
                      <td className="px-4 py-3 text-gray-600">{stub.hoursWorked}</td>
                      <td className="px-4 py-3 font-semibold text-gray-800">${stub.grossPay.toFixed(2)}</td>
                      <td className="px-4 py-3 text-red-600">-${stub.federalTax.toFixed(2)}</td>
                      <td className="px-4 py-3 text-red-600">-${stub.stateTax.toFixed(2)}</td>
                      <td className="px-4 py-3 text-red-600">-${stub.socialSecurity.toFixed(2)}</td>
                      <td className="px-4 py-3 text-red-600">-${stub.medicare.toFixed(2)}</td>
                      <td className="px-4 py-3 font-bold text-emerald-700">${stub.netPay.toFixed(2)}</td>
                    </tr>
                  ))}
                  <tr className="bg-gray-50 font-semibold border-t-2 border-gray-200">
                    <td className="px-4 py-3 text-gray-700">Totals</td>
                    <td className="px-4 py-3 text-gray-600">{run.stubs.reduce((s, e) => s + e.hoursWorked, 0)}</td>
                    <td className="px-4 py-3 text-gray-800">${run.totalGross.toFixed(2)}</td>
                    <td className="px-4 py-3 text-red-700">-${totalFederal.toFixed(2)}</td>
                    <td className="px-4 py-3 text-red-700">-${totalState.toFixed(2)}</td>
                    <td className="px-4 py-3 text-red-700">-${totalSS.toFixed(2)}</td>
                    <td className="px-4 py-3 text-red-700">-${totalMedicare.toFixed(2)}</td>
                    <td className="px-4 py-3 text-emerald-700">${run.totalNet.toFixed(2)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Tax liability summary */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">Tax Liability Summary</h2>
            <div className="space-y-3">
              {[
                { label: 'Federal Income Tax', employee: totalFederal, employer: 0 },
                { label: 'State Income Tax', employee: totalState, employer: 0 },
                { label: 'Social Security (6.2%)', employee: totalSS, employer: totalSS },
                { label: 'Medicare (1.45%)', employee: totalMedicare, employer: totalMedicare },
              ].map(row => (
                <div key={row.label} className="text-xs">
                  <p className="font-medium text-gray-700 mb-1">{row.label}</p>
                  <div className="flex justify-between text-gray-500">
                    <span>Employee withheld</span>
                    <span className="font-medium text-gray-800">${row.employee.toFixed(2)}</span>
                  </div>
                  {row.employer > 0 && (
                    <div className="flex justify-between text-gray-500">
                      <span>Employer match</span>
                      <span className="font-medium text-gray-800">${row.employer.toFixed(2)}</span>
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-3 border-t border-gray-100 flex justify-between text-sm">
                <span className="font-semibold text-gray-700">Total Tax Liability</span>
                <span className="font-bold text-amber-700">${(run.totalTaxes + totalSS + totalMedicare).toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 rounded-xl border border-amber-200 p-4">
            <p className="text-xs font-semibold text-amber-800 mb-1">Payroll Tax Due</p>
            <p className="text-xs text-amber-700">Federal payroll tax deposit required within 3 business days of pay date via EFTPS.</p>
            <p className="text-xs font-medium text-amber-800 mt-2">Due by: {run.payDate}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
