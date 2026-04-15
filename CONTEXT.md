# Talentou Dynamic Interview — Project Context

> This file is the single source of truth for project context. Update it as the project evolves.

---

## 1. What This Project Is

**Talentou** is an AI-powered video interview platform. This repository is the **candidate-facing frontend** — the interface a job applicant uses to complete an asynchronous AI interview.

The current state is a **functional UI prototype**: all interview logic, responses, and media checks work visually, but no real AI, backend, or data persistence is wired up yet. Everything is mocked or simulated with timeouts.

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
| State/Data | TanStack Query v5 (set up, not yet actively used) |
| Forms | react-hook-form + zod |
| Icons | lucide-react |
| Package Manager | npm (also has bun.lock) |

**Design tokens** (defined in `src/index.css`):
- Primary: Talentou Purple (`hsl(262 83% 58%)`)
- Accent / Success: Talentou Mint Green (`hsl(160 60% 45%)`)
- Font: Inter
- Border radius: `0.75rem`
- Dark mode: supported via `.dark` class

---

## 3. Project Structure

```
src/
├── assets/
│   └── talentou-logo.png
├── components/
│   ├── interview/
│   │   ├── screens/
│   │   │   ├── SetupScreen.tsx       # Pre-interview checks (camera, mic, network)
│   │   │   ├── MainInterviewScreen.tsx  # Live interview UI + flow logic
│   │   │   └── CompleteScreen.tsx    # Post-interview confirmation
│   │   ├── CameraPreview.tsx         # Webcam feed + face detection overlay (setup)
│   │   ├── CandidateVideo.tsx        # Full webcam feed (during interview)
│   │   ├── ConversationPanel.tsx     # Right-side chat + input panel
│   │   ├── InterviewerPIP.tsx        # AI interviewer picture-in-picture avatar
│   │   ├── MicrophoneTest.tsx        # Real mic level detection (Web Audio API)
│   │   └── QuestionDisplay.tsx       # Question header with type badge
│   ├── ui/                           # shadcn-ui auto-generated components
│   └── NavLink.tsx
├── hooks/
│   ├── use-mobile.tsx
│   └── use-toast.ts
├── lib/
│   └── utils.ts                      # cn() helper
├── pages/
│   ├── Index.tsx                     # Root page — orchestrates the 3-screen flow
│   └── NotFound.tsx
├── App.tsx                           # Router + providers setup
├── index.css                         # Tailwind + Talentou design tokens + custom animations
└── main.tsx
```

---

## 4. Application Flow

The entire app is a **single-page, 3-step linear flow** managed by `useState` in `src/pages/Index.tsx`.

```
"setup"  →  "interview"  →  "complete"
```

### Step 1: SetupScreen (`src/components/interview/screens/SetupScreen.tsx`)

- Two-panel layout: info/instructions (left) + checks (right)
- Three checks must all pass before "Start Interview" is enabled:
  - **Camera** — `CameraPreview` requests webcam; face detection is simulated (2.5s timeout)
  - **Microphone** — `MicrophoneTest` uses the **Web Audio API** (real level detection via `AnalyserNode`); passes when sustained audio > 0.15 threshold for 10+ frames
  - **Network** — simulated via a 1.5s timeout (always passes)
- Mock interview metadata: role name, company name, estimated duration (passed as props from `Index.tsx`)

### Step 2: MainInterviewScreen (`src/components/interview/screens/MainInterviewScreen.tsx`)

- Layout: full-height, two-column
  - **Left:** `CandidateVideo` (full webcam feed) + `InterviewerPIP` (bottom-left overlay)
  - **Right:** `ConversationPanel` (400px fixed width)
- Interview is driven by a **hardcoded `interviewFlow` array** of 6 questions
- Each question has a `type`: `"video"` | `"code"` | `"text"`
- Interviewer "speech" is simulated: message appended to conversation, then a timeout (`message.length * 40ms`, max 4s) simulates speaking duration
- For `"video"` questions: candidate responses are pre-scripted and auto-appended after a delay
- For `"code"` and `"text"` questions: user types their response in `ConversationPanel` and submits manually
- After the last question, `handleInterviewComplete()` fires → transitions to `"complete"` after 2s

### Step 3: CompleteScreen (`src/components/interview/screens/CompleteScreen.tsx`)

- Centered, minimal confirmation UI
- Animated checkmark SVG
- "What happens next?" steps (static copy)
- No navigation — user closes the window

---

## 5. Key Components Deep-Dive

### `ConversationPanel` (`src/components/interview/ConversationPanel.tsx`)
The most feature-rich component. Renders differently based on `inputType`:

| `inputType` | Input rendered |
|-------------|---------------|
| `"video"` | No input — shows "Respond verbally on camera" message |
| `"code"` | Custom code editor: macOS-style traffic lights header, line numbers column, monospace textarea |
| `"text"` | shadcn `<Textarea>` — submits on `Enter` (without Shift) |

Messages are displayed with `role: "interviewer"` (primary color) vs `role: "candidate"` (muted, indented).

