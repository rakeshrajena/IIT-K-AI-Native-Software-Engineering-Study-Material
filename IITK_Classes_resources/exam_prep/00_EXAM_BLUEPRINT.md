# Exam Blueprint — Proctored Exam 1 (Sample)

Based on `Practice Paper - Proctored Exam 1.xlsx` and session Q&A patterns across all module ZIPs.

## Format

| Item | Value |
|------|--------|
| Questions | **25** multiple choice |
| Marks | **2** per question |
| Total | **50** marks |
| Negative marking | **None** |
| Style | Concept + **scenario** + plausible distractors |

## Question types (how to study)

1. **Fact + trap** — One number or header from slides (token 5×, WCAG 4.5:1, `text/event-stream`).
2. **Compare two APIs** — ASGI vs WSGI, `pipeline` vs `pipe`, JSON mode vs strict schema.
3. **Pick architecture** — Multilingual KB + SKU codes → hybrid + rerank.
4. **Diagnose failure** — Mixed embeddings, OCR miss, sycophancy, BM25 all-zero scores.
5. **SQL / math** — RLS + pgvector `<->`, cosine vs L2 (`1 - d/2` for unit vectors).
6. **Ops workflow** — Langfuse Playground, traces by locale, cost at ingest.

## Examiner habits (from official explanations)

- Wrong options often sound **technically true in another context** (e.g. 3:1 contrast is for **large** text only).
- Labs appear explicitly (BM25 argmax, Lab 1 FAQs).
- Explanations cite **slides** — know **why**, not only **what**.
- “Do first” questions test **observability before changing code** (Tamil → filter Langfuse traces).

## Answer strategy (50 minutes)

1. First pass: answer all 25 (no negative marking — never leave blank).
2. Flag scenario/long-stem questions for second pass.
3. For “best fit” questions, eliminate options that fix **only one half** of a bilingual/SKU/hybrid problem.
4. For RAG pipeline questions, ask: **did text exist before retrieval?** (OCR/extraction).

## Official topic list (25)

See checkboxes in [`01_TOPIC_CHECKLIST.md`](01_TOPIC_CHECKLIST.md) — aligned 1:1 with the sample paper.

## Full worked paper

[`question_banks/practice_paper_1_ANSWER_KEY.md`](question_banks/practice_paper_1_ANSWER_KEY.md)