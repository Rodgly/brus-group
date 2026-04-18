# Brus — Personal AI Assistant

> **Project handoff document.** Use this as context when continuing development in VS Code, Claude Code, or any other environment. Paste this entire file at the start of a new conversation so the assistant understands the full context before writing code.

---

## Who This Is For

**User:** Rod
**Problem:** Juggling a demanding job, a small team with big responsibilities, and personal goals around health, reading, and financial independence. Feels overwhelmed, struggles with consistency, and has been falling back on sticky notes because digital tools haven't stuck.

**Why sticky notes work for Rod:**
- Always visible on the monitor
- Tangible feedback — physical satisfaction of throwing one away when done
- Low friction to write
- Forces brevity

**The app must replicate that feeling, not replace it with complexity.**

---

## Core Philosophy

### Signal vs Noise
Every task in Rod's world is either a **Signal** (matters today, worth doing) or **Noise** (can wait, delegate, or ignore). The app enforces this distinction.

### Three Things. No More.
Only **three Signal slots per day**. If a fourth task tries to enter, the lowest-priority Signal auto-demotes to Noise. This is a hard constraint — it's the whole point.

### The Four Priorities
Rod's current life focus (re-evaluate monthly):
1. **Gym consistency** — even while traveling
2. **Reading** — carving out daily time
3. **Eating healthy / fasting** — sustaining the routine
4. **Getting better at work** — leveling up without burning out

Financial independence is a Phase 2 goal, not a current daily priority. Wealth targets are already on track via existing channels.

---

## App Architecture

### Name: Brus
Personal AI assistant. Spelled **B-R-U-S** (not Bruce). Pronounced like "Bruce" but spelled differently — important for branding and voice activation.

### Views (toggle between)

**1. Today**
- Three Signal slots: `Now`, `Next`, `After`
- Noise bucket below
- Auto-demote lowest Signal when a 4th is added
- Tap to complete → moves to Done with satisfying feedback

**2. Inbox**
- Quick capture landing zone
- Items sit here uncategorized until user sorts them
- Prevents forcing a category decision in the moment of capture

**3. Ideas**
- Separate collection for concepts, not actionable tasks
- "I've got this idea but no pen and paper" use case
- Distinct from Signal/Noise — these are for dwelling on, not doing

**4. Done**
- Completed tasks log
- Provides the sticky-note-throwaway satisfaction

**5. Trash**
- Deleted items recoverable for 30 days
- Auto-purge after 30 days
- Safety net against accidental deletion

### Daily Reminders (separate system)
Not tasks — nudges. Configurable notifications throughout the day:
- "Have you been to the gym?"
- "Time to read your book"
- "Fasting window check-in"
- "Quick end-of-day review: what moved, what's done, what to delegate?"

User sets times and messages. These live outside the task system entirely.

**UI note:** Reminders should be unobtrusive — floating/subtle, never blocking the task UI. Think ambient nudge, not alert.

---

## Voice Capture Flow

1. Tap the mic button → **auto-starts recording** (no second tap needed)
2. Uses Web Speech API for transcription (free, browser-native)
3. After transcription, prompt: **"Signal, Noise, or Idea?"**
4. Selected category → item lands in the right place
5. Future: **wake word "Hey Brus"** for hands-free capture via AirPods

---

## Task Detail View
- Click any task to expand inline
- Jira-style drill-down: title at top, then notes, acceptance criteria, deadline, tags
- Edit everything inline — no modal gymnastics

---

## Design Direction
- **Warm dark theme** with amber accents
- **Fraunces** display font for headings
- Minimal, clean, sticky-note-inspired
- Mobile-first (Rod uses his phone for capture)
- Large touch targets
- Never more than three Signals visible at once — discipline through UI

---

## Current Status

**Prototype built on Lovable:**
- URL: https://threesignal.lovable.app
- Lovable project: `1bcfb96e-22af-4162-80e4-349996c37f82`
- Codebase repo: https://github.com/Rodgly/threesignal.git
- Has: voice capture, three Signal slots (Now/Next/After), Noise bucket, auto-demote, localStorage, warm dark theme
- Uses Lovable Cloud for backend (built-in, no external setup)

**Known bugs (to fix via Lovable prompts):**
- [ ] Cannot move a task from Noise → Signal or Noise → Idea once it lands in Noise (no action available)
- [ ] Reminder management UI is not functional — trigger exists but can't add/edit/delete reminders

