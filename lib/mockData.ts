import { Vendor, ExpenseCategory, BankTransaction, Receipt, DraftExpense, Employee, PayRun, TaxPayment, TaxFilingDeadline, EmailTemplate, SocialPost } from './types'

export const vendors: Vendor[] = [
  { id: 'VEN-001', name: 'Shell Gas Station', defaultCategory: 'Fuel & Gas' },
  { id: 'VEN-002', name: 'AutoZone', defaultCategory: 'Parts & Materials' },
  { id: 'VEN-003', name: 'NAPA Auto Parts', defaultCategory: 'Parts & Materials' },
  { id: 'VEN-004', name: "O'Reilly Auto Parts", defaultCategory: 'Parts & Materials' },
  { id: 'VEN-005', name: 'Harbor Freight Tools', defaultCategory: 'Tools & Equipment' },
  { id: 'VEN-006', name: 'Office Depot', defaultCategory: 'Office Expense' },
  { id: 'VEN-007', name: 'Costco Wholesale', defaultCategory: 'Shop Supplies' },
  { id: 'VEN-008', name: 'Home Depot', defaultCategory: 'Shop Supplies' },
  { id: 'VEN-009', name: 'Chevron', defaultCategory: 'Fuel & Gas' },
  { id: 'VEN-010', name: 'Advance Auto Parts', defaultCategory: 'Parts & Materials' },
  { id: 'VEN-011', name: 'Staples', defaultCategory: 'Office Expense' },
]

export const expenseCategories: ExpenseCategory[] = [
  { id: 'CAT-001', name: 'Fuel & Gas', accountCode: '6120' },
  { id: 'CAT-002', name: 'Parts & Materials', accountCode: '5010' },
  { id: 'CAT-003', name: 'Shop Supplies', accountCode: '6200' },
  { id: 'CAT-004', name: 'Office Expense', accountCode: '6300' },
  { id: 'CAT-005', name: 'Tools & Equipment', accountCode: '1500' },
  { id: 'CAT-006', name: 'Repairs & Maintenance', accountCode: '6400' },
  { id: 'CAT-007', name: 'Uniforms & Safety Gear', accountCode: '6500' },
  { id: 'CAT-008', name: 'Miscellaneous', accountCode: '6900' },
]

export const bankTransactions: BankTransaction[] = [
  { id: 'TXN-001', date: '2026-05-10', vendor: 'Shell Gas Station', amount: 87.50, account: 'Visa 4821', matched: true },
  { id: 'TXN-002', date: '2026-05-08', vendor: 'AutoZone', amount: 234.17, account: 'Visa 4821', matched: true },
  { id: 'TXN-003', date: '2026-05-06', vendor: "O'Reilly Auto Parts", amount: 445.00, account: 'Checking 7743', matched: false },
  { id: 'TXN-004', date: '2026-05-03', vendor: 'Costco', amount: 312.44, account: 'Visa 4821', matched: true },
  { id: 'TXN-005', date: '2026-05-01', vendor: 'Harbor Freight', amount: 156.99, account: 'Visa 4821', matched: false },
]

