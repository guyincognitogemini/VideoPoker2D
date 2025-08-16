Video Poker MVP

Overview



Playable Video Poker (Jacks or Better) designed to scale from 2D MVP to 3D immersive version. Focus on separating core game logic from presentation so both 2D and 3D UIs can reuse the same state and logic.



MVP features:



Deck of 52 cards (shuffle, deal, hold/discard, draw).



Hand evaluation and payout calculation.



Credits system (bet, win, update balance).



Minimal functional UI.



Expandable architecture for animation, 3D, particles, and effects.



Architecture



core/: pure game logic, deck handling, evaluation, payouts.



shared/: context, hooks, assets.



ui2D/: 2D React + Tailwind (or MUI) + Framer Motion for flips.



ui3D/: React Three Fiber + Three.js, 3D meshes, particle effects.



main.tsx: entry point, toggle between 2D and 3D.



Game logic is UI-agnostic. UI layers consume shared state via hooks/context.



Suggested Stack



TypeScript



React + Vite



Tailwind CSS or Material UI



Framer Motion for 2D animations



React Three Fiber + Drei for 3D



Context API for state



Transition 2D → 3D



Logic remains in core/.



State management in shared/.



UI implemented separately in ui2D/ and ui3D/.



Entry point toggles between them.



Maximum code reuse across both.



Effects



Card flips: 2D with transforms, 3D with mesh rotations.



Dealing animations: slide, bounce, ease.



Particles: win effects, sparkles, bursts.



Sound design for deal, flip, win.



Roadmap



Core logic + 2D MVP.



Add animations and simple transitions.



Paytable UI + credit tracking.



Sound + particles.



Prototype 3D with React Three Fiber.



Expand shaders, lighting, immersive effects.



Mobile or VR/AR extensions.



Notes for Gemini CLI



Treat this as context, not strict instructions.



Focus on modularity and separation of concerns.



Scaffold quickly, refine iteratively.



Make implementation decisions autonomously where abstract.

