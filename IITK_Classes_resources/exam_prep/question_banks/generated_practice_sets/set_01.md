# Generated Practice Set 01 — RAG, Search & Observability

**25 MCQs · 2 marks each · 50 marks · no negative marking**  
Style aligned with `Practice Paper - Proctored Exam 1.xlsx`.  
**Not** duplicate questions—new stems; topics overlap Track F + related backend patterns.

---

## Quick answer key

| Q | Ans | Q | Ans | Q | Ans |
|---|-----|---|-----|---|-----|
| 1 | B | 9 | C | 17 | D |
| 2 | D | 10 | A | 18 | D |
| 3 | C | 11 | B | 19 | A |
| 4 | A | 12 | D | 20 | C |
| 5 | B | 13 | A | 21 | B |
| 6 | C | 14 | C | 22 | D |
| 7 | A | 15 | B | 23 | C |
| 8 | D | 16 | A | 24 | B |
| | | | | 25 | A |

---

## Questions

### 1. A team logs “we use RAG” because their chatbot has a 2,000-token system prompt with safety rules and examples. Users ask about **internal wiki pages** that are **not** retrieved at runtime. Is this RAG in the course sense?

- **A** — Yes; any long prompt counts as RAG.  
- **B** — No; RAG requires **retrieving** relevant external chunks and adding them to context before generation.  
- **C** — Yes, but only if the prompt is stored in a vector database.  
- **D** — No; RAG applies only to PDF uploads in the browser.

**Correct: B**  
**Explanation:** Session 14 Q&A defines RAG as retrieval from an external knowledge source at query time. Guardrails and examples in a static prompt are not retrieval.

---

### 2. During offline indexing, when are document embeddings typically created?

- **A** — On every user message, together with the LLM reply.  
- **B** — Only when the user attaches a new PDF in the chat UI.  
- **C** — By the reranker after BM25 returns candidates.  
- **D** — During the ingest pipeline, **before** queries arrive; at query time the app usually embeds only the **query**.

**Correct: D**  
**Explanation:** Search Foundations Q&A: corpus chunks are embedded offline and stored; query embedding happens per search.

---

### 3. Eval dashboard shows Recall@5 = 0.4 on a golden query set. What does that mean?

- **A** — 40% of all chunks in the index are wrong.  
- **B** — The LLM hallucinates on 40% of answers.  
- **C** — For 40% of labeled queries, the **human-marked correct chunk** appears in the **top 5** retrieved results.  
- **D** — BM25 scores are above 0.4 on 40% of tokens.

**Correct: C**  
**Explanation:** “Correct chunk” is the labeled answer key; Recall@K measures whether it appears in the top K retrieved chunks.

---

### 4. You need **layout-aware** parsing (tables, reading order) from messy PDFs, then a production retrieval pipeline. Which pairing matches the course?

- **A** — **Docling** (or similar) for parsing, plus **LlamaIndex** (or LangChain) for indexing/retrieval orchestration.  
- **B** — BM25 only, no parsing layer.  
- **C** — LlamaIndex instead of a database for row-level security.  
- **D** — Replace all OCR with a larger generative LLM context window.

**Correct: A**  
**Explanation:** Framework session Q&A: Docling for extraction; LlamaIndex/LangChain for downstream RAG plumbing.

---

### 5. LlamaIndex `VectorStoreIndex` is created with **no** external DB configured. Where do vectors live?

- **A** — Automatically in PostgreSQL.  
- **B** — In the default **in-memory SimpleVectorStore** (prototype/small data).  
- **C** — Inside the embedding model weights.  
- **D** — Only on Pinecone by default.

**Correct: B**  
**Explanation:** Session 15 Q&A: default is in-memory SimpleVectorStore until you wire pgvector/Pinecone/etc.

---

### 6. A hospital SaaS stores chunks in PostgreSQL + pgvector. **RLS** is enabled with `tenant_id = current_setting('app.tenant_id')`. LlamaIndex issues `ORDER BY embedding <-> query LIMIT 10` with **no** `WHERE tenant_id`. What enforces isolation?

- **A** — LlamaIndex metadata filters only.  
- **B** — The embedding model trained per tenant.  
- **C** — **PostgreSQL RLS** filters visible rows before the vector sort runs.  
- **D** — Nothing; you must duplicate databases per tenant.

**Correct: C**  
**Explanation:** Context Engineering Q&A: RLS is enforced by Postgres on every query; LlamaIndex is not a database.

---

### 7. You deploy **semantic caching** of retrieval results keyed only by query embedding hash. Two tenants ask the same paraphrased question. What is the main risk?

