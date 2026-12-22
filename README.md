# Campus: The first semester

> *“Not every engineering journey is about becoming the topper. Sometimes, it’s about surviving together.”*

A playable, browser-based **2D side-scrolling story-driven college-life RPG** built with **React, Vite, Tailwind CSS, and Phaser 3**.

Experience the complete first semester of BTech life across five interconnected campus locations with animated anime-inspired characters, branching choices, relationship tracking, interactive coding & exam mini-games, an in-game phone, procedural Web Audio music, and `localStorage` save/load.

---

## Features

- **5 Interconnected Anime-Inspired Locations**
  - **College Entrance** — Morning sky, drifting clouds, falling petals, main engineering facade, security gate, and results notice board.
  - **Room 101 (Classroom)** — Diagonal window sunbeams, chalkboard, spinning ceiling fans, Prof. Rao, and classmates.
  - **Central Canteen** — Warm afternoon lighting, menu board, rising chai steam, Raju Uncle, and squad hangout tables.
  - **CS Lab & Library** — Bookshelves, glowing monitors, whiteboard checklist, and Priya Ma’am.
  - **Hostel Room 204** — Dusk-to-night window with twinkling stars, bed, glowing laptop, textbooks, and charging phone.
- **Animated Articulated Characters**
  - Smooth idle breathing, blinking eyes, swinging walk cycles, jump physics with dust puffs, horizontal facing flip, and dynamic SVG expression portraits in dialogue.
  - Meet **Madhur** (the topper), **Ashish** (the carefree bunk-buddy), **Urooj** (the ambitious planner), and **Rohan** (the quiet creator).
- **Complete First-Semester Storyline (Prologue + Chapters 1–5)**
  - Real choices affecting **Attendance**, **Academics**, **Energy**, **Stress**, and **Friendship scores (0–100)**.
  - **3 Deterministic Branching Endings**:
    - *Ending A — Stronger Together*
    - *Ending B — Everyone for Themselves*
    - *Ending C — A New Beginning*
- **Interactive Activities**
  - **Class Attendance Decisions** (focus, arrive late, crack a joke, or bunk).
  - **Assignment 1 Coding Challenge** (interactive missing-code puzzle with friend hints).
  - **Internal Exam Prep Sprint** (timed rapid-fire engineering quiz).
  - **Hostel Room Interactions** (laptop, study books, bed to sleep/advance day, phone).
- **In-Game Smartphone & Persistence**
  - Dynamic story messages from friends, department announcements, and Semester 1 checklist.
  - Full `localStorage` Save / Continue / Reset progress support.
- **Zero-Dependency Procedural Audio**
  - Gentle Web Audio ambient chord progressions per location + crisp footsteps, jump, interaction, and notification SFX with mute toggle.

---

## Controls

| Action | Key / Input |
| :--- | :--- |
| Move Left / Right | `A` / `D` or `Left` / `Right` Arrow |
| Jump | `Space` |
| Interact / Advance Dialogue | `E` (or Click) |
| Pause Menu | `ESC` |
| Quick Campus Travel | Top HUD location pills or walk through doors |

---

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Project Structure

```text
src/
  components/
    Activities.jsx      # Coding Assignment & Timed Exam mini-games
    AnimePortrait.jsx   # Dynamic SVG anime character portraits with expressions
    DialogueBox.jsx     # Typewriter dialogue engine, choices, history drawer
    HUD.jsx             # Status bars, chapter objective, map pills, friendships
    Menus.jsx           # Main Menu, Pause Menu, Settings, Credits, Ending Screen
    PhoneModal.jsx      # Interactive in-game smartphone
  game/
    characters/
      CharacterSprite.js    # Articulated animated Phaser 2D character rig
    scenes/
      CampusScene.js        # Main side-scrolling Phaser scene & physics
      EnvironmentRenderer.js# Procedural anime backgrounds for all 5 locations
    systems/
      AudioManager.js       # Procedural Web Audio ambient music & SFX
      GameState.js          # Reactive state store + localStorage persistence
    GameEngine.js           # Phaser bootstrap bridge
  story/
    chapters.js         # Chapters, objectives, locations, initial phone messages
    characters.js       # Character metadata & visual palette definitions
    decisions.js        # Dialogue trees, choices, coding & exam questions
    endings.js          # Deterministic ending calculation & epilogues
  styles/
    index.css           # Tailwind CSS + glassmorphism & animation utilities
  App.jsx               # Main application shell bridging Phaser & React UI
  main.jsx              # Entry point
```
