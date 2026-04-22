# Talentou Dynamic Interview — Project Context

> This file is the single source of truth for project context. Update it as the project evolves.
> Last updated: 2026-04-21

---

## 1. What This Project Is

**Talentou** is an AI-powered video interview platform. This repository is the **candidate-facing frontend** — the interface a job applicant uses to complete an asynchronous AI interview.

Current state: a **functional UI prototype**. All interview logic, responses, and media checks work visually, but no real AI, backend, or data persistence is wired up. Everything is mocked or simulated with timeouts.

The project was scaffolded via **Lovable** (lovable.dev), a vibe-coding/AI IDE. The `README.md` still contains Lovable boilerplate.

---

## 2. Tech Stack

| Layer | Technology |
|-------|-----------|
| Bundler | Vite 5 |
| Framework | React 18 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 3 + custom CSS animations |
| Component Library | shadcn-ui (Radix UI primitives) |
| Routing | react-router-dom v6 |
| State/Data | TanStack Query v5 (configured, not yet used) |
| Forms | react-hook-form + zod (installed, not yet used) |
| Icons | lucide-react |
| Package Manager | npm (bun.lock also present — not the active manager) |

**Design tokens** (defined in `src/index.css`):
- Primary: Talentou Purple `hsl(262 83% 58%)`
- Accent / Success: Talentou Mint Green `hsl(160 60% 45%)`
- Font: Inter
- Border radius: `0.75rem`
- Dark mode: full CSS variable set defined under `.dark` — no UI toggle yet

---

## 3. Project Structure

```
src/
├── assets/
│   └── talentou-logo.png
├── components/
│   ├── interview/
│   │   ├── screens/
│   │   │   ├── SetupScreen.tsx          # System checks (camera, mic, network) + tips
│   │   │   ├── MainInterviewScreen.tsx  # Live interview UI + flow state machine
│   │   │   └── CompleteScreen.tsx       # Post-interview confirmation
│   │   ├── CameraPreview.tsx            # Webcam feed + face detection overlay
│   │   ├── CandidateVideo.tsx           # Full webcam feed (during interview)
│   │   ├── ConversationPanel.tsx        # Right-side chat + input panel
│   │   ├── InterviewerPIP.tsx           # AI interviewer panel (full tile, not PIP)
│   │   ├── MicrophoneTest.tsx           # Real mic level detection (Web Audio API)
│   │   ├── QuestionDisplay.tsx          # Question header with type badge (unused)
│   │   └── SystemCheckItem.tsx          # Reusable status row for system checks
│   ├── ui/                              # shadcn-ui auto-generated components
│   └── NavLink.tsx
├── hooks/
│   ├── use-mobile.tsx
│   └── use-toast.ts
├── lib/
│   └── utils.ts                         # cn() helper (clsx + tailwind-merge)
├── pages/
│   ├── Setup.tsx        # /setup route — wraps SetupScreen, navigates to /eula
│   ├── EULA.tsx         # /eula route — terms & consent before interview
│   ├── Interview.tsx    # /interview route — wraps MainInterviewScreen
│   ├── Complete.tsx     # /complete route — wraps CompleteScreen
│   └── NotFound.tsx
├── App.tsx              # Router + providers; / redirects to /setup
├── index.css            # Tailwind + design tokens + custom animations
└── main.tsx
```

---

## 4. Application Flow

The app is a **4-step linear flow** implemented as proper React Router routes.

```
/ → redirect
  ↓
/setup → /eula → /interview → /complete
```

### Step 1: `/setup` → `SetupScreen`
(`src/pages/Setup.tsx` + `src/components/interview/screens/SetupScreen.tsx`)

- Two-column layout: checks on left (55%), info on right (45%)
- **Left panel**: `CameraPreview` + `MicrophoneTest` stacked vertically
- **Right panel**: Talentou logo, role/company info, proctoring notice, 8-tip grid (Good Lighting, Stable Connection, etc.), network status row, CTA button
- Three checks must all pass before "Continue to Terms →" is enabled:
  - **Camera** — `CameraPreview` requests webcam; face detection **simulated** (2.5s timeout)
  - **Microphone** — `MicrophoneTest` uses real Web Audio API (`AnalyserNode`); passes after 10+ consecutive frames above 0.15 amplitude threshold
  - **Network** — **simulated** (always passes after 1.5s timeout)
