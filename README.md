# IIT Kharagpur — AI-Native Software Engineering Study Material

Personal study notes for the IIT Kharagpur **AI-Native Software Engineering** course.

**Education and practice only. No commercial use.**

## Exam snapshot

Sample format for Proctored Exam 1:

| Item | Value |
|------|--------|
| Questions | 25 multiple choice |
| Marks | 2 each (50 total) |
| Negative marking | None |
| Scheduled date in the prep plan | 19 December 2026 |

Answer every question. Wrong options often sound true in a different context, so study the rule and the trap together.

## Start here

All prepared notes are Markdown. Open the study hub:

**[IITK_Classes_resources/exam_prep/README.md](IITK_Classes_resources/exam_prep/README.md)**

Suggested order:

1. [Exam blueprint](IITK_Classes_resources/exam_prep/00_EXAM_BLUEPRINT.md) — format, question styles, and how to use the 50 minutes
2. [Official practice paper](IITK_Classes_resources/exam_prep/question_banks/practice_paper_1_ANSWER_KEY.md) — 25 MCQs with the answer key
3. [Topic checklist](IITK_Classes_resources/exam_prep/01_TOPIC_CHECKLIST.md) — mark each topic as you finish it
4. [Day-by-day schedule](IITK_Classes_resources/exam_prep/EXAM_SCHEDULE_Dec19_2026.md) — plan through 19 December 2026
5. Track notes, then the practice sets

Last-day review: [cram sheet](IITK_Classes_resources/exam_prep/EXAM_CRAM_SHEET.md) and the [timed mock](IITK_Classes_resources/exam_prep/MOCK_EXAM_50min.md).

## Tracks

| Track | Notes | What it covers |
|-------|--------|----------------|
| A | [LLM foundation](IITK_Classes_resources/exam_prep/notes/A_LLM_Foundation.md) | Tokens, trust, JSON schema, prompts |
| B | [Frontend](IITK_Classes_resources/exam_prep/notes/B_Frontend_TS_React_Next.md) | TypeScript, Node streams, React, Next.js |
| C | [API](IITK_Classes_resources/exam_prep/notes/C_FastAPI_Pydantic.md) | ASGI, REST, FastAPI, Pydantic |
| D | [Data and compliance](IITK_Classes_resources/exam_prep/notes/D_Postgres_OAuth_DPDP.md) | Postgres indexes, OAuth, webhooks, DPDP |
| E | [UI, tests, delivery](IITK_Classes_resources/exam_prep/notes/E_UI_Stream_Test_CICD.md) | WCAG, SSE, human-in-the-loop, tests, CI/CD |
| F | [RAG and observability](IITK_Classes_resources/exam_prep/notes/F_RAG_Search_Observability.md) | Retrieval, search, traces, and cost |

Practice sets (25 questions each, with keys):

- [Set 01](IITK_Classes_resources/exam_prep/question_banks/generated_practice_sets/set_01.md) — RAG and observability
- [Set 02](IITK_Classes_resources/exam_prep/question_banks/generated_practice_sets/set_02.md) — Tracks A–E
- [Set 03](IITK_Classes_resources/exam_prep/question_banks/generated_practice_sets/set_03.md) — harder scenario questions

Original course files (PDF, slides, and notebooks) stay under `IITK_Classes_resources/exam_prep/extracted/` and are referenced from the notes. The map of those files is [MANIFEST.md](IITK_Classes_resources/exam_prep/MANIFEST.md).

## Kept off GitHub

`.gitignore` leaves these on your machine:

- Course `.zip` archives
- Unpacked Next.js `Archive_contents` and `reference-app_contents` trees (dependency dumps and binaries over GitHub's 100 MB file limit)
- The TypeScript compiler files unpacked inside the JavaScript practice solutions
- Editor folders (`.cursor`, `.claude`)

## License

This repository is licensed under the [GNU GPL v3](LICENSE). Course slides, PDFs, labs, and other instructor materials are included for personal study only.
