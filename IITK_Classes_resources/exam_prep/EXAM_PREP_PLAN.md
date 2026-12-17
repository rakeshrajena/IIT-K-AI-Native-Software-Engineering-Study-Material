# Proctored Exam 1 — Preparation Plan

## MD-only rule

- **All prepared study docs** (notes, question banks, indexes, plans) are **`.md` files** under `exam_prep/`.
- Original course assets stay in `exam_prep/extracted/` (PDF, PPTX, IPYNB, code). We **summarize** them into MD—never depend on editing binaries for revision.
- Start at [`README.md`](README.md) for the full MD index.

**Source materials:** 21 module ZIPs + `Practice Paper - Proctored Exam 1.xlsx`  
**Exam format (from sample):** 25 MCQs × 2 marks = **50 marks**, **no negative marking**  
**Goal:** Short notes (all topics) + extra MCQ sets with answers & explanations (examiner style)

---

## 1. What the sample paper tells us (examiner lens)

Questions are **not** pure definitions. They mix:

| Pattern | What they test | Example Q# |
|--------|----------------|------------|
| **Single fact + trap option** | One number/rule from slides | Q1 token cost (~5×), Q4 WCAG 4.5:1 |
| **Why X not Y** | Compare two similar APIs | Q2 `pipeline` vs `pipe`, Q10 ASGI vs WSGI |
| **TypeScript / compile-time safety** | `never`, strict mode | Q3 |
| **Scenario — pick architecture** | Hindi+English KB, SKUs, hybrid | Q12 |
| **Scenario — diagnose failure** | Sycophancy, mixed embeddings, OCR pipeline | Q13, Q16, Q17 |
| **Math / operator literacy** | L2 vs cosine, RLS + `<->` | Q20, Q22 |
| **Observability workflow** | Langfuse traces, cost at ingest, Playground | Q15, Q23, Q24 |
| **Lab-grounded** | BM25 argmax when all scores are 0 | Q25 |

**Wrong answers are deliberately tempting:** e.g. WCAG 3:1 (large text only), “HNSW must be rebuilt by hand”, “bigger embedding dimension fixes SKU matching”.

**Study implication:** For each topic, prepare (1) **one-line rule**, (2) **common trap**, (3) **mini scenario** (“what breaks if…”).

---

## 2. Full topic map → your module folders

### Track A — LLM & AI-native foundations
| Topic cluster | Must-know anchors (from sample + Q&A PDFs) | Primary ZIP(s) |
|---------------|---------------------------------------------|----------------|
| How LLMs work, context, setup | Tokens, context window | `AI___Large_Language_Models_resources.zip` |
| Token economics | Input vs output pricing (~5×) | `Foundation_Models__Token_Economics___AI_Pair_Programming_resources.zip` |
| Trust boundary | Validate user/model output with Zod/Pydantic before actions | Portal / FastAPI / Prompt modules |
| Prompt as API contract | Versioning, sycophancy, evals, `@model_validator` | `Prompt_Engineering...`, `Portal_Integration...` |
| JSON vs strict schema | Syntax vs shape vs truth | `LLM_SDK_Integration...` |
| Pair programming / notebooks | Hands-on patterns | Foundation Models `.ipynb` |

### Track B — TypeScript, React, Next.js
| Topic cluster | Anchors | Primary ZIP(s) |
|---------------|---------|----------------|
| TS essentials | `never` exhaustiveness, strict | `JavaScript_and_TypeScript_resources.zip` |
| React / Next essentials | Components, data flow | `React_and_Next_js_resources.zip` |
| App Router, Server Components | Server vs client, strict TS | `Next_js_App_Router...` |

### Track C — Python backend
| Topic cluster | Anchors | Primary ZIP(s) |
|---------------|---------|----------------|
| FastAPI / ASGI | Async, streaming, vs WSGI | `Python_and_FastAPI`, `FastAPI_Architecture...` |
| Pydantic validation | Models, validators, API contracts | FastAPI + Prompt + LLM SDK modules |

### Track D — Data, auth, compliance
| Topic cluster | Anchors | Primary ZIP(s) |
|---------------|---------|----------------|
| PostgreSQL + indexes | Index vs `@unique`, schema design | `PostgreSQL_Data_Layer...` |
| OAuth | Google OAuth flow (concept) | Same |
| RLS + pgvector + multi-tenant | `SET LOCAL`, policies, `<->` | `Context_Engineering...`, PostgreSQL |
| DPDP / sensitivity | Anonymization, data handling | `Portal_Integration...`, `Program_Coordinator_Session` |

