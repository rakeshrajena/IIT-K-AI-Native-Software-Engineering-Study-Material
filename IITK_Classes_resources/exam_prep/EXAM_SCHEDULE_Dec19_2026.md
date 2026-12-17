# Study schedule — Proctored Exam · **19 Dec 2026**

**Today:** 12 Dec 2026 (Sat) · **Days until exam:** 7 (including today)  
**Format (sample paper):** 25 MCQs · 50 marks · **no negative marking** · answer all  
**Prep hub:** [`README.md`](README.md)

Assume **closed-book** unless your cohort says otherwise—adjust if slides are allowed.

---

## At a glance

| Day | Date | Focus | Time (~) | Deliverable / activity |
|-----|------|--------|----------|-------------------------|
| **0** | **12 Sat** | Baseline + plan | 1.5 h | Official paper timed · mark weak Q# |
| **1** | **13 Sun** | Track **F** (RAG) | 2 h | Notes F + Set 01 · fix wrong answers |
| **2** | **14 Mon** | Tracks **A + C** | 2 h | Notes A, C · LLM/SDK/trust/Pydantic |
| **3** | **15 Tue** | Tracks **B + E** | 2 h | Notes B, E · Set 02 · WCAG/SSE/RTL |
| **4** | **16 Wed** | Track **D** + hard Qs | 2 h | Notes D · **Set 03** (Q18/20/22) |
| **5** | **17 Thu** | **Mock 1** | 1 h | [`MOCK_EXAM_50min.md`](MOCK_EXAM_50min.md) |
| **6** | **18 Fri** | **Cram + weak spots** | 1.5 h | [`EXAM_CRAM_SHEET.md`](EXAM_CRAM_SHEET.md) · redo missed MCQs |
| **Exam** | **19 Sat** | Exam day | — | Blueprint traps · no all-nighter |

**Total study:** ~12 h over 6 days (fits alongside work if you do ~2 h/day).

---

## Day 0 — Today (12 Dec): baseline

1. **50 min timer** — [`practice_paper_1_ANSWER_KEY.md`](question_banks/practice_paper_1_ANSWER_KEY.md) — hide answers until done.
2. Score /25 → list wrong **Q numbers** in [`01_TOPIC_CHECKLIST.md`](01_TOPIC_CHECKLIST.md) (margin note).
3. Read [`00_EXAM_BLUEPRINT.md`](00_EXAM_BLUEPRINT.md) once (15 min).

**Target score:** honest baseline; ≥18/25 means cram-heavy; &lt;15 means follow full schedule below.

---

## Day 1 — Sun 13: RAG & observability (highest weight)

- Read: [`notes/F_RAG_Search_Observability.md`](notes/F_RAG_Search_Observability.md)
- Practice: [`generated_practice_sets/set_01.md`](question_banks/generated_practice_sets/set_01.md) (50 min or 25 Q untimed first pass)
- Deep-dive any miss: hybrid, embedding migration, OCR pipeline, RLS+vector, Langfuse ingest cost

**Must memorise:** never mix embeddings · OCR before rerank · BM25 zero-score threshold · `1 - d/2` cosine · lost-in-the-middle order

---

## Day 2 — Mon 14: LLM + backend

- Read: [`notes/A_LLM_Foundation.md`](notes/A_LLM_Foundation.md), [`notes/C_FastAPI_Pydantic.md`](notes/C_FastAPI_Pydantic.md)
- Skim: `question_banks/session_qa_mined.md` — LLM SDK + FastAPI sections (search “structured”, “stream”)

**Must memorise:** output ~5× input · trust boundary · JSON syntax vs shape vs truth · ASGI vs WSGI

---

## Day 3 — Tue 15: Frontend + quality

- Read: [`notes/B_Frontend_TS_React_Next.md`](notes/B_Frontend_TS_React_Next.md), [`notes/E_UI_Stream_Test_CICD.md`](notes/E_UI_Stream_Test_CICD.md)
- Practice: [`set_02.md`](question_banks/generated_practice_sets/set_02.md)

**Must memorise:** `never` exhaustiveness · `pipeline()` · WCAG **4.5:1** · `text/event-stream` · HITL confirm · RTL **Act** = user click

---

## Day 4 — Wed 16: Data + hardest official scenarios

- Read: [`notes/D_Postgres_OAuth_DPDP.md`](notes/D_Postgres_OAuth_DPDP.md)
- Practice: [`set_03.md`](question_banks/generated_practice_sets/set_03.md) — **Q18, Q20, Q22** drills
- Re-read official explanations for Q22 (RLS + `<->`) in answer key

---

## Day 5 — Thu 17: Mock exam

- Follow [`MOCK_EXAM_50min.md`](MOCK_EXAM_50min.md) strictly.
- Review wrong answers same evening (45 min max).

**Goal:** ≥20/25 on mock; if lower, repeat weakest track note + 10 wrong MCQs only.

---

## Day 6 — Fri 18: cram & sleep

- Morning: [`EXAM_CRAM_SHEET.md`](EXAM_CRAM_SHEET.md) — 2 passes (30 min each).
- Afternoon: **only** questions you missed twice; no new topics.
- Evening: light review, **sleep 7+ h**.

---

## Exam day — 19 Dec

- Quick scan: cram sheet numbers & traps (15 min max).
- Strategy: one pass all 25 → flag long stems → second pass; **never leave blank** (no negative marking).
- For “what first?” questions → **observe/traces/diagnose** before change model/embedding.

---

## If you only have 3 days (crash)

| Day | Do this |
|-----|---------|
| D-3 | Official paper + F notes + Set 01 |
| D-2 | Set 02 + Set 03 + D notes (Q22) |
| D-1 | Cram sheet + mock + wrong answers only |

---

## Tell us later (optional)

After the exam, note which **topics appeared**—we can archive an “exam recall” MD for the next cohort.