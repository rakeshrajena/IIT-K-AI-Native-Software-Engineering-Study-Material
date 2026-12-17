# Track F — RAG, Search, Documents, Observability

**Status:** Phase 3 complete (short notes).  
**Sources:** Session Q&A PDFs (see [`session_qa_mined.md`](../question_banks/session_qa_mined.md)), labs in [`lab_notebooks_INDEX.md`](../question_banks/lab_notebooks_INDEX.md), official sample paper.

---

## 1. RAG in one picture

```
Ingest (offline)                         Query (online)
────────────────                         ──────────────
Load → Clean → Chunk → Embed → Index     User query → (optional) embed query
                                              → Retrieve top-K chunks
                                              → (optional) rerank
                                              → Assemble prompt + generate
```

| Term | Rule |
|------|------|
| **RAG** | App **retrieves** from an external store and **injects** chunks into the prompt before generation—not the same as “long prompt with guardrails only.” |
| **Ground truth (eval)** | Human-marked **correct chunk** per query; used for Recall@K, MRR—not computed live for every user query. |
| **Top-K** | Retrieval picks K chunks; LLM sees **only those** (plus system/user instructions). |

**Exam trap:** “Guardrails in the prompt = RAG” (Copilot-style retrieval is RAG; guardrails alone are not).

**Scenario:** NotebookLM — uploads ground answers with **citations** → classic RAG.

---

## 2. Chunking & preprocessing

| Topic | Rule | Exam trap |
|-------|------|-----------|
| **Order** | Chunking happens **before** embedding; embed step works on **chunks**, not whole corpus in one shot. | “Embedding tool decides chunk size automatically with no strategy.” |
| **Size vs K** | Same token budget: few large chunks → more context per hit; many small chunks → finer retrieval. **No universal winner**—start with **coherent, moderate** chunks. | “Always use 10×30 tokens.” |
| **Production updates** | **Incremental ingestion**, **versioning**, sync—not full re-ingest every time. | “Must redo entire pipeline on every doc edit.” |
| **Framework chunking** | Frameworks can preserve **hierarchy/metadata** if you configure them; splitting by char count alone loses structure. | “Framework always beats no-framework chunking.” |
| **clean_pages** | Headers/footers, tables, scans handled in cleaning stage before chunk/index. | Confusing with “vector clean.” |

**No-framework lab themes:** dehyphenation, header detection, sensitive data in docs (filter before index).

---

## 3. Embeddings

| Topic | Rule | Exam trap |
|-------|------|-----------|
| **Who generates** | **Offline:** embed all document chunks. **Online:** embed **user query** only (reuse stored doc vectors). | “Re-embed all docs on every question.” |
| **Embedding model ≠ LLM** | Separate model (e.g. `text-embedding-3-small`, Cohere `embed-multilingual-v3.0`). | “LLM produces document embeddings.” |
| **Input** | One embedding per **chunk** (FAQ, paragraph), not “whole language” or raw PDF binary. | |
| **Dimensions** | Model-specific (384 / 768 / 1536 / 1024…). **Same dimension count ≠ same vector space** across models. | “1024 OpenAI + 1024 Cohere in one column is fine.” |
| **Normalization** | For **unit vectors**, dot product = cosine; L2 and cosine rankings align. **Fastest:** dot product when normalized. | “Never normalize.” |
| **Model change** | Tag rows (model, version, dims) → **re-embed full corpus** in new column → golden-set eval → feature-flag switch. | “HNSW must be manually rebuilt after each insert” (pgvector updates on insert). |
| **Golden rules** | Don’t mix models; plan migration; eval before cutover (Session 15 Q&A). | Re-embed only new docs with new model into old column. |

**Named models (course):** `text-embedding-3-small` (1536 default), `text-embedding-3-large` (3072), Cohere multilingual, local MiniLM in GraphRAG lab.

---

## 4. Retrieval strategies