export const receipts: Receipt[] = [
  {
    id: 'RCP-001',
    vendorName: 'Shell Gas Station',
    vendorId: 'VEN-001',
    vendorMatchStatus: 'matched',
    date: '2026-05-10',
    amount: 87.50,
    paymentMethod: 'Visa ending 4821',
    categoryId: 'CAT-001',
    categoryName: 'Fuel & Gas',
    submittedBy: 'Mike Torres',
    status: 'ready_for_qb',
    transactionMatchStatus: 'matched',
    transactionId: 'TXN-001',
    notes: 'Fuel for service van',
    syncStatus: 'ready_to_sync',
    hasAttachment: true,
    activityLog: [
      { timestamp: '2026-05-10 08:12', action: 'Receipt submitted', user: 'Mike Torres' },
      { timestamp: '2026-05-10 09:45', action: 'Vendor matched to Shell Gas Station', user: 'System' },
      { timestamp: '2026-05-10 10:00', action: 'Transaction matched to TXN-001', user: 'System' },
      { timestamp: '2026-05-10 10:05', action: 'Receipt approved', user: 'Admin' },
    ],
  },
  {
    id: 'RCP-002',
    vendorName: 'AutoZone',
    vendorId: 'VEN-002',
    vendorMatchStatus: 'matched',
    date: '2026-05-08',
    amount: 234.17,
    paymentMethod: 'Visa ending 4821',
    categoryId: 'CAT-002',
    categoryName: 'Parts & Materials',
    submittedBy: 'Jake Rivera',
    status: 'synced',
    transactionMatchStatus: 'matched',
    transactionId: 'TXN-002',
    notes: 'Brake pads and rotors for 2019 F-150',
    syncStatus: 'synced',
    hasAttachment: true,
    activityLog: [
      { timestamp: '2026-05-08 14:22', action: 'Receipt submitted', user: 'Jake Rivera' },
      { timestamp: '2026-05-08 15:00', action: 'Vendor matched to AutoZone', user: 'System' },
      { timestamp: '2026-05-08 15:05', action: 'Receipt approved', user: 'Admin' },
      { timestamp: '2026-05-09 09:00', action: 'Synced to QuickBooks', user: 'System' },
    ],
  },
  {
    id: 'RCP-003',
    vendorName: 'Harbor Freight Tools',
    vendorId: null,
    vendorMatchStatus: 'needs_review',
    date: '2026-05-06',
    amount: 156.99,
    paymentMethod: 'Visa ending 4821',
    categoryId: 'CAT-005',
    categoryName: 'Tools & Equipment',
    submittedBy: 'Mike Torres',
    status: 'needs_review',
    transactionMatchStatus: 'unmatched',
    transactionId: null,
    notes: 'Socket set and torque wrench',
    syncStatus: 'not_prepared',
    hasAttachment: false,
    activityLog: [
      { timestamp: '2026-05-06 11:30', action: 'Receipt submitted', user: 'Mike Torres' },
      { timestamp: '2026-05-06 11:31', action: 'Vendor match not found — needs review', user: 'System' },
    ],
  },
  {
    id: 'RCP-004',
    vendorName: 'Office Depot',
    vendorId: 'VEN-006',
    vendorMatchStatus: 'matched',
    date: '2026-05-05',
    amount: 42.35,
    paymentMethod: 'Checking 7743',
    categoryId: null,
    categoryName: null,
    submittedBy: 'Sarah Chen',
    status: 'submitted',
    transactionMatchStatus: 'unmatched',
    transactionId: null,
    notes: 'Printer paper and pens',
    syncStatus: 'not_prepared',
    hasAttachment: false,
    activityLog: [
      { timestamp: '2026-05-05 09:15', action: 'Receipt submitted', user: 'Sarah Chen' },
    ],
  },
  {
    id: 'RCP-005',
    vendorName: 'NAPA Auto Parts',
    vendorId: 'VEN-003',
    vendorMatchStatus: 'matched',
    date: '2026-05-04',
    amount: 891.20,
    paymentMethod: 'Checking 7743',
    categoryId: null,
    categoryName: null,
    submittedBy: 'Jake Rivera',
    status: 'needs_review',
    transactionMatchStatus: 'unmatched',
    transactionId: null,
    notes: 'Bulk order — engine parts for shop inventory',
    syncStatus: 'not_prepared',
    hasAttachment: true,
    activityLog: [
      { timestamp: '2026-05-04 13:00', action: 'Receipt submitted', user: 'Jake Rivera' },
      { timestamp: '2026-05-04 13:01', action: 'Flagged: missing expense category', user: 'System' },
    ],
  },
  {
    id: 'RCP-006',
    vendorName: 'Costco Wholesale',
    vendorId: 'VEN-007',
    vendorMatchStatus: 'matched',
    date: '2026-05-03',
    amount: 312.44,
    paymentMethod: 'Visa ending 4821',
    categoryId: 'CAT-003',
    categoryName: 'Shop Supplies',
    submittedBy: 'Sarah Chen',
    status: 'approved',
    transactionMatchStatus: 'matched',
    transactionId: 'TXN-004',
    notes: 'Shop towels, gloves, cleaning supplies',
    syncStatus: 'ready_to_sync',
    hasAttachment: true,
    activityLog: [
      { timestamp: '2026-05-03 10:00', action: 'Receipt submitted', user: 'Sarah Chen' },
      { timestamp: '2026-05-03 10:30', action: 'Vendor matched to Costco Wholesale', user: 'System' },
      { timestamp: '2026-05-03 11:00', action: 'Transaction matched to TXN-004', user: 'System' },
      { timestamp: '2026-05-04 09:00', action: 'Receipt approved', user: 'Admin' },
    ],
  },
  {
    id: 'RCP-007',
    vendorName: "O'Reilly Auto Parts",
    vendorId: 'VEN-004',
    vendorMatchStatus: 'matched',
    date: '2026-05-02',
    amount: 445.00,
    paymentMethod: 'Checking 7743',
    categoryId: 'CAT-002',
    categoryName: 'Parts & Materials',
    submittedBy: 'Mike Torres',
    status: 'approved',
    transactionMatchStatus: 'exception',
    transactionId: null,
    notes: 'Transmission fluid, filters — amount mismatch on bank transaction',
    syncStatus: 'not_prepared',
    hasAttachment: true,
    activityLog: [
      { timestamp: '2026-05-02 16:00', action: 'Receipt submitted', user: 'Mike Torres' },
      { timestamp: '2026-05-02 16:05', action: 'Transaction match exception — amount discrepancy flagged', user: 'System' },
      { timestamp: '2026-05-03 08:30', action: 'Receipt approved with exception noted', user: 'Admin' },
    ],
  },
  {
    id: 'RCP-008',
    vendorName: 'Unknown Vendor',
    vendorId: null,
    vendorMatchStatus: 'unmatched',
    date: '2026-05-01',
    amount: 67.89,
    paymentMethod: 'Visa ending 4821',
    categoryId: null,
    categoryName: null,
    submittedBy: 'Jake Rivera',
    status: 'sync_error',
    transactionMatchStatus: 'unmatched',
    transactionId: null,
    notes: 'Miscellaneous shop purchase — receipt unclear',
    syncStatus: 'sync_error',
    hasAttachment: false,
    activityLog: [
      { timestamp: '2026-05-01 14:00', action: 'Receipt submitted', user: 'Jake Rivera' },
      { timestamp: '2026-05-01 14:01', action: 'Vendor not recognized', user: 'System' },
      { timestamp: '2026-05-02 09:00', action: 'Sync attempted — failed: vendor and category required', user: 'System' },
    ],
  },
  {
    id: 'RCP-009',
    vendorName: 'Chevron',
    vendorId: 'VEN-009',
    vendorMatchStatus: 'matched',
    date: '2026-04-30',
    amount: 95.00,
    paymentMethod: 'Visa ending 4821',
    categoryId: 'CAT-001',
    categoryName: 'Fuel & Gas',
    submittedBy: 'Mike Torres',
    status: 'ready_for_qb',
    transactionMatchStatus: 'matched',
    transactionId: null,
    notes: 'Fuel for shop truck',
    syncStatus: 'ready_to_sync',
    hasAttachment: true,
    activityLog: [
      { timestamp: '2026-04-30 07:45', action: 'Receipt submitted', user: 'Mike Torres' },
      { timestamp: '2026-04-30 08:00', action: 'Vendor matched to Chevron', user: 'System' },
      { timestamp: '2026-04-30 09:00', action: 'Receipt approved', user: 'Admin' },
    ],
  },
  {
    id: 'RCP-010',
    vendorName: 'Staples',
    vendorId: null,
    vendorMatchStatus: 'unmatched',
    date: '2026-04-29',
    amount: 28.50,
    paymentMethod: 'Checking 7743',
    categoryId: 'CAT-004',
    categoryName: 'Office Expense',
    submittedBy: 'Sarah Chen',
    status: 'submitted',
    transactionMatchStatus: 'unmatched',
    transactionId: null,
    notes: 'Sticky notes and folders',
    syncStatus: 'not_prepared',
    hasAttachment: false,
    activityLog: [
      { timestamp: '2026-04-29 13:00', action: 'Receipt submitted', user: 'Sarah Chen' },
    ],
  },
]

