# The Vault: adding papers

Each paper is one JSON file in `vault/papers/<subject>/<paper-id>.json`. After adding
or changing one, run:

```
python3 tools/vault_build.py
python3 tools/stamp.py
```

It checks every paper and rebuilds `vault/index.json`, the fallback list, and `vault-public.js`, the public papers bundled with the app. Keep private uploads in Supabase. Then open
**The Vault → Check papers** (`#vault/check`) on the site to confirm every topic tag matches
a real subtopic. It suggests the right tag if one is misspelt.

The `orbit-…` papers in `vault/examples/` are worked examples of every feature and are used by the tests (they are not shown on the site). Copy one as a starting point.

## A paper

| Field | Example | Notes |
|---|---|---|
| `schema` | `1` | Always 1 for now. |
| `id` | `"aqa-bio-8461-1h-2023-06"` | Lower-case letters, numbers and hyphens. Must match the file name. |
| `official` | `true` | `false` shows a "Practice" badge. |
| `subject` | `"Biology"` | Exactly as the site names it. |
| `qualification`, `board`, `spec` | `"GCSE"`, `"AQA"`, `"8461"` | |
| `tier` | `"Higher"` | `"Foundation"`, `"Higher"` or `null`. |
| `year`, `series` | `2023`, `"June 2023"` | |
| `paper`, `paperNum`, `title` | `"Paper 1"`, `1`, `"Cells, organisation…"` | |
| `minutes` | `105` | The real exam length (used by exam mode). |
| `calculator` | `true` | `true`, `false` or `null`. |
| `totalMarks` | `100` | Must equal the sum of every part's marks. |
| `boundaries` | `{ "note": "June 2023", "grades": { "9": 82, "8": 72 } }` | Optional. Raw marks needed for each grade. |
| `instructions` | `["Answer all questions."]` | Shown on the cover. |
| `sources` | see below | Optional extracts and items shared by several questions. |
| `questions` | see below | |

## Questions and parts

A question has a number `n` (as printed: `"01"`, `"3"`), an optional `stem` (the shared
lead-in), optional `figures`, an optional `source` (the id of a source), and `parts`. Every
markable bit is a part, so a question with no sub-parts still has one part.

| Part field | Example | Notes |
|---|---|---|
| `id` | `"03-2"`, `"3-b-ii"` | Lower-case letters, numbers and hyphens. Unique in the paper. |
| `label` | `"03.2"`, `"3(b)(ii)"` | How the number is printed. |
| `text` | `"Explain why…"` | See *Text* below. |
| `marks` | `2` | |
| `type` | `"short"` | `mcq`, `short`, `calc`, `extended` or `diagram`. |
| `topics` | `["bio/bcell/cell-division/stem-cells"]` | One or more site subtopic keys. The first one is the main tag. |
| `options`, `pick` | `[{ "key": "A", "text": "…" }]`, `1` | Multiple choice only. `pick` is how many boxes to tick. |
| `units`, `prefix` | `"cm"`, `"x ="` | Optional, shown beside the answer box. |
| `lines` | `6` | Optional starting size of the answer space. |
| `background` | `"grid"` | Optional canvas paper: `lined`, `grid` or `blank`. |
| `figures` | | Optional, as for questions. |
| `alt` | `"aic"` | Optional. Parts that share an `alt` group are alternatives ("answer either 01 or 02"): the student answers one, and it counts once. They must be worth the same marks. |
| `scheme` | see below | |

**Topic keys** are `subject/topic/group/subtopic`, built from the names on each subject page,
for example *Biology › Cell biology › Cell division › Stem cells* is
`bio/bcell/cell-division/stem-cells`. The check page lists any that don't match.

## Mark schemes

Use whichever of these fit the part:

- `correct`: multiple choice, e.g. `["B", "C"]`. Marked instantly, 1 mark per correct box.
- `numeric`: `{ "value": 12.5, "tolerance": 0.05 }`. The value can be a fraction such as
  `"11/6"`. A matching final answer is marked instantly. Any other answer is marked by the
  student with the mark scheme, so method marks can still be given.
- `exact`: accepted final forms, e.g. `["(x-7)(x+2)", "(x+2)(x-7)"]`. Spaces and the type of minus
  sign don't matter. A match is marked instantly.
- `answers`: model answers shown to the student.
- `points`: marking points, `[{ "text": "…", "marks": 1 }]` (`marks` defaults to 1). Add
  `"max": 3` when more points can be credited than there are marks.