| Strategy | Strength | Weakness |
|----------|----------|----------|
| **BM25** | Exact / rare tokens (SKUs, codes) | Paraphrases, semantic gaps |
| **Dense** | Paraphrase, meaning | Rare tokens embed poorly |
| **Hybrid** | BM25 + dense → **fuse** (e.g. RRF) → often **rerank** | Higher cost/latency |
| **Reranker** | Re-orders candidates; **cannot add text that was never extracted** | “Rerank fixes OCR miss.” |

**Sample exam (Q12):** Hindi + English KB + product codes → **hybrid + multilingual embeddings + rerank**.

| Metric | Meaning |
|--------|---------|
| **Recall@5** | Is the correct chunk in the top 5? |
| **1/rank** (MRR-style) | Higher if the correct chunk ranks closer to #1 |
| **Correct chunk** | Labeled answer key for eval queries |

**BM25 (Q25):** If **all scores are 0**, `argmax` still returns index **0** → wrong FAQ. **Fix:** minimum score threshold → “no relevant result.”

**Tuning traps:** Raising `k1` or lowering `b` does **not** fix zero keyword overlap.

---

## 5. Vector storage & distance

| Store | When (course) |
|-------|----------------|
| **pgvector** | Already on PostgreSQL; SQL + **RLS**; `PGVectorStore` with LlamaIndex |
| **Pinecone** | Managed scale, less ops |
| **Chroma** | Prototypes / single-node |
| **SimpleVectorStore** | LlamaIndex in-memory default |

**Distance mix-up (Q20):** pgvector `<->` is **L2**. If store returns **squared L2** \(d\) and vectors are **unit length**, cosine similarity = **`1 - d/2`**, not `1 - d`.

**Metadata for search vs cite (Q19):**
- **Embed:** clean semantic text + section breadcrumb; **omit** noisy paths/internal IDs.
- **LLM prompt:** **version, section, page** for verifiable citations.

**Lost in the middle (Q21):** Place **most relevant** chunks at **start and end** of context; e.g. order **1, 3, 5, 4, 2** (1 and 2 at edges).

**Hot/warm/cold:** Archive low-hit vectors by retrieval frequency (Session 15 Q&A)—optional cost pattern.

---

## 6. Framework RAG (LlamaIndex / LangChain / Docling)

| Point | Rule |
|-------|------|
| **Docling** | Layout-aware **extraction/parsing** |
| **LlamaIndex / LangChain** | **Orchestration**: index, retrieve, generate |
| **Pairing** | Docling (parse) + LlamaIndex (pipeline) for “max functionality” |
| **Accuracy** | Same cleaned chunks + same embeddings → **same retrieval**; framework swaps plumbing only |
| **Document → TextNode** | File-level **Document** metadata **inherited** by chunks unless overridden |
| **Node ID** | Auto-generated or custom |

---

## 7. Documents, OCR, multimodal (Module multimodal)

| Topic | Rule | Exam trap |
|-------|------|-----------|
| **PDF to LLM** | Extract **text** (or API extracts upload); models consume text/tokens. | “Pass PDF bytes directly to chat completion.” |
| **Scanned PDF (Q17)** | Image page → **0 text** → hybrid/rerank useless; check **char count per page** → **OCR**. | “Reranker reads layout.” |
| **Reading order** | Single ordered list: text block, image, text… **not** all text then all images. | |
| **Tables (Q18)** | Don’t flatten 300 rows for LLM sums; keep headers + **DB/SQL tool** for aggregates. | |
| **HTML vs PDF** | HTML can help structure; no parser hits 95% on all scans. | |
| **Pipeline** | Upload → extract/OCR → anonymize → Celery worker → **webhook** notify client (Q14) | |

---

## 8. Multi-tenant retrieval & RLS (Context Engineering)

