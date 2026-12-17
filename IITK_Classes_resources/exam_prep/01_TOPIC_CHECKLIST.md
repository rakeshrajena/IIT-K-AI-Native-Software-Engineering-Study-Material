# Topic Checklist — Exam Coverage

Mark **notes** when the topic exists in the matching `notes/*.md` file. Mark **MCQ** when we have at least one practice question beyond the official paper.

| # | Topic | Track | Notes | MCQ | Official sample Q |
|---|--------|-------|:-----:|:-----:|:-----------------:|
| 1 | Output vs input token cost (~5×) | A | ☑ | ☑ | Q1 |
| 2 | Node `stream.pipeline` vs `pipe` | B | ☑ | ☑ | Q2 |
| 3 | TypeScript `never` exhaustiveness | B | ☑ | ☑ | Q3 |
| 4 | WCAG 2.1 AA contrast 4.5:1 (normal text) | E | ☑ | ☑ | Q4 |
| 5 | DB index vs unique constraint | D | ☑ | ☑ | Q5 |
| 6 | SSE `Content-Type: text/event-stream` | E | ☑ | ☑ | Q6 |
| 7 | HITL confirmation gate | E | ☑ | ☑ | Q7 |
| 8 | RTL Arrange–Act–Assert | E | ☑ | ☑ | Q8 |
| 9 | Trust boundary + validation (Zod/Pydantic) | A/C | ☑ | ☑ | Q9 |
| 10 | ASGI vs WSGI for LLM backends | C | ☑ | ☑ | Q10 |
| 11 | JSON mode vs strict schema (syntax/shape/truth) | A | ☑ | ☑ | Q11 |
| 12 | Hybrid + multilingual + rerank | F | ☑ | ☑ | Q12 |
| 13 | Sycophancy, strict rules, `@model_validator`, evals | A | ☑ | ☑ | Q13 |
| 14 | Webhook `callback_url` | D | ☑ | ☑ | Q14 |
| 15 | Langfuse Playground before promote | F | ☑ | ☑ | Q15 |
| 16 | Never mix embedding models / migration | F | ☑ | ☑ | Q16 |
| 17 | OCR / extraction before RAG | F | ☑ | ☑ | Q17 |
| 18 | Large tables — DB tool vs LLM flatten | F | ☑ | ☑ | Q18 |
| 19 | Embedder metadata vs LLM citation fields | F | ☑ | ☑ | Q19 |
| 20 | Squared L2 vs cosine similarity | F | ☑ | ☑ | Q20 |
| 21 | Lost in the middle — chunk order | F | ☑ | ☑ | Q21 |
| 22 | PostgreSQL RLS + pgvector `<->` | D/F | ☑ | ☑ | Q22 |
| 23 | Langfuse traces for locale regression | F | ☑ | ☑ | Q23 |
| 24 | Langfuse cost at trace ingest | F | ☑ | ☑ | Q24 |
| 25 | BM25 zero scores — threshold vs argmax | F | ☑ | ☑ | Q25 |

## Extended topics (from full ZIP corpus, not all on sample paper)

| Topic | Track | Notes | Source hint |
|-------|-------|:-----:|-------------|
| OAuth (Google) flow | D | ☑ | `PostgreSQL_Data_Layer.../Google-OAuth-Guide*.pdf` |
| DPDP / anonymization | D | ☑ | `Portal_Integration.../DPDP.pptx` |
| Celery background jobs | D | ☑ | Portal + Multimodal celery PPT |
| CI/CD + Vercel deploy | E | ☑ | `Test_Coverage...` PDFs + handson MD |
| GraphRAG / multi-tenant CE | F | ☑ | `Context_Engineering...` |
| Indian multilingual retrieval | F | ☑ | `Multilingual_Retrieval...` PDFs |
| Docker dev mode | A | ☑ | `Prompt_Engineering...` PDF |
| Server vs Client Components | B | ☑ | `Next_js_App_Router...` |

## Module → track map

See [`MANIFEST.md`](MANIFEST.md) table — all **21** `*_resources.zip` files in the workspace root are extracted and indexed.