### Track E — UI, a11y, realtime, testing, DevOps
| Topic cluster | Anchors | Primary ZIP(s) |
|---------------|---------|----------------|
| WCAG 2.1 AA | 4.5:1 normal text, patterns | `Accessible_Component_Systems...` |
| SSE / streaming UI | `text/event-stream`, HITL confirm gate | `Real_Time_Streaming_Interfaces...` |
| WebSockets / agentic UI | When SSE vs WS | Same |
| RTL testing | Arrange–Act–Assert | `Test_Coverage__CI_CD...` |
| CI/CD, Vercel | Pipeline basics | Same |
| Integration / audit clinic | Portal integration patterns | `Customer_Portal_UI_Integration...` |

### Track F — RAG, search, documents (heaviest exam weight)
| Topic cluster | Anchors | Primary ZIP(s) |
|---------------|---------|----------------|
| Embeddings + strategy | BM25 vs dense vs hybrid + rerank | `Search_Foundations...` |
| Chunking, no-framework RAG | Labs, BM25 thresholds | `No_Framework_RAG...` |
| Framework RAG + vector storage | Metadata for embed vs cite, distance metrics | `Framework_RAG...` |
| OCR / multimodal | Scanned PDF → OCR first; char counts | `Multimodal_Document_Processing...` |
| Tables + tools | Don’t flatten 300-row tables to LLM | Same + RAG sessions |
| Lost in the middle | Chunk order in prompt | Context / RAG materials |
| GraphRAG / context engineering | Multi-tenant retrieval, assignments | `Context_Engineering...` |
| Multilingual + Langfuse | `ta-IN` traces, model prices at ingest | `Multilingual_Retrieval...`, Portal Langfuse |

### Track G — Async jobs & webhooks
| Topic cluster | Anchors | Primary ZIP(s) |
|---------------|---------|----------------|
| Callback URL | Push result after background job | `Portal_Integration...` (webhook PPT) |
| Celery | Background tasks (concept) | Portal + Multimodal celery PPT |

---

## 3. Corpus inventory (what we will extract)

| Type | Count (approx.) | Use |
|------|-----------------|-----|
| Module ZIPs | 21 | Organize by track above |
| Nested ZIPs | JS challenges, labs, Session-16 assignment | Extract in Phase 1 |
| `.ipynb` | 5+ | Lab MCQs & step recall |
| `.md` post-reads | 3 | Fast text for notes |
| Q&A `.pdf` | ~15 | **Primary MCQ mine** (session Q&A) |
| Q&A `.xlsx` | 3 (practice + 2 in zips) | Parse to question bank |
| `.pptx` / lecture `.pdf` | Many | Bullet notes + traps |

**Extraction target folder (to create in Step 2):**  
`exam_prep/extracted/` — one subfolder per module, stable human names (no UUID prefixes).

---

## 4. Deliverables (what we build together)

```
exam_prep/
├── EXAM_PREP_PLAN.md              ← this file
├── 00_EXAM_BLUEPRINT.md           ← format, question styles, grading mindset
├── 01_TOPIC_CHECKLIST.md          ← every topic: covered? (checkbox)
├── notes/
│   ├── A_LLM_Foundation.md
│   ├── B_Frontend_TS_React_Next.md
│   ├── C_FastAPI_Pydantic.md
│   ├── D_Postgres_OAuth_DPDP.md
│   ├── E_UI_Stream_Test_CICD.md
│   └── F_RAG_Search_Observability.md
├── question_banks/
│   ├── practice_paper_1_ANSWER_KEY.md   ← from official xlsx
│   ├── session_qa_mined.md              ← from Q&A PDFs
│   └── generated_practice_sets/
│       ├── set_01.md … set_N.md         ← 25 Q each, examiner-style
└── flashcards/                      ← optional: one-liners + traps
```

**Note format (per topic):**
- **Definition / rule** (1–3 lines)
- **Exam trap** (wrong option they’ll show)
- **If scenario X → answer Y** (1 example)
- **Lab tie-in** (if any)

**Generated MCQ format (matches sample paper):**
- Question stem (often scenario)
- Options A–D
- **Correct** + **Explanation** (why traps fail)

---

## 5. Phased workflow (step by step)

### Phase 0 — Align (done in this chat)
- [x] Inventory ZIPs and filenames
- [x] Parse sample practice paper (25 questions)
- [x] Map topics → modules
- [ ] **You confirm:** exam date, open-book or closed, any syllabus PDF

### Phase 1 — Extract & index ✅
1. [x] Unzip all **21** root module archives into `exam_prep/extracted/`
2. [x] Unpack **7** nested ZIPs (JS challenges, 8-Aug lab, Session-16, CI handson, React reference archives)
3. [x] `MANIFEST.md`, `CORPUS_SUMMARY.md`, `README.md`
4. [x] Q&A PDFs → `sources/qa_text/` + `question_banks/session_qa_mined.md`
5. [x] IPYNB → `question_banks/lab_notebooks_INDEX.md`
6. [x] Session xlsx → `question_banks/session_qa_xlsx_INDEX.md`
7. [x] Official paper → `question_banks/practice_paper_1_ANSWER_KEY.md`
8. [x] Note skeletons in `notes/A–F_*.md`

