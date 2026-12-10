# TableQuest — Grade 8 · Tables of Values and Linear Graphs (PRD)

**Grade:** 8 (Singapore Sec 2) &nbsp;|&nbsp; **Topic:** Tables of Values and Linear Graphs &nbsp;|&nbsp; **Module name:** TableQuest
**Clone source for this build:** `angle-on-line-g7-main` (the shipped AngleQuest repo, supplied by the user as the UI/UX, architecture, layout and viewport reference). See the paired TRD §1 for the file-by-file analysis, including where the shipped repo differs from its own PRD/TRD.
**Special instructions given:** none beyond "use the zip as the reference for UI, UX, architecture, layouts and viewports." One scoping decision was confirmed with the requester: "tables" means *tables of values for linear relationships and the graphs they produce* (not data/frequency tables and not multiplication tables).

---

## 1. Overview

TableQuest teaches students to move fluently between a **rule**, a **table of values** and a **graph** for linear relationships, and to read meaning from all three. Two interns, **Priya** and **Jun Hao**, work at *Linear Labs*, a tiny pricing studio that builds fare charts, phone plans and tank-drain schedules for everyday services. Every "client brief" arrives with a half-empty table. They fill it in, plot it, find the line, and explain what the numbers mean. **Tally the Owl** mentors them as "Tally the Data Owl", wearing a graph-paper visor.

The five-phase journey (Wonder → Story → Simulate → Practice → Reflect), XP / Stars / Streak / Badge gamification, the 100-question procedurally generated bank across 10 worlds, and ElevenLabs-only narration are inherited unchanged from the Intellia Global architecture (PRD blueprint §A).

## 2. Background

This module follows the same "Grade + Topic in, build-ready PRD/TRD pair out" process used for earlier Intellia modules, and sits beside the other Grade 8 modules in the series (Finding Unknown Sides, Area and Perimeter, Surface Area and Volume) and the Grade 7 AngleQuest module that supplies the reference build.

Tables of values are a strong fit for the four-station archetype heuristic because the topic's core idea is *dual representation*: the same relationship shown as a rule, a table and a line. Every station can show two or three of these at once and let the student change one while watching the others update. That live linkage is the pedagogical centre of the module.

## 3. Standards Alignment

Singapore MOE Lower Secondary Mathematics, **Algebra / Functions and Graphs** strand. Syllabus content covered (as listed in the MOE 2020 lower-secondary syllabus and in school content outlines):

- Cartesian coordinates in two dimensions; ordered pairs as a representation of a relationship between two variables.
- Linear functions of the form y = ax + b; graphs of linear functions.
- Gradient as vertical change divided by horizontal change, including positive and negative gradients.
- Graphs of linear equations in the form ax + by = k (a table of values is the standard route to the graph).
- Applications of linear graphs in real-world contexts.

**Placement note.** Schools sequence this chapter differently: some teach Cartesian coordinates, functions and linear functions in Sec 1 and the graphing of ax + by = k in Sec 2; others cover both in Sec 2. TableQuest is positioned as Grade 8 because the earlier Grade 8 modules in this series are Sec 2 content. See §14(a).

### 3.1 Precise skills in scope

- Read and plot ordered pairs (x, y) in all four quadrants (recall, used as the foundation for plotting).
- Treat a linear rule as an input–output machine and evaluate y = ax + b for a given x, including negative x, negative a and negative b.
- Complete a table of values for y = ax + b.
- Complete a table of values for ax + by = k by rearranging to find y.
- Plot the points from a table, recognise that they lie on a straight line, draw the line, and read a value from it.
- Decide whether a table is linear (y changes by the same amount for equal steps in x) and find a missing entry using that pattern.
- Find the gradient (vertical change ÷ horizontal change, with its sign) and the y-intercept (the value of y when x = 0) from a table or a graph.
- Find the rule y = ax + b from a table, from a graph, or from two points.
- Interpret gradient (a rate) and y-intercept (a starting or fixed amount) in real-world contexts, read values from a table or line, and compare two plans at a given input.

### 3.2 Adjacent skills scoped out (bridge only, not tested)

