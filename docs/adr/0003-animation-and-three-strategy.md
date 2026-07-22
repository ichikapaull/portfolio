# ADR 0003: Progressive motion and 3D

Status: Accepted

Use CSS for state transitions and leaf-level Motion only where orchestration proves necessary. The finished v1 “problem to system” hero is a semantic SVG/CSS diagram. React Three Fiber remains an off-by-default enhancement that may ship only if its entire transitive production chunk remains within budget and it adds meaning beyond the SVG.

The optional scene may load after initial content and idle only on visible desktop, fine-pointer/hover, non-Save-Data, non-reduced-motion sessions. It uses demand rendering and pauses offscreen. The SVG never leaves the DOM. GSAP, global page transitions, companion cursor, and magnetic controls are excluded from the v1 baseline.
