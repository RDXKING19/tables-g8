# TableQuest — Grade 8 Mathematics · Tables of Values & Linear Graphs

**Grade:** 8 (Singapore Secondary 2)  
**Topic:** Tables of Values and Linear Graphs (`y = ax + b` and `ax + by = k`)  
**Characters:** Priya 👩‍💻, Jun Hao 👨‍💻, Tally the Data Owl 🦉  

---

## 1. Overview

TableQuest is an interactive educational math module teaching students to move fluently between a **linear rule**, a **table of values**, and a **straight-line graph**, aligned with the Singapore MOE Lower Secondary Mathematics syllabus.

Students explore:
1. **Ordered pairs & Cartesian coordinates** across all four quadrants.
2. **Tables of values** for linear relationships `y = ax + b` and `ax + by = k`, including negative inputs and coefficients.
3. **Gradient (`a`) and y-intercept (`b`)** from tables, graphs, and real-world rates.

---

## 2. Five-Phase Learning Architecture

- **Phase 1 · Wonder:** Real-world ride app pricing sheet hook (*The Mystery Fare*).
- **Phase 2 · Story (4 Client Briefs):** Narrative journey with Priya, Jun Hao, and Tally at Linear Labs.
- **Phase 3 · Simulate (3 Sections):**
  - **Section A · Rate Machine & Live Graph Lab:** Adjust rate `a` and base fee `b`, toggle input distances, and observe live table and graph updates.
  - **Section B · Fleet Rate Matcher:** Tune linear parameters to match client target checkpoints on the Cartesian grid.
  - **Section C · Real-World Service Planner:** Complete delivery and reservoir drainage briefs across table completion, plotting, interpretation, and forecasting.
- **Phase 4 · Practice (10 Worlds · 4 Modes):**
  - 10 progressive worlds covering coordinates, input-output machines, positive/negative tables, `ax + by = k` rearrangement, plotting, patterns, gradient & intercept, real-world rates, and mixed review.
  - 4 modes: Guided Practice (5 Qs + clues), Independent Practice (10 Qs), Timed Challenge (8 Qs · 60s), and Boss Battle (5 Qs · 3 lives).
- **Phase 5 · Reflect:** 3-question concept recap, scorecard (XP, Stars, Best Streak, World Results), written reflection to Tally, and confetti celebration.

---

## 3. Technology Stack

- **Framework:** React 18 + Vite 5
- **Styling:** Tailwind CSS + CSS Design Tokens (`src/styles/design-tokens.css`, `src/styles/globals.css`)
- **Visuals:** Custom SVG Cartesian grid & table components (`kit.jsx`, `TableGraphVisual.jsx`), Canvas Confetti
- **Audio:** ElevenLabs Alice (`Xb7hH8MSUJpSbSDYk0k2`, `eleven_multilingual_v2`) with silent fallback when audio assets or API key are not configured.

---

## 4. Scripts & Commands

```bash
# Install dependencies
npm install

# Start local development server (port 3000)
npm run dev

# Build production bundle (outputs to dist/)
npm run build

# Preview production build locally
npm run preview

# Run 30,000-question bank stress test (300 seeds x 100 questions)
npm run test:bank

# Offline ElevenLabs audio generation (requires VITE_ELEVENLABS_API_KEY in .env.local)
npm run generate-audio

# Clean up orphaned audio assets
npm run clean-audio
```

---

## 5. Deploying to Vercel

This repository is preconfigured for zero-config Vercel deployment (`vercel.json` + Vite):

1. Push the project to a Git repository (GitHub / GitLab / Bitbucket) or run `npx vercel` from the project root.
2. Vercel auto-detects **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Optional: add `VITE_ELEVENLABS_API_KEY` in Vercel Project Settings → Environment Variables if you want live dynamic ElevenLabs narration. Otherwise, the app runs cleanly and silently without errors.