- **Solving simultaneous linear equations graphically** (where two lines cross) is the next sub-topic in the same chapter. It appears only as a one-line teaser in the closing story panel ("what happens where two plans cost the same?") and is never assessed in the bank, stations or recap. Strong candidate for the next module in the strand.
- **Direct and inverse proportion** (its own MOE chapter). y = ax (b = 0) appears only as a special case of a linear rule, never as "proportion" content.
- **Non-linear relationships.** A quadratic-style table (for example y = x²) appears only as a *foil* in "is this table linear?" items. Students are never asked to graph or analyse a curve.
- **Function notation f(x)**, parallel and perpendicular lines, equations of lines through two points when the gradient is not a whole number or half, and inequalities on graphs.

### 3.3 Domain conventions students are expected to know

- The MOE form is **y = ax + b**, with **a** the gradient and **b** the y-intercept. The textbook form y = mx + c is **not used anywhere** in text or narration.
- Say **gradient**, never "slope", "rise over run" or "m".
- In a table of values, x is the input row (top) and y is the output row (bottom); x values increase from left to right.
- Ordered pairs are written (x, y): x first, then y.
- Axes are labelled x and y with a uniform scale on each axis.
- **Assumption to confirm with stakeholders:** whether students are expected to handle fractional gradients (this module caps them at ± one half, and only in Worlds 7 and 9) and whether y = ax + b or the form ax + by = k should be the "primary" rule form shown to students. See §14.

## 4. Learning Objectives

By the end of this module, a student should be able to:

1. Read and plot ordered pairs in all four quadrants and name the quadrant of a point.
2. Evaluate a linear rule y = ax + b for a given input, including negative inputs and negative coefficients.
3. Complete a table of values for y = ax + b, and for ax + by = k by first finding y.
4. Plot the points from a table, see that they lie on a straight line, and read a value from the line.
5. Decide whether a table is linear and use the constant change in y to find a missing value.
6. Find the gradient (with sign) and the y-intercept from a table or a graph, and write the rule y = ax + b.
7. Apply tables, gradients and intercepts to real-world situations: say what the gradient and y-intercept mean, read values off a table or line, and compare two plans at a chosen input.

The order (recall → single-step → comparison/reasoning → composite → real-world) drives both the Story panel sequence (§7.2) and the world sequence (§8).

## 5. Inherited Standards (from PRD blueprint §A, not re-derived)

- **Five-phase architecture:** Wonder → Story → Simulate → Play ("Practice" in the UI) → Reflect.
- **Gamification:** XP per question (attempts, hints and streak weighted); Stars 0–3 per world (9–10 correct = 3★, 7–8 = 2★, 5–6 = 1★, below = 0★); continuous streak tracking; 8 fixed badge triggers (relabelled in §9); Boss Battles (5 questions, 3 lives, one per world, 10 in total).
- **Practice modes** (unchanged):

| Mode | Questions | Hints | Timed | Lives |
|---|---|---|---|---|
| Guided Practice | 5 | Yes | No | No |
| Independent Practice | 10 | No | No | No |
| Timed Challenge | 8 | No | Yes (60 s) | No |
| Boss Battle | 5 | No | No | Yes (3) |

- **Audio:** ElevenLabs "Alice" (`Xb7hH8MSUJpSbSDYk0k2`), `eleven_multilingual_v2`, six style presets; pre-generated static `.mp3`s for known text; live ElevenLabs generation only for procedurally varying text; **no browser Web Speech fallback, ever**; strict 1:1 spoken/on-screen parity; all symbols and notation spoken as natural language (§10).
- **Question bank:** 10 worlds × 10 questions = 100, procedurally generated, ≥ 300-run stress test, fixed schema (`id, districtId, category, visual, questionText, options[4], correctAnswer, explanation, hint1, hint2, visualData`). World 9 (the tenth and final world) is always mixed review and the grand finale.
- **Product standards:** React / Vite / Tailwind, pixel-faithful dark glassmorphism per `design-tokens.css`, Fredoka / Nunito fonts, enlarged fonts and touch targets in Simulate and Practice (calibrated to Grade 8: restrained but still comfortably above minimum tap size), surgical reuse of every non-topic file from the reference, zip delivery excluding `node_modules` and `dist` with placeholder story art and an art-brief README.

## 6. Module Identity

