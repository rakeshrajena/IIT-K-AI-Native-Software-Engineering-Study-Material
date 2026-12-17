# Track C — FastAPI, Python, Pydantic, REST

**Status:** Phase 3 complete.  
**Sources:** `FastAPI_Architecture__Pydantic_Validation__REST_API_Design`, `Python_and_FastAPI`; Q&A 12 Sep PDF.

---

## 1. ASGI vs WSGI (Sample Q10)

| | WSGI | ASGI |
|---|------|------|
| **Model** | Sync request → response | **Async** + long-lived connections |
| **LLM fit** | Blocks worker waiting on API | **Many concurrent** slow I/O waits |
| **Streaming** | Poor / awkward | **Streaming**, SSE, WebSockets native |
| **FastAPI** | N/A (uses ASGI) | Uvicorn / Hypercorn |

**Exam traps:** “WSGI 1 MB JSON cap”; “ASGI runs LLM inside server process.”

---

## 2. FastAPI stack map

| Piece | Role |
|-------|------|
| **FastAPI()** | HTTP app, routes, OpenAPI |
| **Pydantic models** | Request/response **validation** & docs |
| **async def routes** | Non-blocking I/O |
| **ORM (SQLAlchemy etc.)** | Classes ↔ tables — **not** the same as Pydantic |

**Note:** `exec()` runs SQL/commands — does **not** create an API.

---

## 3. Pydantic ≈ Zod (Sample Q9 crossover)

| | Pydantic | Zod |
|---|----------|-----|
| **Language** | Python | TypeScript |
| **Job** | Validate shape at boundary | Same |
| **DB** | Neither replaces SQL/ORM | Same |

Use both at **trust boundaries** on their respective tiers.

---

## 4. REST semantics (exam-lite)

| Verb | Typical use | Idempotency |
|------|-------------|-------------|
| **GET** | Read | Yes |
| **PUT** | Replace resource | **Idempotent** |
| **PATCH** | Partial update | Not always idempotent |
| **POST** | Create / actions | Usually **not** idempotent |

**Idempotent:** Same request N times → **same server state** as once.

---

## 5. Structured LLM responses (with Track A)

- FastAPI endpoint accepts Pydantic body → calls LLM with **json_schema** → `model_validate` result.
- Hiring bot: `@model_validator` links score and verdict (Q13).

---

## 6. WebSockets

- FastAPI **supports WebSockets**; SSE remains fine for **one-way** LLM token streams (LLM SDK Q&A).

---

## 7. Official sample anchor

| Q | Answer | One line |
|---|--------|----------|
| 10 | C | ASGI: async + streams |

---

## 8. Self-check

1. Why is sync WSGI a poor fit when 200 clients wait on OpenAI?  
2. PATCH vs PUT for updating one field on a profile?  
3. Where should email format be validated — ORM or Pydantic?

*Answers: workers block; PATCH partial; Pydantic at API boundary.*