# TableQuest — Grade 8 · Tables of Values and Linear Graphs (TRD)

**Companion to:** `TableQuest_PRD.md` · **Repo name:** `G8-TableQuest-main`
**Clone source:** `angle-on-line-g7-main` (the shipped AngleQuest repo, supplied by the user; this is the "newer sibling as clone source" case in the TRD blueprint's header).
**Section order (per blueprint):** 1 Reference Analysis Notes → 2 Tech Stack → 3 Folder Structure → 4 State Management → 5 Component Specs → 6 Data Layer → 7 Simulate Station Specs → 8 Audio Pipeline → 9 Gamification → 10 Design Tokens, Layout & Viewport → 11 Build/Deploy → 12 QA Plan → 13 Delivery Checklist → 14 Risks.

> **Read this first.** The reference repo was read file by file and exercised, not just skimmed. It is a working build with a strong visual system, but it **differs from its own PRD/TRD** (the docs in its `docs/` folder) in several places and contains defects that must not be cloned. Those are catalogued in §1. The rule used throughout: **take UI/UX, layout, viewport and component-chrome patterns from the repo; where the repo contradicts a fixed rule in the PRD/TRD blueprints, the blueprint wins; where the repo is simply broken, fix it in the new build.**

---

## 1. Reference Analysis Notes

### 1.1 What was verified by running it (not assumed)

| Check | Result |
|---|---|
| `node scripts/stress_test_bank.js` on the reference | **Passes**: 300 seeds × 100 questions = 30,000 checked, no failures. (The harness is the one to extend, see §12.) |
| Blueprint dependency set (React 19.2, Vite 8.1, `@vitejs/plugin-react` 6, framer-motion 12, lucide-react 1.x, oxlint 1.69, Tailwind 3.4) installed against the **unchanged reference source** | `npm install` OK (112 packages); `vite build` OK (Vite resolved 8.3.4; 49 modules, 1.06 s, JS 366 kB / 109 kB gzip, CSS 45 kB). **No source changes were needed.** This retires the "unverified versions" risk (R1) that the AngleQuest TRD carried. |
| `oxlint` on the reference | Builds clean; reports 30 warnings, all `no-unused-vars` (unused `audioEnabled` params, unused imports, `qGlobalId`, dead-station variables). |

### 1.2 Blueprint §1 gotcha check, against the actual repo

| # | Gotcha | Finding in the reference | Action for TableQuest |
|---|---|---|---|
| 1 | Dead duplicate `src/features/*` | **Not present**, but there are *other* dead files: `components/simulations/CaseFileDetective.jsx` (never imported), `hooks/useAudio.js` and `hooks/useViewport.js` (never imported), and `questionBank.js` evaluates `export const questionBank = generateBank(Date.now())` at import, building 100 questions on every page load that nothing reads. | Do not carry any of these. `useViewport` is **revived** (§10.4) because TableQuest needs it; `useAudio.js` is dropped; the eager `questionBank` export is removed (the stress test calls `generateBank(seed)` directly). |
| 2 | Hardcoded story-panel count | **Fixed in the reference**: `StoryPhase.jsx` and the reducer use `STORY_PANELS.length`. One residual literal: `ADVANCE_SIM_STATION` uses `Math.min(3, …)`. | Keep `STORY_PANELS.length` (6 panels). Replace the literal with an exported `SIM_STATION_COUNT = 4`. |
| 3 | Static vs procedural bank | **Procedural**, slot-based: `generateQuestion(worldId, slot, rng)`; `PlayPhase` generates each session's questions on demand. Weakness: the template is picked by `slot % 3`, so a 5-question Guided session only ever sees two of the three templates. | Keep the slot-based design. Interleave template order so **any 5-slot prefix covers ≥ 3 templates** (§6.5). Add a per-session `seen` set so a session never repeats a `questionText`. |
| 4 | Viewport clipping | **Partly fixed, still reproducible.** `globals.css` uses `100dvh`, `TopNav` measures its height into `--header-h`, and `main.app-main` uses `padding-top: var(--header-h)`. But `max-h-[94vh]` (Simulate, Play, Reflect), `max-h-[92vh]` (Story), `max-h-[62vh]` (world map) and `max-h-[32vh]` (question visual) still use `vh`; the root and celebration screen still carry Tailwind `h-screen w-screen`; and every phase root is `flex items-center justify-center overflow-hidden`, which **clips both the top and bottom** of any card taller than the viewport. **Measured in Chromium, see §1.3 D10–D12.** | Fix per §10: one `.phase-card` rule on `dvh`, safe-centred scrolling phase roots, drop `h-screen w-screen`, responsive TopNav. |
| 4b | `zoom` hack | **Gone** (replaced by `@media (max-height: 800px)` compaction rules with `!important`). | Keep the media-query approach, but drive compaction from tokens and `useViewport().isShort` (§10.4). |
| 5 | Leftover branding | Many. See the string-sweep table in §5.3. Also: `docs/audio_generation_pipeline.md` still says "Place Value Tens and Ones" and "6-8 years old"; README says "angles on line g7/" and "Vite 5"; the celebration screen hardcodes "Singapore MOE Grade 7 Geometry Mastered!". | Sweep all of it (§5.3, §13). |

### 1.3 Additional defects found in the reference (not in the blueprint's list)

| # | Defect | Evidence | Action |
|---|---|---|---|
| D1 | **A live-looking ElevenLabs API key is committed** in `.env.local.example`. | The file contains a `VITE_ELEVENLABS_API_KEY=sk_…` value rather than a placeholder. | **Do not copy it.** Ship `.env.local.example` with `VITE_ELEVENLABS_API_KEY=` empty. **Recommend rotating that key now** (it is in the zip you shared). Also see R3. |
| D2 | **Badges mostly never unlock.** `PlayPhase` calls `checkBadges` with `onUpdateScore.totalCorrect` and `onUpdateScore.totalAnswered`, which are properties of a *function* and are always `undefined`, so both counters are always 1. It also never passes `simCompleted`, `worldResults` or `bossesDefeated`. Result: `answered_20`, `sim_all`, `world_3star` and `boss_won` can never fire (only `first_correct`, the two streak badges and `journey_complete` work). | `PlayPhase.jsx` lines 117–123; `checkBadges` is called nowhere else. | Evaluate badges **once, centrally** in `App.jsx` from the full reducer state (§4.3). Remove `checkBadges` from `PlayPhase`. |
| D3 | **The Error-Detective archetype is not wired in.** `SimulatePhase` imports `RadiantPointLab` as Station D; `CaseFileDetective` (the spec'd Error-Detective) is orphaned. The README still describes the Error-Detective as Station D, so docs and app disagree. | `SimulatePhase.jsx` imports; grep for `CaseFileDetective`. | TableQuest wires all four blueprint archetypes, with Station D as the Error-Detective (`TableAudit`). `RadiantPointLab` is not carried. |
| D4 | **Narration does not match on-screen text.** Story panels and Wonder are written twice (once in `storyContent.js`, once in `narration.js`) with *different wording* (for example panel 1 says "behind a crossbeam" on screen and "behind a beam" in audio). That breaks the blueprint's strict 1:1 parity rule. | Compare `storyContent.js` panel 1 with `narration.js` `STORY[0]`. | Single source: narration is **derived** from the on-screen strings through `speak()` (§8.2). Parity becomes a test, not a promise. |
| D5 | **Questions are never narrated in Practice.** `playQuestionNarration` and `bossStartNarration` exist but nothing calls them; only feedback, hints and boss-win are spoken. | `grep narrate(` in `src/`. | Call `playQuestionNarration(q)` when each question appears (muted-aware, cancelled on answer) and `bossStartNarration` on the boss intro. |
| D6 | **Dead reducer surface.** `App.jsx` keeps story/station/question indexes in local component state, so `NEXT_STORY_PANEL`, `PREV_STORY_PANEL`, `ADVANCE_SIM_STATION`, `PREV_SIM_STATION`, `LOAD_QUESTIONS`, `USE_HINT`, `PREV_QUESTION`, `NEXT_QUESTION` and the `storyPanel`/`simStation`/`questions`/`questionIdx`/`lives`/`hintsUsed`/`attempts` state fields are never driven by the UI. | Grep for `dispatch(` outside `App.jsx` finds none. | Keep the blueprint's action set (cheap, and the blueprint says reuse verbatim) but **treat it as inert**. The sources of truth are the ones the UI actually uses: `simCompleted`, `worldResults`, `xp`, `streak`, `bestStreak`, `totalCorrect`, `totalAnswered`, `bossesDefeated`, `badges`, `journeyComplete`. Do not build new features on the inert actions. |
| D7 | Story art: the six `story_N.png` files are **JPEG data with a `.png` extension** (`file` reports JPEG, 1024×1024), and each is duplicated as a `.jpg`, about 800 kB apiece (9.4 MB total). | `file public/assets/story/story_1.png`. | Ship **true PNG placeholders only**, one file per panel, no duplicates. |
| D8 | The Timed Challenge effect re-subscribes its interval every tick (`timeLeft` is in its dependency list) and closes over `correctInSession`. It works but is fragile. | `PlayPhase.jsx` lines 59–73. | Leave as is unless QA fails; if rewritten, use a ref-held counter. See also R6 (60 s is tight for table-reading). |
| D9 | `generateQuestion` in World 0 uses small fixed pools and `slot % n` selectors, so repeated sessions show near-identical questions. | `questionBank.js` `case 0`. | TableQuest draws from the large clean pools in §6.4 (about 1,270 integer-gradient tables alone) and uses the `seen` set. |
| D10 | **TopNav overflows the viewport at 1024 px and below.** The five-pill capsule plus Home, Sound and Close needs about 1,090 px. | Chromium at six sizes (`header nav` right edge vs. window width): 1366 → 1116/1366 (fits); 1024 → 1090/1024; 768 → 1090/768; 390 → 861/390. At 1024 the *Reflect* pill, *Sound On* and *Close* are off-screen; at 768 *Practice* too; at 390 only Home, Wonder and half of Story are visible. Phase navigation, mute and exit are unreachable on tablets and phones. | Responsive TopNav (§10.3): below `lg` collapse pills to a 5-dot step indicator with the current phase label, move mute/close into a compact cluster, never exceed viewport width. |
| D11 | **Cards taller than the viewport are clipped top *and* bottom with no way to scroll.** | At 1366×768 the Wonder card's "PHASE 1" row is hidden under the header and the primary **"Explore the Case Files" button is below the fold and unreachable** (also at 1024×768 and 390×844). At 1024×768 the Story title is half cut off and the speech bubble is cut. Cause: `justify-center` + `overflow-hidden` on every phase root. | Safe-centring pattern: phase root is `overflow-y-auto` and the card uses `my-auto` (auto margins centre when it fits and scroll from the top when it does not) (§10.3). |
| D12 | **Practice quiz and Simulate are not usable on a phone.** | At 390×844 the quiz stats pills run off the right edge and the 4th answer option is cut off at the card bottom (card is `overflow-hidden`); Simulate stacks the four station tabs above the workspace so the workspace starts below the fold and its controls (for example the "− 5° Left / + 5° Right" stepper buttons) are off-screen. At 1366×768 Simulate and the quiz fit well. | Quiz view scrolls inside the card; Simulate below `lg` uses a one-row tab strip (§10.3); stats pills wrap. |

### 1.4 Where the reference deviates from the documented product standard, and the decision

| Area | Reference actually does | TableQuest decision |
|---|---|---|
| Stack | React 18.3.1, Vite 5.4, framer-motion 11, lucide-react 0.475, no oxlint, `canvas-confetti` | **Adopt the blueprint stack** (verified in §1.1); keep `canvas-confetti`. `framer-motion` and `lucide-react` are declared per blueprint but **not imported** by the reference; do not add imports just to justify them. |
| Structure | `components/{phases,simulations,shared,quiz,gamification}`, `config/`, `data/`, `utils/`, `hooks/`, `styles/` | Same, which already matches the blueprint skeleton closely. |
| State | `useReducer` for global state, local state for UI indexes | Keep (§4). |
| Simulate | 4 stations, each `onComplete`-gated, 2-column shell | Keep the shell; swap the four stations (§7). |
| Practice | 4 modes + Boss, hint1/hint2, stats bar, world-select grid, unlock rule | Keep, with the §10.3 layout fixes. |
| Stars | 9–10 / 7–8 / 5–6 | Matches blueprint. Keep `calcStars`. |
| XP | `calcXP` exists: base 10 − 3 × (attempts − 1) − 2 × hints, floor 2, plus streak bonus `(streak − 2) × 2` from streak 3, capped at +10 | **Copy `scoring.js` verbatim** (retires the AngleQuest TRD's "copy from G2" placeholder). |
| Audio | Static map → live ElevenLabs → silent skip. **No browser TTS** | Already compliant. Keep `audio.js` as is. |
| Audio phrases | `generate_audio.js` pre-generates `getAllNarration()` | Keep. Extend `getAllNarration()` to include the 10 world-complete and 10 boss-win lines (names are static) (§8.3). |
| Reflect | 3-question recap + scorecard + reflection + confetti | Keep structure; new content (PRD §7.5). |
| Scripts | `generate-story-art`, `test:bank` present; no `lint` | Add `lint`. Drop `generate-story-art` (it draws angle-specific SVGs). |

### 1.5 Reference patterns explicitly adopted

Glass-card and phase-band visual system with the phase colour tokens; fluid `clamp()` type and spacing tokens; `TopNav` capsule (numbered phase pills, mute pill, Home/Close with the reset-confirmation modal, story progress bar row); `FloatingSymbols` background (re-skinned); Story carousel (image + narrative columns, pull-quote pill, speech-bubble pill, dots, Back/Next); the Simulate two-column shell with station tabs and the gated CTA; the `kit.jsx` chrome (`Panel`, `Node`, `Msg`, `GoldBtn`, `GhostBtn`); the Play stats bar and world-select grid; the feedback overlay and boss modal; `canvas-confetti` on Reflect; `say/ask/cheer/emphasize/think/instruct/celebrate` segment helpers; the static-map → live-fetch → next-segment-preload playback queue; the global click-sound handler; the seeded `mulberry32` RNG; `getScreenCTM().inverse()` pointer maths in SVG stations.

---

## 2. Tech Stack

Verified against the reference source (§1.1).

```json
{
  "name": "table-quest",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "dependencies": {
    "canvas-confetti": "^1.9.4",
    "framer-motion": "^12.42.0",
    "lucide-react": "^1.22.0",
    "react": "^19.2.7",
    "react-dom": "^19.2.7"
  },
  "devDependencies": {
    "@types/react": "^19.2.17",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^6.0.2",
    "autoprefixer": "^10.5.2",
    "dotenv": "^17.4.2",
    "node-fetch": "^3.3.2",
    "oxlint": "^1.69.0",
    "postcss": "^8.5.16",
    "tailwindcss": "^3.4.4",
    "vite": "^8.1.0"
  },
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "generate-audio": "node scripts/generate_audio.js",
    "clean-audio": "node scripts/clean_audio.js",
    "test:bank": "node scripts/stress_test_bank.js",
    "lint": "oxlint"
  }
}
```

- `vite.config.js`: keep (`base: '/'`, `server.port 3000`).
- `tailwind.config.js`: keep `fontFamily` (`display`, `body`), the enlarged `fontSize` scale and the phase/world colours. Tailwind 3.4 supports `dvh` in arbitrary values, which §10.3 relies on.
- `vercel.json`: keep the reference rewrite, which already excludes `assets/` and `api/`: `{"rewrites":[{"source":"/((?!assets/|api/).*)","destination":"/"}]}`.
- `.oxlintrc.json`: keep (`no-unused-vars: warn`, `no-debugger: error`). Aim for **zero warnings** in the new build (the reference has 30).
- `postcss.config.js`, `.gitignore`: keep.

---

## 3. Folder Structure

### 3.1 Target tree

```
G8-TableQuest-main/
├── docs/                      # TableQuest_PRD.md, TableQuest_TRD.md, audio_generation_pipeline.md (re-titled)
├── public/
│   ├── favicon.svg            # re-drawn (table/graph glyph)
│   └── assets/{audio/, story/}   # story_1.png … story_6.png (true PNG, 1024×1024)
├── scripts/
│   ├── generate_audio.js      # reuse (phrases = getAllNarration())
│   ├── clean_audio.js         # reuse
│   ├── stress_test_bank.js    # REWRITE (§12)
│   └── oracle.js              # NEW — independent answer re-computation for the stress test
├── src/
│   ├── components/
│   │   ├── TopNav.jsx                 # reuse; copy edits only
│   │   ├── IntroScreen.jsx            # copy edits
│   │   ├── shared/
│   │   │   ├── Mascot.jsx  FeedbackOverlay.jsx   # copy edits
│   │   │   ├── FloatingSymbols.jsx    # re-skin symbols
│   │   │   ├── BadgeToast.jsx         # NEW (§4.3)
│   │   │   └── TableGraphVisual.jsx   # NEW — replaces AngleVisual.jsx (§6.6)
│   │   ├── gamification/  KingdomMap.jsx  StarRating.jsx  BadgesModal.jsx   # reuse
│   │   ├── quiz/          QuestionRenderer.jsx  BossBattleModal.jsx          # modify (§5)
│   │   ├── phases/        WonderPhase  StoryPhase  SimulatePhase  PlayPhase  ReflectPhase
│   │   └── simulations/
│   │       ├── TableToLineLab.jsx     # Station A · Concept Discovery
│   │       ├── HitTheTargetLine.jsx   # Station B · Build-to-Target
│   │       ├── FareBuilder.jsx        # Station C · Multi-Step / Composite
│   │       ├── TableAudit.jsx         # Station D · Error-Detective
│   │       ├── kit.jsx                # Panel/Node/Msg/GoldBtn/GhostBtn + Stepper, ValueTable, GraphBoard, Chip
│   │       └── Stations.css
│   ├── config/  worlds.config.js  characters.config.js  audio.config.js
│   ├── hooks/   useViewport.js  useHeaderHeight.js
│   ├── data/    storyContent.js  questionBank.js
│   ├── utils/   audio.js  audioMap.js(auto)  narration.js  badgeEngine.js  scoring.js
│   │            rng.js  shuffle.js  tableMath.js
│   ├── styles/  design-tokens.css  globals.css
│   ├── App.jsx  App.css?  main.jsx  index.css
├── index.html  package.json  vite.config.js  tailwind.config.js  postcss.config.js
├── vercel.json  .oxlintrc.json  .gitignore  .env.local.example  README.md
```

Do **not** create a `src/features/` tree. Do **not** carry `hooks/useAudio.js`, `components/simulations/{RadiantPointLab,CaseFileDetective,ProtractorWorkshop,MatchTheMissingAngle,IntersectionPuzzle}.jsx`, `components/shared/AngleVisual.jsx`, `utils/angleMath.js`, `scripts/generate_story_art.js`, or the duplicate `.jpg` story files.

### 3.2 Reference → target mapping

| Reference file | Target | Treatment |
|---|---|---|
| `components/shared/AngleVisual.jsx` (673 lines, SVG, `polarToCartesian`/`describeArc`) | `shared/TableGraphVisual.jsx` | Rewrite. Keep the structure (`{ type, data, compact }`, fixed viewBox sizes 360×210 compact / 440×270, text labels everywhere). |
| `utils/angleMath.js` | `utils/tableMath.js` | Rewrite (§6.4). Keep the pattern: pure helpers, seeded generators, dedicated validators. |
| `simulations/ProtractorWorkshop.jsx` | `TableToLineLab.jsx` | Keep skeleton (`getScreenCTM` maths, "buckets" exploration gate, confirmation MCQ, `Complete Station` CTA). |
| `simulations/MatchTheMissingAngle.jsx` | `HitTheTargetLine.jsx` | Keep skeleton (live readout, amber/green ring, "Check", "Next case", 3 rounds). Replace the **hard-coded first cases** with seeded generation. |
| `simulations/IntersectionPuzzle.jsx` | `FareBuilder.jsx` | Keep the pattern of "tap a target → choose from 4 candidates → locks green with a reason chip". |
| `simulations/CaseFileDetective.jsx` (orphaned) | `TableAudit.jsx` | Keep the interaction (find the faulty line → pick the correction). Replace the three **static** `CASES` with a seeded generator. |
| `simulations/kit.jsx` | `simulations/kit.jsx` | Keep; replace `AngleSlider` with `Stepper`; add `ValueTable`, `GraphBoard`, `Chip`. |
| `components/phases/*`, `quiz/*`, `gamification/*`, `TopNav`, `IntroScreen` | same paths | Copy edits (§5.3) plus the layout fixes in §10.3. |
| `config/worlds.config.js`, `characters.config.js` | same | Rewrite content (§6.1, §6.2). |
| `utils/audio.js`, `audio.config.js`, `scoring.js`, `rng.js`, `shuffle.js` | same | Reuse verbatim (`scoring.js`: header comment only). |
| `utils/badgeEngine.js` | same | New `BADGES` strings; **trigger logic reused as is** (it is correct; the bug is in the caller, D2). |
| `utils/narration.js` | same | Rewrite content; keep exported names; add derivation from on-screen text (§8.2). |
| `hooks/useHeaderHeight.js`, `hooks/useViewport.js` | same | Reuse; `useViewport` is now actually used (§10.4). |

### 3.3 Bootstrap (suggested order)

```bash
cp -r angle-on-line-g7-main G8-TableQuest-main && cd G8-TableQuest-main
rm -rf node_modules dist package-lock.json public/assets/audio/*.mp3 public/assets/story/*
rm src/utils/audioMap.js   # regenerated; start with `export const audioMap = {};`
# delete the files listed as "do not carry" in §3.1, then follow the milestones in §11.3
```

---

## 4. State Management (`App.jsx`)

### 4.1 What is actually live

`useReducer` holds global state. The UI drives only these actions: `SET_PHASE`, `ANSWER_CORRECT`, `ANSWER_INCORRECT`, `UPDATE_WORLD_RESULT`, `COMPLETE_SIM_STATION`, `COMPLETE_PHASE`, `UNLOCK_BADGE`, `TOGGLE_AUDIO`, `RESET_SESSION` (see D6). Keep the full blueprint action set, but build only on those nine.

State (unchanged): `phase, storyPanel, simStation, simCompleted[4], mode, worldIdx, questionIdx, questions, worldResults[10], xp, streak, bestStreak, lives, hintsUsed, attempts, badges[], totalCorrect, totalAnswered, bossesDefeated, audioEnabled, journeyComplete`.

### 4.2 Rules

- **Panel end:** `StoryPhase` already compares with `STORY_PANELS.length - 1`; keep it. In the reducer, `NEXT_STORY_PANEL` must use `STORY_PANELS.length - 1` (as the reference does). Export `SIM_STATION_COUNT = 4` and use it in `ADVANCE_SIM_STATION` instead of the literal `3`.
- **World/question maths** is not in the reducer (sessions are generated per world in `PlayPhase`); the 10 × 10 shape is enforced by `WORLDS.length === 10` and the bank's per-world slot count.
- **Streak:** increments on `ANSWER_CORRECT`, resets on `ANSWER_INCORRECT`; `bestStreak = max(bestStreak, streak)`. Never derive it from stars (the AngleQuest PRD flagged this bug in an earlier reference; the shipped reducer is correct).
- **World unlock:** world *n* opens when world *n − 1* has ≥ 1★ (world 0 always open). It lives in `KingdomMap.jsx`; **extract to `isWorldUnlocked(idx, worldResults)` in `config/worlds.config.js`** so it is one function to change (PRD §14(e)).
- **Home / Close:** `RESET_SESSION` through the existing confirmation modal in `TopNav` (shown when `hasProgress`). Keep.

### 4.3 Central badge evaluation (fixes D2)

Remove `checkBadges` and the `newBadges` plumbing from `PlayPhase` and from `ANSWER_CORRECT`. Evaluate once in `App.jsx`:

```jsx
const [badgeToast, setBadgeToast] = useState(null);

useEffect(() => {
  const fresh = checkBadges(state);            // reducer state already has every field the engine reads
  if (fresh.length) {
    fresh.forEach(b => dispatch({ type: 'UNLOCK_BADGE', payload: b.id }));   // idempotent in the reducer
    setBadgeToast(fresh[0]);
  }
}, [state.totalCorrect, state.totalAnswered, state.bestStreak,
    state.simCompleted, state.worldResults, state.bossesDefeated, state.journeyComplete]);
```

`checkBadges` already reads `totalCorrect`, `streak/bestStreak`, `simCompleted`, `worldResults`, `bossesDefeated`, `totalAnswered`, `journeyComplete` and skips badges already in `state.badges`, so no engine change is needed. `BadgeToast` (new, small) renders non-blocking at `top: calc(var(--header-h) + 8px)`, auto-dismisses after 4 s, and reuses the badge pill markup from `FeedbackOverlay`. `FeedbackOverlay` keeps its `badge` prop for compatibility but `PlayPhase` no longer sets it.

---

## 5. Component Specs

### 5.1 Phase components

- **TopNav** — reuse. Story progress label becomes "Brief Panel {n} of {N}". Height is measured by `useHeaderHeight` (no change).
- **IntroScreen** — copy edits only (§5.3). Pill "✨ Grade 8 · Algebra & Graphs"; title "Tables of Values / & Linear Graphs"; mascot pill 📊.
- **WonderPhase** — per PRD §7.1: `TableGraphVisual type="table"` showing the four fare rows plus a "9 km → ?" row, a Tally speech pill with the driving question, CTA "Open the Client Briefs →". Headline "The Mystery Fare".
- **StoryPhase** — reuse unchanged except copy. Image `/assets/story/story_N.png` with the `imageBg`/`imageEmoji` fallback on 404 (already implemented). Layout is `md:grid-cols-2` (§10.3).
- **SimulatePhase** — reuse the shell; `STATIONS` becomes the four new stations; wording per §7. **Layout change:** the two-column split moves from `md` to `lg` and below `lg` the station list becomes a horizontal four-tab strip (§10.3). Everything else (`simCompleted`, gated CTA, `Complete all 4 stations…` helper text, `key={stationIdx}` remount) is kept.
- **PlayPhase** — reuse (modes, timer, boss modal, world map). Changes: (1) remove badge plumbing (§4.3); (2) call `playQuestionNarration(q)` when a question is shown and `bossStartNarration` on the boss intro (D5); (3) pass a per-session `seen` set into `generateQuestion` (§6.5); (4) make the quiz view `overflow-y-auto` (§10.3); (5) copy edits.
- **QuestionRenderer** — swap `AngleVisual` for `TableGraphVisual`; the visual box becomes `min-h-[11rem] max-h-[36dvh]` and hosts a table and/or graph side by side from `md` and stacked below it; the concept pill shows `category` with hyphens replaced by spaces (existing behaviour; fallback text "Table Investigation").
- **ReflectPhase** — replace `RECAP_QUESTIONS` with PRD §7.5 items; keep everything else; the "World Results" strip keeps its `grid-cols-5 sm:grid-cols-10` layout. `CelebrationScreen`: replace hardcoded copy and drop `w-screen h-screen`.
- **BadgesModal / BossBattleModal / FeedbackOverlay / Mascot** — copy edits only.

### 5.2 Shared UI used by stations (new, in `kit.jsx`)

- `Stepper({ value, min, max, step = 1, onChange, label, format })` — replaces `AngleSlider`. A native `<input type="range">` flanked by **−/+ buttons** (min 44×44 px hit area), `aria-valuenow` and a text readout. Every slider in the app goes through it, so the keyboard-alternative rule is enforced in one place.
- `ValueTable({ xs, ys, blanks, highlight, onBlankClick, compact })` — semantic `<table>` (`<caption class="sr-only">`, `<th scope="row">`), x row on top and y row below. Blank cells render "?" in a button when interactive (≥ 44 px tall) and a plain "?" when read-only. Row labels "x" and "y". Cell text uses `fmtNum` (true minus sign).
- `GraphBoard({ window, points, line, cursor, onPlot, interactive })` — SVG grid with axes, tick labels at every grid step, a coordinate label beside every point, an optional line (`a`, `b`, `dashed`), and, when `interactive`, tap-to-plot and keyboard cursor (§7.5). Pointer maths use `getScreenCTM().inverse()` as the reference stations do.
- `Chip({ children, tone, selected, locked, onClick })` — option button used by Stations C and D.

### 5.3 String sweep (every theme-specific string in the reference, and its replacement)

| File | Reference string(s) | TableQuest replacement |
|---|---|---|
| `IntroScreen.jsx` | "✨ Grade 7 · Geometry"; title "Angles on Lines & at a Point"; "Ready to measure every angle? 🎉"; subtitle about missing angles; journey card "Angle Rules"; 📐 avatar | "✨ Grade 8 · Algebra & Graphs"; "Tables of Values & Linear Graphs"; "Ready to fill the table? 🎉"; subtitle about rules, tables and graphs; "Linear Rules"; 📊 |
| `TopNav.jsx` | "Case Panel {n} of {N}" | "Brief Panel {n} of {N}"; confirmation text "restart your active session" stays |
| `WonderPhase.jsx` | "The Mystery of the Leaning Sign", "Visible Angle = 132° · Hidden Angle = ?", body, "Explore the Case Files" | "The Mystery Fare", "9 km → fare = ?", body per PRD §7.1, "Open the Client Briefs" |
| `StoryPhase.jsx` | "Case File {n} of {N}", "Case Illustration #{n}", "Enter Detective Lab", "Next Case Clue" | "Client Brief {n} of {N}", "Brief Illustration #{n}", "Enter the Rate Lab", "Next Brief" |
| `SimulatePhase.jsx` | "Detective Simulation Lab — 4 Investigation Stations", station names/subs | "Linear Labs Simulation — 4 Stations", names per §7 |
| `PlayPhase.jsx` | "Clue Solved! 🎯", "Out of Detective Lives!", "Not Quite! 🔍", "Practice Detective Worlds", "10 MOE Geometry Districts · Need 1★ in World n to unlock World n+1", "Finish District ✓" | "Spot on! 🎯", "Out of Lives!", "Not Quite! 🔍", "Practice Worlds", "10 Rate Lab Worlds · Need 1★ in World n to unlock World n+1", "Finish World ✓" |
| `ReflectPhase.jsx` | "Detective Debrief & Scorecard", "DISTRICT CASE RESULTS", "Explain the angles-at-a-point rule to Inspector Tally:", placeholder "Dear Inspector Tally, angles at a point…", "Complete Detective Mission! 🎖️", "Targets: Line vs. Point vs. Mirror Rules", Celebration "Singapore MOE Grade 7 Geometry Mastered!", "Chief Angle Detective!", congratulations text | "Lab Debrief & Scorecard", "WORLD RESULTS", "Explain gradient and y-intercept to Tally:", "Dear Tally, the gradient of a line tells us… because…", "Complete the Lab Brief! 🎖️", "Targets: Gradient vs. y-intercept", "Grade 8 Tables & Linear Graphs Mastered!", "Chief Linear Analyst!", new text |
| `FeedbackOverlay.jsx` | "Next Case →", "Case Cracked!", "Clue Review", "Detective Explanation:" | "Next →", "Nice work!", "Let's Review", "Tally's Explanation:" |
| `BossBattleModal.jsx` | "scrambled angle measurements across the district!", "Detective Lives:" | text about a boss scrambling tables in the world; "Lives:" |
| `BadgesModal.jsx` | "Detective Badges" | "Lab Badges" |
| `QuestionRenderer.jsx` | 📐 pill, fallback "Angle Investigation", "Inspector Tally's Clue #" | 📊, "Table Investigation", "Tally's Hint #" |
| `Mascot.jsx`, `characters.config.js` | "Inspector Tally", badge "Angle Detective Agency" | "Tally the Data Owl", badge "Linear Labs" |
| `FloatingSymbols.jsx` | `∠ABC`, `180°`, `360°`, `x = 48°`, `⊥`, `a + b = 180°`, `∠1 = ∠3`, `90°` | `y = 2x + 4`, `(3, 10)`, `x | y`, `+2`, `−3`, `y = −x + 6`, `b`, `a` |
| `scoring.js`, `index.html`, `README.md`, `docs/audio_generation_pipeline.md` | AngleQuest / "Grade 7" / "Place Value Tens and Ones" / "6-8 years old" / "Vite 5" | TableQuest / Grade 8 / correct module name / Grade 8 learners / current versions |

A final `grep -ri "angle\|detective\|inspector\|grade 7\|place value\|amirah\|wei jie\|working backwards"` over `src/ docs/ README.md index.html` must return nothing (see §13).

---

## 6. Data Layer

### 6.1 `config/worlds.config.js`

Ten entries in the fixed shape `{ id, name, emoji, accent, description, conceptFocus, boss: { name, emoji, reward } }`, populated verbatim from PRD §8:

```js
export const WORLDS = [
  { id: 0, name: 'Coordinate Corner',     emoji: '📍', accent: '#f472b6', conceptFocus: 'coordinates-quadrants',    description: 'Read and plot ordered pairs; name quadrants.',                         boss: { name: 'The Axis Mixer',        emoji: '🔀', reward: 'Order Keeper' } },
  { id: 1, name: 'Machine Row',           emoji: '⚙️', accent: '#fb923c', conceptFocus: 'input-output-machine',     description: 'Put one input through a rule y = ax + b and read the output.',          boss: { name: 'Glitch-O-Matic',        emoji: '🤖', reward: 'Machine Master' } },
  { id: 2, name: 'Fill-It-In Alley',      emoji: '🧮', accent: '#fbbf24', conceptFocus: 'complete-table-basic',     description: 'Complete tables of values for y = ax + b (positive inputs).',           boss: { name: 'The Blank Gremlin',     emoji: '👾', reward: 'Table Filler' } },
  { id: 3, name: 'Negative Numbers Lane', emoji: '➖', accent: '#4ade80', conceptFocus: 'complete-table-negatives', description: 'Tables with negative inputs, gradients or intercepts.',                 boss: { name: 'The Sign Flipper',      emoji: '🙃', reward: 'Sign Sentinel' } },
  { id: 4, name: 'Rearrange Row',         emoji: '🔄', accent: '#38bdf8', conceptFocus: 'table-from-ax-by-k',       description: 'Complete tables for ax + by = k by finding y first.',                   boss: { name: 'The Rearranger',        emoji: '🌀', reward: 'Subject Switcher' } },
  { id: 5, name: 'Plot Plaza',            emoji: '📈', accent: '#818cf8', conceptFocus: 'plot-and-read-graph',      description: 'Plot table points, spot points on the line, read values from a graph.', boss: { name: 'The Misplotter',        emoji: '📌', reward: 'Plot Pro' } },
  { id: 6, name: 'Pattern Pier',          emoji: '🔍', accent: '#c084fc', conceptFocus: 'table-patterns',           description: 'Is the table linear? Use constant change to find missing entries.',     boss: { name: 'The Curve Faker',       emoji: '🎢', reward: 'Pattern Spotter' } },
  { id: 7, name: 'Gradient Summit',       emoji: '⛰️', accent: '#22d3ee', conceptFocus: 'gradient-intercept-rule',  description: 'Find gradient and y-intercept from tables and graphs; write y = ax + b.', boss: { name: 'The Gradient Reverser', emoji: '↕️', reward: 'Gradient Guru' } },
  { id: 8, name: 'Real-World Rates',      emoji: '🚕', accent: '#facc15', conceptFocus: 'real-world-linear',        description: 'Fares, plans, tanks: meaning of gradient and intercept, readings, plan comparison.', boss: { name: 'The Fine-Print Phantom', emoji: '📜', reward: 'Rate Reader' } },
  { id: 9, name: 'Grand Graph Finale',    emoji: '🏆', accent: '#f43f5e', conceptFocus: 'mixed-review',             description: 'Hardest boss; mixes every question type from worlds 0–8.',              boss: { name: 'The Grand Grapher',     emoji: '🎩', reward: 'Master of the Table' } },
];

// Single place for the unlock rule (PRD §14(e)); KingdomMap imports this.
export const isWorldUnlocked = (idx, worldResults) =>
  idx === 0 || (worldResults[idx - 1] != null && worldResults[idx - 1] > 0);
```

*Note:* World 7 is called **Gradient Summit** (not "Slope"), consistent with PRD §3.3, which bans the word "slope" from text and narration.

### 6.2 `config/characters.config.js`

```js
export const CHARACTERS = {
  priya:  { name: 'Priya',   role: 'Lab Intern', emoji: '👩‍💻', colour: '#f472b6', mascotEmoji: '🦉', bio: 'Careful plotter who loves turning tables into pictures.' },
  junhao: { name: 'Jun Hao', role: 'Lab Intern', emoji: '👨‍💻', colour: '#38bdf8', mascotEmoji: '🦉', bio: 'Fast with numbers, sometimes too fast with signs.' },
  tally:  { name: 'Tally the Data Owl', role: 'Lab Mentor', emoji: '🦉', colour: '#facc15', mascotEmoji: '🦉', bio: 'Graph-paper visor, sharp eye for patterns.' },
};
export const MASCOT = { name: 'Tally', title: 'Tally the Data Owl', emoji: '🦉', badge: 'Linear Labs' };
```

### 6.3 `data/storyContent.js`

`STORY_PANELS`, **length 6**, shape `{ panel, id, title, text, highlight, character, characterEmoji, image, imageBg, imageEmoji, bubble }` (the reference shape; `image` and `bubble` are kept because `StoryPhase` renders them). **On-screen strings are the single source for narration** (§8.2). All numbers below were checked: y = 2x + 4 gives 4, 6, 8, 10, 12 for x = 0 to 4, and 22 at x = 9; y = −3x + 9 gives 9, 6, 3, 0.

| # | title | text | highlight | character | bubble | imageBg / imageEmoji |
|---|---|---|---|---|---|---|
| 1 | The Mystery Fare | "On their first day at Linear Labs, Priya and Jun Hao get a client brief: a ride app's price sheet with most rows missing. It shows 1 km costs $6, 2 km costs $8, 3 km costs $10 and 4 km costs $12. The client wants the fare for 9 km. How can a few numbers in a table tell us all the others?" | "A table pairs every input with exactly one output." | Priya 👩‍💻 | "Ready to fill in the missing rows?" | `#1e143c` / 📋 |
| 2 | The Rule Machine | "Tally rolls out the Rule Machine. Put in a distance x and it gives back a fare y by following a rule: y = 2x + 4. Each input and its output make an ordered pair (x, y). Put in x = 3 and out comes y = 10, so (3, 10) means 3 km costs $10." | "A rule turns every input x into exactly one output y." | Tally 🦉 | "Always write the pair with x first, then y!" | `#180c3c` / ⚙️ |
| 3 | Fill the Table | "Let's fill the table for y = 2x + 4. For x = 0, y = 4. For x = 1, y = 6. For x = 2, y = 8. Careful with negatives! For x = −2, Jun Hao writes 2 × (−2) = 4, but Tally spots the slip: 2 × (−2) = −4, so y = −4 + 4 = 0." | "Multiply first, then add, and watch the sign of x." | Jun Hao 👨‍💻 | "A positive times a negative is negative." | `#201040` / 🧮 |
| 4 | Points on the Page | "Priya turns each pair into a point: go along to x, then up to y. The points (0, 4), (1, 6), (2, 8) and (3, 10) line up in a perfect straight row. She draws the line through them and reads the fare for 9 km straight off the line: $22." | "Points from a linear table always fall on one straight line." | Priya 👩‍💻 | "Along first, then up. Never up first!" | `#160a36` / 📈 |
| 5 | Steady Steps | "Look at the table: every time x goes up by 1, y goes up by 2. That steady change is the gradient: vertical change ÷ horizontal change = 2 ÷ 1 = 2. And when x = 0, y is already 4. That is the y-intercept, where the line crosses the y axis. Together they write the rule y = ax + b, where a is the gradient and b is the y-intercept. A draining tank, y = −3x + 9, has a negative gradient: y goes down by 3 each step." | "In y = ax + b, a is the gradient and b is the y-intercept." | Jun Hao 👨‍💻 | "Gradient is the change. Intercept is the start." | `#1f1048` / ⛰️ |
| 6 | Brief Complete... For Now | "Great work, interns! You can now fill a table, plot it, and read the rule from the gradient and the y-intercept. But what happens when two plans cost exactly the same at some distance...? That is a mystery for another day. Now, enter the Rate Lab!" | "Rule, table and graph are three ways to show the same line." | Tally 🦉 | "Grab your lab coat and step into the Rate Lab!" | `#221150` / 🏆 |

`image` = `/assets/story/story_N.png`.

### 6.4 `utils/tableMath.js`: the single source of maths truth

Pure functions used by the question generator, the stress test's validators and Stations A–D. The **oracle** in `scripts/oracle.js` re-implements only the arithmetic it needs and must **not** import this file (§12).

```js
export const MINUS = '−';                       // true minus sign, used on screen everywhere
export const isWhole = n => Number.isInteger(n);

/* ---------- formatting: the "typography contract" speak() relies on (§8.2) ----------
   unary minus is attached to its operand  (−3, −x, −½)
   binary minus/plus/times/divide have a space on both sides (2x − 3, 2 × (−3), 6 ÷ 3)  */
export const fmtNum   = n => (n < 0 ? `${MINUS}${-n}` : String(n));
export const fmtCoef  = a => a === 1 ? '' : a === -1 ? MINUS : a === 0.5 ? '½' : a === -0.5 ? `${MINUS}½` : fmtNum(a);
export const fmtRule  = (a, b) => b === 0 ? `y = ${fmtCoef(a)}x` : `y = ${fmtCoef(a)}x ${b > 0 ? '+' : MINUS} ${Math.abs(b)}`;
export const fmtPoint = (x, y) => `(${fmtNum(x)}, ${fmtNum(y)})`;
export const fmtGradient = a => (a === 0.5 ? '½' : a === -0.5 ? `${MINUS}½` : fmtNum(a));

/* ---------- core maths ---------- */
export const yAt      = (a, b, x) => a * x + b;
export const makeTable = (a, b, xs) => ({ xs: [...xs], ys: xs.map(x => yAt(a, b, x)) });
export function gradientOf(xs, ys) {                 // number, or null when the table is not linear
  const g = (ys[1] - ys[0]) / (xs[1] - xs[0]);
  for (let i = 1; i < xs.length - 1; i++) if ((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]) !== g) return null;
  return g;
}
export const isLinearTable = (xs, ys) => gradientOf(xs, ys) !== null;
export const interceptOf   = (a, xs, ys) => ys[0] - a * xs[0];   // works even when x = 0 is not a column
export const quadrantOf    = (x, y) => (x === 0 || y === 0) ? null : x > 0 ? (y > 0 ? 'I' : 'IV') : (y > 0 ? 'II' : 'III');
export const lineThrough   = ([x1, y1], [x2, y2]) => { const a = (y2 - y1) / (x2 - x1); return { a, b: y1 - a * x1 }; };
```

Halves are exactly representable in binary floating point and every generated table uses step-2 inputs whenever a = ±½, so the `===` comparisons above are safe. **Do not** introduce gradients with other fractional parts.

**Curated pools (hard rules from PRD §8):**

```js
export const X_LISTS = {                              // every list ascending, 4–6 columns
  basic:     [[0,1,2,3,4], [1,2,3,4,5], [0,1,2,3], [1,2,3,4], [2,3,4,5,6]],
  negatives: [[-2,-1,0,1,2], [-3,-2,-1,0,1], [-4,-3,-2,-1,0], [-3,-2,-1,0,1,2]],
  stepTwo:   [[0,2,4,6], [-4,-2,0,2,4], [0,2,4,6,8], [-2,0,2,4]],      // required whenever a = ±½
  stepFive:  [[0,5,10,15], [0,10,20,30]],                              // context tables only
};
export const A_INT = [1, 2, 3, 4, 5, -1, -2, -3, -4, -5];
export const A_HALF = [0.5, -0.5];                    // Worlds 7 and 9 only, with X_LISTS.stepTwo
export const B_POOL = Array.from({ length: 22 }, (_, i) => i - 9);    // −9 … 12
export const WINDOW = { xMin: -6, xMax: 6, yMin: -12, yMax: 12 };      // abstract graphs
export const inWindow = (x, y, w = WINDOW) => x >= w.xMin && x <= w.xMax && y >= w.yMin && y <= w.yMax;
```

A brute-force count over `A_INT × B_POOL × (basic, negatives, stepTwo lists)` with the `|y| ≤ 30` rule gives about **1,270 distinct integer-gradient tables** before any other variation, comfortably enough for ten distinct questions per world per session.

**Generators** (all take the seeded `rng` from `utils/rng.js`, never `Math.random`):

```js
genRule(rng, { world })            // → { a, b } honouring the pools above (b = 0 only in worlds 1 and 9; half gradients only in worlds 7 and 9)
genXs(rng, { kind, minCols = 4, maxCols = 6, needZero = false, needNegative = false })
genTable(rng, opts)                // → { a, b, xs, ys }, always passes validateTable
genNonLinearTable(rng)             // → { xs, ys } from y = x² + c or y = x² − x + c over 1…4 or 0…3; differences non-constant
genAxByK(rng, { A, B })            // → { A, B, K, xs, ys }: picks xs from the lists then K so every y is whole
genPoint(rng, { quadrant })        // → (x, y) with x ≠ 0 and y ≠ 0, inside WINDOW
genContext(rng, { sign })          // → { ctx, a, b, rule, sentence, xs, ys, window } from CONTEXTS below
niceAxis(max)                      // → { max, step }: step ∈ {1, 2, 5, 10}, ≤ 10 gridlines
makeDistractors(correct, candidates, rng, count = 3, { min, max })  // dedupe, drop non-finite/out-of-range, top up with correct ± k
```

**Real-world contexts** (`CONTEXTS`), every one validated so all y values in the domain are whole and ≥ 0 (the pools below are chosen so every combination passes; the larger tank/card values are fine because the |y| ≤ 30 rule applies to abstract tables only):

| id | Sign | x (unit) | y (unit) | a pool | b pool | x domain |
|---|---|---|---|---|---|---|
| `taxi` | + | distance (km) | fare ($) | 1, 2, 3 | 3, 4, 5, 6 | 0–8 |
| `phone` | + | data used (GB) | monthly bill ($) | 2, 3, 4, 5 | 8, 10, 12, 15 | 0–8 |
| `plant` | + | time (weeks) | height (cm) | 2, 3, 4 | 5, 8, 10 | 0–8 |
| `tank` | − | time (minutes) | water left (litres) | −4, −5, −6 | 60, 80, 100 | 0–8 |
| `candle` | − | time (hours) | height (cm) | −2, −3, −4 | 24, 30, 36 | 0–6 |
| `card` | − | trips | balance ($) | −2, −3, −4 | 40, 50, 60 | 0–8 |

Each context supplies `sentence(a, b)`, `gradientMeaning`, `interceptMeaning` and unit words (written out in full on screen except "km" and "GB", which `speak()` expands). Tables for contexts use step 1 (or `stepFive` where the numbers are large) and 5–6 columns.

**Validators** (each has a dedicated assertion in the stress test, not an inline check):

```js
validateTable({ xs, ys, a, b })   // 4–6 cols, xs strictly ascending, every ys[i] === a*xs[i] + b, all whole, |y| ≤ 30
validateNonLinear({ xs, ys })     // all whole and !isLinearTable
validateAxByK({ A, B, K, xs, ys }) // every A*x + B*y === K and every y whole
validateContext(c)                // all y whole and ≥ 0 over the domain; money whole dollars; axis ticks ≤ 10
validatePlot({ points, line, window }) // every point inside the window; plotted points satisfy the line
validateGradientItem({ xs, ys, a, b }) // gradient from table (or from two lattice points) equals a; intercept equals b
```

### 6.5 `data/questionBank.js`

Exports: `generateQuestion(worldId, slot, rng, seen)`, `generateBank(seed)` → 100 questions (10 per world, slots 0–9), and `DISTRICTS` derived from `WORLDS` as `{ id, name, icon, accent, conceptFocus, description, boss }` (the reference shape, so `PlayPhase` keeps working). **Remove** the eager `questionBank` export. Schema is the fixed one (`id, districtId, category, visual, questionText, options[4], correctAnswer, explanation, hint1, hint2, visualData`).

**Rules that differ from the reference generator:**

1. **Slot order is interleaved** so any 5-slot prefix (Guided Practice) contains at least 3 different templates, and the full 10 slots cover every template at least once.
2. `seen` is a `Set` of `questionText` for the current session. A template retries (up to 50 times, with a fresh draw each time) until its text is new. The stress test asserts **10 distinct texts per world** (the reference only asserted ≥ 7).
3. `visualData` always contains `alt`: a plain-language description of the table/graph ("Table of values. When x is 0, y is 4. When x is 1, y is 6, …") used as the table caption and graph `aria-label`.
4. Option strings are formatted with `fmtNum / fmtRule / fmtPoint`, so the typography contract holds and `speak()` can read them.
5. World 9 draws slots 0–7 from **eight different source worlds** (shuffled 0–8) and slots 8–9 from the two unknown-parameter templates; `visualData.sourceWorld` records the source for the test.

**Templates per world** (slot order in brackets; `✓` marks the correct option, foils model real misconceptions):

| World | Slot order | Templates and question forms | Distractor logic |
|---|---|---|---|
| 0 | `a b c d a b c a b d` | **a** read coordinates of a labelled point on a graph; **b** quadrant of a point (never on an axis); **c** "m units right/left and n up/down of the origin: coordinates?"; **d** "which axis does (0, k) lie on?" | swapped pair (y, x); wrong sign on x or y; neighbouring quadrant; the other axis |
| 1 | `a b c a d b a c b d` | **a** evaluate y = ax + b at one x (positive); **b** word machine ("multiply by a, then add b; input x"); **c** words ↔ rule ("which machine matches y = 3x + 2?"); **d** b = 0 special case y = ax | add-then-multiply `a(x+b)`; add everything `a + x + b`; swap a and b `b·x + a`; multiply only |
| 2 | `a c b d a c a d b c` | **a** one missing entry, positive inputs; **b** missing entry in a step-2 table; **c** "which completed row is correct?" (4 candidate y-rows); **d** two blanks, ask for their sum | candidate rows built from the misconceptions above, one per option |
| 3 | `a c b d e a c d b e` | **a** negative x, positive a; **b** negative a, positive x; **c** negative a and negative x; **d** negative b; **e** "which row is correct?" | ignore the sign of x; negate the whole answer; drop the sign at the end (`|y|`); sign error on b |
| 4 | `a b c d e a b c d e` | **a** x + y = k; **b** Ax + y = k; **c** x + By = k (B = 2, 3); **d** Ax + By = k; **e** "which row is correct?" | add instead of subtract; forget to divide by B; subtract from the wrong number; use A·x without moving it |
| 5 | `a b c d e b a c d e` | **a** which point lies on the line given three table points; **b** read y at a given x from a plotted line; **c** which table matches the plotted line; **d** which point is **not** on the line; **e** "which table pair was plotted wrongly?" (one pair shown swapped) | swapped coordinates; treating the line as y = ax (ignoring b); over-counting a step; off-by-one read on the scale |
| 6 | `a b c d a b c d a b` | **a** missing entry by constant difference; **b** "is the table linear and why?" (about half non-linear, from `genNonLinearTable`); **c** "change in y for each 1 step of x" on step-2 tables; **d** "which of these tables is linear?" (one linear, three non-linear) | differences that look constant but are not; per-row change instead of per-unit change; "yes because y always rises" |
| 7 | `a b c d e a b c d e` | **a** gradient from a table (positive, negative, ±½ on step-2); **b** y-intercept from a table that does **not** include x = 0; **c** gradient from a graph (two lattice points marked); **d** "which rule?" from a table or graph; **e** rule through (0, b) and a second point | inverted gradient (run ÷ rise); lost sign; gradient and intercept swapped; intercept read at x = 1; `b + a`; per-row change |
| 8 | `a f c d b e a c f e` | **a** meaning of the gradient; **b** meaning of the y-intercept; **c** value from the rule; **d** read a value from the table/graph in context; **e** compare two plans at a given input (which is cheaper, by how much); **f** write the rule from a sentence | swap the two meanings; "total" instead of "per unit"; add instead of multiply; compare the wrong plan |
| 9 | 8 mixed + `u v` | **u** "y = ax + b passes through (x₀, y₀); find a given b" (a whole); **v** "find b given a and a point" | forget to subtract b; forget to divide by x₀; y₀ ÷ x₀ ignoring b; swap a and b |

**Explanation / hints:** `explanation` states the value **and** the method with the numbers ("2 × (−4) = −8, then −8 + 3 = −5"). `hint1` names the first step ("Multiply the input by the number in front of x"). `hint2` shows the arithmetic with the actual numbers.

### 6.6 `shared/TableGraphVisual.jsx`

`<TableGraphVisual type data compact />`, the replacement for `AngleVisual`. Graphs are pure SVG with colours from CSS variables only; tables are real HTML `<table>` elements laid out beside or above the graph. Fixed SVG viewBox sizes as in the reference (360 × 210 compact, 440 × 270 normal); the SVG is `width: 100%; height: 100%` inside its box.

| `type` | `data` | Renders |
|---|---|---|
| `table` | `{ xs, ys, blanks[], highlight[], rule?, alt }` | Two-row table (x on top), `?` in blank cells, optional rule card above |
| `graph` | `{ window, points[{x,y,state,label?}], line?:{a,b,dashed?}, axisLabels, alt }` | Cartesian grid, axes labelled x and y, numbered ticks at every step, coordinate label beside each point, optional line |
| `table-graph` | `{ table, graph, layout:'side'|'stack' }` | Table and graph together (default for most table-based questions) |
| `machine` | `{ rule, input, output|null }` | Input → [rule box] → output diagram |
| `coords` | `{ points[], quadrantHighlight? }` | Four-quadrant grid with Roman-numeral quadrant labels and labelled points |
| `context` | `{ ctx, rule?, table?, graph? }` | Titled card with emoji, sentence, and the table/graph of that scenario |
| `rule-card` | `{ rule, text? }` | Text-only items (still satisfies the non-empty `visual` field) |

Rules: every plotted point has a **text coordinate label** or is listed in the adjacent table (never colour-only); lines are distinguished by dash pattern **and** a text tag ("target", "yours"); axis tick labels are at least 11 viewBox units; `compact` (Play inline) reduces stroke and label size; point state colours come from tokens in §10.1. `fitWindow(points, line)` returns the window and `niceAxis` steps for context graphs; abstract graphs use `WINDOW` from §6.4.

---

## 7. Simulate Station Specs

### 7.0 Common contract

All four stations: `<Station onComplete={fn} audioEnabled={bool} />`; self-contained state (no reducer dependency except `onComplete`); live SVG/HTML visuals themed with CSS variables; a `station-success` panel with a **"Complete Station X ✓"** button calling `onComplete`; seeded generation through `createRNG(Date.now() + salt)` (the reference's pattern) with **no hard-coded first case** (the reference hard-codes the first round of Stations A/B). Every drag, slider or tap-to-plot control has keyboard-operable −/+ alternatives (the `Stepper` and `GraphBoard` in `kit.jsx`). Prefix unused props with `_` (`_audioEnabled`) to keep oxlint at zero warnings.

Every station shows its **table and graph together** and keeps them linked. At widths below 640 px tables show at most 5 value columns (`useViewport().isMobile`); at or above 640 px up to 7 in Station A and 6 elsewhere. Touch targets (steppers, chips, tappable cells, grid cells) are at least 44 × 44 CSS px on screen.

**`GraphBoard` interaction model** (used by A, B, C):
- Pointer: convert with `svg.getScreenCTM().inverse()`, round to the nearest integer grid point inside the window, place on `pointerup` when the pointer moved less than 8 px since `pointerdown` (so a vertical swipe still scrolls the card). The SVG uses `touch-action: pan-y`.
- Keyboard: the board is `role="application"` with an `aria-label`; arrow keys move a visible cursor, Enter or Space places the point, Escape cancels. The cursor coordinates are announced in an `aria-live` text line.
- Alternative: **y-steppers** under the board ("Point at x = 3: y = [−] 7 [+] → Place") for users who prefer buttons over pointing.

### 7.1 Station A: `TableToLineLab` (Concept Discovery)

State: `a` (−3…3 whole, never 0), `b` (−4…4), `xs[]` (inputs the student has sent through, sorted), `combos:Set<"a,b">`, `confirmed`, `quizState`.
- Controls: two `Stepper`s for a and b; a row of x chips (−3…3; −2…2 below 640 px) that toggle an input on or off.
- Live: the machine diagram, a table with one column per chosen input, and the graph with one dot per input. Inputs **persist when a or b changes**, so students watch every dot move. From three inputs the line is drawn. Readout line: "x goes up by 1 → y goes up by **a**" and "when x = 0, y = **b**".
- A combination counts toward the gate only after it has been on screen with ≥ 3 inputs present.
- **Gate:** `combos.size ≥ 3`, at least one combination with a < 0, then one confirmation MCQ ("Why do the dots always sit on one straight line?" → **"Because y changes by the same amount every time x goes up by 1"** / "Because x and y are always equal" / "Because b is always positive" / "Because the graph has a ruler"). A wrong answer shows a gentle `Msg` and allows a retry, with no penalty.

### 7.2 Station B: `HitTheTargetLine` (Build-to-Target)

State: `round` (0–2), `solved`, `a`, `b`, `target {a, b}`, `checkStatus: 'exact' | 'close' | 'wrong' | null`.
- Rounds (generated, seeded): **1** the client's line has a fixed a and an unknown b, so only b is adjustable; **2** fixed b, only a adjustable; **3** both adjustable.
- Visible: three **target points** drawn as ringed dots with text labels, the student's line (solid, tagged "yours") and the live table of the student's rule at the target x values compared to the targets. Readout: "n of 3 points match".
- Ring colour: neutral → amber when 1–2 points match → green at 3 of 3. "Check" accepts an **exact** match only; the amber state is guidance, not acceptance.
- Help: after two wrong checks, a `Msg` points at the right idea ("Look at where the line crosses the y axis" in round 1; "Count how much y goes up for each step of x" in round 2).
- **Gate:** three rounds each solved exactly, each after a "Next round" press; then the success panel.

### 7.3 Station C: `FareBuilder` (Multi-Step / Composite Construction)

Two briefs per run: one positive-gradient context (`taxi`, `phone`, `plant`) and one negative-gradient context (`tank`, `candle`, `card`), drawn from `genContext`.
Per brief, four steps shown in a step tracker (1–4), each locking green before the next opens:
1. **Fill the table.** 2 blanks in the table of values. Each blank opens a picker of 4 `Chip`s (correct value plus misconception foils such as `a·x − b`, `a + x + b`, swapped values).
2. **Plot the points.** The student plots 3 flagged columns on the `GraphBoard` (tap, keyboard cursor, or y-stepper). Wrong placement shakes and offers "Along first, then up." When all three are right the line is drawn.
3. **Name the numbers.** Two prompts, "What does the gradient mean here?" and "What does the y-intercept mean here?", each answered from 3 labelled chips (for example "cost for each extra kilometre", "starting charge", "cost of the 4th kilometre").
4. **Read the line.** A marker on the line moves with a `Stepper` (and by dragging); the question asks for a value **beyond the table's last column** ("How much for 7 km?"), reinforcing that the line continues.
- **Gate:** both briefs fully completed. The success panel summarises each brief as "rule · table · graph".

**Height budget (Station C is the tightest), 1366 × 768:** header 84 px + `.phase-card` padding → card ≈ 668 px; card title and accent ≈ 70; workspace header ≈ 50; step tracker 36 + context card 64 + table 96 (read-only compact rows) + graph ≥ 220 + controls 56 + message 44 ≈ 516, within the ≈ 500–520 px left for the station body. If it does not fit, the body scrolls inside `.sim-body` (already `overflow-y-auto`), never clips.

### 7.4 Station D: `TableAudit` (Error-Detective)

Replaces the three static cases of the orphaned `CaseFileDetective` with a **seeded generator**. A case is `{ title, lines[{num,text}], faultyLineNum, corrections[3 × {text, correct}], explanation }`, optionally with a small `TableGraphVisual`. Student flow: tap the faulty line → pick the corrected version → case solved. Gate: **3 cases, each a different error type** (drawn without replacement from the six).

| Error type | Faulty line (example) | Correct fix |
|---|---|---|
| `sign-slip` | y = 2x − 3, x = −2: "y = 2 × (−2) − 3 = 4 − 3 = 1" | "y = −4 − 3 = −7" |
| `add-not-multiply` | y = 3x + 2, x = 4: "y = 3 + 4 + 2 = 9" | "y = 3 × 4 + 2 = 14" |
| `swap-a-b` | y = 3x + 2: "gradient = 2 and y-intercept = 3" | "gradient = 3 and y-intercept = 2" |
| `swap-coordinates` | row x = 1, y = 5: "Plot the point (5, 1): along 5, up 1" | "Plot the point (1, 5): along 1, up 5" |
| `gradient-inverted` | x = 0…3, y = 3, 7, 11, 15: "gradient = horizontal change ÷ vertical change = 1 ÷ 4" | "gradient = vertical change ÷ horizontal change = 4 ÷ 1 = 4" |
| `intercept-at-1` | x = 0…3, y = 5, 8, 11, 14: "y-intercept = y when x = 1, which is 8" | "y-intercept = y when x = 0, which is 5" |

Numbers are drawn from the §6.4 pools. **Unit-test requirement:** for every generated case, re-evaluate the faulty line with independent arithmetic and assert it is wrong, assert the correct option is right, and assert the two foil options are wrong. All text obeys the typography contract.

### 7.5 `SimulatePhase` wiring

`STATIONS` lists the four components with the names, icons and subtitles: **A** 📊 "Table-to-Line Lab" · "Change a and b, watch the dots move"; **B** 🎯 "Hit the Target Line" · "Tune the machine to match the client"; **C** 🧾 "Fare Builder" · "Table, graph and meaning in one brief"; **D** 🔎 "Table Audit" · "Find the slip in the working". The footer CTA is enabled when `simCompleted.every(Boolean)`; `COMPLETE_SIM_STATION` is dispatched by `onCompleteStation(stationIdx)` as in the reference. Station intros are narrated through `simStationIntro(stationIdx)`.

---

## 8. Audio Pipeline

### 8.1 Mechanics (reuse as is)

`config/audio.config.js`, `utils/audio.js`, `utils/audioMap.js` (auto-generated), `scripts/generate_audio.js`, `scripts/clean_audio.js` are reused verbatim. The reference engine is already compliant with the blueprint: `VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'`, `MODEL_ID = 'eleven_multilingual_v2'`, seven style keys (`statement`, `instruction`, `question`, `encouragement`, `emphasis`, `thinking`, `celebration`), static-map → live-fetch → silent-skip, next-segment preload, and **no `speechSynthesis` anywhere** (grep confirms; keep it that way). The live path calls ElevenLabs directly when `VITE_ELEVENLABS_API_KEY` is set, otherwise `/api/elevenlabs` (see R3).

### 8.2 `utils/narration.js`: derive, don't duplicate (fixes D4)

Keep the exported names from the blueprint: `wonderNarration`, `storyNarration(panelIdx)`, `simStationIntro(stationIdx)`, `playQuestionNarration(q)`, `playCorrectNarration(n)`, `playWrongNarration(n)`, `playHint1Narration(text)`, `playHint2Narration(text)`, `districtCompleteNarration(name)`, `bossStartNarration(name)`, `bossWinNarration(name)`, `reflectNarration`, `reflectCompleteNarration`, plus `getAllNarration()`, `speak(text)` and `numberToWords(n)`.

**Single source of text.** On-screen strings live in `storyContent.js` (panels), `WonderPhase` copy (exported from a small `data/wonderContent.js`), the station intro strings in `SimulatePhase`'s `STATIONS` (field `intro`), and the Reflect recap items. Narration is built from them: e.g. `storyNarration(i) = [say(speak(p.text)), emphasize(speak(p.highlight))]`. Parity is then structural, and a test asserts it (§12.3).

**`speak(text)`: on-screen notation → natural speech.** It relies on the typography contract in §6.4 (unary minus attached, binary operators spaced). Order of rules:

| On screen | Spoken | Rule |
|---|---|---|
| `−3`, `−x`, `−½` (unary, attached) | "negative three", "negative x", "negative one half" | unary minus → "negative" |
| ` − ` (spaced) | " minus " | binary minus |
| `+`, `×`, `÷`, `=` | "plus", "times", "divided by", "equals" | operators |
| `2x`, `−3x`, `½x`, `ax`, `by` | "two x", "negative three x", "one half x", "a x", "b y" | coefficient + variable |
| `(−3, 4)` | "the point negative three, four" | ordered pair with numbers |
| `(x, y)` | "the pair x, y" | generic pair |
| `y = 2x + 4` | "y equals two x plus four" | whole rules pass through the rules above |
| `$12` | "twelve dollars" | money |
| `1 km`, `4 km`, `3 GB`, `8 litres` | "one kilometre", "four kilometres", "three gigabytes", "eight litres" | units, **singular for 1, plural otherwise** |
| `Quadrant II` | "quadrant two" | Roman numerals I–IV |
| `x-axis`, `y-axis`, `y-intercept` | "x axis", "y axis", "y intercept" | hyphens dropped |
| `½` | "one half" | the only fraction character |
| `10`, `22`, `100` | "ten", "twenty-two", "one hundred" | `numberToWords` (extend the reference's ≤ 999 version; keep "and" out for Singapore/UK style only if the voice reads better, check at generation) |

**Letter pronunciation.** Isolated variable letters can be misread by a text-to-speech voice (for example "a" as the article). `speak()` reads them through a single constant map `LETTER_SOUND = { a: 'ay', b: 'bee', k: 'kay', x: 'ex', y: 'why' }`, applied **only** to standalone lowercase tokens in math context. Because `audioMap` is keyed by the post-`speak` string, the map can be changed without touching on-screen text. **Listen-test every distinct sentence shape once at generation time** (R7).

**Required unit tests for `speak`:** after `speak()`, the output contains no digits and none of `− + × ÷ = ( ) ½ $` for every string produced by `fmtNum/fmtRule/fmtPoint` over the full pools; "1 kilometre" is singular; "−3" is "negative three" but "2x − 3" is "two x minus three".

### 8.3 Generation

`generate_audio.js` keeps the reference design (`phrases = getAllNarration()`, 500 ms spacing, skip existing unless `--force`, rewrite `audioMap.js`). **Extend `getAllNarration()`** with the 10 `districtCompleteNarration(world.name)` lines, the 10 `bossStartNarration` and 10 `bossWinNarration` lines (world and boss names are static, so these need not be live), the 3 Reflect recap questions with their options and explanations, and the six station intros. Question text, options (read only on request, see below) and hints/explanations are procedural and go through the **live** path. Run `npm run generate-audio` then `npm run clean-audio` after content lock.

**Wire narration that the reference never plays (D5):** `playQuestionNarration(q)` runs when a question is shown (cancelled on answer, skipped when muted), reading `speak(q.questionText)` only. Table and graph content is **not** read aloud; it is available to assistive technology through the table caption and `visualData.alt` (R5).

### 8.4 Key handling

`VITE_ELEVENLABS_API_KEY` is embedded in the client bundle when set. Ship `.env.local.example` with the variable **empty**. For production, deploy the reference's proxy path: implement `/api/elevenlabs` as a serverless function that holds the key, and leave the client variable unset. **Rotate the key found in the reference zip (D1).**

---

## 9. Gamification

- `utils/scoring.js`: copy verbatim (`calcStars`: 9–10 → 3, 7–8 → 2, 5–6 → 1, else 0; `calcXP`: base 10 − 3 × (attempts − 1) − 2 × hints, floor 2, plus streak bonus `(streak − 2) × 2` from streak 3, capped at +10).
- `utils/badgeEngine.js`: keep `checkBadges(state)` unchanged; replace the `BADGES` display strings with the PRD §9 names and descriptions. Trigger keys: `first_correct`, `streak_5`, `streak_10`, `sim_all`, `world_3star`, `boss_won`, `answered_20`, `journey_complete`. Evaluation moves to `App.jsx` (§4.3) so all eight can fire.
- Boss Battle: 5 questions, 3 lives, one per world; on a win `UPDATE_WORLD_RESULT` carries `bossWon: true` (increments `bossesDefeated`), and the world's `boss.reward` badge name is shown in the boss-win overlay in addition to trigger #6.
- Reflect scorecard: `Stars n / 30`, XP, best streak, badge count, and the world results strip.

---

## 10. Design Tokens, Layout & Viewport

### 10.1 Tokens

`styles/design-tokens.css`: keep the reference `:root` unchanged (cosmic background, glass tokens, phase colours, `--world-0…9`, fluid `--space-*` and `--fs-*` clamps, `--header-h`). Replace the `--angle-*` block with:

```css
:root {
  --grid-line: rgba(255,255,255,0.14);  --axis: #cbd5e1;
  --pt-known: #facc15;  --pt-unknown: #f43f5e;  --pt-ok: #4ade80;
  --line-yours: #38bdf8;  --line-target: #fb923c;
  --cell-bg: rgba(255,255,255,0.06);  --cell-blank: #f43f5e;
}
```

### 10.2 Layout architecture (kept from the reference)

```
.app-container   (flex column, height: 100dvh, overflow hidden, cosmic background)
├─ <FloatingSymbols/>            (rendered ONCE here, absolute, z-0, so it does not scroll with cards)
├─ <TopNav/>                     (position: fixed; height measured → --header-h)
└─ <main.app-main>               (flex: 1; min-height: 0; padding-top: var(--header-h))
   └─ .phase-root                (flex: 1; min-height: 0; overflow-y: auto; overflow-x: hidden; padding 12–20px)
      └─ .phase-card             (glass card; margin-block: auto; max-height: calc(100dvh − var(--header-h) − 16px))
```

| Phase | Card max width | Columns | Internal scroll region |
|---|---|---|---|
| Intro | `max-w-4xl` | single | whole root |
| Wonder | `max-w-2xl` | single | root |
| Story | `max-w-5xl` | 1 column; 2 columns (image / narrative) from `md` | narrative column |
| Simulate | `max-w-6xl` | 1 column + tab strip below `lg`; 12-col grid (4 tabs / 8 workspace) from `lg` | `.sim-body` |
| Play map | `max-w-6xl` | world grid 2 columns; 5 from `sm` | map area |
| Play quiz | `max-w-6xl` | question column `max-w-4xl`; options 1 column, 2 from `sm`; table/graph stacked below `md`, side by side from `md` | **whole quiz view** |
| Reflect | `max-w-4xl` | single; score cards 3-up; world strip 5 → 10 columns at `sm` | card |

### 10.3 Mandatory layout fixes (all verified as defects in §1.3)

1. **Safe centring (D11).** Phase roots become `overflow-y-auto overflow-x-hidden`, drop `justify-center`, and the card keeps `my-auto`. The card centres when it fits and scrolls from its top when it does not. Apply to Intro, Wonder, Story, Simulate, Play, Reflect and Celebration.
2. **One card rule, in `dvh` (D12, gotcha 4).** Replace `max-h-[94vh]` / `max-h-[92vh]` and the separate `.sim-card, .reflect-card` rule with one `.phase-card { max-height: calc(100dvh - var(--header-h) - 16px); }` used by Story, Simulate, Play and Reflect. Also remove `max-h-[62vh]` from `KingdomMap` (its parent already scrolls) and change the question visual from `max-h-[32vh]` to `min-h-[11rem] max-h-[36dvh]`. Remove Tailwind `w-screen h-screen` from the `App` root and `CelebrationScreen` (`.app-container` already sets `100dvh`; `100vw` also causes a scrollbar-width overflow).
3. **Responsive TopNav (D10).** Add `screens: { nav: '1120px' }` to `tailwind.config.js` (the capsule needs about 1,090 px). At `nav` and above: unchanged. Below `nav`: Home becomes icon-only below 640 px; the capsule becomes **five numbered step buttons** with the active one expanded to show its icon and label at 640 px and above (number only below 640 px, with the active phase name shown as small text under the row); Sound becomes icon-only; ✕ stays. Width budget at 390 px: 40 (Home) + 5 × 40 (steps) + 40 (Sound) + 40 (✕) + gaps ≈ 356 px inside a 358 px content width. Nav buttons are ≥ 40 px. The `ResizeObserver` already feeds the extra Story progress row into `--header-h`, so no offsets change.
4. **Quiz scrolls (D12).** The Play quiz view container changes from `overflow-hidden` to `overflow-y-auto`; the stats bar (`Streak`, `XP`, `Lives`, timer) gets `flex-wrap` so pills never run off the right edge.
5. **Simulate below `lg` (D12).** Move the two-column split from `md` to `lg`. Below `lg`, render the four stations as a one-row tab strip (icon + letter + ✅/🔓) above the workspace, with the "Go to Practice" button and its helper text in a footer row under the workspace. The workspace therefore starts near the top on tablets and phones.
6. **Story below `md`:** keep the stacked layout; image height `h-48 sm:h-64 md:h-[420px]`; the speech bubble and pull-quote are part of the scrolling column, never clipped.
7. **Short viewports.** Keep the `@media (max-height: 800px)` compaction block (without `zoom`, as in the reference), extend it to Wonder and Story (smaller headings and padding via tokens), and let `useViewport().isShort` pick compact table/graph sizes (below).
8. **Safe areas.** The reference viewport meta already has `viewport-fit=cover`; add `padding-bottom: env(safe-area-inset-bottom)` to `.phase-root`.

### 10.4 Tables and graphs on small screens

`useViewport()` (revived from the reference, currently unused) supplies `isMobile (<640)`, `isTablet (640–1023)`, `isShort (<800 tall)`:
- **Tables:** question tables are 4–6 columns, so they fit without horizontal scroll down to 360 px (cell min width 44 px, label column 40 px). Station tables drop to 5 columns when `isMobile`.
- **Graphs:** SVG scales to its container; `compact` is used in Play and when `isShort`; minimum rendered graph height 200 px (scroll instead of shrinking below that).
- **Layout of table + graph:** side by side from `md`, stacked below.
- **Touch:** interactive cells and chips ≥ 44 × 44 px; the graph uses `touch-action: pan-y` so the card can still be scrolled (§7.0).

### 10.5 Reference screens for sign-off

Intro, Wonder, Story (panel 1 with the progress row, panel 6), Simulate (each of A–D, plus the locked/unlocked CTA), Play map, quiz (table question, graph question, context question), Boss modal, Feedback overlay (correct and wrong), Reflect (recap, scorecard), Celebration. Check at **1366×768, 1440×900, 1920×1080, 1024×768, 768×1024, 390×844**.

---

## 11. Build / Deploy

### 11.1 Commands

`npm install && npm run build` from a clean extract (verified for the reference with this dependency set); `npm run lint`; `npm run test:bank`; deploy on Vercel (SPA rewrite already excludes `/assets/` and `/api/`).

### 11.2 `index.html`

Title "TableQuest · Grade 8 Maths"; description and Open Graph text about tables of values and linear graphs with Priya, Jun Hao and Tally; keep `viewport-fit=cover`; font links as in the reference (Fredoka One, Nunito, Inter); a new `favicon.svg` (the reference ships one, re-draw as a small table/line glyph).

### 11.3 Suggested build order (milestones)

1. **Scaffold and strip.** Bootstrap (§3.3), delete the "do not carry" files, bump `package.json`, get `npm run build` green on the unchanged UI.
2. **Layout fixes first** (§10.3), because every later screen inherits them. Re-run the viewport audit on the still-angle UI to confirm D10–D12 are gone.
3. **Maths and bank.** `tableMath.js`, validators, `questionBank.js` templates, `scripts/oracle.js`, `scripts/stress_test_bank.js` passing at 300 seeds.
4. **Visual and kit.** `TableGraphVisual`, `ValueTable`, `GraphBoard`, `Stepper`, `Chip`; wire `QuestionRenderer`.
5. **Stations A–D** with their unit tests.
6. **Phases and copy** (§5.3), badge centralisation (§4.3), narration derivation (§8.2).
7. **Audio generation, story art placeholders, README, docs.**
8. **QA pass** (§12) and delivery (§13).

---

## 12. QA Plan

### 12.1 Bank stress test: `scripts/stress_test_bank.js`

At least **300 seeds × 100 questions (30,000)**. Reuse the reference's harness structure and **tighten** it. Per question assert:

- Schema complete; no `NaN`, `undefined`, empty strings; exactly 4 distinct options; `correctAnswer ∈ options`.
- **Per world, 10 distinct `questionText`s** (reference: ≥ 7).
- `visualData.alt` present and non-empty.
- **Independent recomputation:** `scripts/oracle.js` (its own small arithmetic, **no import of `tableMath.js`**) recomputes the correct answer from `visualData` (table cells, rule, points, context numbers) and it must equal `correctAnswer`; no foil may equal the oracle answer.
- **Algebraic consistency:** `validateTable`, `validateNonLinear`, `validateAxByK`, `validateContext`, `validatePlot`, `validateGradientItem` pass wherever the visual data carries those structures; every table value whole; every plotted point inside the window; half gradients only in worlds 7 and 9 and only with step-2 inputs; `b = 0` only in worlds 1 and 9.
- **Language rules:** no question, option, hint or explanation contains "slope", "rise over run", "y = mx" or "m =" (the product says gradient); typography contract holds (no `\d−\d`, no unary minus followed by a space).
- **`speak()` output** for every text field contains no digits or symbols (§8.2).
- World 9: items from at least 6 different `sourceWorld` values and both unknown-parameter templates present.
- Any 5-slot prefix of each world contains at least 3 different templates (record `visualData.template`).

### 12.2 Station tests

Unit-test the seeded generators: Station B rounds have a unique exact solution; Station C options have exactly one correct value and the foils are wrong; Station D cases satisfy the faulty/correct/foil assertions in §7.4 across ≥ 300 seeds; Station A's confirmation MCQ has one correct option.

### 12.3 Audio parity

Every string passed to a narration helper must exist in `audioMap.js` or be on an explicit "dynamic" allow-list (question text, hints, explanations). A test imports the on-screen strings (story panels, wonder copy, station intros, recap items, world and boss names) and asserts `speak(onScreen)` equals the narrated segment text. `grep -r speechSynthesis dist/` must return nothing.

### 12.4 Journey walkthrough

Wonder → Story (6 panels; header progress 1/6…6/6; last button "Enter the Rate Lab") → Simulate (all four stations completable; CTA locked until all four) → Practice (map, all four modes reachable, a Boss winnable, **all eight badges can be unlocked**, streak independent of stars) → Reflect (recap, scorecard, confetti) → Celebration. Zero console and page errors.

### 12.5 Viewport and regression

Automate with Playwright (Chromium is available in the dev container) at the six viewports in §10.5: for each screen assert (a) no button's rectangle lies outside the viewport unless inside a scrollable ancestor, (b) `document.documentElement.scrollWidth <= innerWidth`, (c) the primary CTA of each phase is reachable (visible or by scrolling the card), (d) card top is never under the header, (e) the TopNav right edge `<= innerWidth`. Take screenshots for visual review. The reference **fails** (a), (c), (d), (e) at the sizes listed in §1.3.

### 12.6 Production build and lint

Clean-clone `npm install && npm run build`; `npm run lint` with **zero warnings**.

### 12.7 Accessibility

Enlarged fonts and ≥ 44 px targets in Simulate and Play; every plotted point has a text label; every slider and tap-to-plot interaction has −/+ steppers and keyboard control; tables are semantic (caption, `scope`); visible focus rings; `aria-label`s on SVG handles and the graph board; colour is never the only signal (dash pattern plus text tags for "target" and "yours").

---

## 13. Delivery Checklist

- [ ] Zip excludes `node_modules/` and `dist/`.
- [ ] `public/assets/story/story_1.png … story_6.png` present as **true PNG, 1024 × 1024** placeholders, one file per panel (no `.jpg` duplicates); README art brief per panel (scene, Priya / Jun Hao / Tally the Data Owl, mood).
- [ ] `README.md`, `index.html`, `docs/audio_generation_pipeline.md` rewritten for TableQuest and Grade 8.
- [ ] `grep -rniE "angle|detective|inspector|grade 7|place value|amirah|wei jie|working backwards|zara|robo" src docs README.md index.html` returns nothing (the module-specific words appear only inside these documents' references to the reference build, so run the grep on the built repo, not on the docs).
- [ ] `.env.local.example` has `VITE_ELEVENLABS_API_KEY=` **empty**; `.env.local` in `.gitignore`; no real key anywhere in the zip (`grep -rn "sk_"`).
- [ ] `vercel.json`, `.oxlintrc.json`, `favicon.svg` present.
- [ ] `audioMap.js` regenerated after content lock; `clean-audio` run; every `.mp3` referenced.
- [ ] Stress-test pass log and the viewport-audit report attached.
- [ ] `npm run lint` shows zero warnings.

---

## 14. Risks

| # | Risk | Mitigation |
|---|---|---|
| R1 | Blueprint dependency versions differ from the reference's tested React 18 / Vite 5 stack. | **Retired.** Verified: the reference installs, builds and lints under the blueprint stack with no source changes (§1.1). Keep the check in CI. |
| R2 | `calcXP` provenance. | **Retired.** Present in the reference `scoring.js`; copy verbatim. |
| R3 | ElevenLabs key exposure: a live-looking key is committed in the reference's `.env.local.example`, and any `VITE_` variable is embedded in the client bundle. | Empty example file; serverless proxy for production; **rotate the exposed key**. |
| R4 | SVG pointer maths break under CSS scaling or inside scrolling cards. | `getScreenCTM().inverse()`, `touch-action: pan-y`, place-on-`pointerup` with a movement threshold; steppers and keyboard as the accessible fallback; test at all six viewports. |
| R5 | Audio-only learners cannot access table/graph content (only `questionText` is spoken). | Semantic table captions and `visualData.alt` for screen readers; questions are written so the *task* is spoken in full. Optional follow-up: a "read the table" button. |
| R6 | Timed Challenge (8 questions in 60 s, fixed by the blueprint) is tight for table and graph reading. | Keep per blueprint; confirm with stakeholders whether table modules should get a longer limit (PRD §14). |
| R7 | The TTS voice may mispronounce single letters (a, b, x, y), negative numbers or rules. | Central `LETTER_SOUND` map and `speak()` rules; listen-test each sentence shape at generation time; fix the map, not the screen text. |
| R8 | Floating-point equality for half gradients. | Halves only, step-2 inputs only; assertions in the stress test; no other fractions. |
| R9 | Dead reducer actions invite accidental reliance. | Build only on the nine live actions (§4.1); comment the rest as inert. |
| R10 | Home/Close wipes progress. | Reference already confirms via a modal when `hasProgress`; keep. |
| R11 | World-unlock rule (≥ 1★ in the previous world) is inherited, not specified by the blueprint. | Isolated in `isWorldUnlocked`; confirm with stakeholders. |
| R12 | Syllabus placement and wording were taken from public school outlines, not the MOE PDF. | PRD §14(a) and (f): verify before sign-off. |
| R13 | Timer effect re-subscribes every second and captures a stale count (D8). | Leave unless QA fails; if rewritten, hold the counter in a ref. |