- **Name:** TableQuest (follows the `{Topic}Quest` convention).
- **Story theme:** *Linear Labs — the Rate Lab.* A pricing studio where every world is a "client brief" with a half-empty table. A project-based, workplace setting suits Grade 8 better than the playful detective framing used for Grade 7, while keeping the same light, case-by-case structure.
- **Characters:** **Priya** and **Jun Hao**, two Sec 2 interns (Singaporean-multicultural naming, first names only, per blueprint default; no override requested). Distinct from AngleQuest's Amirah and Wei Jie so the two modules do not blur. See §14(b).
- **Mascot:** **Tally the Owl** 🦉 (default retained), styled as "Tally the Data Owl" with a graph-paper visor. A light reskin rather than a mascot swap, matching how AngleQuest restyled Tally as an inspector.

## 7. Five-Phase Journey Detail

### 7.1 Wonder

Single hook screen, "The Mystery Fare". A ride-app price sheet shows only four rows: 1 km → $6, 2 km → $8, 3 km → $10, 4 km → $12. A customer wants the price for **9 km**, and the app has no row for it. Priya and Jun Hao have no calculator and the meter is off. Tally poses the driving question: *"What if a few numbers in a table could tell you every other number?"* (Answer, for the designer's reference only: the fare rule is y = 2x + 4, so 9 km costs $22.)

### 7.2 Story: 6 panels

TableQuest has one vocabulary bridge (inputs, outputs, ordered pairs), two mechanical skills (fill a table, plot it) and two interpretive ideas (gradient, y-intercept), which warrants more than the default four panels. **This module uses 6 panels**, as the reference build does. *(Build note for the TRD: the reference reads the count from `STORY_PANELS.length` in `StoryPhase.jsx` and in the reducer, so no generalisation fix is needed; keep it that way.)*

| # | Title | Concept delivered | Narrative beat |
|---|---|---|---|
| 1 | "The Mystery Fare" | Concrete hook: a table pairs an input with an output | Priya and Jun Hao start at Linear Labs; their first brief is a fare chart with missing rows. |
| 2 | "The Rule Machine" | Input–output machines; the rule y = 2x + 4; ordered pairs (x, y) | Tally shows a machine that turns every distance x into a fare y. The pair (3, 10) means "3 km costs $10". |
| 3 | "Fill the Table" | Completing a table of values, including negative x | Worked row by row: x = 0 to 4, then x = −2. Jun Hao stumbles on a sign and Tally steps in. |
| 4 | "Points on the Page" | Plotting (x, y) on a Cartesian plane; the points line up; drawing the line and reading from it | Priya plots the fare table. The dots fall in a perfect row, and she reads the 9 km fare straight off the line. |
| 5 | "Steady Steps" | Gradient (vertical change ÷ horizontal change, positive and negative) and y-intercept; the rule y = ax + b | Every step right adds $2: that is the gradient. At 0 km the fare is already $4: that is the y-intercept. A draining tank, y = −3x + 9, shows a negative gradient. |
| 6 | "Brief Complete... For Now" | Recap of table, graph and rule; hand-off to Simulate; one-line teaser for simultaneous equations (scoped out, §3.2) | Tally hands over the lab keys and hints at a bigger puzzle: "What if two plans cost the same at some distance?" |

### 7.3 Simulate: 4 stations (archetype heuristic)

The reference build's shell is kept: left column of station tabs, right column workspace, a gated "Go to Practice" button. The reference's fourth station (an extra 360° lab) is **not** carried over. The documented archetype list (PRD blueprint §B.5) applies, including an Error-Detective. See TRD §1.

All four stations show the table and the graph **together** and keep them linked. Every drag or slider interaction also has −/+ buttons.

1. **Concept Discovery Lab: "The Table-to-Line Lab."** *Premise:* Tally's machine takes any x and returns y = ax + b. *Student manipulates:* two steppers (with sliders) for a (−3 to 3, whole numbers) and b (−4 to 4), and taps "Add x" to send inputs through the machine. *Live feedback:* each input adds a column to the table and a dot on the grid; once three or more dots are in, the line is drawn through them; a readout shows "x goes up 1 → y goes up a" and "when x = 0, y = b". *Completion gate:* explore at least 3 distinct (a, b) combinations including at least one negative a (the lab bucket-checks combinations), then answer one confirmation question ("Why do the dots always sit on one straight line?" → "Because y changes by the same amount every time x goes up by 1"). A wrong answer shows a gentle message and allows a retry with no penalty.
2. **Build-to-Target Challenge: "Hit the Target Line."** *Premise:* a client's chart shows a target line through marked points; the student must tune the machine to match it. *Student manipulates:* steppers and sliders for a and b. *Live feedback:* the student's line and table update live over the target; the number of matching points is shown; the ring turns amber when one target point matches and green when all match. "Check" accepts an exact match only (the amber band is guidance, not acceptance). *Completion gate:* three rounds, increasing in difficulty (adjust only b, adjust only a, adjust both), each solved exactly after a "New round" press.
3. **Multi-Step / Composite Construction Challenge: "The Fare Builder."** *Premise:* a client brief describes a real plan (for example "a taxi charges $4 to start plus $2 per kilometre"). The student builds the whole answer in four linked steps. *Steps:* (1) fill the blanks in the table of values; (2) plot the table's points on the grid by tapping (with y-steppers as the non-pointer alternative); (3) mark what the gradient and y-intercept mean by choosing from labelled chips; (4) slide a marker along the finished line to answer "how much for 7 km?". *Live feedback:* each step locks green when correct, with a one-line reason; wrong taps shake and give a hint. *Completion gate:* two different briefs completed (one with a positive gradient, one with a negative gradient such as a draining tank). This station targets the module's most advanced objective (LO 7, combining LO 3–6).
4. **Error-Detective: "Table Audit."** *Premise:* Tally has flagged a client's worked solution that contains one seeded, realistic mistake. *Student manipulates:* taps the faulty line (or cell), then picks the corrected version from three options. *Seeded error types:* sign slip with a negative x (for example writing 2 × (−3) = 6); using x + a instead of ax; swapping a and b; plotting (y, x) instead of (x, y); reading gradient as run ÷ rise; reading the y-intercept as the value at x = 1. *Live feedback:* the faulty line highlights with the reason; the corrected table or graph redraws. *Completion gate:* three cases, each a different error type. This reinforces the module's most common misconceptions (§7.5).

### 7.4 Play / Practice

Unchanged mechanics (§5): world map of 10 worlds, four selectable modes, a Boss Battle per world. World *n* unlocks when world *n − 1* has at least 1★ (inherited from the reference; kept as a single function so it is easy to change, see §14(e)).

### 7.5 Reflect

A 3-question conceptual recap quiz targeting the module's most-often-misunderstood distinction: **gradient (the change in y per step of 1 in x) versus y-intercept (the value of y when x = 0)**, plus sign handling with negative inputs. This is the same misconception the Error-Detective station targets. Then the scorecard (Total XP / Stars out of 30 / Best Streak / badges), then an open reflection prompt to Tally ("Dear Tally, the gradient of a line tells us... because...") with confetti on completion.

Recap items (all verified arithmetic):

1. Table: x = 0, 1, 2, 3 and y = 5, 8, 11, 14. *"What is the y-intercept?"* → **5** / 3 / 8 / 14.
2. Table: x = 0, 1, 2, 3 and y = 9, 6, 3, 0. *"What is the gradient?"* → **−3** / 3 / 9 / −9.
3. *"Priya works out y = −2x + 1 for x = −3. Jun Hao says she is wrong and that y = −5. Who is right?"* → **Priya is right: −2 × (−3) = 6, so y = 6 + 1 = 7** / Jun Hao is right: −2 × 3 = −6, so y = −6 + 1 = −5 / Both are wrong: y = 5 / Both are wrong: y = −7.

## 8. World & Question Bank Table

10 worlds, foundational → applied; **World 9 (the tenth and final world) is the mixed-review grand finale**, per standard. Accent colours reuse the reference's tested 10-colour palette.

| id | Name | Emoji | Accent | conceptFocus | Description | Boss (name · emoji · reward badge) |
|---|---|---|---|---|---|---|
| 0 | Coordinate Corner | 📍 | `#f472b6` | `coordinates-quadrants` | Read and plot ordered pairs; name quadrants. | The Axis Mixer 🔀 · "Order Keeper" |
| 1 | Machine Row | ⚙️ | `#fb923c` | `input-output-machine` | Put one input through a rule y = ax + b and read the output. | Glitch-O-Matic 🤖 · "Machine Master" |
| 2 | Fill-It-In Alley | 🧮 | `#fbbf24` | `complete-table-basic` | Complete tables of values for y = ax + b (positive inputs). | The Blank Gremlin 👾 · "Table Filler" |
| 3 | Negative Numbers Lane | ➖ | `#4ade80` | `complete-table-negatives` | Tables with negative inputs, gradients or intercepts. | The Sign Flipper 🙃 · "Sign Sentinel" |
| 4 | Rearrange Row | 🔄 | `#38bdf8` | `table-from-ax-by-k` | Complete tables for ax + by = k by finding y first. | The Rearranger 🌀 · "Subject Switcher" |
| 5 | Plot Plaza | 📈 | `#818cf8` | `plot-and-read-graph` | Plot table points, spot points on the line, read values from a graph. | The Misplotter 📌 · "Plot Pro" |
| 6 | Pattern Pier | 🔍 | `#c084fc` | `table-patterns` | Is the table linear? Use constant change to find missing entries. | The Curve Faker 🎢 · "Pattern Spotter" |
| 7 | Gradient Summit | ⛰️ | `#22d3ee` | `gradient-intercept-rule` | Find gradient and y-intercept from tables and graphs; write y = ax + b. | The Gradient Reverser ↕️ · "Gradient Guru" |
| 8 | Real-World Rates | 🚕 | `#facc15` | `real-world-linear` | Fares, plans, tanks: meaning of gradient and intercept, readings, plan comparison. | The Fine-Print Phantom 📜 · "Rate Reader" |
| 9 | Grand Graph Finale | 🏆 | `#f43f5e` | `mixed-review` | Hardest boss; mixes every question type from worlds 0–8. | The Grand Grapher 🎩 · "Master of the Table" |

**Sample questions** (illustrative, not the full 100; every number below has been checked):

- **World 0:** "Point P is at (−3, 4). In which quadrant does it lie?" → **Quadrant II** / Quadrant I / Quadrant III / Quadrant IV. *x is negative and y is positive.*
- **World 1:** "The rule machine is y = 3x + 2. The input is x = 4. What is the output y?" → **14** / 18 / 9 / 11. *3 × 4 + 2 = 14. Foils: add-then-multiply (18), add everything (9), swap a and b (11).*
- **World 2:** "Complete the table for y = 2x + 1. When x = 4, y = ?" → **9** / 8 / 7 / 10. *2 × 4 + 1 = 9.*
- **World 3:** "y = 2x + 3. When x = −4, y = ?" → **−5** / 11 / −11 / 5. *2 × (−4) = −8, then −8 + 3 = −5. Foils: ignore the sign (11), negate everything (−11), drop the sign at the end (5).*
- **World 4:** "x + 2y = 10. Complete the table: when x = 4, y = ?" → **3** / 6 / 7 / 14. *2y = 10 − 4 = 6, so y = 3. Foils: forget to divide by 2 (6), subtract from the wrong number (7), add (14).*
- **World 5:** "A line passes through (0, 2), (1, 4) and (2, 6). Which point also lies on the line?" → **(4, 10)** / (10, 4) / (4, 8) / (4, 12). *The rule is y = 2x + 2, so x = 4 gives y = 10. Foils: swapped coordinates, treating the line as y = 2x, over-counting.*
- **World 6:** "x = 0, 1, 2, 3 and y = 2, 5, ?, 11. What is the missing value?" → **8** / 7 / 9 / 6. *y rises by 3 each step.*
  Also: "x = 1, 2, 3, 4 and y = 1, 4, 9, 16. Is the table linear?" → **No: the differences 3, 5, 7 are not constant** / Yes: y always goes up / Yes: y = 3x − 2 / No: the table has no 0 row.
- **World 7:** "x = 0, 1, 2, 3 and y = 9, 6, 3, 0. What is the gradient?" → **−3** / 3 / 9 / −1/3.
  Also: "A line crosses the y-axis at (0, 5) and passes through (2, 11). What is its rule?" → **y = 3x + 5** / y = 5x + 3 / y = 3x + 11 / y = 6x + 5.
- **World 8:** "A taxi charges $4 to start plus $2 for every kilometre, so y = 2x + 4. What does the 2 represent?" → **The cost for each extra kilometre** / The starting charge / The cost of 4 kilometres / The total for 1 kilometre.
  Also: "A tank holds 60 litres and loses 5 litres every minute: y = 60 − 5x. How much water is left after 8 minutes?" → **20 litres** / 100 litres / 55 litres / 40 litres.
- **World 9:** "The line y = ax + 3 passes through (2, 11). What is a?" → **4** / 5 / 8 / 7.

**Clean-number constraints (hard rules carried into the TRD's generation logic):**

1. Table inputs come from a curated pool of lists: consecutive integers (for example 0–4, 1–5, −2 to 2, −3 to 1) or evenly spaced by 2 (for example 0, 2, 4, 6 and −4, −2, 0, 2, 4). x values always increase left to right. Tables have 4–6 columns.
2. Gradients are non-zero whole numbers from −5 to 5; halves (±1/2 only) appear **only** in Worlds 7 and 9 and **only** with step-2 input lists, so every y in the table is a whole number.
3. y-intercepts are whole numbers from −9 to 12. b = 0 is allowed only in World 1 and World 9 as a deliberate special case.
4. Every y in a table is a whole number with |y| ≤ 30. Abstract graph questions keep all plotted points inside x ∈ [−6, 6], y ∈ [−12, 12]. Real-world graphs use first-quadrant axes with a step of 1, 2, 5 or 10 and at most 10 gridlines per axis.
5. Real-world money is whole dollars; quantities (litres, minutes, kilometres) are whole numbers.
6. **Algebraic consistency, not just correct totals** (the equivalent of AngleQuest's geometric-validity rule): a table is generated **from (a, b) and an input list**, never from independent numbers, so every cell satisfies the rule by construction. A "not linear" foil table is generated from a quadratic rule and validated to have non-constant differences. For ax + by = k, k and the input list are chosen together so every y is a whole number. Each of these gets a dedicated validator in `tableMath.js` and an explicit assertion in the stress test, not an inline check.

## 9. Gamification Naming (8 fixed triggers, relabelled)

| Trigger (fixed) | Badge name |
|---|---|
| First correct answer | First Row Filled 🧮 |
| 5-answer streak | Rising Rate 📈 |
| 10-answer streak | Perfect Line 🎯 |
| All 4 Simulate stations complete | Lab Fully Calibrated 🧪 |
| Any world scores 3 stars | Straight as a Line ⭐⭐⭐ |
| Any Boss Battle won | Boss Plotted & Beaten 🏆 |
| 20+ questions answered in Practice | Persistent Plotter ✏️ |
| Full 5-phase journey complete | Chief Linear Analyst 🎖️ |

## 10. Audio & Narration Content Rules

Topic-specific terms that must always be spoken in full, never as symbols, abbreviations or bare notation (under the universal rule in §5):

- **Negative numbers:** a minus sign on a value is spoken "negative" (−3 → "negative three"). A minus between terms is spoken "minus" (y = 2x − 3 → "y equals two x minus three").
- **Rules:** y = ax + b is spoken "y equals a x plus b"; y = 2x + 4 → "y equals two x plus four"; y = −3x + 9 → "y equals negative three x plus nine"; ax + by = k → "a x plus b y equals k".
- **Ordered pairs:** (−3, 4) → "the point negative three, four" (or "x equals negative three, y equals four" when teaching). Never "open bracket".
- **Axes:** "x axis", "y axis", "the origin". "y-intercept" is spoken "y intercept".
- **Gradient:** always "gradient"; never "slope", "m" or "rise over run". Gradient is explained as "vertical change divided by horizontal change".
- **Fractions** (gradient of one half): "one half", "negative one half"; never "slash".
- **Money and rates:** "$4" → "four dollars"; "/km" → "per kilometre"; "L" → "litres"; "min" → "minutes".
- **Comparison and quadrant words:** "Quadrant II" → "quadrant two"; "≠" → "is not equal to".
- **Table vocabulary:** "table of values", "input", "output", "constant change". Never read a table cell range as a symbol string.

## 11. Accessibility

- Enlarged fonts and touch targets in Simulate and Practice, per the age-calibration standard: Grade 8 needs less enlargement than the lower-primary modules, but table cells and graph tap targets must still be at least 44 × 44 CSS px on screen.
- Every plotted point carries a **text coordinate label** or is listed in the table beside it; the graph is never colour-only. Lines are distinguished by label and dash pattern as well as colour (relevant for the target-vs-student line in Station B).
- Every slider, drag, or tap-to-plot interaction exposes keyboard- and button-operable alternatives: −/+ steppers for a and b, y-steppers for a plotted point, and arrow-key movement of the focused grid cursor with Enter to place a point.
- Tables are real, semantic tables (header cells, scope attributes) so assistive technology reads rows and columns correctly.
- Layout works at phone width: tables never exceed 6 value columns in questions, and Station tables reduce to 5 columns below 640 px so nothing needs horizontal scrolling.

## 12. Assets Required

6 story images at **1024 × 1024 PNG** (the reference's shipped dimensions), one per Story panel (§7.2). The art-brief README must describe each panel's scene, characters (Priya, Jun Hao, Tally the Data Owl) and mood. Example, Panel 4 ("Points on the Page"): a studio wall of graph paper with a row of pinned dots falling on a bright straight line, Priya placing the last pin while Jun Hao reads a value off the line, Tally perched on the ruler with a graph-paper visor, warm afternoon light.

*Note:* the reference's `story_N.png` files are actually JPEG data with a `.png` extension (and each also ships as a duplicate `.jpg`). The new build ships true PNG placeholders only. See TRD §1.

## 13. Success Metrics / Acceptance Criteria

In addition to the fixed criteria (bank stress test, audio parity, clean build, full-journey walkthrough):

- **Algebraic consistency**, not just arithmetic correctness, of every generated table, graph and rule (§8 rule 6), verified in the ≥ 300-run stress test with explicit assertions that recompute each answer independently from `visualData`.
- All 4 Simulate stations show a live **table-and-graph pair** that updates together, and satisfy their own completion gates.
- The Reflect recap's 3 questions target the gradient-versus-intercept distinction and sign handling.
- **Viewport:** at 1366×768, 1440×900, 1920×1080, 1024×768, 768×1024 and 390×844, the Story, Simulate and Play screens show all content or scroll inside the card, with nothing hidden under the header and no option, table cell or station control unreachable.
- Badge triggers all fire as described in §9 (including the 20-answer, any-3-star, boss and all-stations badges, which the reference build fails to award; see TRD §1.2).

## 14. Assumptions & Open Questions

(a) **To confirm with stakeholders:** grade placement (Sec 2 vs Sec 1 for the coordinates-and-linear-functions part of this chapter) and whether students are expected to know fractional gradients. The module caps them at ± one half, in Worlds 7 and 9 only.
(b) Character names (Priya, Jun Hao) and the "Tally the Data Owl" treatment are proposed defaults per blueprint convention, not yet stakeholder-approved. If the series should keep one cast across grades, swap in Amirah and Wei Jie; no other section depends on the names.
(c) "Where two lines cross" (simultaneous linear equations by graph) is deliberately scoped out as a teaser only (§3.2) and is the natural next module (working name: CrossQuest).
(d) Gradient is taught as "vertical change ÷ horizontal change" from a table (constant difference) before it is shown on a graph. Confirm that this ordering matches the school's textbook.
(e) The world-unlock rule (at least 1★ in the previous world) is inherited from the reference and not specified by the blueprint; confirm with stakeholders.
(f) The syllabus summary in §3 was built from public MOE-aligned school outlines and teaching sites rather than the full MOE syllabus PDF, which could not be retrieved here. The skills list should be checked against the official document before sign-off.
(g) The reference build's Reflect phase ships a 3-question recap and a badge system in its PRD, but its code does not fully deliver the badge system (TRD §1.2). Both are treated as non-negotiable product standard here, flagged for visibility only.

(h) **Timed Challenge duration.** The blueprint fixes Timed mode at 8 questions in 60 seconds. Reading a table or graph takes longer than reading a pure-number item, so this may feel tight for TableQuest. Kept as specified; confirm with stakeholders whether table modules should get a longer limit (TRD R6).