**What's missing / to add:**
- [ ] Rename branding from "Triage / Three Signal" to **Brus**
- [ ] Ideas view (separate from Noise)
- [ ] Inbox view for pre-sorted captures
- [ ] "Signal, Noise, or Idea?" prompt after voice transcription
- [ ] Inline task editing
- [ ] Task detail drill-down (Jira-style)
- [ ] Daily reminder system (notifications, not tasks)
- [ ] Trash with 30-day auto-purge
- [ ] User authentication (so it's shareable without data bleed)
- [ ] Wake word support ("Hey Brus")
- [ ] AirPods / Bluetooth headset hands-free flow

---

## Tech Stack (Recommended for VS Code Rebuild)

If moving off Lovable to full-code:

- **Framework:** Next.js (App Router) or Vite + React
- **Styling:** Tailwind CSS
- **Backend / DB / Auth:** Supabase (Postgres, auth, realtime, EU region available)
- **Voice:** Web Speech API (upgrade to ElevenLabs/Whisper later if needed)
- **Notifications:** Web Push API + service worker
- **Deployment:** Vercel or Netlify
- **AI layer (Phase 2):** Anthropic Claude API for intelligent prioritization, categorization, and coaching nudges

---

## Phase 2 — AI Layer (after weeks of daily use)

Do not build until the core app is stable and Rod is using it every day. The AI needs real usage data to be useful.

- **Claude API — smart capture classification:** After voice or text capture, Claude suggests Signal/Noise/Idea based on Rod's historical patterns. User always confirms — no silent overrides.
- **Claude API — daily review summary:** End-of-day nudge summarises what moved, what's done, what to reconsider tomorrow.
- **Claude API — re-prioritisation coaching:** When Rod's load shifts, Claude surfaces what to demote before he hits the wall.
- **Photo-to-tasks:** Take a photo of a handwritten note or whiteboard. Claude transcribes it, splits it into discrete tasks, and drops them in Inbox for sorting. One tap to capture a whole page of notes.
- **Work/personal split:** Two Brus instances (home + work) with a secure handshake to pass non-sensitive items between them. OAuth or signed JWT exchange, never shared credentials.

---

## Phase 3 — Integrations (after sharing with others)

Only build integrations Rod actually lives in. Start with one, not five.

- **WhatsApp or Slack (pick one):** Forward a message to Brus → it lands in Inbox. Claude extracts the actionable part if needed.
- **Gmail / Outlook:** Flag an email → it lands in Inbox with sender and subject as context.
- **MCP server:** Expose Brus task data via Model Context Protocol so Claude (and other AI tools) can read and write tasks directly without custom API work.
- **Sharing:** Once auth is in, shareable links for specific boards — but default private.
- **Multi-user:** User auth already in place → just scope data by user_id.

---

## Parked Ideas (log, don't build)

Ideas worth remembering but not worth building until Phase 2/3 is proven:

- Wake word "Hey Brus" via AirPods for fully hands-free capture
- Apple Watch complication showing today's three Signals
- Calendar integration — surface deadline conflicts against Signal slots
- Weekly review mode — structured prompt to clear Noise and reset Signals for the week

---

## Key Decisions Already Made

| Decision | Choice | Why |
|---|---|---|
| Voice transcription | Web Speech API | Free, browser-native, good enough to start |
| 4th Signal behaviour | Auto-demote lowest to Noise | Enforces the "three things" rule structurally |
| Persistence | Cloud sync (Lovable Cloud for now) | So refresh doesn't wipe tasks |
| Capture categorisation | Ask user after transcription | User stays in control, no AI miscategorisation early |
| Delete behaviour | 30-day trash | Safety net without infinite clutter |
| Theme | Warm dark + amber | Comfortable, sticky-note-adjacent |
| Backup strategy | Cloud DB, not GitHub | GitHub is for code, not user data |
| Launch scope | Personal use first, share later | Prove it works before making it multi-user |

---

## The Guiding Principle

> **Brus is a sticky note with a brain.** It should feel as light and obvious as pen on paper, while quietly doing the prioritisation work in the background. If it ever feels like software, it's failed.

---

## How to Use This Document

When continuing in VS Code or another environment:

1. Paste this entire file at the start of a new chat with Claude (or any capable LLM)
2. Say: *"This is the context for my project Brus. I want to continue building it. Let's start with [specific feature]."*
3. The assistant will have the full picture — philosophy, decisions, roadmap — and won't need to re-litigate design choices that are already settled.

Update this file as the project evolves. It's a living document.
