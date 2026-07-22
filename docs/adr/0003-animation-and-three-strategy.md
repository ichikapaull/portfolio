# ADR 0003: Progressive motion and 3D

Status: Accepted

Use CSS for state transitions and the current Motion package for orchestrated client interactions. Use React Three Fiber for one lightweight “problem to system” hero diagram only if the production chunk remains within budget.

The 3D scene loads after initial content, only on capable fine-pointer displays, and has a complete SVG/CSS fallback. Reduced motion and mobile select the fallback. GSAP is excluded because no v1 interaction requires its timeline/runtime cost.
