# Orbit

Orbit study planner as a free website with accounts.

- **GitHub Pages** hosts the site.
- **Supabase** handles sign-in and stores each person's data: study sessions, exams,
  grades, past papers and revision progress. It all follows them to any device.

## Method

Open **Method → Timetable** to choose your weekly hours and priorities. Select
**Start session** to work through the next topic straight away. Open **Session**
to choose a different subject, topic or duration. Each topic has five timed steps
using Orbit's flashcards, notes, practice questions and mark schemes. You can type
answers or use paper. Planned past papers use the Vault.

Method uses the current Orbit account. Timetable edits and ticks use the existing
`revplan` document. Completed work goes to the study log and confidence updates
the same syllabus ratings used for planning. An unfinished session is paused when
you leave it and its draft stays in the current browser tab through a reload.
No extra service, account or database migration is needed.

The old links `#plan` and `#sessions` still open the corresponding Method tabs.
Edit the guidance in `method.js`, the session runner in `sessions.js`, and
scheduling in `plan.js`. Run `python3 tools/stamp.py` after changing assets.
Use `npm run test:method` for the focused guidance and browser checks.

## One-time setup

### 1. Create the Supabase project
1. Sign up at supabase.com and click **New project**. Pick any name, set a database
   password (you won't need it again), choose a region near you (e.g. London), and
   create it.
2. When it's ready, open **SQL Editor** → **New query**. Paste in everything from
   [`supabase/setup.sql`](supabase/setup.sql) and click **Run**. You should see "Success".
   That one file sets up everything: saving and the Vault.

### 2. Connect the site to it
1. In Supabase, find your **Project URL** and **publishable key** (older projects call it
   the **anon** key). They're under **Project Settings → API Keys** and **Data API**, or
   behind the **Connect** button at the top.
2. On GitHub, open [`config.js`](config.js), click the pencil to edit, paste both values
   between the quotes, and **Commit changes**.

Both values are meant to be public. The rules in `supabase/setup.sql` make sure each
person can only see and change their own data. **Never** paste the `service_role` or
"secret" key anywhere.

### 3. Turn on GitHub Pages
**Settings → Pages → Build and deployment**: Source **Deploy from a branch**, branch
**main**, folder **/ (root)** → **Save**. After a minute the site is live at
`https://<your-username>.github.io/orbit/`.

### 4. Tell Supabase the site's address
In Supabase, go to **Authentication → URL Configuration**:
- **Site URL**: `https://<your-username>.github.io/orbit/login.html`
- **Redirect URLs**: add `https://<your-username>.github.io/orbit/**`

This makes the links in confirmation and password-reset emails take people back to your site.

## Good to know
- **Email confirmation:** by default, new accounts must click a link in an email before
  they can sign in. Supabase's built-in email sender only sends a few emails per hour.
  For a small group that's fine. To skip confirmation, turn off **Confirm email** under
  **Authentication → Sign In / Providers → Email**.
- **Free plan pausing:** Supabase pauses free projects that go unused for about a week.
  If the site stops signing in, open the Supabase dashboard and click **Restore**.
- **Forgot password** is on the sign-in page.
- **In the app**, Settings (gear icon) → **Account** lets you change your name or
  password, download or restore a backup, sign out, or delete your account.

## Accounts
- **Settings → Account** shows when you joined, how you sign in and whether everything has synced. You can
  change your name, email (confirmed by links sent to both addresses) or password, sign out of every device
  at once, download or restore a backup, or delete your account.
- **Display name** — Settings → You → Edit name.
- **Profile pictures** are two initials, warm stone on black, taken from the display name ("Charlie Orchard" is CO,
  a single name uses its first two letters).
- **The sign-in page** follows your device’s light or dark mode, can show or hide your password, rates new
  passwords as you type, and can resend the confirmation email.

### Turning on "Continue with Google" (optional)
1. In [Google Cloud Console](https://console.cloud.google.com/), create a project, then go to
   **APIs & Services → OAuth consent screen**, choose **External**, and fill in the app name and your email.
2. Go to **Credentials → Create credentials → OAuth client ID**, choose **Web application**, and under
   **Authorised redirect URIs** add `https://<your-project>.supabase.co/auth/v1/callback`
   (your Supabase Project URL followed by `/auth/v1/callback`). Create it and copy the client ID and secret.
3. In Supabase, open **Authentication → Sign In / Providers → Google**, turn it on, and paste in the client ID
   and secret. Save.
4. In [`config.js`](config.js), change `googleSignIn: false` to `googleSignIn: true` and commit.

The sign-in page then shows **Continue with Google**. Someone who already has an account with the same email
signs in to that same account. People who sign up with Google can add a password later in Settings → Account.

## Updating the database
When the site is updated, paste [`supabase/setup.sql`](supabase/setup.sql) into **SQL Editor → New query**
again and click **Run**. It only adds what's missing, so it's always safe to run, and it never
deletes anyone's work. Until you do, the site still works, it just saves the older way (see below).

## Saving, offline and on two devices
- **Offline:** changes are kept on the device and sent as soon as the connection is back, even if the
  tab was closed in between. A small pill in the corner says **Offline · 3 changes waiting** while
  that's happening, then **All changes saved**. Signing out while changes are still waiting asks first.
- If a save stalls for eight seconds, Orbit keeps the pending changes on this device and retries automatically. Keep the tab open if you see a storage warning.
- **Two devices at once:** every saved item has a version number. If a phone and an iPad change the
  same thing, the second save sees the first and the two are merged: changes to different parts are
  both kept, and only if both changed the very same thing does the later one win. A message says
  when a merge happened.
- Pages you've opened before also load offline, showing what was last saved.

## Papers: the Vault and logged papers
**Papers** (one icon in the dock) has two tabs: **The Vault**, for papers you answer on the site, and **Logged
papers**, for papers you sat on paper at home and want to record (mark, grade, time and where marks went).

The **Vault** tab is a library of past papers that students answer on the site, by typing or by writing
with Apple Pencil, and mark question by question.
- **Adding papers:** each paper is one JSON file. See [`vault/README.md`](vault/README.md) for the format,
  then run `python3 tools/vault_build.py`, and open **The Vault → Check papers** to confirm the topic tags.
- **Exam board papers** are kept privately in Supabase (only signed-in people can read them), not in this
  public repository. Admins upload them on **The Vault → Manage papers**; see
  [`vault/README.md`](vault/README.md#exam-board-papers-kept-private).
- **Marking:** multiple choice, final numbers and exact answers are marked instantly in the browser.
  Everything else the student marks themselves, with the mark scheme shown beside their answer.
  Nothing is sent to any outside service, and there is no API key to set up or pay for.
- **Ratings follow your results:** handing a paper in sets each subtopic's red, amber or green from your marks
  (80%+ Confident, 50%+ Getting there, below that Struggled). Turn it off in **Settings → General → Ratings from the Vault**.
- **Questions to redo:** every question you lost marks on, from every paper, gathered into a set (30 at a time, most
  marks lost first), for all subjects or one. Get full marks on one, here or in topic practice, and it drops off the list.
- **Grades over time:** a small chart per subject of the grade each paper earned, with a predicted grade (the average
  of your last three).
- **Examiner reports:** a paper can carry the examiner's summary, a link to the full report, and comments under each
  question's mark scheme. Upload a `.reports.json` file on **Manage papers** to add them to papers already uploaded
  (format in [`vault/README.md`](vault/README.md#examiner-reports)).

## Install as an app
Orbit can be installed on phones and computers. On desktop Chrome or Edge, click the **download icon** in the top bar (or **Install app** in the footer). On iPhone or iPad, tap **Share → Add to Home Screen**. It opens in its own window, and the main pages still load when you're offline.

## Revision
Tools that work across all your subjects.

### Revision timetable
The **Revision timetable** has its own icon in the dock. A timetable from today to your last exam, rebuilt from today every time you open it, so missed sessions roll forward.
- **Change my timetable** walks through three steps: when you can revise (presets, then each day’s hours and start time),
  session length (25, 45 or 60 minutes), and any subjects that need more or less time. Tap **Take day off** on any day, or
  **Can’t do today? Move it on**.
- Time goes to subjects by how weak they are (your red, amber and green ratings), how close their next exam is, and the priority
  you set. Each subject drops out after its last exam, and the day before an exam goes to that subject.
- Within a subject, struggled topics come first, then unrated, amber and green. Each topic comes back after a gap (4 days if red,
  6 unrated, 7 amber, 14 green), counted from the day you last ticked it.
- Each session says how to revise it: red is notes then flashcards, unrated is learn then blurt, amber is Teach it back, green is
  a quick check. Saturdays with enough time get a timed past paper from the Vault, rotating subjects.
- **Start** runs the focus timer for that session; when the timer logs it, the session ticks itself.
- **Phone calendar** downloads a `.ics` file (exams only, the next 7 days, or the whole plan) with reminders built in.

### Practicals lab
All 28 AQA GCSE required practicals for Biology (8461), Chemistry (8462) and Physics (8463), on a 3D lab bench
(each science's **Practicals lab** tab). Each one opens full screen and has three tabs:
- **Plan**: the aim, the independent, dependent and control variables, the equipment, the method and a risk assessment.
- **Experiment**: do it on the bench. Change the variable and take repeat readings; the results table fills in, means
  are worked out, an anomalous repeat is sometimes thrown in for you to spot (and left out of the mean), and the
  graph draws itself. Some practicals are tests to watch and record (food tests, electrolysis, identifying ions, water),
  some are putting the method in order (making salts, chromatography), and two are really you: catch the falling
  ruler (reaction time) and run a titration drop by drop. Each ends with a conclusion and a calculation to check.
- **Exam questions**: AQA-style questions with mark schemes, and where marks are usually lost.

Drag to look around, scroll or pinch to zoom, right-drag to slide, ⟲ to reset the view and ⏩ to speed animations up.
Finished practicals are ticked and saved to your account. The lab is `labs/practicals.html`: `labs/engine.js` runs it,
`labs/kit.js` builds the apparatus, `labs/rp-biology.js`, `rp-chemistry.js` and `rp-physics.js` hold the practicals,
and `labs/three.min.js` is [Three.js](https://threejs.org) r187 (MIT licence). `labs.js` is the page in the site.
Without WebGL the 3D bench is hidden but everything else still works.

### In every subject
- **Practice questions** (the second tab): a bank of exam-style questions for every subtopic, worth 1 mark up to the
  biggest questions in that subject (6 in the sciences, 9 in Psychology, 12 in RS, 30 + 4 in English Literature). The
  questions come from the notes, so they always match what's taught: the exam-style questions and their ✓ mark schemes,
  worked problems, the hand-written cards, the key facts (Spanish: translation both ways), "describe and explain"
  questions from the explanation sections, "spot the error" from the common mistakes, and Psychology's named-study
  9-markers with their plans and model answers. Maths and Further Maths add freshly generated questions at five levels.
  Practise one subtopic, **Quiz this topic**, or a **Mixed quiz** of the whole subject; filter by marks (1–2, 3–4, 5–6,
  7+) and choose the quiz length. Write an answer, check the mark scheme, then give yourself the marks. The end screen
  shows marks per subtopic, can set your ratings (80%+ Confident, 50%+ Getting there), and any question you dropped
  marks on goes into **Redo dropped marks**. **Quiz history** lists every finished quiz (score, date, every answer and
  mark): change a mark you gave yourself, switch a quiz to **Not counted** (it stays in the history but leaves best scores,
  topic scores and Redo dropped marks), or delete it (with undo) or a subject's whole history. Up to 120 quizzes are kept;
  everything syncs to your account (`practice.js`, `practice.css`).
- **Flashcards** are short multiple-choice questions, one at a time, written by hand for every subtopic of every
  subject except Maths and Further Maths (which have their own practice ladder). Each one tests a single key term,
  fact, date, name, quotation, method or exam rule from that subtopic, so working through a subtopic's cards covers
  all of it. There's no card to flip. Pick an answer (or **I don't know**) and a bar slides up saying whether you
  were right, with the answer, a one-line reason and **Continue**. The Flashcards tab keeps the same order as before:
  **Start review** for what's due, or tick topics, sections or single subtopics and **Review** or **Quiz** just those.
  - **Review** asks what's due, then up to 15 new ones. A question you miss comes back a few questions later until
    you get it. Right answers come back after 1, 3, 7, 14, then 30 days.
  - **Quiz** is a scored set of 10, 20, 40 or all, with your misses listed at the end and **Retry my misses**.
  - **Answers: Think first** (in the session options) hides the four answers until you've said yours in your head,
    then shows them. Recalling first and checking second is what makes it stick.
  - How the questions are written, and why, is in "How the flashcards are written" below.
- **Teach it back** (on each topic): explain it in your own words (typed or spoken), then tick off the points from the notes you
  covered and rate the topic.
- **Revision sheet** (on each topic): that part, or the whole topic, laid out to print or save as a PDF.
- **Mind maps** tab: build maps from scratch or start from one of your topics. Drag to move, double-tap to rename, Tab to add.
- **Label diagrams** (Biology, Chemistry, Physics and Geography tabs): every notes diagram with three or more labels, with
  the labels hidden behind numbers. Type what each one is and press Check: small spelling slips and plurals still count, and
  **I was right** counts an answer the marking missed. Your best score per diagram is saved to your account. Diagrams in the
  notes have a **Label it** button that does the same there and then (`labels.js`).
- Physics has an **Equation sheet** tab, with a cover-up mode for testing yourself.
- Psychology has a **Named Studies** tab: every named study in the AQA specification (aim, procedure, results and conclusion,
  key facts and a full evaluation) and every named theory, each with its own flashcards and a 9-mark question with a plan
  and a model answer. Cards you know and your 9-mark drafts are saved to your account. The content is in
  `psy-studies-data.js` (Paper 1) and `psy-studies-data2.js` (Paper 2).

## The Guide
- **The Guide** (in the dock) has four tabs. **Start**: three rules, one session loop and quick fixes for when you're
  stuck. **Subjects**: a page for each subject with its exam dates (from the Exams timetable), what earns marks, a
  weekly loop with buttons into the right tab, prompts for that subject's Personalised Tutor (with Copy buttons) and
  common traps. **Tutors**: how to use the Personalised Tutors (Claude chatbots, one per subject)
  well and prompts that work in any of them. **Exam day**: before, during, command words and looking after yourself.

## Games
- **Games** (in the dock) is a library of square tiles with cover art. Add a game by adding an entry to `GAMES`
  in `fun.js` (id, name, cover SVG, page). A game plays on the site at `#games/<id>`, filling the space between
  the top bar and the dock (it never takes over the browser's full screen); the breadcrumb reads Games / name.
- **Krillion** is rare-answer trivia: name the answer nobody else would. It plays on the site
  (`games/krillion.html` in a frame that takes on the site's look) and remembers your deepest dive. There are 391
  prompts, most with well over 100 accepted answers. After a dive, **See all answers** under each prompt lists every
  accepted answer, rarest first, with yours highlighted (**Open all** opens every list at once). **Report a
  problem** under a prompt flags a wrong answer or one that should count; reports are saved to your account
  and listed on the Games page, with **Copy all** to send them on.
- **Adding Krillion prompts:** write them in a text file like the ones in `tools/krillion/` (category, prompt, then
  answers by rarity from 1 to 6, with exactly one rarity-6 "One in a Krillion"), then run
  `python3 tools/krillion_add.py file.txt` to check them and `python3 tools/krillion_add.py --write file.txt` to add
  them, followed by `python3 tools/stamp.py`.
- **Focus sounds**: rain, waves or brown noise in the focus timer, made on your device, playing only while you focus.

## Read aloud and Spanish pronunciation
Every set of notes has a **Read aloud** button, and Spanish words, phrases and flashcards have a speaker button that says them
in a Spanish voice. Both use the voices built into your device, so nothing is sent anywhere.

## Planning and recap
- **What should I do now? → Plan my day**: choose 1 to 4 hours and get a set of focused sessions across subjects, chosen by exam dates and weak topics, with breaks. **Start** runs the focus timer (which logs the session), and **Add to calendar** saves the plan.
- **Weekly recap**: shown on Home from Monday to Wednesday (or from **Weekly recap** next to Insights). It covers time studied versus the week before, days studied, subjects studied, where your time went and what's coming up.

## Look and navigation
- **Home is a 3D solar system.** Each subject is a glowing white planet going round a central sun, in the usual
  subject order (English Literature closest, Spanish furthest out). It's drawn in perspective: the view turns slowly
  round the system, nearer planets look bigger, and distant stars shift as it turns. Drag to turn and tilt it.
  A planet's form follows that subject's confidence score (from your red, amber and green ratings): **Star** at 0%,
  then **Dwarf planet** (1–24%), **Rocky planet** (25–49%), **Ice giant** (50–74%), **Gas giant** (75–89%, with bands)
  and **Ringed giant** (90%+). Planets grow smoothly and glow brighter as you improve. Hover over a planet (or tap it
  on a phone) to see its name and stage; click it (or tap again) to open the subject. Everything slows to a stop while
  you're pointing at a planet, and nothing moves by itself if motion is turned down. (`home-orbit.js`)
- **One look: Obsidian.** Deep black with light grey text, a faint dot grid behind the page, and soft glows on highlights. It's the only theme, on every device; there's no colour setting.
- **The dock:** pages live in a dock at the bottom of the screen, like an iPhone's. It stays on screen, and pages
  leave exactly enough room under them so it never covers anything. In Settings → Dock you can tuck it away instead
  (then click the thin line at the bottom, or the round button, to bring it up). **Dock names** chooses whether each
  icon's name sits underneath it (the default on touch screens) or only pops up when you hover (the default with a mouse;
  on a touch screen, while you press). Subjects is a
  folder. Drag the dock's icons, or the pages inside a folder, to put them in your own order (on a phone
  or iPad, hold then drag; with a keyboard, Alt and the arrow keys).
  Esc, clicking away or picking a page puts it away. ⌘\ or Ctrl+\ opens it too.
- **Top-bar widget:** your streak, today's study time and days to your next exam. Click it for your week against
  your goal and a button to log a session.
- **Empty pages** say what will appear there and give one button to get started.
- **Subject pages:** the tabs (Topics, Practice questions, Flashcards, Mistakes and so on) sit in the bar at the very top of
  the screen. When the window is too narrow for them all, the row scrolls sideways (mouse wheel, trackpad, swipe or drag),
  with a fade at the edge that has more; the tab you're on is always scrolled into view. The Vault's and the Guide's tab
  rows work the same way. There are no drop-down menus. (`dock.js`)
- **Search** (⌘K, Ctrl+K or /) opens in the middle of the screen.
- **"Orbit"** at the top left always takes you back to Home (on Home, back to the top).

## Settings
Settings (the gear icon) is split into Dock, Reading, Motion, General and Account:
- **Dock:** open it with a line or a button.
- **Reading:** font (Default, Easy reading or Hyperlegible), text size, bold text, line spacing, high contrast and colour-blind-safe rating colours.
- **Motion:** reduced motion and celebrations.
- **General:** start page (including "where I left off"), keyboard shortcuts on or off, Vault ratings and a reset button.
Settings are remembered on each device. The extra ones live in `prefs.js` and `prefs.css`.

## Phone mode
On a phone, Orbit switches to a layout made for it (`phone.js`, `phone.css`); iPads and computers keep the full layout.
- The dock wraps into rows, with each page's name under its icon. The header tucks away as you scroll down and shows the page name.
- A subject's tabs stick to the top of the screen as you scroll.
- Sheets (settings, focus timer) can be swiped down to close, and typing never zooms the page.

## Speed
- The app's code and styles live in their own files (`app.js`, `app.css` and so on) rather than inside `index.html`. Each is linked with a fingerprint, e.g. `app.js?v=1a2b3c4d5e`, so a device keeps it until it actually changes. After an update, people only download the files that changed.
- Subject pages are drawn when you open them, not all at start-up.
- The scripts load with `defer`, so the page appears without waiting for them, and installing the app
  only saves the files every page needs; the rest is saved the first
  time it's used.
- **After editing any `.js` or `.css` file, run** `python3 tools/stamp.py` and commit what it changes. If you forget, people may keep the old version of that file. To be stopped before committing if you forget, run `git config core.hooksPath tools/hooks` once.

## Checks and tests
Every push runs [`.github/workflows/checks.yml`](.github/workflows/checks.yml) on GitHub (the **Actions** tab):
it checks the fingerprints and the Vault catalogue are up to date, that every script parses, and runs
the smoke tests. To run the tests yourself (needs Node.js):
```
npm install
npx playwright install chromium
npm test
```
The tests ([`tests/smoke.mjs`](tests/smoke.mjs)) open the site in a real browser, signed in to a fake
Supabase that lives in memory, and check that every tab opens without an error on a computer and a phone,
that saving works online, offline and across two devices, and that the Vault's self-marking works. They
also check the dock (opening, folders and rearranging by dragging), the top-bar widget, the Papers tabs, the
subject tabs' More menu, that flashcard questions are fair (four different options, the right one marked, a real question with no gaps and a reason), and
that every Krillion answer is recognised, with one gem per prompt and a working Report button.

## Deeper notes (notes/)
Each subject's notes in `app.js` are extended by `notes/<subject>.js`, loaded just before `app.js`. A file pushes
`{ topic, groups?, notes }` onto `window.ORBIT_NOTES`; `app.js` appends the new points and sections to the existing
notes (nothing is replaced, so ratings and flashcard progress are kept), adds any new subtopics listed in `groups`,
and the flashcards for each subtopic come from `notes/quiz-<subject>.js` (below). Maths and Further Maths use `maths: true` to add to their
method notes. `notes-progress/` holds the spec checklist, progress log and sources. Check a change with
`node tests/notes-check.mjs` (every note must belong to a real subtopic) and see a page with
`node tests/notes-shot.mjs <view> <topicId> "<subtopic>" out.png`.

Two more kinds of file sit beside them:
- `notes/quiz-<subject>.js`: the flashcards, hand-written multiple-choice questions for every subtopic (see "How the
  flashcards are written"). Check them with `node tests/quiz-check.mjs`.
- `notes/g9-<subject>.js`: a Grade 9 insight for every subtopic that lacked one (an existing insight is never replaced).
- `notes/exam-biology.js` and `notes/exam-chemistry.js`: an exam-style question (with ✓ mark-scheme lines) and common
  mistakes for each Biology and Chemistry subtopic that lacked them (appended, nothing replaced).

`node tests/notes-gaps.mjs` lists any subtopic with no notes, no Grade 9 insight or no extra sections.

Biology, Chemistry and Physics are the exceptions: `notes/biology.js`, `notes/chemistry.js` and `notes/physics.js` are the whole of their notes
(their `NOTES` objects in `app.js` are empty). Each subtopic has `s`, `p` (labelled key facts), `more` (explanation sections,
worked examples, exam-style questions with mark-scheme answers, common mistakes), `g9`, and `figs`: diagrams from
`notes/figs-biology.js`, `notes/figs-chemistry.js` and `notes/figs-physics.js` (one shared `window.NOTE_FIGS`, inline SVG and tables), each placed as `[where, key, caption]` where
`where` is `'top'`, `''` (after the key facts) or the heading of a `more` section.

Maths and Further Maths work the same way: `notes/maths.js` and `notes/further-maths.js` are the whole of their method
notes (both `MXN` objects in `app.js` are empty). Each subtopic has `s`, `steps`, `facts`, `more` (worked examples, an
exam-style question with ✓ mark-scheme lines, common mistakes), `tip` (the Grade 9 insight) and `figs` from
`notes/figs-maths.js`, placed with `''` (below the facts) or a `more` heading. The live model answers and the practice
ladder are still generated in `app.js`. Maths flashcards don't come from these notes, so card progress is unaffected.

English Literature works the same way too: `notes/english-literature.js` is the whole of the notes for Macbeth,
A Christmas Carol, An Inspector Calls, Power and Conflict and unseen poetry (`NOTES.macbeth`, `.acc`, `.aic`, `.pc` and
`.unseen` in `app.js` are empty). Each subtopic has `s`, `p`, `more` (scene-by-scene or stanza-by-stanza detail, methods,
model sentences, an exam-style question with ✓ AO1/AO2/AO3 lines, common mistakes), `g9` and `figs` from
`notes/figs-english-literature.js`. The quotation bank (`QUOTES`) stays in `app.js` and still shows under each subtopic.
An Inspector Calls and post-1900 poems are paraphrased, not quoted, because they are still in copyright.

Geography works the same way: `notes/geography.js` is the whole of the notes for all eleven topics (`NOTES.ghaz` to
`NOTES.gskill` in `app.js` are empty). Each subtopic has `s`, `p`, `more` (case-study facts, evaluation, an exam-style
question with ✓ mark-scheme lines, common mistakes), `g9` and `figs` from `notes/figs-geography.js`. Case-study
subtopics that are not in `GEO_DEF` (Dorset, Lyme Regis, the Tees, Banbury, the Lake District, Nigeria, Jamaica and
three UK-economy subtopics) are added by the third argument of `add()`. `notes/g9-geography.js` only fills a missing
Grade 9 insight, so it changes nothing while every subtopic has one.

Psychology works the same way: `notes/psychology.js` is the whole of the notes for all nine topics (`NOTES.pmem` to
`NOTES.psx` in `app.js` are empty). Each subtopic has `s`, `p`, `more` (evaluation, an exam-style question with ✓
mark-scheme lines, common mistakes), `g9` and `figs` from `notes/figs-psychology.js`. The Named Studies tab
(`psy-studies-data*.js`) is separate and unchanged.

Religious Studies works the same way: `notes/religious-studies.js` is the whole of the notes for Christianity,
Buddhism, Themes A, B, D and E and exam technique (`NOTES.cbel` to `NOTES.rsx` in `app.js` are empty, but the
`chq`/`buq` Key teachings calls after them stay in `app.js`). Exam-style questions follow AQA's 2026 format
(1, 1, 4, 6, 12 marks); figures are in `notes/figs-religious-studies.js`.

Spanish works the same way: `notes/spanish.js` is the whole of the notes, vocabulary included (`NOTES.spcore` to
`NOTES.spw` in `app.js` are empty, and spanish.js no longer merges extra vocabulary at run time). Vocabulary is written
`<b>Spanish:</b> English`; examples in the grammar topics are written the same way.
Model answers pair the Spanish with an "In English: …" line. Exam-style questions follow the AQA 8692 Higher papers
(translations, role-play prompts, 90- and 150-word plans); figures are in `notes/figs-spanish.js`. The Spanish toolkit
tabs still read `spanish-data.js` and `spanish-verbs.js`.

### How the flashcards are written
Each subject's flashcards are in `notes/quiz-<subject>.js` (Biology, Chemistry, Physics, Geography, Psychology,
Religious Studies, English Literature and Spanish: about 4,100 questions). A file calls
`Q(topicId, { 'Subtopic name': [[question, right answer, wrong, wrong, wrong, reason], …] })` for each topic; the
subtopic names must match the notes exactly, and every subtopic has at least four questions. Higher-tier only content
starts "(HT) ". A quotation goes after the question in curly quotes (`Who says? “…”`) and shows in its own panel.
Spanish questions that ask for Spanish ("How do you say … in Spanish?") get a speaker button on each answer.

They follow what research shows makes multiple-choice practice work:
- **Retrieval practice.** Answering a question from memory strengthens it far more than re-reading (Roediger and
  Karpicke, 2006). Cards are spaced over days and mixed across subtopics, which also helps long-term recall.
- **One fact per question.** Short questions that test one thing are easier to learn and to review (the "minimum
  information principle"). Each subtopic's set covers its key terms, facts, names, dates, quotations and exam rules.
- **Wrong answers that make sense.** Every wrong answer is a believable mistake of the same kind as the right one: a
  different organelle, a neighbouring date, the other side of the debate, a Spanish word from the same topic. When
  the wrong answers are plausible, students have to recall why the right one is right and why the others aren't,
  which helps them remember both (Little and Bjork, 2012). Item-writing rules (Haladyna, Downing and Rodriguez, 2002)
  are followed: options are the same length and style, there's no "all of the above" or "none of the above", no
  trick wording and no clue in the question.
- **A reason after every answer.** Feedback that explains the answer fixes mistakes and stops a wrong guess from being
  learned (Butler and Roediger, 2008; Butler, Godbole and Marsh, 2013).
- **Think first.** Saying the answer in your head before seeing the options turns recognition into recall.

`node tests/quiz-check.mjs` checks every file: the format, four different options, a real question,
no gaps, no repeated question and no right answer that gives itself away by length. The smoke tests check that
every subtopic has at least four questions and every question belongs to a real subtopic.

The Past papers tab reads official AQA links from `aqa-papers.js` without waiting for Supabase.
The links come from the assessment resources for each specification and open AQA-hosted PDFs and audio.
Spanish 8692 uses specimen materials. Interactive uploads stay private in Supabase (The Vault → Manage papers).
The Orbit practice papers in `vault/examples/<subject>/` are test fixtures only; they are not shown in the Vault.
The smoke tests use the same catalogue as the site. Official PDFs are in a separate expandable section.

## Files
| File | What it is |
|---|---|
| `welcome.html` | The homepage visitors see before signing in |
| `index.html` | The Orbit app's page layout |
| `app.js`, `app.css` | The Orbit app's code and styles (all subjects, study log, calendar and so on) |
| `login.html` | Sign in, create account, reset password |
| `account.js` | Connects the app's saving to Supabase (offline queue, merging between devices), and adds the Account panel |
| `account.css` | Styles for the Account panel |
| `config.js` | Your Supabase URL and key (**edit this**) |
| `supabase/setup.sql` | The whole database setup. Run it once, and again after updates |
| `home-orbit.js` | Home's 3D solar system: one planet per subject, growing with confidence |
| `util.js` | Small helpers every script shares (such as making text safe to show) |
| `supabase.js` | Supabase's browser library (v2.117.2), kept in the repo so the site has no outside dependencies |
| `manifest.webmanifest`, `sw.js`, `icon-*.png` | Installable app: manifest, offline support and icons |
| `ui.js`, `ui.css` | The interface layer: header and subject page extras |
| `dock.js`, `minimal.css` | The dock, search panel and the minimal look (loaded last) |
| `glow.js`, `glow.css` | The Glow style (the default look) |
| `prefs.js`, `prefs.css` | Extra settings |
| `plan.js`, `plan.css` | The Revision timetable and its calendar file |
| `practice.js`, `practice.css` | The Practice questions tab on every subject |
| `revision.js`, `revision.css`, `revision-data.js` | Teach it back, Mind maps, Revision sheets, the Physics equation sheet, and the equations |
| `psy-studies.js`, `psy-studies.css`, `psy-studies-data*.js` | Psychology’s Named Studies tab and its content |
| `fun.js`, `fun.css` | Games (the library and Krillion) and focus sounds |
| `labels.js` | Label the diagram (styles in `notes.css`) |
| `phone.js`, `phone.css` | Phone mode (see above) |
| `vault.js`, `vault.css` | The Vault: browsing, answering, marking |
| `vault-ink.js` | The Vault's Apple Pencil writing canvas |
| `notes/*.js` | Deeper notes for every subject (see Deeper notes above) |
| `notes-progress/` | Spec checklist, progress log and sources for the notes |
| `vault/` | The Vault's public papers (`vault/papers/…`, empty), worked examples (`vault/examples/…`), figures, catalogue and [format guide](vault/README.md) |
| `tools/vault_build.py` | Checks every Vault paper and rebuilds `vault/index.json` |
| `tools/stamp.py` | Fingerprints the files so browsers can cache them (see Speed above); `--check` only checks |
| `tools/hooks/pre-commit` | Optional git hook that runs the stamp check |
| `tests/smoke.mjs`, `package.json` | The smoke tests (see Checks and tests) |
| `.github/workflows/checks.yml` | The checks GitHub runs on every push |

## Tutor and Sessions

Open **Tutor** in the sidebar or search for **Tutor** with Ctrl+K or ⌘K. Search across subjects or browse topics in the selected subject. The Tutor button on a notes page opens a focused question box for that subtopic.

- **Tutor** searches the selected notes. Browsers with an available built-in LanguageModel can generate explanations on the device. Orbit sends no tutor prompts to an external service. Check generated explanations against the notes. Adaptive practice starts from recent marks and lets you adjust the challenge after checking your work.
- **Saved chats** keep the last 20 exchanges per topic on this device, grouped by subject and account. Clear chat removes the selected conversation. Examiner feedback highlights shared terms for self-checking against the scheme. It cannot assign a reliable grade.
- **Sessions** builds a timed walkthrough from an upcoming plan item, a subject mix or a single topic. Set 5–180 minutes. Red topics start with notes, unrated topics with recall and green topics prioritise questions. The final review lets you change your rating. The timer pauses at the end of each step and waits for you to move on. Finish logs elapsed study time rounded to the nearest minute. Use Full screen to hide navigation and Esc to return. Start session on a subtopic opens the builder with that topic selected.
- **Home** has five pages. Swipe sideways, use the arrow keys or choose a dot to switch between Orbit, Today, Overview, Progress and Subjects.
- **Settings → Appearance** controls the wallpaper, distraction-free study and rating colours. Select **Show navigation** to leave distraction-free study.

### Vault simulation

Open an answerable paper, select **Exam mode**, then **Start simulation**. The simulator requests full screen, hides feedback and hands in at zero. If you close the paper, the clock continues and submission runs when you reopen it. A closed browser cannot submit in the background. Papers designed for entering self-assessed marks only use the ordinary timer.

Bookmark catalogue questions from the answer page. Use the subject library filters to find them again. Estimated difficulty groups questions by mark value. Check previous attempt scores above the review. Choose the yellow Highlighter in the handwriting toolbar to mark a figure or drawing.