- Mock data hardcoded in `src/pages/Setup.tsx`: role "Senior Frontend Developer", company "TechCorp Inc.", duration "~15 minutes"

### Step 2: `/eula` → `EULA`
(`src/pages/EULA.tsx`)

- Two-column layout matching SetupScreen dimensions: live camera feed on left (55%), terms on right (45%)
- Right panel contains 7 legal sections (Recording Consent, AI-Assisted Analysis, Data Privacy, Data Retention, Your Rights, Technical Requirements, Fair Evaluation)
- Scrollable terms box in the middle; checkbox + "Back" / "I Agree & Proceed" buttons pinned to footer
- "I Agree & Proceed" is disabled until the checkbox is checked
- Back button navigates to `/setup`

### Step 3: `/interview` → `MainInterviewScreen`
(`src/pages/Interview.tsx` + `src/components/interview/screens/MainInterviewScreen.tsx`)

- **Full-screen Talentou AI background** (`#2e136d` gradient) — no side panels
- Dot-grid texture + ambient glow blobs overlay the background
- **Candidate PIP**: fixed `w-52 h-36` in the bottom-right corner with a "You" label
- **AI avatar ("T" circle)**: centered on screen; radiating rings + `animate-speaking-pulse` when `isSpeaking`
- **Waveform bars**: animated blue bars below avatar when speaking; "Listening..." text when not
- **Caption card**: frosted-glass card centered below the avatar showing the current interviewer message (`currentCaption` state)
- No `ConversationPanel` — message history is not shown; only the latest caption is displayed
- Interview driven by hardcoded `interviewFlow` array of 6 questions
- Question types: `"video"` | `"code"` | `"text"`
- Interviewer speech simulated: `currentCaption` set + `isSpeaking` true for `min(message.length * 40ms, 4000ms)`
- For `"video"` questions: auto-advances after simulated response delay
- For `"code"` / `"text"` questions: a **floating input panel** appears on the left side (`left-6`, `w-[360px]`, vertically centered) only after speaking finishes — shows a code editor (macOS traffic lights, line numbers, monospace) or plain textarea
- Input panel footer hint: "Enter to send · Shift+Enter for new line" (text) or "Write your solution above" (code)
- Last question has a `followUp` field — interviewer gives a closing reply before navigating to `/complete`
- On complete: caption updates to closing message, then `navigate("/complete")` fires after 2.5s

### Step 4: `/complete` → `CompleteScreen`
(`src/pages/Complete.tsx` + `src/components/interview/screens/CompleteScreen.tsx`)

- Centered minimal layout; animated checkmark SVG, "What happens next?" step list
- No navigation — user closes the window

---

## 5. Key Components

### `ConversationPanel` (`src/components/interview/ConversationPanel.tsx`)
Still exists but is **no longer used** in `MainInterviewScreen`. The interview screen now shows only the latest caption inline. The component remains available for potential re-use.

### Inline Input Panel (inside `MainInterviewScreen`)
For `"text"` and `"code"` questions, a floating dark-frosted panel appears on the **left side** of the screen (`left-6`, `w-[360px]`, vertically centered) after the interviewer finishes speaking:

| `inputType` | Input rendered |
|-------------|---------------|
| `"video"` | No input — candidate responds verbally on camera |
| `"code"` | macOS traffic-light header, line numbers sidebar, monospace textarea |
| `"text"` | Plain textarea — `Enter` to send, `Shift+Enter` for newline |

### `InterviewerPIP` (`src/components/interview/InterviewerPIP.tsx`)
**No longer used** in `MainInterviewScreen`. The AI avatar + animations are now rendered inline in `MainInterviewScreen` at full-screen scale. The component still exists.

### `MicrophoneTest` (`src/components/interview/MicrophoneTest.tsx`)
- Real `getUserMedia` + `AudioContext` + `AnalyserNode`
- Real-time bar visualizer using `requestAnimationFrame`
- Calls `onAudioDetected(true)` after 10 consecutive frames above 0.15 threshold

### `CameraPreview` (`src/components/interview/CameraPreview.tsx`)
- Real webcam feed via `getUserMedia`
- Dashed oval face-positioning guide overlay
- Face detection **simulated** (2.5s timeout), not real ML

---

## 6. Mock / Simulated Data