- `levels`: for extended answers, e.g.
  `[{ "level": 3, "min": 5, "max": 6, "descriptor": "…" }]`, running on with no gaps.
- `indicative`: indicative content for level-marked answers.
- `guidance`: examiner guidance, such as what not to accept.
- `spag`: a separate spelling, punctuation and grammar mark on a level-marked answer, e.g.
  `{ "marks": 4, "bands": [{ "name": "High performance", "min": 4, "max": 4, "descriptor": "…" }, …] }`.
  The part's `marks` include it (30 + 4 = 34), and the levels run up to the rest (30).

## Text

Question text is plain text with a few marks:

- `**bold**` and `*italic*`
- `x^{2}` for superscript, `CO_{2}` for subscript
- a blank line starts a new paragraph, and a single line break stays a line break

HTML isn't allowed. It's shown as typed.

## Figures

- Image: `{ "type": "image", "src": "vault/img/name.svg", "alt": "What it shows", "caption": "Figure 1", "lineArt": true }`.
  Put images in `vault/img/`. `lineArt` turns black line drawings white on dark themes.
- Table: `{ "type": "table", "caption": "Table 1", "head": ["…", "…"], "rows": [["…", "…"]] }`.
- Text extract: `{ "type": "text", "caption": "Source A", "body": "…" }`.

## Sources

Extracts or items used by several questions go in the paper's `sources`:
`{ "id": "item-a", "title": "Item A", "body": "…", "figures": [] }`. Then give each question that
uses it `"source": "item-a"`.

## Speaking tests (cards only)

A speaking test has nothing to answer or mark: it shows the cards to prepare and practise from. Give the
paper `"format": "speaking"`, `"questions": []`, `"prepMinutes": 15` and:

- `cards`: `{ "id": "rp-10", "part": 1, "label": "Role-play 10", "theme": "…", "figures": [ … ], "teacher": [ … ] }`.
  `part` is 1 (role-play), 2 (reading aloud) or 3 (photo card). `figures` is the candidate's card; `teacher` is the
  teacher's part, shown folded under the card for whoever practises with the student.
- `tests` (optional): `{ "n": 1, "cards": ["rp-10", "ra-13", "pc-l"] }`, one card from each part, as the board's
  sequence chart hands them out. They show as Test 1, Test 2 … buttons.
- `guide` (optional): `{ "title": "…", "figures": [ … ] }`, shown folded at the end.

`totalMarks` is the test's real total (it isn't added up from anything). `vault/examples/spanish/orbit-sp-p2h-a.json`
is a worked example.

## Exam board papers (kept private)

Papers you don't own the rights to shouldn't go in this public repository. Keep them in Supabase
instead, where only admins and the people an admin has accepted as a friend on Social can
read them (a stranger who creates an account sees none):

1. Run [`supabase/setup.sql`](../supabase/setup.sql) once, and make sure you're an admin
   (the top of that file shows how).
2. Write the papers as JSON files somewhere outside the repository, then pack them:
   `python3 tools/vault_build.py --bundle papers.vault.json paper1.json paper2.json …`
3. On the site, open **The Vault → Manage papers** (shown to admins only), choose the
   `.vault.json` file and upload. Uploading a paper with the same id replaces it.

## Copyright

This repository and the website are public. Exam board papers and mark schemes are copyright
of the board, and many contain third-party extracts. Check you're allowed to republish a
paper before adding it here.

## Examiner reports

A paper can carry its examiner report:

- `report` on the paper: `{ "url": "https://…pdf", "series": "June 2023", "summary": "…" }`. The summary and a link
  to the full report show on the paper's cover and its review.
- `report` on a part (or on a question, for comments on the whole question): the examiner's comments, shown under
  that part's mark scheme.

To add reports to papers already uploaded, make a `.reports.json` file and upload it on **Manage papers**:

```json
{ "vaultReports": 1, "reports": [
  { "match": { "spec": "8461", "year": 2023, "month": "June", "paperNum": 1, "tier": "Higher" },
    "url": "https://…pdf", "series": "June 2023", "summary": "…",
    "questions": { "01.1": "…", "02": "…" } } ] }
```

`match` picks the uploaded paper (by spec, year, month of the series, paper number and tier; or `"id"`). Question keys
are matched to the printed labels, so `01.1`, `1.1` and `Q1.1` all work; a key with no matching question is skipped.