### Phase 2 — Reverse-engineer the exam (Step 2)
1. Turn `Practice Paper - Proctored Exam 1.xlsx` into `question_banks/practice_paper_1_ANSWER_KEY.md`
2. Parse/React/Next Q&A xlsx files inside zips (same format?)
3. Skim each session **Q&A PDF** for repeated themes → tag by track
4. Finalize `01_TOPIC_CHECKLIST.md` from checklist + mined tags

### Phase 3 — Short notes (Step 3–8, one track per session)
| Step | Deliverable | Source priority |
|------|-------------|-----------------|
| 3 | `notes/F_RAG_Search_Observability.md` | Search, No-Framework RAG, Framework RAG, Context, Multilingual, Multimodal |
| 4 | `notes/A_LLM_Foundation.md` | AI LLM, Foundation Models, LLM SDK, Prompt Engineering |
| 5 | `notes/C_FastAPI_Pydantic.md` + `D_Postgres...` | FastAPI, Python, PostgreSQL |
| 6 | `notes/B_Frontend_TS_React_Next.md` | JS/TS, React, Next App Router |
| 7 | `notes/E_UI_Stream_Test_CICD.md` | WCAG, Realtime, Testing/CI/CD, Portal clinic |
| 8 | Compliance slice in `D_...` | DPDP, anonymization, webhooks, Celery |

### Phase 4 — Question banks (Step 9–10)
1. **Set 1:** Explain every official practice Q (answer key + extra traps)
2. **Sets 2–4:** 25 new MCQs per set, balanced across A–G (same difficulty as sample)
3. **Lab drills:** 10–15 Q each from Session 13/14/15 ipynb + BM25/OCR/RLS scenarios

### Phase 5 — Review mode (Step 11)
1. `01_TOPIC_CHECKLIST.md` — mark gaps
2. One-page **cram sheet** per track
3. Timed 50-minute mock (25 Q) using generated set

---

## 6. Topic checklist derived from sample paper (must appear in notes)

Use this as the minimum bar for “all topics covered”:

- [ ] Output vs input token cost multiplier
- [ ] Node `stream.pipeline` error handling
- [ ] TypeScript `never` exhaustiveness
- [ ] WCAG 2.1 AA contrast 4.5:1 (normal vs large text)
- [ ] DB index purpose (vs unique constraint)
- [ ] SSE `Content-Type: text/event-stream`
- [ ] HITL confirmation gate
- [ ] RTL Arrange / Act / Assert
- [ ] Trust boundary + validation
- [ ] ASGI vs WSGI for LLM backends
- [ ] `json_object` vs strict JSON schema (syntax/shape/truth)
- [ ] Hybrid retrieval + multilingual embeddings + reranking
- [ ] Sycophancy + strict rules + Pydantic validators + evals
- [ ] Webhook `callback_url` role
- [ ] Langfuse Playground before promote
- [ ] Never mix embedding models in one vector space; migration steps
- [ ] OCR / empty extraction breaks RAG downstream
- [ ] Large tables: DB tool vs flattening for LLM
- [ ] Metadata: embedder vs LLM citation fields
- [ ] Squared L2 vs cosine (`1 - d/2` for unit vectors)
- [ ] Lost in the middle chunk ordering
- [ ] PostgreSQL RLS + pgvector nearest-neighbor
- [ ] Langfuse traces for locale/regression (`ta-IN`)
- [ ] Langfuse pricing applied at trace ingest
- [ ] BM25 zero-score argmax → need minimum threshold

---

## 7. Recommended order (why)

1. **RAG + observability first** — most questions and hardest scenarios in the sample paper.  
2. **LLM SDK + prompts + FastAPI** — supports RAG and security questions.  
3. **Frontend + a11y + streaming + tests** — smaller but easy marks if crisp.  
4. **Postgres + DPDP + integration** — scenario SQL and compliance.

---

## 8. Next action (Step 1 — your go-ahead)

When you say **“Start Phase 1”**, we will:

1. Extract all ZIPs to `exam_prep/extracted/`
2. Create `MANIFEST.md` and `01_TOPIC_CHECKLIST.md` (skeleton)
3. Publish `question_banks/practice_paper_1_ANSWER_KEY.md` from the official xlsx

**Optional inputs from you (any time):** exam date, whether Proctored Exam 1 is the only format, and if you want notes in **English only** or **English + Hindi** for RAG/multilingual sections.

---

*Last updated: plan created from workspace inventory + full parse of Practice Paper - Proctored Exam 1.xlsx.*