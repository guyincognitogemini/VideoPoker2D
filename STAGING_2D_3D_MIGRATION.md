Video Poker – Next Development Guidance



This document provides strategic guidance for extending the Video Poker project beyond the 2D MVP. It is written to enable Gemini CLI to plan, adapt, and make implementation choices dynamically while anticipating blockers.



Core Direction



Maintain a separation of concerns:



Core game logic and state must remain agnostic to rendering.



UI layers should consume state via a stable interface.



Renderer implementations (2D, 3D, or future variants) can evolve independently.



Begin preparing for a 3D renderer (e.g., Three.js, Babylon.js, WebGPU).



This is an exploratory path, not an immediate replacement.



The goal is to establish a swappable renderer pattern.



Abstract Renderer Layer



Introduce a conceptual Renderer Interface that defines UI responsibilities:



Card rendering (face-up, face-down, flip animations)



Table elements (paytable, credits, bet controls)



Transition and animation primitives (shuffles, deals, particle effects if desired)



Gemini CLI may choose the exact mechanism (TypeScript interface, abstract class, or React-based component boundary).



2D / 3D Coexistence



Treat 2D and 3D as parallel implementations, not replacements.



Allow the system to eventually support a toggle between modes (similar to dark/light mode).



Gemini should decide whether runtime swapping is feasible in the current phase, or whether a build-time selection is more pragmatic.



Anticipated Blockers (Advisory Notes)



Gemini CLI should think ahead to avoid rework:



Asset Pipeline



2D uses raster/SVG card assets.



3D may require textures, materials, shaders.



Suggest maintaining a unified asset naming scheme to reduce friction.



Animation Systems



2D relies on Framer Motion (React).



3D will rely on Three.js (or similar).



Ensure animations are encapsulated in the renderer layer, so logic is not tightly coupled.



State Synchronization



Both 2D and 3D must consume a single shared state.



Avoid duplicating state logic in each renderer.



Deployment Considerations



3D introduces heavier asset and compute requirements.



Gemini may want to profile bundle sizes and runtime performance, and recommend progressive loading or feature flags.



Suggested Next Actions



Define the renderer abstraction boundary (agnostic to implementation).



Extend the 2D implementation to conform to this abstraction (baseline).



Scaffold a basic 3D renderer that can consume the same state (even with placeholders).



Evaluate feasibility of runtime toggle vs. build-time selection.



Track potential blockers (assets, animation, performance) early.



Instruction to Gemini



Gemini CLI should not feel constrained to specific libraries or APIs at this stage. Its role is to:



Select appropriate abstractions.



Make pragmatic tradeoffs between runtime flexibility and delivery speed.



Document any divergences or blockers clearly in its next report.