export const draftExpenses: DraftExpense[] = [
  {
    id: 'DFT-001',
    receiptId: 'RCP-001',
    vendorName: 'Shell Gas Station',
    date: '2026-05-10',
    amount: 87.50,
    categoryName: 'Fuel & Gas',
    paymentAccount: 'Visa 4821',
    memo: 'Fuel for service van',
    attachmentLinked: true,
    syncStatus: 'ready_to_sync',
  },
  {
    id: 'DFT-002',
    receiptId: 'RCP-002',
    vendorName: 'AutoZone',
    date: '2026-05-08',
    amount: 234.17,
    categoryName: 'Parts & Materials',
    paymentAccount: 'Visa 4821',
    memo: 'Brake pads and rotors for 2019 F-150',
    attachmentLinked: true,
    syncStatus: 'synced',
  },
  {
    id: 'DFT-003',
    receiptId: 'RCP-006',
    vendorName: 'Costco Wholesale',
    date: '2026-05-03',
    amount: 312.44,
    categoryName: 'Shop Supplies',
    paymentAccount: 'Visa 4821',
    memo: 'Shop towels, gloves, cleaning supplies',
    attachmentLinked: true,
    syncStatus: 'ready_to_sync',
  },
  {
    id: 'DFT-004',
    receiptId: 'RCP-009',
    vendorName: 'Chevron',
    date: '2026-04-30',
    amount: 95.00,
    categoryName: 'Fuel & Gas',
    paymentAccount: 'Visa 4821',
    memo: 'Fuel for shop truck',
    attachmentLinked: true,
    syncStatus: 'ready_to_sync',
  },
]

// ── Employees ──────────────────────────────────────────────────────────────

export const employees: Employee[] = [
  { id: 'EMP-001', name: 'Mike Torres', role: 'Lead Mechanic', payType: 'hourly', payRate: 28.00, hoursPerWeek: 40, status: 'active', startDate: '2021-03-15', department: 'Shop' },
  { id: 'EMP-002', name: 'Jake Rivera', role: 'Mechanic', payType: 'hourly', payRate: 24.00, hoursPerWeek: 40, status: 'active', startDate: '2022-07-01', department: 'Shop' },
  { id: 'EMP-003', name: 'Sarah Chen', role: 'Office Manager', payType: 'salary', payRate: 52000, hoursPerWeek: 40, status: 'active', startDate: '2020-01-06', department: 'Admin' },
  { id: 'EMP-004', name: 'Luis Martinez', role: 'Shop Assistant', payType: 'hourly', payRate: 18.00, hoursPerWeek: 32, status: 'active', startDate: '2023-09-11', department: 'Shop' },
  { id: 'EMP-005', name: 'Tony Garza', role: 'Senior Mechanic', payType: 'hourly', payRate: 32.00, hoursPerWeek: 40, status: 'active', startDate: '2019-06-03', department: 'Shop' },
  { id: 'EMP-006', name: 'Dana Walsh', role: 'Receptionist', payType: 'salary', payRate: 38000, hoursPerWeek: 40, status: 'inactive', startDate: '2022-02-14', department: 'Admin' },
]

// ── Pay Runs ───────────────────────────────────────────────────────────────

