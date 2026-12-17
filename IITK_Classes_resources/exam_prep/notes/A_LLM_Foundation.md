# Track A — LLM Foundation (Short Notes)

**Status:** Phase 3 complete.  
**Sources:** `AI__Large_Language_Models`, Foundation Models, LLM SDK, Prompt Engineering modules; [`session_qa_mined.md`](../question_banks/session_qa_mined.md).

---

## 1. How LLMs work (mental model)

| Idea | Rule |
|------|------|
| **Next-token prediction** | Model scores continuations; output is generated token-by-token. |
| **Context window** | Fixed max tokens for prompt + completion; everything must fit. |
| **Temperature** | Higher → more random; lower → more deterministic (not “more true”). |

**Source:** `LLM-Fundamentals-Field-Guide.pdf`, F1 Part 1–3 PPTX in `AI__Large_Language_Models/`

---

## 2. Token economics (Sample Q1)

| Topic | Rule | Exam trap |
|-------|------|-----------|
| **Input vs output price** | **Output** tokens usually cost **~5×** input (course slides). | “Same price” or “2×” |
| **Why it matters** | Long answers, retries, and tool loops burn **output** budget faster. | Ignoring streaming token count |
| **Pair programming** | AI assists coding but **you** own review, tests, licensing. | Assuming AI handles license compliance |

**Scenario:** UI streams a 2k-token report → most bill is **generated** tokens, not the short user question.

---

## 3. Trust boundary (Sample Q9)

| Topic | Rule | Exam trap |
|-------|------|-----------|
| **Trust boundary** | Line where you **stop trusting** data/intent; validate **before** side effects. | “Firewall around DB” only |
| **Untrusted inputs** | User text, uploaded files, **model output**, **tool-call arguments**. | “Only the frontend is untrusted” |
| **Validation** | **Zod** (TS) / **Pydantic** (Python) at boundary — same instinct as DB schema checks. | Validating only HTTP headers |

**Scenario:** Model returns `cancelOrder(id)` → parse `id` with schema **before** calling DELETE.

---

## 4. LLM SDK: streaming & structured output

| Topic | Rule |
|------|------|
| **Streaming cost** | Same token bill as non-stream; streaming is **latency/UX**, not extra tokens per se. |
| **Streaming ≠ approved** | KaryaSetu/HITL: stream **draft** for review; **do not commit** until human approves. |
| **HITL stream design** | Stream stage 1 → close → wait approve → **new** stream for next stage (LLM SDK Q&A). |
| **Grounding** | Retrieval/DB facts ground answers; **structured output only shapes JSON**, not truth. |

---

## 5. JSON mode vs strict schema (Sample Q11)

| Mode | Guarantees | Does **not** guarantee |
|------|------------|-------------------------|
| **`json_object`** | Valid JSON **syntax** | Your keys, types, or factual accuracy |
| **Strict `json_schema`** | **Shape** during sampling | Truth; business rules still need validators |
| **After generation** | Always **Pydantic/Zod parse** + domain rules | — |

**Exam traps:** “Strict schema = true values”; “JSON mode enforces field names.”

**Parity:** `generateObject` + Zod (JS) ≈ Pydantic + `response_schema` / structured outputs (Python).

**On failure:** Strict decoding may fail; SDK does **not** auto-retry forever — handle errors in app code.

---

## 6. Prompt as API contract (Sample Q13)

| Topic | Rule | Exam trap |
|-------|------|-----------|
| **Sycophancy** | “Be encouraging” → model **pleases** user with inflated scores. | “Lower temperature fixes bias” alone |
| **Fix** | **Testable rules**, explicit bands, **“unsure”** path, few-shot **trap** evals | Paste resumes into prompt once |
| **Pydantic** | `@model_validator` enforce **score ↔ verdict** consistency | Move rules out of schema into prose only |
| **Evals** | Re-run on **version change** — outputs are non-deterministic. | Ship after single manual test |

**Scenario:** `strong_match` + score 85 for unqualified candidate → vague prompt + missing validator.

---

## 7. Docker dev mode (Prompt Engineering module)

| Idea | Rule |
|------|------|
| **Why Docker** | Same Python/Node deps + env vars for **prompt contract** work across machines |
| **Dev mode** | Live-mount code, fast reload — iterate prompts/API without “works on my laptop” |
| **Exam angle** | Supports **versioned prompts** tested in Playground before prod — not a substitute for Pydantic/Langfuse |

**Source:** `Prompt-Engineering-as-an-API-Contract-Docker-Dev-Mode.pdf`

---

## 8. Official sample anchors (Track A)

| Q | Answer | One line |
|---|--------|----------|
| 1 | C | Output ~5× input |
| 9 | A | Trust boundary + validate externals |
| 11 | A | JSON syntax vs shape vs truth |
| 13 | D | Sycophancy → strict rules + validator + evals |

---

## 9. Self-check

1. Does `stream=True` increase token **price per token**?  
2. Can `generateObject` stop hallucinated refund policy text without retrieval?  
3. Why repeat evals after changing only the prompt adjective “encouraging”?

*Answers: §4 no; §4 grounding needs RAG/DB; §6 sycophancy shifts score distribution.*