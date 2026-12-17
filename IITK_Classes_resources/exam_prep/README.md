# Exam Preparation — Markdown Hub

All **study materials we prepare** are **Markdown (`.md`) only**. Original course files (PDF, PPTX, DOCX, IPYNB, ZIP) live under `extracted/` and are referenced from these notes—they are not duplicated as binaries inside `notes/`.

## Quick start

1. Read [`00_EXAM_BLUEPRINT.md`](00_EXAM_BLUEPRINT.md) — format and examiner patterns  
2. Use [`question_banks/practice_paper_1_ANSWER_KEY.md`](question_banks/practice_paper_1_ANSWER_KEY.md) — official 25 MCQs  
3. Track coverage with [`01_TOPIC_CHECKLIST.md`](01_TOPIC_CHECKLIST.md)  
4. Follow [`EXAM_PREP_PLAN.md`](EXAM_PREP_PLAN.md) for phased work  

## Document map

| MD file | Status | Description |
|---------|--------|-------------|
| [`README.md`](README.md) | ✅ | This index |
| [`EXAM_SCHEDULE_Dec19_2026.md`](EXAM_SCHEDULE_Dec19_2026.md) | ✅ | **Day-by-day plan → exam 19 Dec 2026** |
| [`EXAM_CRAM_SHEET.md`](EXAM_CRAM_SHEET.md) | ✅ | Last-day one-pager (25 topics + traps) |
| [`MOCK_EXAM_50min.md`](MOCK_EXAM_50min.md) | ✅ | Timed mock instructions |
| [`EXAM_PREP_PLAN.md`](EXAM_PREP_PLAN.md) | ✅ | Step-by-step plan (Phases 0–11) |
| [`00_EXAM_BLUEPRINT.md`](00_EXAM_BLUEPRINT.md) | ✅ | 25×2 MCQ exam style, traps, study method |
| [`01_TOPIC_CHECKLIST.md`](01_TOPIC_CHECKLIST.md) | ✅ | Every exam topic — check off as notes complete |
| [`MANIFEST.md`](MANIFEST.md) | ✅ | All **21 root ZIPs** → extracted paths & exam files |
| [`CORPUS_SUMMARY.md`](CORPUS_SUMMARY.md) | ✅ | Corpus counts after full ZIP review |
| [`question_banks/practice_paper_1_ANSWER_KEY.md`](question_banks/practice_paper_1_ANSWER_KEY.md) | ✅ | Official sample paper |
| [`question_banks/lab_notebooks_INDEX.md`](question_banks/lab_notebooks_INDEX.md) | ✅ | IPYNB cells as MD |
| [`question_banks/session_qa_mined.md`](question_banks/session_qa_mined.md) | ✅ | 14 Q&A PDFs → MD (+ full text in `sources/qa_text/`) |
| [`question_banks/session_qa_xlsx_INDEX.md`](question_banks/session_qa_xlsx_INDEX.md) | ✅ | React / Next session Excel Q&A |
| [`notes/A_LLM_Foundation.md`](notes/A_LLM_Foundation.md) | ✅ | Track A — tokens, trust, JSON schema, prompts |
| [`notes/B_Frontend_TS_React_Next.md`](notes/B_Frontend_TS_React_Next.md) | ✅ | Track B — TS, Node streams, React/Next |
| [`notes/C_FastAPI_Pydantic.md`](notes/C_FastAPI_Pydantic.md) | ✅ | Track C — ASGI, REST, Pydantic |
| [`notes/D_Postgres_OAuth_DPDP.md`](notes/D_Postgres_OAuth_DPDP.md) | ✅ | Track D — indexes, OAuth, webhooks, DPDP |
| [`notes/E_UI_Stream_Test_CICD.md`](notes/E_UI_Stream_Test_CICD.md) | ✅ | Track E — WCAG, SSE, HITL, RTL, CI/CD |
| [`notes/F_RAG_Search_Observability.md`](notes/F_RAG_Search_Observability.md) | ✅ | Track F — full short notes + self-check |
| [`question_banks/generated_practice_sets/set_01.md`](question_banks/generated_practice_sets/set_01.md) | ✅ | 25 new RAG/obs MCQs + answer key |
| [`question_banks/generated_practice_sets/set_02.md`](question_banks/generated_practice_sets/set_02.md) | ✅ | 25 MCQs — Tracks A–E (official Q1–14 themes) |
| [`question_banks/generated_practice_sets/set_03.md`](question_banks/generated_practice_sets/set_03.md) | ✅ | 25 MCQs — Q18/20/22 hard scenarios |

## Extracted course files (reference only)

```
exam_prep/extracted/<module_name>/   ← from each *_resources.zip in workspace root
```

See [`MANIFEST.md`](MANIFEST.md) for the full list. React `reference-app` / `Archive` trees are summarized, not listed file-by-file (~21k dependency files).

## Conventions for every note file

Each topic block uses:

- **Rule** — what to remember  
- **Exam trap** — tempting wrong option  
- **Scenario** — “if X happens, answer Y”  
- **Source** — path under `extracted/` (PDF/PPT/lab)