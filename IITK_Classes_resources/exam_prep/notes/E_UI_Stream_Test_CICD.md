# Track E — UI, Accessibility, Streaming, Testing, CI/CD

**Status:** Phase 3 complete.  
**Sources:** WCAG module, Real-Time Streaming module, Test Coverage module; course MD under `extracted/`.

---

## 1. WCAG 2.1 levels & contrast (Sample Q4)

| Level | Summary |
|-------|---------|
| **A** | Baseline (alt text, basic keyboard) |
| **AA** | **Exam focus** — contrast, focus visible, broader keyboard |
| **AAA** | Stricter (e.g. **7:1** contrast), sign language — often aspirational |

| Text | Minimum contrast (AA) |
|------|------------------------|
| **Normal** text | **4.5:1** |
| **Large** text (18pt+ or 14pt bold) | **3:1** |

**Exam trap:** Pick **3:1** for body text.

**Tools:** axe, Lighthouse, **jest-axe** (`toHaveNoViolations`), Accessibility Insights.

---

## 2. Components & ARIA (hands-on lab)

| Rule | Detail |
|------|--------|
| **Native first** | `<button>`, `<nav>`, `<dialog>` before custom divs |
| **shadcn/Radix** | Copies **source** into repo — keyboard + ARIA behavior visible |
| **aria-labelledby** | Names the control |
| **aria-describedby** | Extra help / errors |
| **Focus trap** | **Not** automatic from ARIA alone — implement: focus in dialog, tab cycle, restore on close |
| **Design tokens** | CSS variables / Tailwind theme — one place to fix contrast |

**Lab:** `Hands-on-Session-1st-Aug.md` — Next.js + shadcn Dialog + jest-axe.

---

## 3. Server-Sent Events (Sample Q6)

| Topic | Rule |
|------|------|
| **Content-Type** | **`text/event-stream`** |
| **Direction** | **Server → client** only (one-way) |
| **Wire** | `data: payload\n\n` |
| **vs polling** | One long HTTP connection vs many round trips |
| **vs WebSocket** | Use WS when **both** sides send frequently (voice, games) |

**OrderMitra pattern:** User POSTs message; **tokens stream down SSE** — chat is two-way at UX level, pipe is one-way.

**Production:** `fetch` + `ReadableStream` when you need **POST** body + custom headers (not raw `EventSource`).

---

## 4. Vercel AI SDK (streaming UI)

| API | Use |
|-----|-----|
| `streamText` | Server: token stream |
| `useChat` | Client: status `submitted` / `streaming` / `error` |
| `generateObject` + Zod | Structured UI (confidence badges) |

**Partial stream on disconnect:** Keep partial text visible; offer retry — don’t silently wipe.

---

## 5. HITL confirmation gate (Sample Q7)

| Step | Behavior |
|------|----------|
| Model proposes action | Show preview in UI |
| **Gate** | **No** destructive API call until user clicks **Confirm** |
| Cancel | Abort side effect |

Agentic tools (cancel order, refund) **must** pass through human approval for high-risk ops.

**Stream + HITL:** End stream after proposal; resume after confirm (LLM SDK Q&A).

---

## 6. React Testing Library (Sample Q8)

| Phase | What |
|-------|------|
| **Arrange** | `render(<Component />)`, mocks (`jest.mock`), test data |
| **Act** | `userEvent.click`, `type` — **simulate user** |
| **Assert** | `screen.getByRole`, `expect(...)` on visible outcome |

**Arrange is not a separate library** — Jest runs tests; RTL `render` is Arrange.

**Don’t only** `toHaveBeenCalledTimes(1)` — assert **arguments** and **resulting UI/state**.

**AI-generated tests:** Avoid exact string match on LLM prose — assert **properties** (length, contains field, schema).

---

## 7. CI/CD, coverage, Vercel (Module 6)

| Topic | Rule |
|------|------|
| **GitLab / GitHub Actions** | Run **`npm test`**, lint, typecheck on push |
| **Vercel** | **Deploy** previews/production — pipeline ≠ duplicate deploy |
| **Coverage threshold** | Fail build if coverage below gate (handson `jest.config.with-threshold.js`) |
| **Agents in CI** | Help fix failures; **pipeline still owns** pass/fail — don’t skip tests |

**Mock LLM in unit tests:** Mock doesn’t read your prompt — assert **handler behavior**, not production grounding.

---

## 8. Official sample anchors (Track E)

| Q | Answer | One line |
|---|--------|----------|
| 4 | C | Normal text 4.5:1 |
| 6 | B | `text/event-stream` |
| 7 | A | Confirm before destructive action |
| 8 | B | Act = user simulation |

---

## 9. Self-check

1. SSE header if you send `application/json`?  
2. Who implements focus trap — browser or your dialog code?  
3. GitLab pipeline when repo already deploys on Vercel?

*Answers: breaks EventSource parsing; your code (Radix/shadcn); CI tests quality, Vercel deploys.*