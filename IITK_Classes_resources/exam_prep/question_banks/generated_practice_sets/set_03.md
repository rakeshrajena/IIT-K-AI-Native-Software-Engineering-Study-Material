# Generated Practice Set 03 — Hard scenarios (Q18 / Q20 / Q22 + mixed)

**25 MCQs · 2 marks each · 50 marks · no negative marking**  
Emphasis on **tables & tools**, **L2 vs cosine**, **RLS + pgvector**, plus mixed exam traps.

---

## Quick answer key

| Q | Ans | Q | Ans | Q | Ans |
|---|-----|---|-----|---|-----|
| 1 | A | 9 | B | 17 | C |
| 2 | D | 10 | A | 18 | B |
| 3 | B | 11 | D | 19 | A |
| 4 | C | 12 | B | 20 | D |
| 5 | A | 13 | C | 21 | B |
| 6 | D | 14 | A | 22 | B |
| 7 | C | 15 | D | 23 | C |
| 8 | A | 16 | B | 24 | A |
| | | | | 25 | D |

---

## Questions

### 1. (Q18 theme) A CFO bot receives a 280-row sales CSV as one string in the prompt and asks the model to “total the Revenue column.” What is the primary failure mode?

- **A** — **Column semantics blur and arithmetic over many rows is unreliable**; use structured storage + query/tool for sums.  
- **B** — Embeddings delete currency symbols.  
- **C** — Vector DB rejects >100 rows.  
- **D** — Flat text forces UTF-16 on the API.

**Correct: A**  
**Explanation:** Official Q18; LLMs are poor at large tables; DB/tool path is correct.

---

### 2. (Q20 theme) Vectors are **unit length**. pgvector returns squared L2 distance `d = 0.5` between query and document. True cosine similarity is:

- **A** — `1 - d` = 0.5  
- **B** — `d/2` = 0.25  
- **C** — `2 - d` = 1.5  
- **D** — **`1 - d/2` = 0.75**

**Correct: D**  
**Explanation:** Official Q20; mistaking `1-d` understates matches and breaks thresholds.

---

### 3. (Q20 theme) Your code uses cosine refusal threshold 0.3 but computes `similarity = 1 - d` on squared L2 distances. A true cosine of 0.4 is reported as:

- **A** — 0.4 (correct)  
- **B** — **0.2 (too low)**  
- **C** — 0.8  
- **D** — -0.2 always

**Correct: B**  
**Explanation:** `1 - d` when truth is `1 - d/2` → reported 0.2 vs actual 0.4 → false refusal risk.

---

### 4. (Q22 theme) `app_user` runs: `SET LOCAL app.tenant_id = 'T1'; SELECT id FROM docs ORDER BY embedding <-> '[1,0,0]' LIMIT 3;` RLS policy: `tenant_id = current_setting('app.tenant_id')`. Rows exist for T1 and T2. Which rows can appear?

- **A** — Only T2 (no WHERE clause)  
- **B** — All rows (superuser)  
- **C** — **Only rows with tenant_id T1**  
- **D** — Zero rows because ORDER BY blocks RLS

**Correct: C**  
**Explanation:** RLS applies before sort; matches official Q22 logic.

---

### 5. (Q22 theme) Same setup as Q4 but the session forgets `SET LOCAL app.tenant_id`. Expected outcome?

- **A** — **Policy fails or returns no rows / errors** depending on `current_setting` default—not cross-tenant leak by design.  
- **B** — All tenants visible  
- **C** — Only nearest neighbor globally  
- **D** — Index disabled

**Correct: A**  
**Explanation:** Missing tenant context must not silently query all tenants; enforce setting in middleware.

---

### 6. (Q18 theme) Best architecture for “What was total spend for SKU-9 last quarter?” over live Postgres?

- **A** — Paste entire `transactions` table into GPT weekly.  
- **B** — BM25 only on table dump.  
- **C** — Higher temperature.  
- **D** — **LLM chooses a validated SQL/tool call**; execute aggregation in DB; return result + optional cite.

**Correct: D**  
**Explanation:** Course pattern: tools for exact aggregates, RAG for unstructured policy text.

---

### 7. (Q20 theme) For **normalized** embeddings, which metric is often preferred for speed in ranking?

- **A** — Full cosine with explicit division every pair in Python  
- **B** — Hamming on bits only  
- **C** — **Dot product** (equals cosine when unit length)  
- **D** — Jaccard on raw PDF bytes

**Correct: C**  
**Explanation:** Search Foundations Q&A.

---

### 8. Chunk embed text includes `file:///var/data/secret/path/policy.pdf` in every vector. Search quality suffers because:

- **A** — **Internal paths add noise**; embed semantic text + breadcrumb, hide paths from embedder (Q19 related).  
- **B** — Embeddings reject slashes legally.  
- **C** — pgvector truncates paths only.  
- **D** — OCR requirement

**Correct: A**  
**Explanation:** Official Q19 family; paths for machines, not semantic retrieval.

---

### 9. Finance team exports 50 rows (not 300) inline in prompt for a one-off answer. Still risky because:

- **A** — Always illegal  
- **B** — **Headers/typing can still confuse the model; small sets are less bad but tools/CSV parse remain safer for money**  
- **C** — BM25 cannot read 50 rows  
- **D** — Requires WebSocket

**Correct: B**  
**Explanation:** Q18 scale argument; smaller ≠ free of structure risk.

---

### 10. Distance `d = 0` under squared L2 between unit vectors means cosine similarity:

- **A** — **1.0 (identical direction)**  
- **B** — 0.0  
- **C** — -1.0  
- **D** — undefined

**Correct: A**  
**Explanation:** `1 - 0/2 = 1`.

