export type ReceiptStatus =
  | 'submitted'
  | 'needs_review'
  | 'approved'
  | 'matched'
  | 'ready_for_qb'
  | 'synced'
  | 'sync_error'

export type VendorMatchStatus = 'matched' | 'unmatched' | 'needs_review'
export type TransactionMatchStatus = 'matched' | 'unmatched' | 'exception'
export type SyncStatus = 'not_prepared' | 'ready_to_sync' | 'synced' | 'sync_error'

export interface Vendor {
  id: string
  name: string
  defaultCategory: string
}

export interface ExpenseCategory {
  id: string
  name: string
  accountCode: string
}

export interface BankTransaction {
  id: string
  date: string
  vendor: string
  amount: number
  account: string
  matched: boolean
}

export interface ActivityEntry {
  timestamp: string
  action: string
  user: string
}

export interface Receipt {
  id: string
  vendorName: string
  vendorId: string | null
  vendorMatchStatus: VendorMatchStatus
  date: string
  amount: number
  paymentMethod: string
  categoryId: string | null
  categoryName: string | null
  submittedBy: string
  status: ReceiptStatus
  transactionMatchStatus: TransactionMatchStatus
  transactionId: string | null
  notes: string
  syncStatus: SyncStatus
  hasAttachment: boolean
  activityLog: ActivityEntry[]
}

export interface DraftExpense {
  id: string
  receiptId: string
  vendorName: string
  date: string
  amount: number
  categoryName: string
  paymentAccount: string
  memo: string
  attachmentLinked: boolean
  syncStatus: SyncStatus
}

// ── Payroll ────────────────────────────────────────────────────────────────

export type PayType = 'hourly' | 'salary'
export type EmployeeStatus = 'active' | 'inactive'
export type PayRunStatus = 'draft' | 'pending_approval' | 'approved' | 'processing' | 'paid'

export interface Employee {
  id: string
  name: string
  role: string
  payType: PayType
  payRate: number
  hoursPerWeek: number
  status: EmployeeStatus
  startDate: string
  department: string
}

export interface PayStub {
  employeeId: string
  employeeName: string
  role: string
  hoursWorked: number
  grossPay: number
  federalTax: number
  stateTax: number
  socialSecurity: number
  medicare: number
  netPay: number
}

export interface PayRun {
  id: string
  periodLabel: string
  periodStart: string
  periodEnd: string
  payDate: string
  status: PayRunStatus
  totalGross: number
  totalNet: number
  totalTaxes: number
  employeeCount: number
  stubs: PayStub[]
}

// ── Taxes ──────────────────────────────────────────────────────────────────

export type TaxPaymentStatus = 'upcoming' | 'due_soon' | 'overdue' | 'paid'
export type TaxType =
  | 'federal_payroll'
  | 'state_payroll'
  | 'federal_income_estimate'
  | 'state_income_estimate'
  | 'sales_tax'
  | 'futa'
  | 'suta'

export interface TaxPayment {
  id: string
  type: TaxType
  label: string
  period: string
  amount: number
  dueDate: string
  status: TaxPaymentStatus
  paidDate: string | null
  notes: string
}

export interface TaxFilingDeadline {
  id: string
  label: string
  form: string
  dueDate: string
  status: 'upcoming' | 'due_soon' | 'filed' | 'overdue'
  notes: string
}

// ── Marketing ──────────────────────────────────────────────────────────────

export type EmailCategory = 'order' | 'shipping' | 'promotion' | 'newsletter' | 'community' | 'announcement'

export interface EmailTemplate {
  id: string
  name: string
  category: EmailCategory
  subject: string
  previewText: string
  body: string
  lastEdited: string
  usageCount: number
}

export type SocialPlatform = 'facebook' | 'instagram' | 'google'
export type PostStatus = 'draft' | 'scheduled' | 'published'

export interface SocialPost {
  id: string
  platform: SocialPlatform
  content: string
  hashtags: string[]
  scheduledFor: string | null
  publishedAt: string | null
  status: PostStatus
  engagement: { likes: number; comments: number; shares: number } | null
}
