# Portfolio overhaul

## What will change
- Rework the site into a restrained graphite and zinc editorial portfolio with cobalt used sparingly, crisp borders, reduced visual clutter, and a full-width sticky header.
- Rebuild the split hero with a stable rotating phrase and a usable three-tab architecture preview. Clearly mark all sample telemetry as illustrative rather than production data.
- Replace the scrolling tech marquee and oversized service and rationale grids with four engineering standards, a static stack table, and five clearly scoped service tracks.
- Present four selected systems as custom architecture cards and technical breakdowns. Keep personal or portfolio work clearly labeled, remove invented demo destinations, and use the real GitHub profile link.
- Tighten the process, about, FAQ, contact, and footer sections around the brief while keeping identity and claims accurate.
- Update metadata for Lixxon Tech and 2026, then verify the key form and service price values plus desktop and mobile layouts.

## Technical approach
- Keep the existing React section structure and centralized content in `src/content/site.ts`.
- Use semantic global design tokens, existing shadcn controls, and the reduced-motion hook. Avoid new dependencies and preserve the current client-side contact flow.
- Add a small content test for the five exact starting prices from the brief.
