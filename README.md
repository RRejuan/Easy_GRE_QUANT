# GRE QuantLab

A free, ad-free, public self-study app for the **whole GRE** — Quantitative
Reasoning, Verbal Reasoning, and Analytical Writing — built to be more
systematic than a fixed practice-set book: a fine-grained skill taxonomy,
mastery tracked per skill instead of guessed at, practice recommended from
your own weak spots, and full-fidelity adaptive mock tests matching the
current (short) GRE format.

- **Quant**: ~50 skills across Arithmetic, Algebra, Geometry, and Data
  Analysis, each with a practice pool and a lesson. Every question that has a
  genuine shortcut (backsolving, plugging in numbers, elimination, number
  sense) ships two solutions — the standard one and the fast one a strong
  test-taker would actually use.
- **Verbal**: Text Completion, Sentence Equivalence, Reading Comprehension,
  and Critical Reasoning practice, plus a 600-word, 50-lesson vocabulary
  trainer with spaced repetition — each lesson pairs a batch of high-frequency
  words with a short story that uses all of them in context.
- **Analytical Writing**: task explanations, a scoring rubric, and practice
  prompts for both the Issue and Argument essays.
- Mastery-based recommendations, a full section-adaptive mock test, an
  optional Google account for cross-device sync, and an in-app button to
  report a wrong question or ask for a better explanation on anything you're
  practicing.

See [PLAN.md](./PLAN.md) for the original project plan (Quant-only; the app
has since grown to cover Verbal and Writing as well).

## Stack

React + Vite + TypeScript. KaTeX for math rendering. Firebase (Auth +
Firestore) for optional accounts and cross-device progress sync — the app is
fully usable as a guest with progress kept in local storage. Quant/Verbal
question content and vocabulary lessons are authored as schema-validated
JSON, not hardcoded into components.

## Development

```sh
npm install
npm run dev        # start dev server
npm run validate   # validate all question/skill/vocab content against schema
npm run lint        # lint
npm run build       # typecheck + production build
```

## Content structure

- `data/skills.json` — skill taxonomy, tagged by section (`Quant` / `Verbal`)
- `data/questions/<skillId>.json` — one file per skill, questions for that skill
- `data/vocab/lesson-NN.json` — one file per vocabulary lesson (word list + a
  story using every word); `data/vocab/word-frequency-list.md` is the master
  word list the lessons are drawn from
- `data/lessons/<skillId>.json` — the short explainer shown before practice
  starts for a skill
- `data/di-sets.json` — shared Data Interpretation figures/context (optional)
- `schema/*.schema.json` — JSON Schema definitions used by `npm run validate`

Every content batch (questions or vocab) should be reviewed — read the raw
JSON or click through it in a running preview — before merging. Anything that
turns out wrong once live can be flagged with the in-app report button on the
question itself.
