# Track D — PostgreSQL, OAuth, DPDP, Webhooks

**Status:** Phase 3 complete.  
**Sources:** `PostgreSQL_Data_Layer__OAuth__AI_Assisted_Schema_Design`, `Portal_Integration__Data_Sensitivity__DPDP_Foundations`; Q&A 8 Aug, 10 Oct.

---

## 1. Indexes (Sample Q5)

| Mechanism | Purpose |
|-----------|---------|
| **Index (B-tree, etc.)** | Speed **lookups** / filters — jump to matching rows |
| **UNIQUE / `@unique`** | **Enforce** no duplicate values |
| **Neither** | Encrypt column, auto-delete rows |

**Exam trap:** “Index stops duplicates” → that’s **unique constraint**.

**Scenario:** `WHERE foster_puppy_id = 42` fast on large table → index on `foster_puppy_id`.

**Prisma:** `findUnique` requires a **unique** field (`id`, `email`).

---

## 2. Schema & AI-assisted design

- Human reviews AI-proposed schema before migration.
- Primary key = **unique row id**; foreign keys express relationships.

**Lab:** `8th-Aug-Lab_contents/` — hands-on Prisma/Postgres patterns.

---

## 3. OAuth 2.0 & JWT (8 Aug session)

| Term | Meaning |
|------|---------|
| **OAuth 2.0** | **Protocol** for authorization flows (Google, Okta, …) |
| **JWT** | Common **token format** (signed JSON claims) — one implementation choice |
| **Flow** | Login → access token → API calls with `Authorization: Bearer` |
| **Refresh** | Short-lived access + refresh token rotation (provider-specific) |

**OAuth ≠** a specific npm package; **NextAuth** implements OAuth flows for Next.js.

**bcrypt:** Unique **salt per password** embedded in hash output.

---

## 4. RLS + pgvector (Sample Q22 — detail in Track F)

- **RLS policies** in Postgres, not in Prisma ORM syntax alone.
- `ENABLE ROW LEVEL SECURITY` + `USING (...)` + `SET LOCAL app.tenant_id`.
- Vector query without `WHERE tenant_id` still **safe** for `app_user` if RLS applies.

---

## 5. Webhooks & `callback_url` (Sample Q14)

| Piece | Role |
|-------|------|
| Client POST | Job params + **`callback_url`** |
| Server | Queue work (e.g. Celery) |
| Worker completes | **HTTP POST** result to `callback_url` |
| Client | No tight **polling** loop |

Ties to multimodal pipeline: OCR/anonymize async → notify portal.

---

## 6. DPDP & sensitive data (Portal module)

| Topic | Rule |
|-------|------|
| **Anonymization** | Redact PII **before** logs, traces, third-party SaaS |
| **Langfuse** | Another data store — **mask** PII; self-host / contracts for regulated domains |
| **DPDP** | Purpose limitation, consent, storage — program coordinator + Portal PPT |

---

## 7. Official sample anchors

| Q | Answer | One line |
|---|--------|----------|
| 5 | A | Index → fast lookup |
| 14 | B | callback_url = push result |
| 22 | B | RLS then nearest vectors |

---

## 8. Self-check

1. Can you use `findUnique` on `firstName` without a unique index?  
2. OAuth vs JWT — which is the protocol?  
3. Why send anonymized spans to Langfuse?

*Answers: no unique → no findUnique; OAuth; DPDP/third-party storage risk.*