---

### 11. You store **both** OpenAI and Cohere vectors in `vector(1024)` with no model tag. Search quality collapses because:

- **A** — HNSW disabled  
- **B** — English only  
- **C** — Dimensions mismatch  
- **D** — **Vector spaces are incomparable across models despite equal length**

**Correct: D**  
**Explanation:** Official Q16 same principle.

---

### 12. RLS is enabled but queries run as **table owner** superuser role always. Risk?

- **A** — None; RLS always applies  
- **B** — **Owner/superuser can bypass RLS** unless forced; use `app_user` role in app (Q22 lesson).  
- **C** — Vectors become null  
- **D** — OAuth breaks

**Correct: B**  
**Explanation:** Q22 stresses non-owner `app_user` for policy enforcement.

---

### 13. `"lost in the middle"` — you must place chunk rank **5** (worst) where?

- **A** — First position  
- **B** — Second position  
- **C** — **Middle of the prompt block**  
- **D** — Omit it entirely always

**Correct: C**  
**Explanation:** Official Q21 ordering strategy.

---

### 14. BM25 returns scores `[0,0,0,0]` for four FAQs. `argmax` returns index 0. User query was unrelated. Fix?

- **A** — Increase embedding dims  
- **B** — Lower OCR threshold  
- **C** — Add RLS  
- **D** — **Minimum score threshold → “no relevant result”** (Q25)

**Correct: D**  
**Explanation:** Official Q25.

---

### 15. Langfuse trace shows English answers for `ta-IN`. First action?

- **A** — Re-index entire corpus  
- **B** — Buy larger GPU  
- **C** — Delete Playground  
- **D** — **Filter traces by locale/release; inspect prompt version and language instruction**

**Correct: D**  
**Explanation:** Official Q23 pattern.

---

### 16. Squared L2 **distance** increases when vectors become more similar. For unit vectors, similarity **increases** when:

- **A** — Distance **decreases**  
- **B** — Distance increases  
- **C** — Distance is negative only  
- **D** — Dimension doubles

**Correct: A**  
**Explanation:** Basic metric literacy for Q20-style items.

---

### 17. Multi-tenant hospital bot uses pgvector + **metadata filter** `tenant_id=X` in app code only (no RLS). DBA runs ad-hoc SQL without filter. Risk?

- **A** — No risk  
- **B** — Vectors encrypted automatically  
- **C** — **Cross-tenant leak** at DB layer; RLS is DB-enforced backup (Context Engineering Q&A).  
- **D** — Langfuse fixes it

**Correct: C**  
**Explanation:** App filter ≠ protection against direct SQL; RLS adds enforcement.

---

### 18. Table question: which helper is **most** appropriate for “count rows where status='OVERDUE'”?

- **A** — SentenceTransformers  
- **B** — **SQL COUNT via tool/API**  
- **C** — Cross-encoder reranker  
- **D** — GraphRAG extract

**Correct: B**  
**Explanation:** Q18 tool vs retrieval distinction.

---

### 19. Cosine similarity 0.9 pair misread using `1 - d` with true `d = 0.2` (squared L2, unit vectors). Reported similarity?

- **A** — **0.8** (using `1-d`) vs true **0.9** (`1-d/2`)  
- **B** — 0.9 both ways  
- **C** — 0.1  
- **D** — 1.1

**Correct: A**  
**Explanation:** Numerical drill for exam Q20.

---

### 20. Vector column `vector(1536)` filled with model A. You `INSERT` model B vectors also 1536-D. Inserts succeed. ANN search:

- **A** — Automatically normalizes models  
- **B** — Uses only newest rows  
- **C** — Rejects mixed inserts  
- **D** — **Returns meaningless rankings across mixed spaces**

**Correct: D**  
**Explanation:** Q16 migration trap.

---

### 21. `<->` in pgvector for exam questions refers to:

- **A** — Cosine distance only  
- **B** — **L2 / Euclidean distance operator** (unless question states otherwise)  
- **C** — Full-text rank  
- **D** — JWT expiry

**Correct: B**  
**Explanation:** Official Q22 footnote on `<->`.

---

### 22. Prompt includes five chunks ordered 2,4,1,5,3 by relevance (1=best). Better prompt order per course?

- **A** — 1,2,3,4,5 strictly  
- **B** — **1,3,5,4,2** (best at edges)  
- **C** — 5,4,3,2,1  
- **D** — Random

**Correct: B**  
**Explanation:** Q21.

---

### 23. You anonymize PII before indexing but send **raw** user questions to Langfuse traces. Compliance issue?

- **A** — No; traces are ephemeral always  
- **B** — Only if using HTTP  
- **C** — **Yes; observability store is another data sink—mask/limit PII**  
- **D** — Fixed by SSE

**Correct: C**  
**Explanation:** Portal/DPDP + Track D notes.

---

### 24. RAG cites `page: 4` but answer quotes text only on printed page 12. Likely?

- **A** — **Chunk metadata/page mapping wrong at ingest**  
- **B** — HNSW dropped pages  
- **C** — BM25 b parameter  
- **D** — OAuth scope

**Correct: A**  
**Explanation:** Citation/metadata pipeline (Q19 adjacent).

---

### 25. Three visible rows after RLS for T1 have L2 distances to query Q of 1.0, 1.41, 6.93. `LIMIT 2` returns:

- **A** — Farthest two  
- **B** — Random two  
- **C** — Middle two only  
- **D** — **Two smallest distances: 1.0 then 1.41** (official Q22 numeric pattern)

**Correct: D**  
**Explanation:** Nearest-neighbor after tenant filter; matches Q22 row 3 then row 1 logic.