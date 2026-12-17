# Generated Practice Set 02 — LLM, Frontend, API, Data & UI Quality

**25 MCQs · 2 marks each · 50 marks · no negative marking**  
Covers Tracks **A–E** (complements Set 01 / Track F). New stems—not copies of the official paper.

---

## Quick answer key

| Q | Ans | Q | Ans | Q | Ans |
|---|-----|---|-----|---|-----|
| 1 | C | 9 | B | 17 | D |
| 2 | A | 10 | C | 18 | A |
| 3 | D | 11 | A | 19 | B |
| 4 | C | 12 | B | 20 | C |
| 5 | A | 13 | D | 21 | A |
| 6 | B | 14 | A | 22 | D |
| 7 | C | 15 | B | 23 | C |
| 8 | B | 16 | D | 24 | B |
| | | | | 25 | A |

---

## Questions

### 1. Your API pricing sheet shows input $1 / 1M tokens and output $5 / 1M tokens. A user sends a 500-token prompt and receives a 1,500-token completion. Which cost dominates?

- **A** — Input, because the prompt comes first.  
- **B** — They are always equal per token.  
- **C** — **Output**, because generation tokens are priced higher (~5× in typical course examples).  
- **D** — Neither; streaming is billed per connection minute only.

**Correct: C**  
**Explanation:** Track A token economics; output tokens usually multiply total cost for verbose answers.

---

### 2. In TypeScript strict mode you handle `type Action = { type: "pay" } | { type: "refund" }`. You want a compile-time error if a new variant is added but not handled. The `default` branch should assign to:

- **A** — **`never`**  
- **B** — `any`  
- **C** — `unknown`  
- **D** — `void`

**Correct: A**  
**Explanation:** Official Q3 pattern; `never` enables exhaustiveness checking on discriminated unions.

---

### 3. A Node script uses `readStream.pipe(gzip).pipe(writeStream)` and sometimes hangs without error when the disk fills. Safer replacement?

- **A** — Add more `.pipe()` calls.  
- **B** — Switch to synchronous `readFileSync`.  
- **C** — Remove gzip entirely.  
- **D** — **`stream.pipeline(read, gzip, write, err => …)`** so errors propagate and streams are destroyed.

**Correct: D**  
**Explanation:** Official Q2; pipeline handles cleanup; naive pipe does not.

---

### 4. Body text is `#767676` on `#ffffff`. WCAG 2.1 **AA** normal text requires:

- **A** — 2:1  
- **B** — 3:1 (large text only)  
- **C** — **4.5:1**  
- **D** — 7:1 (AAA normal)

**Correct: C**  
**Explanation:** Track E; 3:1 is the trap for **large** text only.

---

### 5. Prisma schema has `@@index([fosterId])` on `FosterStay` but no unique constraint on `fosterId`. What does the index help?

- **A** — **Queries filtering/sorting by `fosterId` find rows faster**  
- **B** — Prevents two rows with the same `fosterId`  
- **C** — Encrypts `fosterId` at rest  
- **D** — Auto-deletes old stays

**Correct: A**  
**Explanation:** Official Q5; uniqueness is `@unique`, not plain index.

---

### 6. FastAPI route returns tokens as they arrive from OpenAI. Why is **ASGI** a better default than classic **WSGI** for this app?

- **A** — WSGI cannot return JSON.  
- **B** — ASGI compiles Python to WebAssembly.  
- **C** — **ASGI supports async I/O and long-lived streaming responses** while WSGI is oriented to one sync response per request.  
- **D** — ASGI removes network latency to the LLM.

**Correct: C**  
**Explanation:** Official Q10; async + streams.

---

### 7. Browser `EventSource` fails to parse the response. Headers show `Content-Type: application/json`. Fix?

- **A** — Add CORS `*` only.  
- **B** — Switch to WebSocket always.  
- **C** — Set **`Content-Type: text/event-stream`** for SSE bodies.  
- **D** — Send `multipart/form-data`.

**Correct: C**  
**Explanation:** Official Q6.

---

### 8. Agent proposes “Cancel order #8842”. UI shows summary and **Cancel order** / **Go back** buttons. Nothing hits the API until Confirm. This is:

- **A** — Higher temperature sampling.  
- **B** — A **human-in-the-loop confirmation gate**  
- **C** — Automatic tool retry  
- **D** — Hiding tool calls in the transcript

**Correct: B**  
**Explanation:** Official Q7.

---

### 9. RTL test: render pay button, `userEvent.click` pay, expect “Paid” on screen. The click step is:

- **A** — Arrange  
- **B** — **Act**  
- **C** — Assert  
- **D** — Deploy

**Correct: B**  
**Explanation:** Official Q8; Act = user interaction.

---

### 10. Client sends `{ "score": 90, "verdict": "rejected" }` from the model to your FastAPI route. Best first defense?

- **A** — Trust the model because JSON is valid.  
- **B** — Skip validation if temperature is 0.  
- **C** — **Pydantic model + validators at the API trust boundary** before business logic.  
- **D** — Only validate in the React CSS file.

**Correct: C**  
**Explanation:** Trust boundary Q9; shape and business rules.

---

### 11. You enable `response_format: { type: "json_object" }` for a progress bar expecting `{ "percent": number }`. Model returns `{"pct": 50}`. Root cause?

- **A** — **`json_object` only enforces JSON syntax, not your field names/types**  
- **B** — JSON mode blocks numbers  
- **C** — Strict schema was automatically enabled  
- **D** — max_tokens deleted keys

