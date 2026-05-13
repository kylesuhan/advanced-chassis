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
    name: 'Appointment Confirmation',
    category: 'appointment',
    subject: 'Your Appointment is Confirmed – Advanced Chassis',
    previewText: "We're looking forward to seeing you and your vehicle.",
    lastEdited: '2026-05-01',
    usageCount: 84,
    body: `Hi {{first_name}},

Your appointment at Advanced Chassis is confirmed. Here are your details:

  Date & Time:  {{appointment_date}} at {{appointment_time}}
  Service:      {{service_type}}
  Vehicle:      {{year}} {{make}} {{model}}
  Location:     1204 Industrial Blvd, San Antonio, TX 78201

What to expect:
- Drop off your vehicle at the front desk and our team will check you in.
- We'll send a text update when your vehicle is ready.
- Estimated completion: {{estimated_duration}}

Need to reschedule? Reply to this email or call us at (210) 555-0182.

See you soon,
The Advanced Chassis Team`,
  },
  {
    id: 'EML-002',
    name: 'Service Reminder – Oil Change',
    category: 'reminder',
    subject: 'Your {{year}} {{make}} is Due for an Oil Change',
    previewText: "It's been a while — let's keep your engine running clean.",
    lastEdited: '2026-04-20',
    usageCount: 142,
    body: `Hi {{first_name}},

Your {{year}} {{make}} {{model}} is coming up on its next recommended oil change.

  Last service:    {{last_service_date}}
  Mileage then:    {{last_mileage}} miles
  Recommended by:  {{recommended_mileage}} miles or {{recommended_date}}

Regular oil changes protect your engine and help prevent costly repairs down the road. We'll have you in and out in under an hour.

Book your appointment online at advancedchassis.com/book or call us at (210) 555-0182.

As a returning customer, mention this email for $5 off your next oil change.

Thanks for trusting Advanced Chassis,
The Service Team`,
  },
  {
    id: 'EML-003',
    name: 'Invoice & Service Summary',
    category: 'invoice',
    subject: 'Your Service Invoice from Advanced Chassis – {{invoice_number}}',
    previewText: 'Thank you for your visit. Your invoice is ready to view.',
    lastEdited: '2026-05-08',
    usageCount: 211,
    body: `Hi {{first_name}},

Thank you for bringing your vehicle in. Here's a summary of today's service.

  Invoice #:    {{invoice_number}}
  Date:         {{service_date}}
  Vehicle:      {{year}} {{make}} {{model}} (VIN: {{vin_last4}})
  Technician:   {{technician_name}}

──────────────────────────────────────
SERVICES PERFORMED
──────────────────────────────────────
{{line_items}}

  Subtotal:     \${{subtotal}}
  Tax (8.25%):  \${{tax}}
  Total Paid:   \${{total}}
  Payment:      {{payment_method}}
──────────────────────────────────────

Your vehicle is good to go. We recommend your next service around {{next_service_date}}.

Questions? Reply to this email or call (210) 555-0182.

Advanced Chassis
advancedchassis.com`,
  },
  {
    id: 'EML-004',
    name: 'Post-Service Follow-Up',
    category: 'followup',
    subject: 'How was your recent visit to Advanced Chassis?',
    previewText: "We'd love to hear how we did. It only takes a minute.",
    lastEdited: '2026-04-15',
    usageCount: 97,
    body: `Hi {{first_name}},

We hope your {{year}} {{make}} is running great after your visit on {{service_date}}.

We'd love to hear about your experience — it only takes 30 seconds.

  Leave a Google Review → {{google_review_link}}

Your feedback helps our team and helps other customers in San Antonio find reliable service.

If anything wasn't right or you have a concern, please reply directly to this email and we'll make it right.

Thank you for choosing Advanced Chassis.

— The AC Team`,
  },
  {
    id: 'EML-005',
    name: 'New Customer Welcome',
    category: 'welcome',
    subject: 'Welcome to Advanced Chassis, {{first_name}}!',
    previewText: "We're glad you found us. Here's everything you need to know.",
    lastEdited: '2026-03-10',
    usageCount: 38,
    body: `Hi {{first_name}},

Welcome to Advanced Chassis! We're glad to have you as a new customer.

Here's what to expect from us:
  ✓ Honest estimates before any work begins
  ✓ Text updates while your vehicle is in the shop
  ✓ Certified technicians on every job
  ✓ Warranty on parts and labor

YOUR FIRST VISIT PERK
As a new customer, your first oil change is on us (up to $49.99 value).
Just mention this email at check-in.

To schedule your first appointment:
  Online:  advancedchassis.com/book
  Phone:   (210) 555-0182
  Hours:   Mon–Fri 7:30am–6pm · Sat 8am–3pm

We look forward to earning your trust,
Advanced Chassis`,
  },
  {
    id: 'EML-006',
    name: 'Summer AC Special Promotion',
    category: 'promotion',
    subject: 'Summer Special: AC System Check for $29 — This Month Only',
    previewText: "Don't get caught in the Texas heat with a broken AC.",
    lastEdited: '2026-05-10',
    usageCount: 56,
    body: `Hi {{first_name}},

Texas summers are no joke — and a failed AC system at 100°F is the last thing you need.

THIS MONTH ONLY: Full AC System Inspection for just $29
(Regular price $79)

What's included:
  ✓ Refrigerant level check
  ✓ Compressor and belt inspection
  ✓ Cabin air filter check
  ✓ Vent temperature test
  ✓ Written inspection report

Offer valid through May 31, 2026. Appointments filling fast.

Book now: advancedchassis.com/book
Or call: (210) 555-0182

Stay cool out there,
Advanced Chassis

*Discount applies to inspection only. Repairs quoted separately.`,
  },
  {
    id: 'EML-007',
    name: 'Overdue Service Reminder',
    category: 'reminder',
    subject: "Your {{make}} is Overdue for Service — Let's Get You Scheduled",
    previewText: "We haven't seen you in a while. Your vehicle may need attention.",
    lastEdited: '2026-04-28',
    usageCount: 63,
    body: `Hi {{first_name}},

We noticed it's been a while since your {{year}} {{make}} {{model}} was last serviced with us.

  Last visit:       {{last_visit_date}}
  Services due:     {{overdue_services}}

Staying on top of routine maintenance helps avoid bigger — and more expensive — problems later.

We'd love to get you back in. Use the link below to pick a time that works for you.

Schedule now: advancedchassis.com/book

As a valued customer, we'll apply a 10% loyalty discount to your next service. Just mention this email.

Talk soon,
The Advanced Chassis Team`,
  },
]