| What | Where | Notes |
|------|-------|-------|
| Role, company, duration | `src/pages/Setup.tsx` | `mockInterviewData` constant |
| 6 interview questions + responses | `src/components/interview/screens/MainInterviewScreen.tsx` | `interviewFlow` array |
| Simulated candidate video responses | Same file | `simulatedResponse` field |
| Interviewer follow-up on last question | Same file | `followUp` field |
| Face detection | `CameraPreview.tsx` | `setTimeout(2500)` |
| Network check | `SetupScreen.tsx` | `setTimeout(1500)` |
| Interviewer speech timing | `MainInterviewScreen.tsx` | `message.length * 40ms`, max 4000ms |

---

## 7. Custom Animations

Defined in `src/index.css`:

| Class | Effect |
|-------|--------|
| `.animate-speaking-pulse` | Green ring pulse on interviewer avatar while speaking |
| `.animate-fade-in-up` | Fade + slide up — used on messages and complete screen |
| `.animate-checkmark` | SVG stroke draw on the completion checkmark |

---

## 8. Known Gaps / Current Limitations

- **No backend** — no API calls, nothing persisted
- **No real AI** — questions are static strings
- **No speech synthesis** — interviewer "speaking" is visual only, no audio
- **No speech-to-text** — mic is tested but never transcribed
- **No video recording** — webcam displayed but not captured or uploaded
- **Face detection is fake** — real ML (MediaPipe, face-api.js) not implemented
- **Network check is fake** — always passes after 1.5s
- **No auth / invite flow** — no candidate identity, tokens, or invite links
- **Single hardcoded interview** — role/company/questions are not fetched from any API
- **`QuestionDisplay` component** — exists in `src/components/interview/QuestionDisplay.tsx` but is never used
- **TanStack Query** — `QueryClient` configured in `App.tsx`, but no queries defined
- **react-hook-form + zod** — installed but unused
- **Mobile** — layout is desktop-first, not responsive

---

## 9. Future Development Areas

### High Priority
- [ ] **Real AI interviewer** — integrate Claude API to generate dynamic follow-up questions
- [ ] **Speech synthesis** — Web Speech API or ElevenLabs for interviewer audio
- [ ] **Speech-to-text** — transcribe candidate audio (Web Speech API or Whisper)
- [ ] **Video recording** — `MediaRecorder` API to capture and upload responses
- [ ] **Backend API** — interview sessions, candidate data, response storage
- [ ] **Auth / invite flow** — unique per-candidate interview links with tokens

### Medium Priority
- [ ] **Dynamic interview data** — fetch role/company/questions from API (replace hardcoded mock)
- [ ] **Real face detection** — MediaPipe FaceDetection or face-api.js
- [ ] **Real network check** — ping a health endpoint
- [ ] **Progress indicator** — show "Question X of Y" during interview
- [ ] **Use or remove `QuestionDisplay`** — wire into `MainInterviewScreen` or delete
- [ ] **Mobile responsiveness**

### Lower Priority
- [ ] **Dark mode toggle** — CSS vars support it, no UI switch exists
- [ ] **Accessibility** — keyboard nav, ARIA labels for camera/mic states
- [ ] **Error recovery** — handle camera/mic disconnect mid-interview
- [ ] **Interview timer** — countdown or elapsed time display
- [ ] **Admin/recruiter dashboard** — review recorded responses

---

## 10. Development Commands

```sh
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Type-check + production build
npm run build

# Lint
npm run lint

# Preview production build
npm run preview
```

---

## 11. Notes for AI Assistants

- Path alias `@/` maps to `src/` — configured in `tsconfig.app.json` + `vite.config.ts`
- All shadcn-ui components are in `src/components/ui/` — do not edit manually; use the shadcn CLI
- Color tokens use HSL CSS variables — always use Tailwind semantic classes (`text-primary`, `bg-success`, etc.), not raw hex/HSL
- The `cn()` helper in `src/lib/utils.ts` wraps `clsx` + `tailwind-merge` — use it for conditional class merging
- `react-hook-form` + `zod` are installed — prefer them for any future form work
- TanStack Query's `QueryClient` is set up in `App.tsx` — use `useQuery`/`useMutation` for future API calls
- The `InterviewerPIP` component name is a misnomer — it is a full-height panel tile, not a floating overlay
- The EULA page (`/eula`) still has the company name "TechCorp Inc." hardcoded directly in the component body (not passed as a prop like in `SetupScreen`)
