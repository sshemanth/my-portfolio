import type { Project } from "../types";

/** Source: sshemanth/dealx README. */
export const dealx: Project = {
  slug: "dealx",
  index: "05",
  domain: "systems",
  title: "DealX: a commitment CRM with a tamper-evident promise ledger",
  cardTitle: "A CRM whose records can be verified offline",
  summary:
    "Every client promise, scope change and piece of evidence becomes a signed record that a client or auditor can check without trusting the vendor's database.",
  status: "Private beta",
  year: "2026",
  context: "Product engineering · private design-partner beta",
  metric: { value: "247", label: "Tests across 29 files" },
  cardFigure: {
    kind: "steps",
    title: "How a record becomes verifiable",
    steps: [
      { label: "Promise", detail: "Who, what, to whom, when" },
      { label: "Evidence", detail: "Hashed with SHA-256" },
      { label: "Proof", detail: "Ed25519-signed Merkle checkpoint" },
    ],
  },
  tags: ["TypeScript", "Node.js", "React", "SQLite", "Ed25519", "Merkle proofs"],
  links: [{ label: "Code", href: "https://github.com/sshemanth/dealx" }],
  facts: [
    { value: "247", label: "tests in the suite" },
    { value: "29", label: "test files" },
    { value: "SHA-256", label: "hash chain over every event" },
    { value: "Ed25519", label: "signed Merkle checkpoints" },
  ],
  problem: [
    "Service firms lose disputes for a boring reason: the promise was made in a call, the scope change was agreed in an email, and the evidence is scattered across five systems nobody can produce three months later.",
    "DealX is built for 20 to 200 person B2B service firms that face scope disputes, unpaid invoices, client audits or procurement reviews, where the other side has no reason to trust the vendor's own database.",
  ],
  approach: [
    {
      title: "The promise is a record",
      body: "Each commitment captures who promised what, to whom and when, linked to the underlying deal, project, invoice or ticket.",
    },
    {
      title: "Evidence is attached and hashed",
      body: "Signed change orders, approvals, messages, delivery notes and payment records are hashed with SHA-256 and attached to the commitment.",
    },
    {
      title: "The sequence is sealed",
      body: "Events chain by SHA-256 hash and seal into Ed25519-signed Merkle checkpoints, exportable as portable JSON proof bundles.",
    },
    {
      title: "Verification happens outside the system",
      body: "A browser verifier built on WebCrypto and a Node command-line verifier check canonical payloads, hash chains, Merkle inclusion proofs and checkpoint signatures against a key the customer pinned out of band. The public-key endpoint is for discovery only and is never a trust anchor.",
    },
    {
      title: "Tenants are isolated by construction",
      body: "Every business table carries a company ID, and reads, writes, exports, portals, auditor grants and AI context are scoped to the signed-in company.",
    },
  ],
  results: {
    lede: "The outcome is a property, not a score: a client or auditor can verify a record offline, without access to the system and without buying a seat.",
    figures: [
      {
        kind: "steps",
        title: "From promise to proof",
        steps: [
          { label: "Promise", detail: "Recorded and linked to its deal, project or invoice" },
          { label: "Evidence", detail: "Hashed with SHA-256 and attached" },
          { label: "Proof", detail: "Chained and sealed in a signed Merkle checkpoint" },
          { label: "Verify", detail: "Offline, in a browser or from the command line" },
        ],
      },
      {
        kind: "table",
        title: "Security model",
        columns: ["Area", "How it is handled"],
        rows: [
          ["Auditor access", "Read-only grants stored only as SHA-256 hashes, time-bound and revocable"],
          ["Customer-held keys", "Optional RSA-OAEP-256 and AES-256-GCM on selected fields"],
          ["Authentication", "scrypt password hashing, WebAuthn passkeys, optional admin TOTP"],
          ["Backups", "Encrypted Litestream replication"],
          ["Tests", "247 across 29 files, covering tenant isolation and proof bundles"],
        ],
      },
    ],
  },
  limits: [
    "Private design-partner beta with invite-only signup.",
    "The security assessment in the repository is an internal engineering baseline. It is not an independent penetration test or a compliance certification.",
    "Not full zero-knowledge: relational metadata and unencrypted fields remain readable by the server.",
    "The source is public and the licence is proprietary.",
  ],
};
