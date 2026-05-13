# Claude Task - Advanced Chassis MVP Prototype

## Objective
Build a simple prototype for Advanced Chassis that demonstrates Phase 1 of the proposed AI integration package: **receipt capture and expense workflow automation for a QuickBooks-based business**.

This prototype is **not** intended to be production-ready. It should be a lightweight proof of concept that shows the client what the future workflow could look like using **mock data**.

---

## Context
The client currently uses QuickBooks and is interested in automating:
- receipt gathering
- expense organization
- bookkeeping workflow preparation
- future payroll/tax automation

For this MVP prototype, we are only focusing on the **receipt capture + expense workflow layer**.

The purpose of the prototype is to help the client visualize:
- how receipts would be submitted
- how receipt data would be organized
- how extracted information would appear
- how items would move through a review queue
- how approved items could be marked as ready for QuickBooks entry
- how receipts could map into a QuickBooks-style accounting workflow

Use **mock/sample data only**.

The prototype should feel **QuickBooks-aware** even though it does not require a live QuickBooks connection.
That means the UI and data model should simulate realistic accounting handoff concepts such as:
- vendor matching
- expense category/account mapping
- transaction matching
- receipt attachments
- expense draft creation
- QuickBooks sync/readiness states

---

## Build Goal
Create a simple, clear prototype app or interface that simulates the following flow:

1. Receipt intake
2. Receipt list/storage view
3. Mock extraction of key receipt fields
4. Review queue for receipts
5. Status flow such as:
   - Submitted
   - Needs Review
   - Approved
   - Matched
   - Ready for QuickBooks
   - Synced to QuickBooks
   - Sync Error
6. Basic dashboard or summary view
7. QuickBooks-style draft expense handoff state

The prototype should be easy to demo live.

---

## Functional Requirements

### 1. Receipt Submission
Provide a simple way to simulate receipt intake.

Examples:
- upload receipt image/file
- manual entry form
- drag-and-drop area
- mocked email/mobile submission card

Fields can include:
- vendor name
- date
- amount
- payment method
- category
- notes
- submitter name

If actual OCR is not implemented, use mocked extracted values.

### 1A. Vendor Matching
Add a simple QuickBooks-style vendor matching layer.

The prototype should support:
- selecting an existing vendor from a mock vendor list
- suggesting likely vendor matches from extracted receipt data
- marking a receipt as matched to an existing vendor or requiring a new vendor record

### 1B. Expense Category / Account Mapping
Add a simple accounting category mapping step.

The prototype should support mapping receipts to mock QuickBooks-style expense categories/accounts such as:
- Fuel
- Shop Supplies
- Parts & Materials
- Office Expense
- Equipment
- Repairs & Maintenance

### 2. Receipt Repository / Inbox
Create a view showing submitted receipts in a clean list or card layout.

Each item should show:
- receipt ID
- vendor
- amount
- date
- current status
- category/account
- vendor match status
- transaction match status
- whether it is matched/unmatched

### 3. Review Queue
Create a review workflow where a user can:
- open a receipt
- inspect extracted/mock data
- edit fields
- match the receipt to a vendor
- assign or adjust category/account mapping
- approve or flag the receipt
- move the receipt through statuses
- mark whether the receipt matches a mock transaction

### 4. QuickBooks Readiness View
Create a simple status or filtered list showing receipts that are:
- approved
- categorized
- vendor matched
- transaction matched or exception flagged
- ready for QuickBooks

This does not need real QuickBooks integration. It only needs to simulate the handoff state.

Add a mock QuickBooks handoff detail view that shows how an approved receipt would translate into a draft accounting record, including fields such as:
- vendor
- transaction date
- amount
- expense category/account
- payment method or account
- memo/notes
- attachment linked
- sync status

### 4A. Mock Expense Draft Record
Create a mock draft expense record generated from approved receipts.

This record should simulate a pre-sync accounting object that is ready to be pushed into QuickBooks later.

Suggested fields:
- draft expense ID
- linked receipt ID
- vendor
- amount
- category/account
- payment account
- attachment status
- sync status

### 4B. Mock Sync Status
Add a simulated QuickBooks sync state layer with statuses such as:
- Not Prepared
- Ready to Sync
- Synced to QuickBooks
- Sync Error

### 5. Dashboard / Summary
Include a lightweight dashboard that shows sample metrics such as:
- total receipts submitted
- receipts awaiting review
- approved receipts
- unmatched receipts
- ready-for-QuickBooks items
- synced items
- exception items

---

## Technical Preferences
Use whatever stack allows you to produce the clearest prototype quickly.

Preferred qualities:
- simple UI
- fast local demo
- clean structure
- mock data driven
- easy to extend later

Good options could include:
- Next.js
- React + simple local state
- lightweight backend mock if needed
- JSON mock dataset

Do **not** spend time on production auth, deployment hardening, or deep backend architecture unless necessary for the demo.

---

## UX Expectations
The prototype should feel:
- simple
- business-friendly
- clean
- understandable in a client demo

Prioritize clarity over technical sophistication.

The client should be able to look at it and immediately understand:
- where receipts come in
- how they are reviewed
- how they become ready for accounting workflow

---

## Mock Data Requirements
Create mock receipts for realistic small-business expense cases, such as:
- fuel purchase
- parts/materials
- office supply purchase
- tool/equipment expense
- vendor invoice/receipt
- miscellaneous shop purchase

Include a mix of:
- complete receipts
- missing category cases
- unmatched transaction cases
- receipts already approved
- vendor mismatch cases
- receipts that are ready to sync
- receipts with mock sync errors

Also include supporting mock datasets for:
- vendors
- expense categories/accounts
- card/bank transactions
- draft expense records

---

## Deliverables
Please produce:

1. A working prototype/demo app
2. Mock data included in the project
3. A short README explaining:
   - what the prototype demonstrates
   - how to run it
   - what is mocked vs real
4. A short note suggesting the best path from prototype to production MVP

---

## Nice-to-Have Features
If time allows, include one or two of the following:
- simple receipt image preview
- fake OCR extraction animation/state
- filtering by status
- search by vendor or amount
- activity log per receipt
- QuickBooks-style export payload preview
- side-by-side receipt-to-expense transformation view

---

## Constraints
- Use mock data only
- No real QuickBooks integration required
- No real payroll/tax logic required
- No OAuth or production accounting sync required
- Keep scope tight and demo-friendly
- Optimize for speed and clarity

---

## Success Criteria
The prototype is successful if:
- it visually communicates the future workflow
- it is easy to demo to the client
- it helps validate the concept before full implementation
- it creates a strong foundation for a real build later

---

## Final Instruction
Build this as if you are creating a client-facing prototype for a small business that wants to modernize admin and bookkeeping workflows without being overwhelmed by complexity.

Favor clarity, simplicity, and demo value over technical completeness.