export const payRuns: PayRun[] = [
  {
    id: 'PAY-004',
    periodLabel: 'May 16–31, 2026',
    periodStart: '2026-05-16',
    periodEnd: '2026-05-31',
    payDate: '2026-06-05',
    status: 'draft',
    totalGross: 9120.00,
    totalNet: 6912.80,
    totalTaxes: 2207.20,
    employeeCount: 5,
    stubs: [
      { employeeId: 'EMP-001', employeeName: 'Mike Torres', role: 'Lead Mechanic', hoursWorked: 80, grossPay: 2240.00, federalTax: 336.00, stateTax: 112.00, socialSecurity: 138.88, medicare: 32.48, netPay: 1620.64 },
      { employeeId: 'EMP-002', employeeName: 'Jake Rivera', role: 'Mechanic', hoursWorked: 80, grossPay: 1920.00, federalTax: 288.00, stateTax: 96.00, socialSecurity: 119.04, medicare: 27.84, netPay: 1389.12 },
      { employeeId: 'EMP-003', employeeName: 'Sarah Chen', role: 'Office Manager', hoursWorked: 80, grossPay: 2000.00, federalTax: 300.00, stateTax: 100.00, socialSecurity: 124.00, medicare: 29.00, netPay: 1447.00 },
      { employeeId: 'EMP-004', employeeName: 'Luis Martinez', role: 'Shop Assistant', hoursWorked: 64, grossPay: 1152.00, federalTax: 172.80, stateTax: 57.60, socialSecurity: 71.42, medicare: 16.70, netPay: 833.48 },
      { employeeId: 'EMP-005', employeeName: 'Tony Garza', role: 'Senior Mechanic', hoursWorked: 80, grossPay: 1808.00, federalTax: 271.20, stateTax: 90.40, socialSecurity: 112.10, medicare: 26.22, netPay: 1308.08 },
    ],
  },
  {
    id: 'PAY-003',
    periodLabel: 'May 1–15, 2026',
    periodStart: '2026-05-01',
    periodEnd: '2026-05-15',
    payDate: '2026-05-20',
    status: 'paid',
    totalGross: 9120.00,
    totalNet: 6912.80,
    totalTaxes: 2207.20,
    employeeCount: 5,
    stubs: [
      { employeeId: 'EMP-001', employeeName: 'Mike Torres', role: 'Lead Mechanic', hoursWorked: 80, grossPay: 2240.00, federalTax: 336.00, stateTax: 112.00, socialSecurity: 138.88, medicare: 32.48, netPay: 1620.64 },
      { employeeId: 'EMP-002', employeeName: 'Jake Rivera', role: 'Mechanic', hoursWorked: 80, grossPay: 1920.00, federalTax: 288.00, stateTax: 96.00, socialSecurity: 119.04, medicare: 27.84, netPay: 1389.12 },
      { employeeId: 'EMP-003', employeeName: 'Sarah Chen', role: 'Office Manager', hoursWorked: 80, grossPay: 2000.00, federalTax: 300.00, stateTax: 100.00, socialSecurity: 124.00, medicare: 29.00, netPay: 1447.00 },
      { employeeId: 'EMP-004', employeeName: 'Luis Martinez', role: 'Shop Assistant', hoursWorked: 64, grossPay: 1152.00, federalTax: 172.80, stateTax: 57.60, socialSecurity: 71.42, medicare: 16.70, netPay: 833.48 },
      { employeeId: 'EMP-005', employeeName: 'Tony Garza', role: 'Senior Mechanic', hoursWorked: 80, grossPay: 1808.00, federalTax: 271.20, stateTax: 90.40, socialSecurity: 112.10, medicare: 26.22, netPay: 1308.08 },
    ],
  },
  {
    id: 'PAY-002',
    periodLabel: 'Apr 16–30, 2026',
    periodStart: '2026-04-16',
    periodEnd: '2026-04-30',
    payDate: '2026-05-05',
    status: 'paid',
    totalGross: 9120.00,
    totalNet: 6912.80,
    totalTaxes: 2207.20,
    employeeCount: 5,
    stubs: [
      { employeeId: 'EMP-001', employeeName: 'Mike Torres', role: 'Lead Mechanic', hoursWorked: 80, grossPay: 2240.00, federalTax: 336.00, stateTax: 112.00, socialSecurity: 138.88, medicare: 32.48, netPay: 1620.64 },
      { employeeId: 'EMP-002', employeeName: 'Jake Rivera', role: 'Mechanic', hoursWorked: 80, grossPay: 1920.00, federalTax: 288.00, stateTax: 96.00, socialSecurity: 119.04, medicare: 27.84, netPay: 1389.12 },
      { employeeId: 'EMP-003', employeeName: 'Sarah Chen', role: 'Office Manager', hoursWorked: 80, grossPay: 2000.00, federalTax: 300.00, stateTax: 100.00, socialSecurity: 124.00, medicare: 29.00, netPay: 1447.00 },
      { employeeId: 'EMP-004', employeeName: 'Luis Martinez', role: 'Shop Assistant', hoursWorked: 64, grossPay: 1152.00, federalTax: 172.80, stateTax: 57.60, socialSecurity: 71.42, medicare: 16.70, netPay: 833.48 },
      { employeeId: 'EMP-005', employeeName: 'Tony Garza', role: 'Senior Mechanic', hoursWorked: 80, grossPay: 1808.00, federalTax: 271.20, stateTax: 90.40, socialSecurity: 112.10, medicare: 26.22, netPay: 1308.08 },
    ],
  },
  {
    id: 'PAY-001',
    periodLabel: 'Apr 1–15, 2026',
    periodStart: '2026-04-01',
    periodEnd: '2026-04-15',
    payDate: '2026-04-20',
    status: 'paid',
    totalGross: 9120.00,
    totalNet: 6912.80,
    totalTaxes: 2207.20,
    employeeCount: 5,
    stubs: [
      { employeeId: 'EMP-001', employeeName: 'Mike Torres', role: 'Lead Mechanic', hoursWorked: 80, grossPay: 2240.00, federalTax: 336.00, stateTax: 112.00, socialSecurity: 138.88, medicare: 32.48, netPay: 1620.64 },
      { employeeId: 'EMP-002', employeeName: 'Jake Rivera', role: 'Mechanic', hoursWorked: 80, grossPay: 1920.00, federalTax: 288.00, stateTax: 96.00, socialSecurity: 119.04, medicare: 27.84, netPay: 1389.12 },
      { employeeId: 'EMP-003', employeeName: 'Sarah Chen', role: 'Office Manager', hoursWorked: 80, grossPay: 2000.00, federalTax: 300.00, stateTax: 100.00, socialSecurity: 124.00, medicare: 29.00, netPay: 1447.00 },
      { employeeId: 'EMP-004', employeeName: 'Luis Martinez', role: 'Shop Assistant', hoursWorked: 64, grossPay: 1152.00, federalTax: 172.80, stateTax: 57.60, socialSecurity: 71.42, medicare: 16.70, netPay: 833.48 },
      { employeeId: 'EMP-005', employeeName: 'Tony Garza', role: 'Senior Mechanic', hoursWorked: 80, grossPay: 1808.00, federalTax: 271.20, stateTax: 90.40, socialSecurity: 112.10, medicare: 26.22, netPay: 1308.08 },
    ],
  },
]