### `MicrophoneTest` (`src/components/interview/MicrophoneTest.tsx`)
- Uses real `getUserMedia` + `AudioContext` + `AnalyserNode`
- Real-time bar visualizer (8 bars) using `requestAnimationFrame`
- Triggers `onAudioDetected(true)` after 10+ consecutive frames above threshold

### `CameraPreview` (`src/components/interview/CameraPreview.tsx`)
- Real webcam feed via `getUserMedia`
- Overlays a dashed oval (face positioning guide)
- Face detection is **simulated** (2.5s timeout) — not real CV/ML

### `InterviewerPIP` (`src/components/interview/InterviewerPIP.tsx`)
- Simple avatar with "T" initial in a purple gradient circle
- `isSpeaking` prop toggles `.animate-speaking-pulse` (green pulse ring) and bouncing dots

---

## 6. Mock / Simulated Data

Everything currently hardcoded or faked:

| What | Where | Notes |
|------|-------|-------|
| Role name, company, duration | `src/pages/Index.tsx` | `mockInterviewData` object |
| Interview questions & flow | `src/components/interview/screens/MainInterviewScreen.tsx` | `interviewFlow` array, 6 items |
| Candidate video responses | Same file | `simulatedResponse` field on each question |
| Interviewer follow-up | Same file | `followUp` field on last question |
| Face detection | `CameraPreview.tsx` | `setTimeout(2500)` |
| Network check | `SetupScreen.tsx` | `setTimeout(1500)` |
| Interviewer speech timing | `MainInterviewScreen.tsx` | `message.length * 40ms`, capped at 4000ms |

---

## 7. Custom Animations

Defined in `src/index.css`:

| Class | Effect |
|-------|--------|
| `.animate-speaking-pulse` | Green ring pulse on interviewer avatar while speaking |
| `.animate-fade-in-up` | Fade + slide up — used on messages and complete screen |
| `.animate-checkmark` | SVG stroke draw on the completion checkmark |

---

## 8. Current Limitations (Known Gaps)

- **No backend** — no API calls, no data saved anywhere
- **No real AI** — interviewer questions are static strings, not generated
- **No speech synthesis** — interviewer "speaking" is visual only, no audio
- **No speech-to-text** — mic is tested but not transcribed
- **No video recording** — webcam is displayed but not captured/uploaded
- **Face detection is fake** — real ML (e.g. MediaPipe, face-api.js) not implemented
- **Network check is fake** — always passes after 1.5s
- **Single route** — app is one page, no deep linking or session management
- **No auth** — no candidate identity, tokens, or invite links
- **`QuestionDisplay` component** — exists but is **not used** in `MainInterviewScreen` (questions appear in `ConversationPanel` instead)
- **TanStack Query** — set up in `App.tsx` but no queries are defined yet

---

## 9. Future Development Areas

These are natural next steps based on the current architecture:

### High Priority
- [ ] **Real AI interviewer** — integrate Claude API (or similar) to generate dynamic follow-up questions
- [ ] **Speech synthesis** — use Web Speech API or ElevenLabs for interviewer audio
- [ ] **Speech-to-text** — transcribe candidate audio responses (Web Speech API / Whisper)
- [ ] **Video recording** — capture candidate video/audio using `MediaRecorder`, upload to storage
- [ ] **Backend API** — interview sessions, candidate data, response storage
- [ ] **Auth / invite flow** — unique interview links with tokens per candidate

### Medium Priority
- [ ] **Real face detection** — replace the timeout with MediaPipe FaceDetection or face-api.js
- [ ] **Real network check** — ping a health endpoint instead of a fixed timeout
- [ ] **Dynamic interview data** — fetch role/company/questions from API instead of hardcoded mock
- [ ] **Progress indicator** — show question X of Y during the interview
- [ ] **Use `QuestionDisplay`** — wire it into `MainInterviewScreen` or remove it
- [ ] **Mobile responsiveness** — current layout is desktop-first

### Lower Priority
- [ ] **Dark mode toggle** — CSS vars support it but no UI switch exists
- [ ] **Accessibility** — keyboard navigation, ARIA labels for video/mic states
- [ ] **Error recovery** — graceful handling if camera/mic disconnects mid-interview
- [ ] **Interview timer** — countdown or elapsed time display
- [ ] **Admin/recruiter dashboard** — review recorded responses

---

## 10. Development Commands

```sh
# Install dependencies
npm install

# Start dev server (localhost:5173 by default)
npm run dev

# Type check + build
npm run build

# Lint
npm run lint

# Preview production build
npm run preview
```

---

## 11. Notes for AI Assistants

- Path alias `@/` maps to `src/` (configured in `tsconfig.app.json` + `vite.config.ts`)
- All shadcn-ui components live in `src/components/ui/` — do not edit these manually; use the shadcn CLI to add/update
- Color tokens use HSL CSS variables — always use Tailwind semantic classes (`text-primary`, `bg-success`, etc.) rather than raw hex/HSL values
- The `cn()` utility from `src/lib/utils.ts` wraps `clsx` + `tailwind-merge` — use it for conditional class merging
- `react-hook-form` + `zod` are installed but not yet used — prefer them for any future form work
- TanStack Query's `QueryClient` is already set up in `App.tsx` — use `useQuery`/`useMutation` for any future API calls
