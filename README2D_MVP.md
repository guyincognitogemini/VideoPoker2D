# Video Poker - 2D MVP Status

This document outlines the current state of the Video Poker project as of the completion of the 2D Minimum Viable Product (MVP).

## Overview

The project is a functional 2D Video Poker game (Jacks or Better) built with a focus on separating core logic from the UI presentation layer. The MVP is fully playable, featuring a complete game loop, state management, and animated UI elements.

## Architecture & Tech Stack

The architecture follows the plan laid out in the original `README.md`, with a clear separation of concerns.

- **Core Logic (`src/core/`):** Pure TypeScript modules for game logic, including deck creation, shuffling, hand evaluation, and payout calculations. This layer is completely UI-agnostic.
- **Shared State (`src/shared/`):** A React Context (`GameContext.tsx`) using the `useReducer` hook provides global state management, making game state available to all UI components.
- **2D UI (`src/ui2D/`):** React components built with TypeScript for the 2D presentation layer.

**Key Technologies:**

- **Framework:** React + Vite + TypeScript
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion
- **State Management:** React Context with `useReducer`

## Features Implemented

- [x] 52-card deck logic (create, shuffle).
- [x] Full game loop: Deal, Hold, and Draw functionality.
- [x] "Jacks or Better" hand evaluation and payout system.
- [x] Credit and betting system.
- [x] Functional 2D UI built with React.
- [x] Dynamic paytable that updates based on the current bet.
- [x] 3D card flip animations using Framer Motion, showing both card backs and faces.

## Development Log & Key Decisions

Several challenges were encountered and resolved during the initial setup and implementation.

### 1. Tailwind CSS v4 Integration

- **Problem:** Initial setup with Tailwind CSS, PostCSS, and Autoprefixer resulted in styles not being applied. The Vite dev server threw errors related to the PostCSS plugin configuration.
- **Investigation:** The installed version of `tailwindcss` was v4, which introduced a new integration method for Vite. The previous PostCSS-based setup is deprecated.
- **Resolution:**
    1. Uninstalled `postcss`, `autoprefixer`, and `@tailwindcss/postcss`.
    2. Installed the new official Vite plugin: `@tailwindcss/vite`.
    3. Updated `vite.config.ts` to use the new `tailwindcss()` plugin directly.
    4. Replaced the `@tailwind` directives in `src/index.css` with a single `@import "tailwindcss";`.
    5. Deleted the now-unnecessary `postcss.config.js` file.
    
This resolved all styling issues and aligned the project with the latest Tailwind CSS v4 standards.

### 2. Static Asset Handling (Card Images)

- **Problem:** After implementing the `Card` component, the card images were broken.
- **Investigation:**
    1. Vite serves static assets from the `public` directory at the project root. The card asset folders (`playing-cards-standard-deck` and `Assets`) were not in this directory.
    2. After moving the assets, the image paths were still incorrect. The path generation logic in the `Card.tsx` component did not match the actual filenames of the SVG card images.
- **Resolution:**
    1. Created a `public` directory.
    2. Copied the `playing-cards-standard-deck` and `Assets` folders into `public`.
    3. Used the `list_directory` tool to inspect the exact filenames of the card images (e.g., `1s.svg` for Ace of Spades).
    4. Corrected the path and filename generation logic in `Card.tsx` to match the asset file structure.

### 3. Card Flip Animation

- **Decision:** The initial implementation was a simple 2D rotation. This was improved upon by a user suggestion to incorporate a card back.
- **Resolution:**
    1. The `Card.tsx` component was refactored to implement a 3D flip effect.
    2. It now contains two sides (front and back) positioned absolutely within a container that has `transform-style: preserve-3d`.
    3. The `framer-motion` animation rotates the container `180deg` on the Y-axis to create the flip effect, revealing the card face.

## How to Run

1.  Install dependencies:
    ```bash
    npm install
    ```
2.  Start the Vite development server:
    ```bash
    npm run dev
    ```
