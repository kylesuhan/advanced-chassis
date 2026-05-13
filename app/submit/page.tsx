'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useStore } from '@/lib/store'
import { Receipt } from '@/lib/types'

export default function SubmitReceiptPage() {
  const router = useRouter()
  const { addReceipt, vendors, expenseCategories } = useStore()

  const [form, setForm] = useState({
    vendorName: '',
    vendorId: '',
    date: new Date().toISOString().split('T')[0],
    amount: '',
    paymentMethod: '',
    categoryId: '',
    submittedBy: '',
    notes: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [extracting, setExtracting] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (name === 'vendorId') {
      const vendor = vendors.find(v => v.id === value)
      if (vendor) {
        const cat = expenseCategories.find(c => c.name === vendor.defaultCategory)
        setForm(prev => ({
          ...prev,
          vendorId: value,
          vendorName: vendor.name,
          categoryId: cat?.id ?? prev.categoryId,
        }))
      }
    }
  }

  function simulateExtract() {
    setExtracting(true)
    setTimeout(() => {
      setForm(prev => ({
        ...prev,
        vendorName: 'Shell Gas Station',
        vendorId: 'VEN-001',
        amount: '54.20',
        date: new Date().toISOString().split('T')[0],
        paymentMethod: 'Visa ending 4821',
        categoryId: 'CAT-001',
        notes: 'Auto-extracted: fuel purchase',
      }))
      setExtracting(false)
    }, 1800)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const vendor = vendors.find(v => v.id === form.vendorId)
    const category = expenseCategories.find(c => c.id === form.categoryId)
    const newId = `RCP-${String(Date.now()).slice(-4)}`

    const receipt: Receipt = {
      id: newId,
      vendorName: form.vendorName || 'Unknown Vendor',
      vendorId: form.vendorId || null,
      vendorMatchStatus: vendor ? 'matched' : 'unmatched',
      date: form.date,
      amount: parseFloat(form.amount) || 0,
      paymentMethod: form.paymentMethod,
      categoryId: form.categoryId || null,
      categoryName: category?.name ?? null,
      submittedBy: form.submittedBy,
      status: 'submitted',
      transactionMatchStatus: 'unmatched',
      transactionId: null,
      notes: form.notes,
      syncStatus: 'not_prepared',
      hasAttachment: false,
      activityLog: [
        {
          timestamp: new Date().toLocaleString(),
          action: 'Receipt submitted via form',
          user: form.submittedBy || 'Unknown',
        },
      ],
    }

    addReceipt(receipt)
    setSubmitted(true)
    setTimeout(() => router.push('/receipts'), 1500)
  }

  if (submitted) {
    return (
      <div className="p-8 flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-900">Receipt Submitted</h2>
          <p className="text-sm text-gray-500 mt-1">Redirecting to inbox…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8 max-w-2xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Submit Receipt</h1>
        <p className="text-sm text-gray-500 mt-1">Enter receipt details or simulate auto-extraction</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <p className="text-sm font-medium text-gray-700 mb-3">Receipt Upload (Simulated)</p>
        <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center">
          <svg className="w-10 h-10 text-gray-300 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="text-sm text-gray-400 mb-3">Drag & drop receipt image, or</p>
          <button
            type="button"
            onClick={simulateExtract}
            disabled={extracting}
            className="px-4 py-2 bg-slate-800 text-white text-sm rounded-lg hover:bg-slate-700 disabled:opacity-60 transition-colors"
          >
            {extracting ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Extracting data…
              </span>
            ) : (
              'Simulate OCR Extraction'
            )}
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Vendor (select existing)</label>
            <select
              name="vendorId"
              value={form.vendorId}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">— Select vendor —</option>
              {vendors.map(v => (
                <option key={v.id} value={v.id}>{v.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Vendor Name (if unlisted)</label>
            <input
              type="text"
              name="vendorName"
              value={form.vendorName}
              onChange={handleChange}
              placeholder="e.g. Joe's Parts"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Date *</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Amount ($) *</label>
            <input
              type="number"
              step="0.01"
              name="amount"
              value={form.amount}
              onChange={handleChange}
              required
              placeholder="0.00"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Payment Method</label>
            <input
              type="text"
              name="paymentMethod"
              value={form.paymentMethod}
              onChange={handleChange}
              placeholder="e.g. Visa ending 4821"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Expense Category</label>
            <select
              name="categoryId"
              value={form.categoryId}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">— Select category —</option>
              {expenseCategories.map(c => (
                <option key={c.id} value={c.id}>{c.name} ({c.accountCode})</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Submitted By *</label>
          <input
            type="text"
            name="submittedBy"
            value={form.submittedBy}
            onChange={handleChange}
            required
            placeholder="Your name"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Notes</label>
          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            rows={2}
            placeholder="What was this for?"
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-4 py-2 text-sm text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Submit Receipt
          </button>
        </div>
      </form>
    </div>
  )
}
