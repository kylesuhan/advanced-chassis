# Advanced Chassis — Receipt & Expense Workflow Prototype

**Client:** Advanced Chassis  
**Prepared by:** Soul Tribe AI  
**Phase:** 1 MVP Prototype

---

## What This Demonstrates

This prototype simulates the Phase 1 receipt capture and expense workflow automation system. It shows the client:

- How receipts are submitted (manual form with simulated OCR extraction)
- How receipts are organized in an inbox with status filtering and search
- How receipts move through a review queue (Submitted → Needs Review → Approved → Ready for QB → Synced)
- How vendor matching and expense category assignment work
- How transaction matching against bank records is handled
- How approved receipts become draft expense records ready for QuickBooks entry
- What the QuickBooks handoff state looks like, including a mock export payload preview

---

## How to Run

```bash
npm install
npm run dev
```

Then open http://localhost:3000

---

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Dashboard | `/` | Summary metrics and workflow status bar |
| Receipt Inbox | `/receipts` | All receipts with filter by status and search |
| Receipt Detail | `/receipts/[id]` | Full review panel with actions, activity log, QB preview |
| Submit Receipt | `/submit` | Receipt submission form with simulated OCR |
| QuickBooks Readiness | `/quickbooks` | Draft expense records and mock sync simulation |

---

## What Is Mocked vs Real

| Feature | Status |
|---------|--------|
| Receipt data | Mock — 10 sample receipts with varied statuses |
| Vendor list | Mock — 11 common shop/business vendors |
| Expense categories | Mock — 8 QuickBooks-style accounts |
| Bank transactions | Mock — 5 sample transactions for matching |
| OCR extraction | Simulated — auto-fills form with sample data after a delay |
| QuickBooks sync | Simulated — clicking "Sync" updates local state only |
| Status transitions | Live — changes persist during the browser session |
| Authentication | None — demo mode only |
| Database | None — all state lives in React context (resets on refresh) |

---

## Path from Prototype to Production MVP

1. **Replace mock data** with a real database (PostgreSQL via Prisma or Supabase)
2. **Add file upload + OCR** using a service like Google Document AI or AWS Textract
3. **Connect to QuickBooks Online API** via OAuth 2.0 for real vendor lookup and expense entry
4. **Add authentication** (NextAuth.js or Clerk) for multi-user role support
5. **Add real transaction matching** by connecting to a bank data feed (Plaid or manual CSV import)
6. **Deploy** to Vercel (zero-config with Next.js)

---

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React Context (in-memory state)