| Topic | Rule |
|-------|------|
| **Tenant isolation** | **RLS** in PostgreSQL filters rows **before** vector sort—even without `WHERE tenant_id` in app SQL (Q22). |
| **Policy** | `USING (tenant_id = current_setting('app.tenant_id'))` + `SET LOCAL` in transaction |
| **LlamaIndex + RLS** | RLS lives in **Postgres**, not LlamaIndex; framework’s metadata filters are **app-level** only |
| **Semantic cache** | Cache key must include **tenant id**—never cache on embedding alone |
| **Silo vs RLS** | Silo isolates infra; RLS adds **DB-enforced** guard; LLM access still needs retrieval/policy layers |
| **GraphRAG (lab)** | LLM extracts entities/relations → graph → local search vs vector RAG on **multi-hop** (HotpotQA bridge) |

**Q22 recap:** `app_user` + RLS → only User_1 rows; nearest L2 to `[1,1,1]` among visible: **(3) then (1)**.

---

## 9. Langfuse & multilingual ops

| Topic | Rule | Exam trap |
|-------|------|-----------|
| **Purpose** | Trace, debug, **eval**, **cost**, latency—not just “audit log” | Confusing with LangGraph (orchestration) |
| **Playground (Q15)** | Test prompt version + variables **before** promoting to production | “Locks prompt forever.” |
| **Tamil regression (Q23)** | **First:** filter traces (`ta-IN`, release), check `language_match`, **prompt version**—don’t swap model blindly | |
| **Cost (Q24)** | Cost computed at trace **ingest**; new price applies to **new** traces only | “Retroactively reprices last week.” |
| **PII** | Langfuse stores data—masking, self-host, contracts; not safe to dump raw sensitive prompts by default | |
| **Prompts in app** | Fetch prompt **by name/version** from Langfuse SDK—not only hardcoded files | |
| **LiteLLM + Langfuse** | Many apps/providers → LiteLLM gateway + Langfuse; small single-provider app → Langfuse alone | |

---

## 10. Official sample paper — one-line anchors

| Q | Answer | Remember |
|---|--------|----------|
| 12 | C | Hybrid + multilingual + rerank |
| 16 | A | Never mix embedding spaces |
| 17 | B | Pipeline: no text → rerank can’t help |
| 18 | A | Tables: structure + DB tool |
| 19 | D | Hide IDs from embed; cite version/page |
| 20 | A | `1 - d/2` not `1 - d` |
| 21 | D | 1,3,5,4,2 |
| 22 | B | RLS + nearest neighbors |
| 23 | B | Diagnose traces first |
| 24 | A | Cost at ingest |
| 25 | D | BM25 score threshold |

---

## 11. Module map (extracted)

| Folder | Focus |
|--------|--------|
| `Search_Foundations__Embedding_Models__Retrieval_Strategy_Selection` | BM25, metrics, model choice |
| `No_Framework_RAG__SDKs__Document_Processing__Chunking_Strategies` | Pipeline, chunking lab |
| `Framework_RAG__Abstraction_Layer_Design__Vector_Storage` | LlamaIndex, pgvector |
| `Context_Engineering__Multi_Tenant_Retrieval__GraphRAG` | RLS, GraphRAG assignment |
| `Multimodal_Document_Processing__Indian_OCR__Cost_Instrumentation` | OCR, order, Celery |
| `Multilingual_Retrieval_for_Indian_Languages__Langfuse_Observability` | Indian languages + observability |
| `Portal_Integration__Data_Sensitivity__DPDP_Foundations` | Langfuse, webhooks, DPDP |

---

## 12. Self-check (examiner style)

1. Why does English-only dense search fail a Hindi paraphrase with an English SKU in the query?  
2. After switching embedding models with matching dimensions, why does quality collapse?  
3. What do you check **before** blaming the reranker for a missing policy paragraph?  
4. Why must semantic cache keys include `tenant_id`?  
5. A finance question needs sum of column X—what tool path beats “paste CSV into GPT”?

*Answers: §4 hybrid+multilingual; §3 never mix spaces; §7 char count/OCR; §8 unscoped cache; §7 DB tool.*