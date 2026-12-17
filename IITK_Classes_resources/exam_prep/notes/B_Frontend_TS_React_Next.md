# Track B — Frontend (TypeScript, React, Next.js)

**Status:** Phase 3 complete.  
**Sources:** `JavaScript_and_TypeScript`, `React_and_Next_js`, `Next_js_App_Router__TypeScript_Strict_Mode__Server_Components`; [`session_qa_xlsx_INDEX.md`](../question_banks/session_qa_xlsx_INDEX.md).

---

## 1. TypeScript essentials (Sample Q3)

| Type | Role | Exhaustiveness |
|------|------|----------------|
| **`never`** | No value possible; use in `default` of `switch (x)` on unions | **Compile error** if union case missing |
| `unknown` | Safe top type; narrow before use | No automatic exhaustiveness |
| `any` | Disables checking | No |
| `void` | No return value | Not for unreachable branches |

**Pattern:**

```ts
switch (action.type) {
  case "start": … break;
  case "stop": … break;
  default:
    const _exhaustive: never = action;
    throw new Error("Unhandled");
}
```

**Strict mode:** Catches optional `undefined`, implicit `any`, and bad null handling — course emphasis in App Router session.

---

## 2. Node.js streams (Sample Q2)

| API | Behavior on error |
|-----|-------------------|
| **`stream.pipeline(a, b, c, cb)`** | Forwards errors; **destroys** all streams; preferred |
| **`a.pipe(b).pipe(c)`** | Easy to miss error handling; streams may **leak** or hang |

**Why it matters:** File/transform pipelines in Node (ingest, uploads) — not CPU/RAM magic; **correct cleanup**.

**Source:** App Router / Node session (`25th-July-Lecture.pdf`), PostRead links in `Next_js_App_Router/PostRead.md`

---

## 3. React essentials

| Topic | Rule |
|------|------|
| **Components** | UI = functions of props + state; one-way data flow |
| **Hooks** | `useState`, `useEffect` — effects for sync with external systems |
| **Keys** | Stable list keys for reconciliation |

**Source:** `F3-React-Nextjs-Essentials-2-.pptx`

---

## 4. Next.js & rendering

| Mode | When |
|------|------|
| **CSR** | Browser fetches data after load |
| **SSR** | HTML per request on server |
| **SSG** | HTML at build time |
| **ISR** | SSG + timed revalidation |
| **App Router** | Server Components default; `"use client"` for interactivity |

**Server Components:** Run on server; shrink client bundle; can fetch DB directly (with care for secrets).

**Streaming (Next):** Progressive HTML/UI — related to but different from **SSE LLM token** streaming.

---

## 5. Validation at the edge (ties to Q9)

- **Zod** in Next.js route handlers / Server Actions validates untrusted input **before** backend calls.
- Same role as Pydantic on FastAPI — **trust boundary** on the TS side.

---

## 6. Official sample anchors (Track B)

| Q | Answer | One line |
|---|--------|----------|
| 2 | D | `pipeline()` destroys streams on error |
| 3 | A | `never` for exhaustiveness |

---

## 7. Practice assets

| Asset | Location |
|-------|----------|
| JS challenges | `JavaScript_and_TypeScript/Challenges_contents/` |
| Solutions | `Practice-Solutions_contents/` |
| Reference app | `React_and_Next_js/reference-app_contents/` (code only; not exam-focused) |
| Q&A Excel | `19th-July-Native-Q-A1.xlsx`, `Q-A-25th-July-Session.xlsx` → xlsx INDEX |

---

## 8. Self-check

1. Why is `const x: never = userInput` wrong but `default: never = action` right?  
2. When is WebSocket preferred over SSE on the **frontend**? (Hint: Track E — bidirectional voice.)  
3. What does strict TS add that runtime Zod does not?

*Answers: never = provably impossible state; duplex real-time; compile-time exhaustiveness & types.*