- **A** — **Tenant A may receive cached chunks indexed for Tenant B** (unscoped cache).  
- **B** — BM25 scores become negative.  
- **C** — pgvector refuses cross-tenant storage.  
- **D** — OCR runs twice on the same PDF.

**Correct: A**  
**Explanation:** Context Engineering Q&A: include **tenant identity** in cache namespace; never cache on embedding alone.

---

### 8. A GraphRAG indexer runs one LLM call per paragraph to extract entities and relations JSON. This step is expensive because:

- **A** — It runs on every user click in the chat UI.  
- **B** — Reranking always uses GPT-4.  
- **C** — BM25 requires golden labels per paragraph at index time.  
- **D** — It is a **one-time offline graph build** over the corpus; query-time search uses the built graph.

**Correct: D**  
**Explanation:** GraphRAG lab: extraction is indexing cost; local graph search happens at query time.

---

### 9. MiniLM embeddings are stored with `normalize_embeddings=True`. For ranking, which is often preferred for speed?

- **A** — Cosine with full magnitude division every time.  
- **B** — Raw Euclidean on unnormalized vectors only.  
- **C** — **Dot product** on normalized vectors (equivalent to cosine).  
- **D** — Jaccard on tokens only.

**Correct: C**  
**Explanation:** Search Foundations Q&A: normalized vectors → dot product equals cosine and is fastest.

---

### 10. Production wiki docs change daily. Best practice vs full nightly re-ingest of everything?

- **A** — **Incremental ingestion**, document versioning, and automated sync of changed sources.  
- **B** — Delete the vector DB and rebuild from scratch after each typo fix only.  
- **C** — Store PDFs only in the LLM system prompt.  
- **D** — Disable embeddings and use ChatGPT memory.

**Correct: A**  
**Explanation:** No-framework RAG Q&A on frequently updated documents.

---

### 11. User uploads a **scanned** insurance form. PyMuPDF `get_text()` returns empty for a page. Hybrid search + Cohere rerank still miss that clause. First fix?

- **A** — Increase embedding dimensions to 3072.  
- **B** — Route empty-text pages to **OCR** (or multimodal extraction); rerank cannot recover missing text.  
- **C** — Lower BM25 `b` parameter.  
- **D** — Add more Tamil documents only.

**Correct: B**  
**Explanation:** Same pipeline principle as official Q17; multimodal session on ordered extraction + OCR path.

---

### 12. You flatten a PDF to “all text blocks then all images.” The model misreads a chart caption. Why?

- **A** — LLMs cannot see images.  
- **B** — Embeddings delete numbers.  
- **C** — Vector DB caps images at one per page.  
- **D** — **Reading order** was broken; send an interleaved sequence as in the original layout.

**Correct: D**  
**Explanation:** Multimodal Q&A: preserve top-to-bottom order of text and images.

---

### 13. For pgvector + existing PostgreSQL app with SQL filtering, which store choice matches the course guidance?

- **A** — **pgvector** in the same Postgres (e.g. LlamaIndex `PGVectorStore`) when you want one DB and RLS.  
- **B** — Chroma only for all production multi-tenant SaaS.  
- **C** — SimpleVectorStore for HIPAA production.  
- **D** — Pinecone is required whenever PDFs exist.

**Correct: A**  
**Explanation:** Framework session compares pgvector (existing Postgres) vs Pinecone (managed) vs Chroma (prototype).

---

### 14. Framework RAG vs hand-rolled RAG on the **same cleaned chunks and same embedding model**:

- **A** — Framework always retrieves different chunks because of hidden reranking.  
- **B** — Framework cannot use BM25.  
- **C** — Retrieval accuracy for the same vectors should match; the framework mainly replaces **plumbing**.  
- **D** — Only no-framework RAG can use pgvector.

**Correct: C**  
**Explanation:** Session 15 Q&A explicitly states same chunks/embeddings → same accuracy.

---

### 15. Before moving prompt `support-v3` to production, where should you test variable fills and spot verbose outputs?

- **A** — Directly on 100% of live users.  
- **B** — **Langfuse Playground** on that prompt version with test inputs.  
- **C** — Only in Excel.  
- **D** — By deleting older prompt versions irreversibly.

**Correct: B**  
**Explanation:** Official Q15; Portal Q&A on Langfuse prompt management.

---

### 16. Monday: add custom $/token price for `sarvam-105b` in Langfuse. Tuesday: new traces show cost; **last month** still shows $0. Why?

- **A** — Cost is calculated when each trace is **ingested**; older stored traces are not retroactively repriced.  
- **B** — Langfuse only prices GPT models.  
- **C** — Regex prices only apply on Tuesdays.  
- **D** — Reasoning tokens are always free.

**Correct: A**  
**Explanation:** Official Q24.

