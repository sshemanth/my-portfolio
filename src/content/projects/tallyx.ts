import type { Project } from "../types";

/** Source: sshemanth/tallyx README. */
export const tallyx: Project = {
  slug: "tallyx",
  index: "06",
  domain: "systems",
  title: "Tallyx: a double-entry accounting and GST engine",
  cardTitle: "An accounting engine that never stores money as a float",
  summary:
    "A clean-room double-entry and GST engine in TypeScript with exact money, an immutable journal and voucher numbers that cannot have gaps.",
  status: "Prototype",
  year: "2026",
  context: "Systems engineering · implemented prototype",
  metric: { value: "571", label: "Tests across 19 files" },
  cardFigure: {
    kind: "steps",
    title: "Numbering under concurrency",
    steps: [
      { label: "8 processes", detail: "Posting in parallel" },
      { label: "50 posts each", detail: "To the same series" },
      { label: "1..400", detail: "Contiguous, zero gaps" },
    ],
  },
  tags: ["TypeScript", "Node.js", "React", "SQLite", "Terraform", "Docker"],
  links: [{ label: "Code", href: "https://github.com/sshemanth/tallyx" }],
  facts: [
    { value: "571", label: "tests in the suite" },
    { value: "4 dp", label: "money as a 64-bit integer" },
    { value: "1..400", label: "contiguous under 8 parallel writers" },
    { value: "0", label: "gaps in voucher numbering" },
  ],
  problem: [
    "Accounting software is where floating-point bugs become legal liabilities. A ledger that drifts by a fraction of a paisa per entry is untraceable after a few thousand postings.",
    "A voucher sequence with a gap is a statutory problem, not a cosmetic one, and database sequences leave gaps whenever a transaction rolls back.",
  ],
  approach: [
    {
      title: "Money is an integer",
      body: "Amounts are signed 64-bit integers at four decimal places, never floats, which reaches about ±922 trillion currency units. The debit or credit side is stored separately from the magnitude.",
    },
    {
      title: "The journal is immutable",
      body: "Editing a posted voucher writes a reversal plus a correction, both linked to the original, so the audit trail never sits on mutable rows.",
    },
    {
      title: "Numbering is gap-free by construction",
      body: "Voucher numbers come from a locked counter inside the posting transaction, not from a database sequence.",
    },
    {
      title: "Exact at the boundary too",
      body: "Money crosses the HTTP boundary as decimal strings, never JSON numbers, so the exact money layer is not undone in transit.",
    },
    {
      title: "A core that needs no database to test",
      body: "The domain layer imports nothing, reports import only the domain, and nothing imports the UI.",
    },
  ],
  results: {
    lede: "Numbering was verified with 8 parallel processes posting 50 vouchers each: the result was a contiguous 1 to 400 with zero gaps.",
    figures: [
      {
        kind: "steps",
        title: "Numbering under concurrency",
        steps: [
          { label: "8 processes", detail: "Posting in parallel" },
          { label: "50 posts each", detail: "To the same voucher series" },
          { label: "1..400", detail: "Contiguous, zero gaps" },
        ],
      },
      {
        kind: "table",
        title: "What is implemented",
        columns: ["Area", "Scope"],
        rows: [
          ["Accounting", "Double-entry journal, trial balance, profit and loss, balance sheet, account statements"],
          ["GST", "Date-effective rates, CGST/SGST versus IGST, cess, GSTR-1 partitions, ledger reconciliation"],
          ["Inventory", "FIFO, LIFO and weighted-average valuation across warehouses"],
          ["Bills", "Bill-by-bill allocation, aging buckets, over-settlement prevention"],
          ["Tests", "571 across 19 files, including numbering under concurrency"],
        ],
      },
    ],
  },
  limits: [
    "There is no hosted demo: the previous deployment is offline. The full stack runs locally against SQLite.",
    "Not built: multi-user Postgres deployment, e-invoicing integration, payroll and bank feeds.",
    "Behaviour was derived from observing TallyPrime Edit Log 7.2 and reimplemented independently. The project is not affiliated with Tally Solutions.",
    "The source is public and the licence is proprietary.",
  ],
};
