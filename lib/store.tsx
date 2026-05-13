'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { Receipt, DraftExpense, Vendor, ExpenseCategory, BankTransaction, Employee, PayRun, TaxPayment, TaxFilingDeadline, EmailTemplate, SocialPost, PostStatus } from './types'
import {
  receipts as initialReceipts,
  vendors,
  expenseCategories,
  bankTransactions,
  draftExpenses as initialDraftExpenses,
  employees,
  payRuns as initialPayRuns,
  taxPayments as initialTaxPayments,
  taxFilingDeadlines,
  emailTemplates,
  socialPosts as initialSocialPosts,
} from './mockData'

interface StoreContextType {
  receipts: Receipt[]
  vendors: Vendor[]
  expenseCategories: ExpenseCategory[]
  bankTransactions: BankTransaction[]
  draftExpenses: DraftExpense[]
  employees: Employee[]
  payRuns: PayRun[]
  taxPayments: TaxPayment[]
  taxFilingDeadlines: TaxFilingDeadline[]
  emailTemplates: EmailTemplate[]
  socialPosts: SocialPost[]
  updateReceipt: (id: string, updates: Partial<Receipt>) => void
  updateDraftExpense: (id: string, updates: Partial<DraftExpense>) => void
  addReceipt: (receipt: Receipt) => void
  updatePayRun: (id: string, updates: Partial<PayRun>) => void
  markTaxPaid: (id: string) => void
  updateSocialPost: (id: string, updates: Partial<SocialPost>) => void
  addSocialPost: (post: SocialPost) => void
}

const StoreContext = createContext<StoreContextType | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [receipts, setReceipts] = useState<Receipt[]>(initialReceipts)
  const [draftExpenses, setDraftExpenses] = useState<DraftExpense[]>(initialDraftExpenses)
  const [payRuns, setPayRuns] = useState<PayRun[]>(initialPayRuns)
  const [taxPayments, setTaxPayments] = useState<TaxPayment[]>(initialTaxPayments)
  const [socialPosts, setSocialPosts] = useState<SocialPost[]>(initialSocialPosts)

  function updateReceipt(id: string, updates: Partial<Receipt>) {
    setReceipts(prev => prev.map(r => (r.id === id ? { ...r, ...updates } : r)))
  }

  function updateDraftExpense(id: string, updates: Partial<DraftExpense>) {
    setDraftExpenses(prev => prev.map(d => (d.id === id ? { ...d, ...updates } : d)))
  }

  function addReceipt(receipt: Receipt) {
    setReceipts(prev => [receipt, ...prev])
  }

  function updatePayRun(id: string, updates: Partial<PayRun>) {
    setPayRuns(prev => prev.map(p => (p.id === id ? { ...p, ...updates } : p)))
  }

  function markTaxPaid(id: string) {
    setTaxPayments(prev =>
      prev.map(t => (t.id === id ? { ...t, status: 'paid', paidDate: new Date().toISOString().split('T')[0] } : t))
    )
  }

  function updateSocialPost(id: string, updates: Partial<SocialPost>) {
    setSocialPosts(prev => prev.map(p => (p.id === id ? { ...p, ...updates } : p)))
  }

  function addSocialPost(post: SocialPost) {
    setSocialPosts(prev => [post, ...prev])
  }

  return (
    <StoreContext.Provider
      value={{
        receipts,
        vendors,
        expenseCategories,
        bankTransactions,
        draftExpenses,
        employees,
        payRuns,
        taxPayments,
        taxFilingDeadlines,
        emailTemplates,
        socialPosts,
        updateReceipt,
        updateDraftExpense,
        addReceipt,
        updatePayRun,
        markTaxPaid,
        updateSocialPost,
        addSocialPost,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