// ── Tax Payments ───────────────────────────────────────────────────────────

export const taxPayments: TaxPayment[] = [
  { id: 'TAX-001', type: 'federal_payroll', label: 'Federal Payroll Tax (FICA)', period: 'May 1–15, 2026', amount: 1103.60, dueDate: '2026-05-22', status: 'due_soon', paidDate: null, notes: 'Employer + employee FICA for PAY-003. Includes SS and Medicare.' },
  { id: 'TAX-002', type: 'state_payroll', label: 'TX State Unemployment (SUTA)', period: 'Q2 2026 (Apr–Jun)', amount: 312.00, dueDate: '2026-05-31', status: 'due_soon', paidDate: null, notes: 'Texas SUTA rate 2.7% on first $9,000 per employee.' },
  { id: 'TAX-003', type: 'federal_income_estimate', label: 'Federal Estimated Tax — Q1', period: 'Q1 2026 (Jan–Mar)', amount: 4200.00, dueDate: '2026-04-15', status: 'overdue', paidDate: null, notes: 'Q1 estimated payment missed. May incur underpayment penalty.' },
  { id: 'TAX-004', type: 'sales_tax', label: 'Texas Sales Tax (April)', period: 'April 2026', amount: 847.32, dueDate: '2026-05-20', status: 'due_soon', paidDate: null, notes: 'Monthly filer. File via Texas Comptroller portal.' },
  { id: 'TAX-005', type: 'futa', label: 'Federal Unemployment Tax (FUTA)', period: 'Q1 2026 (Jan–Mar)', amount: 420.00, dueDate: '2026-04-30', status: 'overdue', paidDate: null, notes: 'FUTA deposit for Q1 not yet submitted. Due Apr 30.' },
  { id: 'TAX-006', type: 'federal_income_estimate', label: 'Federal Estimated Tax — Q2', period: 'Q2 2026 (Apr–Jun)', amount: 4200.00, dueDate: '2026-06-15', status: 'upcoming', paidDate: null, notes: 'Second quarterly installment for the 2026 tax year.' },
  { id: 'TAX-007', type: 'state_income_estimate', label: 'TX Franchise Tax', period: '2026 Annual', amount: 1150.00, dueDate: '2026-05-15', status: 'overdue', paidDate: null, notes: 'Texas franchise tax annual report and payment due May 15.' },
  { id: 'TAX-008', type: 'federal_payroll', label: 'Federal Payroll Tax (FICA)', period: 'Apr 16–30, 2026', amount: 1103.60, dueDate: '2026-05-05', status: 'paid', paidDate: '2026-05-05', notes: 'Paid on time via EFTPS.' },
  { id: 'TAX-009', type: 'federal_payroll', label: 'Federal Payroll Tax (FICA)', period: 'Apr 1–15, 2026', amount: 1103.60, dueDate: '2026-04-22', status: 'paid', paidDate: '2026-04-21', notes: 'Paid on time via EFTPS.' },
  { id: 'TAX-010', type: 'sales_tax', label: 'Texas Sales Tax (March)', period: 'March 2026', amount: 791.44, dueDate: '2026-04-20', status: 'paid', paidDate: '2026-04-18', notes: 'Filed and paid via Texas Comptroller portal.' },
  { id: 'TAX-011', type: 'state_payroll', label: 'TX State Unemployment (SUTA)', period: 'Q1 2026 (Jan–Mar)', amount: 312.00, dueDate: '2026-04-30', status: 'paid', paidDate: '2026-04-29', notes: 'Q1 SUTA paid.' },
  { id: 'TAX-012', type: 'federal_payroll', label: 'Federal Payroll Tax (FICA)', period: 'May 16–31, 2026', amount: 1103.60, dueDate: '2026-06-05', status: 'upcoming', paidDate: null, notes: 'For upcoming pay run PAY-004.' },
  { id: 'TAX-013', type: 'sales_tax', label: 'Texas Sales Tax (May)', period: 'May 2026', amount: 860.00, dueDate: '2026-06-20', status: 'upcoming', paidDate: null, notes: 'Estimated based on prior months.' },
  { id: 'TAX-014', type: 'suta', label: 'TX State Unemployment (SUTA)', period: 'Q2 2026 (Apr–Jun)', amount: 156.00, dueDate: '2026-07-31', status: 'upcoming', paidDate: null, notes: 'Q2 SUTA due end of July.' },
]