---

### 17. A retrieved context has chunks ranked 1 (best) through 5 (weakest). You have room for all five. Which order uses the “lost in the middle” lesson?

- **A** — 5,4,3,2,1  
- **B** — 1,2,3,4,5  
- **C** — 3,2,1,4,5  
- **D** — **1,3,5,4,2** (best at edges, weakest in the middle)

**Correct: D**  
**Explanation:** Official Q21 / Track F notes: models attend best to start and end of long context.

---

### 18. TextNode metadata in LlamaIndex: a PDF `Document` has `{"source":"policy.pdf","page":12}`. After chunking into three nodes, default behavior is:

- **A** — Metadata is dropped unless the user retypes it per chunk.  
- **B** — Only the first chunk keeps metadata.  
- **C** — Metadata is stored only in the embedding model.  
- **D** — **Each TextNode inherits the parent Document metadata** (unless you override per node).

**Correct: D**  
**Explanation:** Framework session Q&A on Document → TextNode inheritance.

---

### 19. You compare BM25 score 8.2 with cosine similarity 0.81 to pick a single “winner” chunk. Why is that misleading?

- **A** — **Scores are on different scales and measures**; use fusion/rerank within a designed hybrid pipeline, not raw cross-metric comparison.  
- **B** — BM25 is always larger than 1.0.  
- **C** — Cosine is only for images.  
- **D** — pgvector stores BM25 inside HNSW.

**Correct: A**  
**Explanation:** Search Foundations Q&A: BM25 and cosine are not directly comparable; hybrid fuses then optionally reranks.

---

### 20. A Celery worker finishes OCR and PII redaction on an uploaded claim. The browser should not poll every 2 seconds forever. Pattern?

- **A** — Store result only in browser `localStorage`.  
- **B** — Send email with JWT in subject line only.  
- **C** — **Client supplied `callback_url`**; worker POSTs outcome when done (webhook).  
- **D** — Run OCR synchronously inside Next.js middleware.

**Correct: C**  
**Explanation:** Multimodal + Portal Q&A; official Q14 on callback workflows.

---

### 21. LiteLLM vs Langfuse for a **single** Next.js app with one OpenAI key:

- **A** — LiteLLM + Langfuse is always mandatory.  
- **B** — **Langfuse alone** is often enough for tracing/evals/cost; LiteLLM shines with **many providers/apps**.  
- **C** — Neither works with TypeScript.  
- **D** — Langfuse replaces PostgreSQL.

**Correct: B**  
**Explanation:** Portal Q&A 10 Oct: one app / few providers → Langfuse; multi-provider fleet → LiteLLM + Langfuse.

---

### 22. Sending full customer Aadhaar numbers in Langfuse trace payloads for debugging:

- **A** — Always compliant if using HTTPS.  
- **B** — Recommended default for all Indian apps.  
- **C** — Required for Tamil language detection.  
- **D** — **Risky**: treat Langfuse as another data store; use masking, self-host, contracts, and DPDP-aware controls.

**Correct: D**  
**Explanation:** Portal Q&A: PII in observability needs guardrails and deployment policy.

---

### 23. After a deploy, Malayalam queries return English answers. Best **first** step?

- **A** — Immediately switch to the largest available LLM.  
- **B** — Re-embed entire corpus with a new model.  
- **C** — **Filter observability traces** by locale/release; check language instructions and which **prompt version** ran.  
- **D** — Disable hybrid search globally.

**Correct: C**  
**Explanation:** Parallel to official Q23 (Tamil / `ta-IN`); diagnose traces before changing stack.

---

### 24. Chunk size debate: 3×100 tokens vs 10×30 tokens with same total budget. Course guidance?

- **A** — Always pick 10×30 for legal documents.  
- **B** — **Neither is universal**; prefer moderately sized **coherent** chunks and tune K with eval metrics.  
- **C** — Always pick 3×100 because BM25 requires it.  
- **D** — Chunk size does not affect retrieval.

**Correct: B**  
**Explanation:** Search Foundations Q&A on chunk size vs granularity tradeoff.

---

### 25. RAG answer cites page 99, but retrieved chunk metadata shows `page: 4`. Most likely cause?

- **A** — **Wrong or stale chunk metadata** / bad citation assembly—not fixed by reranking alone.  
- **B** — HNSW deleted page numbers.  
- **C** — BM25 `k1` too high.  
- **D** — Langfuse Playground bug only.

**Correct: A**  
**Explanation:** Track F: citations need accurate version/section/page in prompt context; bad metadata → bad cites (validate ingest pipeline).
</think>
<｜tool▁calls▁begin｜><｜tool▁call▁begin｜>
StrReplace