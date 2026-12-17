# Exam cram sheet — Proctored Exam 1 · **19 Dec 2026**

One-page-style revision. Pair with [`00_EXAM_BLUEPRINT.md`](00_EXAM_BLUEPRINT.md).

---

## Numbers & headers (easy marks)

| Fact | Value |
|------|--------|
| Output vs input token cost (course) | **~5×** output |
| WCAG 2.1 **AA** normal text contrast | **4.5:1** |
| WCAG AA **large** text contrast | **3:1** (trap for normal text) |
| SSE `Content-Type` | **`text/event-stream`** |
| Exam | **25** Q × **2** = **50** marks, **no negative** |

---

## One-line rules (official 25 themes)

| # | Remember |
|---|----------|
| 1 | Output tokens cost **~5×** input |
| 2 | **`stream.pipeline`** forwards errors and **destroys** streams; `pipe()` does not |
| 3 | **`never`** in `default` → exhaustiveness on unions |
| 4 | Normal text **4.5:1** contrast (not 3:1) |
| 5 | **Index** = fast lookup; **@unique** = no duplicates |
| 6 | SSE header **`text/event-stream`** |
| 7 | **HITL:** show action → **Confirm** before destructive run |
| 8 | RTL **Act** = user action (click); Arrange = render |
| 9 | **Trust boundary:** validate user/model/tool args (Zod/Pydantic) |
| 10 | **ASGI** = async + streams; **WSGI** = sync one-shot response |
| 11 | **json_object** = syntax only; strict schema = **shape**; neither = **truth** |
| 12 | Hindi+English + SKUs → **hybrid + multilingual embed + rerank** |
| 13 | “Be encouraging” → **sycophancy**; strict rubric + **@model_validator** + evals |
| 14 | **`callback_url`** = server **pushes** result after background job |
| 15 | **Langfuse Playground** before promoting prompt |
| 16 | **Never mix** embedding models in one space; re-embed + flag switch |
| 17 | No extracted text (scan) → **OCR** first; rerank can’t fix |
| 18 | Big tables → **DB/tool** for sums; don’t flatten 300 rows to LLM |
| 19 | **Embed:** clean text; **LLM cite:** version, section, **page** |
| 20 | Unit vectors: cosine = **`1 - d/2`** (squared L2), not `1 - d` |
| 21 | **Lost in middle:** best chunks at **edges** (e.g. 1,3,5,4,2) |
| 22 | **RLS** filters before `<->`; app_user without WHERE still scoped |
| 23 | Locale bug → **filter Langfuse traces** first (prompt version, locale) |
| 24 | Langfuse cost at **ingest**; old traces not repriced |
| 25 | BM25 all **0** → argmax = index 0 → **min score threshold** |

---

## Trap answers (often wrong on purpose)

- WCAG **3:1** for body text  
- Bigger **embedding dimension** fixes SKU matching  
- **HNSW** must be rebuilt by hand after each insert  
- **Same dimensions** = compatible across embedding vendors  
- **Rerank** fixes missing OCR text  
- **Strict JSON schema** guarantees factual truth  
- **Index** prevents duplicate values  
- Change **model first** when language regresses (should **trace** first)

---

## Scenario cheatsheet

| Situation | Pick |
|-----------|------|
| Rare codes + paraphrase + 2 languages | Hybrid + multilingual + rerank |
| Switched embed model, same dims, quality died | Mixed vector spaces — full re-embed |
| Scanned PDF page in RAG | Char count → OCR |
| Finance sum over 300 rows | SQL/DB tool |
| Tenant cache shared across hospitals | Include **tenant_id** in cache key |
| Long context, 5 chunks ranked | Put #1 and #2 near **start/end** |
| SQL vector search, no tenant WHERE | **RLS** still applies for `app_user` |

---

## Exam-day tactics (50 min)

1. Answer all 25 on first pass (~35 min).  
2. Flag scenarios & SQL/math (~10 min second pass).  
3. Eliminate “half-fix” options (e.g. English-only dense for Hindi KB).  
4. “What should you do **first**?” → **diagnose** (traces, extraction), not biggest model.

---

## File map (same day)

| Need depth | Open |
|------------|------|
| RAG | `notes/F_RAG_Search_Observability.md` |
| LLM/prompts | `notes/A_LLM_Foundation.md` |
| TS/Next | `notes/B_Frontend_TS_React_Next.md` |
| FastAPI | `notes/C_FastAPI_Pydantic.md` |
| Postgres/OAuth | `notes/D_Postgres_OAuth_DPDP.md` |
| WCAG/SSE/test | `notes/E_UI_Stream_Test_CICD.md` |
| Official Q | `question_banks/practice_paper_1_ANSWER_KEY.md` |