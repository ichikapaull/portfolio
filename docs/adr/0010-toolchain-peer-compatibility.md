# ADR 0010: Toolchain peer compatibility adjustment

Status: Accepted

Keep the product runtime requirements at the Next.js 16.2 patch line, React 19.2.8, and Payload 3.86.0. Pin ESLint 9.39.5 and TypeScript 6.0.3 instead of the newer registry releases because `eslint-config-next@16.2.11` currently resolves plugins that declare ESLint 9 and TypeScript below 6.1 as their supported peer ranges. ADR 0011 separately records the security-driven Next patch.

This is the smallest evidenced adjustment: it affects development tooling only and avoids forced peer overrides in deterministic installs. Re-evaluate after the matching Next.js lint stack officially expands its ranges; do not upgrade merely to remove the ADR.