// ── Tax Filing Deadlines ───────────────────────────────────────────────────

export const taxFilingDeadlines: TaxFilingDeadline[] = [
  { id: 'FIL-001', label: 'Federal Payroll Tax Deposit (May 1–15)', form: 'EFTPS', dueDate: '2026-05-22', status: 'due_soon', notes: 'Semi-weekly depositor schedule.' },
  { id: 'FIL-002', label: 'Texas Sales Tax (April)', form: 'TX-01-114', dueDate: '2026-05-20', status: 'due_soon', notes: 'Monthly filer. File online via Comptroller.' },
  { id: 'FIL-003', label: 'TX Franchise Tax Annual Report', form: '05-102', dueDate: '2026-05-15', status: 'overdue', notes: 'Annual report and payment. Overdue as of today.' },
  { id: 'FIL-004', label: 'Q1 Form 941 (Employer Quarterly)', form: '941', dueDate: '2026-04-30', status: 'overdue', notes: 'Q1 2026 employer payroll tax return. Already past due.' },
  { id: 'FIL-005', label: 'Federal Q2 Estimated Tax', form: '1040-ES', dueDate: '2026-06-15', status: 'upcoming', notes: 'Second quarterly estimated payment for 2026.' },
  { id: 'FIL-006', label: 'Q2 Form 941 (Employer Quarterly)', form: '941', dueDate: '2026-07-31', status: 'upcoming', notes: 'Q2 2026 employer payroll tax return.' },
  { id: 'FIL-007', label: 'FUTA Deposit Q1', form: '940', dueDate: '2026-04-30', status: 'overdue', notes: 'Q1 FUTA deposit missed.' },
  { id: 'FIL-008', label: 'Texas Sales Tax (March)', form: 'TX-01-114', dueDate: '2026-04-20', status: 'filed', notes: 'Filed and paid Apr 18.' },
  { id: 'FIL-009', label: 'Q1 SUTA Report', form: 'TWC C-3', dueDate: '2026-04-30', status: 'filed', notes: 'Filed and paid Apr 29.' },
]

// ── Email Templates ────────────────────────────────────────────────────────