// ── Social Media Posts ─────────────────────────────────────────────────────

export const socialPosts: SocialPost[] = [
  {
    id: 'SOC-001',
    platform: 'facebook',
    content: "Summer is coming and your AC should be ready for it. This month only, we're offering a full AC system inspection for just $29 — regularly $79.\n\nDon't wait until you're stuck in 100° heat. Book online or give us a call. Link in bio.",
    hashtags: ['AdvancedChassis', 'SanAntonioAuto', 'CarAC', 'SummerReady', 'AutoRepair'],
    scheduledFor: null,
    publishedAt: '2026-05-10',
    status: 'published',
    engagement: { likes: 47, comments: 9, shares: 14 },
  },
  {
    id: 'SOC-002',
    platform: 'instagram',
    content: "Before & after says it all.\n\nThis F-150 came in with worn brake pads and a grinding noise. New pads, new rotors, road test done. Back on the road same day.\n\nIf your brakes are making noise, don't wait. Tag a friend who needs to hear this.",
    hashtags: ['BrakeJob', 'AdvancedChassis', 'AutoRepairSA', 'F150', 'SanAntonio', 'MechanicLife'],
    scheduledFor: null,
    publishedAt: '2026-05-08',
    status: 'published',
    engagement: { likes: 112, comments: 17, shares: 6 },
  },
  {
    id: 'SOC-003',
    platform: 'google',
    content: 'Advanced Chassis is now offering same-day appointments for oil changes, brake inspections, and tire rotations. Walk-ins welcome Monday through Friday 7:30am–6pm. Call (210) 555-0182 or book online at advancedchassis.com.',
    hashtags: [],
    scheduledFor: null,
    publishedAt: '2026-05-05',
    status: 'published',
    engagement: { likes: 8, comments: 2, shares: 0 },
  },
  {
    id: 'SOC-004',
    platform: 'facebook',
    content: "Quick tip from the shop:\n\nIf your check engine light comes on, don't panic — but don't ignore it either. A loose gas cap is the #1 cause of check engine lights. Tighten it and see if it clears in a day or two.\n\nIf it doesn't clear, bring it in. We offer free diagnostic scans for returning customers.",
    hashtags: ['CarTips', 'CheckEngineLight', 'AdvancedChassis', 'SanAntonioAuto', 'AutoAdvice'],
    scheduledFor: null,
    publishedAt: '2026-05-03',
    status: 'published',
    engagement: { likes: 89, comments: 23, shares: 41 },
  },
  {
    id: 'SOC-005',
    platform: 'instagram',
    content: "The shop on a Tuesday morning.\n\nFive bays, five jobs in progress. Our team has been together for years and it shows in the work. We're proud to serve San Antonio one vehicle at a time.\n\nNeed service? Link in bio to book.",
    hashtags: ['ShopLife', 'MechanicLife', 'AdvancedChassis', 'SanAntonio', 'AutoShop', 'TeamWork'],
    scheduledFor: '2026-05-15',
    publishedAt: null,
    status: 'scheduled',
    engagement: null,
  },
  {
    id: 'SOC-006',
    platform: 'facebook',
    content: "Thank you to everyone who left us a review this month!\n\nYour kind words mean the world to our team. We work hard to earn your trust every single visit.\n\nIf you've visited recently and haven't left a review yet — we'd really appreciate it. Link in comments.",
    hashtags: ['CustomerLove', 'SanAntonioAuto', 'AdvancedChassis', 'GoogleReviews', 'Grateful'],
    scheduledFor: '2026-05-17',
    publishedAt: null,
    status: 'scheduled',
    engagement: null,
  },
  {
    id: 'SOC-007',
    platform: 'google',
    content: 'Summer Special: AC inspection for $29 this May. Includes refrigerant check, compressor inspection, cabin filter check, and vent temperature test. Book at advancedchassis.com or call (210) 555-0182. Offer ends May 31.',
    hashtags: [],
    scheduledFor: '2026-05-18',
    publishedAt: null,
    status: 'scheduled',
    engagement: null,
  },
  {
    id: 'SOC-008',
    platform: 'instagram',
    content: "Tire rotation every 5,000–7,500 miles.\n\nMost people skip it. Don't be most people.\n\nEven tire wear = longer tire life = less money spent. We'll get it done in 30 minutes while you wait.",
    hashtags: ['TireRotation', 'CarMaintenance', 'SaveMoney', 'AdvancedChassis', 'AutoTips', 'SanAntonio'],
    scheduledFor: null,
    publishedAt: null,
    status: 'draft',
    engagement: null,
  },
  {
    id: 'SOC-009',
    platform: 'facebook',
    content: "Father's Day is June 15th.\n\nKnow a dad who loves his truck but never treats himself? Give the gift of a full service package — oil change, tire rotation, multi-point inspection, and a wash.\n\nGift cards available at the shop or online.",
    hashtags: ['FathersDay', 'GiftIdeas', 'AdvancedChassis', 'SanAntonio', 'CarCare'],
    scheduledFor: null,
    publishedAt: null,
    status: 'draft',
    engagement: null,
  },
]