**Correct: A**  
**Explanation:** Official Q11.

---

### 12. PUT vs PATCH: client sends only `{ "phone": "+91..." }` to update one field. Idempotent **full replace** semantics expect:

- **A** — PATCH is never allowed in REST  
- **B** — **PUT** replaces entire resource; **PATCH** applies partial update (course Q&A)  
- **C** — PUT only updates phone fields  
- **D** — Both always wipe unrelated columns automatically

**Correct: B**  
**Explanation:** FastAPI REST Q&A 12 Sep.

---

### 13. Prompt says “Always be kind and give candidates the benefit of the doubt.” Evals show scores clustered at 85+. Likely fix?

- **A** — Delete Pydantic models  
- **B** — Lower max_tokens to 1  
- **C** — Remove JSON schema  
- **D** — **Replace vague praise with scored rubric, `@model_validator`, rerun trap evals**

**Correct: D**  
**Explanation:** Official Q13 sycophancy pattern.

---

### 14. Google login for your app: user signs in with Google, your backend receives tokens for API access. Primary standard name?

- **A** — **OAuth 2.0**  
- **B** — SMTP  
- **C** — ICMP  
- **D** — FTP

**Correct: A**  
**Explanation:** Postgres/OAuth session; JWT often carries claims but OAuth is the protocol.

---

### 15. Long OCR job: client includes `callback_url` in POST. Server returns 202 immediately. When is the client notified?

- **A** — When the browser polls `/status` every 500ms forever  
- **B** — When the server **POSTs the finished result to `callback_url`**  
- **C** — When the user refreshes manually  
- **D** — OAuth refresh token rotates

**Correct: B**  
**Explanation:** Official Q14.

---

### 16. Pydantic in FastAPI is most analogous to:

- **A** — PostgreSQL index  
- **B** — bcrypt  
- **C** — Uvicorn worker count  
- **D** — **Zod in a Next.js route handler**

**Correct: D**  
**Explanation:** FastAPI Q&A; same validation role, different language.

---

### 17. Modal dialog: screen reader users tab through links **behind** the modal. Missing behavior?

- **A** — Higher contrast on `<body>`  
- **B** — More `aria-hidden` on `<html>` only without focus management  
- **C** — Larger font size  
- **D** — **Focus trap**: move focus into dialog, cycle tab inside, restore on close**

**Correct: D**  
**Explanation:** WCAG Q&A; ARIA alone doesn’t trap focus.

---

### 18. `jest-axe` after `render(<Dialog />)` reports violations. This primarily tests:

- **A** — **Automated accessibility rules on rendered DOM**  
- **B** — PostgreSQL query plans  
- **C** — OAuth token expiry  
- **D** — BM25 recall

**Correct: A**  
**Explanation:** WCAG hands-on lab.

---

### 19. Repo deploys on **Vercel** on every push. **GitHub Actions** still runs `npm test` and lint. Why keep the pipeline?

- **A** — Vercel cannot run TypeScript  
- **B** — **Quality gates (tests/lint) before/alongside deploy; Vercel handles hosting**  
- **C** — Replace tests with manual chat review only  
- **D** — OAuth requires GitHub Actions

**Correct: B**  
**Explanation:** Test Coverage Q&A 29 Aug.

---

### 20. Unit test mocks LLM `fetch` with a fixed string. You change the system prompt wording. Test still passes. This shows:

- **A** — Prompt changes never matter  
- **B** — Mock proves production grounding  
- **C** — **Mock does not exercise prompt; assert handler contracts, use separate evals for LLM quality**  
- **D** — Delete all mocks

**Correct: C**  
**Explanation:** CI/CD session Q&A on mock limits.

---

### 21. Streaming assistant disconnects mid-answer after 40 tokens. UX recommendation?

- **A** — **Keep partial text visible; offer retry/resume where possible**  
- **B** — Wipe screen to blank  
- **C** — Auto-run cancel-order tool  
- **D** — Switch to polling only

**Correct: A**  
**Explanation:** Real-time post-read self-check; partial content has value.

---

### 22. Voice agent needs continuous bidirectional audio with low latency. Better transport than SSE?

- **A** — SSE only  
- **B** — Email polling  
- **C** — Static SSG  
- **D** — **WebSockets (or WebRTC), not one-way SSE**

**Correct: D**  
**Explanation:** Real-time Q&A SSE vs WebSocket table.

---

### 23. `generateObject` + Zod schema for confidence badges mainly ensures:

- **A** — Model cannot hallucinate facts  
- **B** — **Structured, validated fields for UI** (not factual grounding alone)  
- **C** — Free HTTP hosting  
- **D** — OAuth login

**Correct: B**  
**Explanation:** Track A/E; structure ≠ truth.

---

### 24. Async FastAPI route `await`s a 3-second DB query. While waiting, the event loop can:

- **A** — Do nothing; all requests freeze  
- **B** — **Serve other requests** (async I/O concurrency)  
- **C** — Only run JavaScript  
- **D** — Block the GPU driver

**Correct: B**  
**Explanation:** FastAPI Q&A “async support” = wait without freezing whole server.

---

### 25. bcrypt stores passwords. Each `hash()` call:

- **A** — **Embeds a unique salt in the hash output**  
- **B** — Uses one global salt for all users by default  
- **C** — Stores plaintext reversibly  
- **D** — Replaces OAuth

**Correct: A**  
**Explanation:** PostgreSQL Q&A 8 Aug on per-password salt.