export const emailTemplates: EmailTemplate[] = [
  {
    id: 'EML-001',
    name: 'Order Confirmation',
    category: 'order',
    subject: 'Order #{{order_number}} Confirmed – Advanced Chassis LLC',
    previewText: "Your parts are locked in. Here's what you ordered.",
    lastEdited: '2026-05-08',
    usageCount: 318,
    body: `Hey {{first_name}},

Thanks for your order — we've got it and we're on it.

  Order #:       {{order_number}}
  Order Date:    {{order_date}}
  Payment:       {{payment_method}}

──────────────────────────────────────
ITEMS ORDERED
──────────────────────────────────────
{{line_items}}

  Subtotal:      \${{subtotal}}
  Shipping:      \${{shipping}}
  Order Total:   \${{total}}
──────────────────────────────────────

Ship To:  {{shipping_name}}
          {{shipping_address}}

Estimated Delivery: {{estimated_delivery}}

You'll get a separate email with your tracking number once your order ships. Most orders ship within 1–2 business days.

Questions? Reply to this email or reach us at orders@advancedchassisllc.net.

Build fast,
The Advanced Chassis / Bowers Chassis Team
advancedchassisllc.net`,
  },
  {
    id: 'EML-002',
    name: 'Order Shipped',
    category: 'shipping',
    subject: 'Your Advanced Chassis Order Has Shipped — Track It Here',
    previewText: 'Your parts are on the way. Here\'s your tracking info.',
    lastEdited: '2026-04-20',
    usageCount: 142,
    body: `Hey {{first_name}},

Good news — your order has left our shop and is heading your way.

  Order #:        {{order_number}}
  Carrier:        {{carrier}}
  Tracking #:     {{tracking_number}}
  Track online:   {{tracking_url}}

  Shipped To:     {{shipping_name}}
                  {{shipping_address}}

  Estimated Delivery: {{estimated_delivery}}

──────────────────────────────────────
ITEMS SHIPPED
──────────────────────────────────────
{{line_items}}
──────────────────────────────────────

Carriers typically update tracking within a few hours of pickup. If your estimated delivery passes without arrival, reply to this email and we'll get it sorted out.

Build fast,
The Advanced Chassis / Bowers Chassis Team
advancedchassisllc.net`,
  },
  {
    id: 'EML-003',
    name: 'New Product Announcement',
    category: 'announcement',
    subject: 'New from Bowers Chassis: {{product_name}} — Now Available',
    previewText: 'Just dropped. Built for the strip and the pull track.',
    lastEdited: '2026-05-08',
    usageCount: 74,
    body: `Hey {{first_name}},

We've been working on this one for a while — and it's finally ready.

Introducing: {{product_name}}

{{product_description}}

  Part #:    {{part_number}}
  Price:     \${{price}}
  Ships:     {{lead_time}}

WHY WE BUILT IT
{{build_notes}}

This part was developed alongside our own race and pull builds — if it doesn't hold up on our own cars, we don't sell it.

Shop it now: advancedchassisllc.net/{{product_url}}

Questions about fitment? Reply to this email or reach us at orders@advancedchassisllc.net. We're builders too — we'll give you a straight answer.

Build fast,
The Bowers Chassis Team`,
  },
  {
    id: 'EML-004',
    name: 'Builder Spotlight',
    category: 'community',
    subject: 'Builder Spotlight: {{builder_name}} and the {{car_description}}',
    previewText: 'Real builds. Real results. Bowers Chassis in the wild.',
    lastEdited: '2026-04-15',
    usageCount: 41,
    body: `Hey {{first_name}},

Every month we shine a light on a customer build that stopped us in our tracks.

This month: {{builder_name}} — {{location}}
Car: {{car_description}}

{{spotlight_story}}

BOWERS CHASSIS PARTS ON THIS BUILD
{{parts_list}}

{{builder_name}} has been a customer since {{customer_since}} and has run a best of {{best_et}} at {{track_name}}.

Got a build you want featured? Send photos and a short write-up to builds@advancedchassisllc.net. We love seeing what you're doing with our parts.

Keep building,
The Bowers Chassis Team
advancedchassisllc.net`,
  },
  {
    id: 'EML-005',
    name: 'Race Season Promotion',
    category: 'promotion',
    subject: '{{discount_pct}}% Off Sitewide — Race Season Sale Starts Now',
    previewText: 'Stock up before the season gets hot. Limited time only.',
    lastEdited: '2026-03-10',
    usageCount: 93,
    body: `Hey {{first_name}},

Race season is here. We're making it easy to stock up.

{{discount_pct}}% OFF EVERYTHING SITEWIDE
Use code: {{promo_code}}
Offer ends: {{expiration_date}}

TOP SELLERS THIS SEASON
──────────────────────────────────────
{{featured_products}}
──────────────────────────────────────

Whether you're chasing a tenth on the quarter mile or building a pull tractor from scratch, we've got what you need and it ships fast.

Shop now: advancedchassisllc.net
Use code {{promo_code}} at checkout.

Questions on fitment or availability? Reply here or email orders@advancedchassisllc.net.

Build fast,
The Advanced Chassis / Bowers Chassis Team

*Discount applies to in-stock items only. Cannot be combined with other offers.`,
  },
  {
    id: 'EML-006',
    name: 'Back in Stock Alert',
    category: 'announcement',
    subject: "{{product_name}} Is Back in Stock — Don't Miss It Again",
    previewText: "It sold out fast last time. We're letting you know first.",
    lastEdited: '2026-05-10',
    usageCount: 29,
    body: `Hey {{first_name}},

You showed interest in {{product_name}} — good news: it's back.

  Part #:    {{part_number}}
  Price:     \${{price}}
  In Stock:  {{quantity_available}} units

Last time this came back in stock, it was gone in {{days_to_sellout}} days. We're not saying rush — but you might want to.

Add to cart: advancedchassisllc.net/{{product_url}}

As always, if you have fitment questions before ordering, reply to this email and we'll help you make sure it's the right part for your build.

Build fast,
The Bowers Chassis Team`,
  },
  {
    id: 'EML-007',
    name: 'Monthly Newsletter',
    category: 'newsletter',
    subject: 'Bowers Chassis: {{month}} Race Recap, New Parts & What\'s Coming',
    previewText: 'Results from the track, parts updates, and what we\'re building next.',
    lastEdited: '2026-04-28',
    usageCount: 187,
    body: `Hey {{first_name}},

Here's what's been happening at Bowers Chassis and Advanced Chassis LLC this month.

──────────────────────────────────────
FROM THE TRACK — {{month}} RECAP
──────────────────────────────────────
{{race_recap}}

──────────────────────────────────────
NEW PARTS THIS MONTH
──────────────────────────────────────
{{new_products}}

Browse everything new: advancedchassisllc.net/new

──────────────────────────────────────
BUILDER SPOTLIGHT
──────────────────────────────────────
{{spotlight_teaser}}

Read the full feature: advancedchassisllc.net/builds

──────────────────────────────────────
COMING UP
──────────────────────────────────────
{{upcoming_events}}

We'll be at {{next_event_name}} on {{next_event_date}} — come find us if you'll be there.

As always, questions on parts or orders: orders@advancedchassisllc.net

Build fast,
The Bowers Chassis / Advanced Chassis Team
advancedchassisllc.net`,
  },
]

// ── Social Media Posts ─────────────────────────────────────────────────────

export const socialPosts: SocialPost[] = [
  {
    id: 'SOC-001',
    platform: 'facebook',
    content: "Race season is in full swing and we're seeing some fast cars roll out of our builds this spring.\n\nWe just shipped a full front-end chassis kit to a customer in Ohio who ran a 7.80 on his shakedown pass. That's what we're here for.\n\nNew parts in stock at advancedchassisllc.net — link in bio.",
    hashtags: ['BowersChassis', 'AdvancedChassis', 'DragRacing', 'ChassisKit', 'BuildFast'],
    scheduledFor: null,
    publishedAt: '2026-05-10',
    status: 'published',
    engagement: { likes: 143, comments: 31, shares: 27 },
  },
  {
    id: 'SOC-002',
    platform: 'instagram',
    content: "This is what a finished chassis kit looks like before it ships.\n\nEvery weld, every gusset, every tube — done in-house. We don't farm out the work that matters.\n\nIf you're building a car that has to hold together at 150 mph, you want parts made by people who actually race. Tag a builder in the comments.",
    hashtags: ['BowersChassis', 'ChassisBuilding', 'DragRacingLife', 'FabWork', 'RaceReady', 'BuiltNotBought'],
    scheduledFor: null,
    publishedAt: '2026-05-08',
    status: 'published',
    engagement: { likes: 287, comments: 44, shares: 19 },
  },
  {
    id: 'SOC-003',
    platform: 'google',
    content: "Bowers Chassis / Advanced Chassis LLC manufactures and sells drag racing and tractor pulling chassis parts, suspension components, and fabrication hardware. We ship nationwide. Browse our full catalog at advancedchassisllc.net or email orders@advancedchassisllc.net with fitment questions.",
    hashtags: [],
    scheduledFor: null,
    publishedAt: '2026-05-05',
    status: 'published',
    engagement: { likes: 12, comments: 3, shares: 0 },
  },
  {
    id: 'SOC-004',
    platform: 'facebook',
    content: "Tractor pull season tip:\n\nIf your chassis is flexing where it shouldn't, the problem is usually in the front axle mounts — not the main frame. A lot of guys chase the wrong end of the car.\n\nWe've got front axle reinforcement kits in stock that add serious rigidity without adding a lot of weight. DM us or head to the site.",
    hashtags: ['TractorPulling', 'BowersChassis', 'PullTractor', 'ChassisWork', 'AdvancedChassis'],
    scheduledFor: null,
    publishedAt: '2026-05-03',
    status: 'published',
    engagement: { likes: 198, comments: 52, shares: 67 },
  },
  {
    id: 'SOC-005',
    platform: 'instagram',
    content: "Customer build spotlight: Mike's '69 Camaro running our full front-end kit and a set of our subframe connectors.\n\nHe's been chasing 8-second passes all spring and the chassis has taken every hit without complaint.\n\nThat's the point. Tag your build in the comments — we love to see where our parts end up.",
    hashtags: ['BowersChassis', 'Camaro', 'DragCar', 'CustomerBuild', 'ChassisKit', 'BuildSpotlight'],
    scheduledFor: '2026-05-15',
    publishedAt: null,
    status: 'scheduled',
    engagement: null,
  },
  {
    id: 'SOC-006',
    platform: 'facebook',
    content: "We'll be at the NHRA Midwest Nationals in Topeka later this month.\n\nIf you're going to be there, come find us in the pits. We always bring a few parts to sell at the track and we're happy to talk builds, fitment, or just racing in general.\n\nComment below if you're planning to be there.",
    hashtags: ['NHRA', 'BowersChassis', 'AdvancedChassis', 'DragRacing', 'NHRAMidwest', 'Topeka'],
    scheduledFor: '2026-05-17',
    publishedAt: null,
    status: 'scheduled',
    engagement: null,
  },
  {
    id: 'SOC-007',
    platform: 'google',
    content: "Bowers Chassis drag racing and tractor pulling parts are now available with free shipping on orders over $200. New products added this spring including updated front-end kits, panhard bar brackets, and pull tractor rear axle plates. Shop at advancedchassisllc.net.",
    hashtags: [],
    scheduledFor: '2026-05-18',
    publishedAt: null,
    status: 'scheduled',
    engagement: null,
  },
  {
    id: 'SOC-008',
    platform: 'instagram',
    content: "New panhard bar relocation brackets just landed.\n\nDesigned for cars running a four-link rear on a stock frame. Adjustable, gusseted, and TIG welded. These are on a few customer cars right now and the geometry improvement is night and day.\n\nLink in bio. More details in the product listing.",
    hashtags: ['BowersChassis', 'PanhardBar', 'FourLink', 'SuspensionFab', 'DragRacingParts', 'NewProduct'],
    scheduledFor: null,
    publishedAt: null,
    status: 'draft',
    engagement: null,
  },
  {
    id: 'SOC-009',
    platform: 'facebook',
    content: "We started Bowers Chassis because we couldn't find parts we trusted for our own cars.\n\nFifteen years later, we're still building everything the same way — in-house, by people who race. No shortcuts, no outsourcing the welds that matter.\n\nThank you to everyone who has trusted us with their builds. We don't take that lightly.",
    hashtags: ['BowersChassis', 'AdvancedChassis', 'MadeInUSA', 'RacingCommunity', 'BuildFast', 'DragRacing'],
    scheduledFor: null,
    publishedAt: null,
    status: 'draft',
    engagement: null,
  },
]
