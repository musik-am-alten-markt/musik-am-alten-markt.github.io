# AGENTS.md

## Rules

- Load web fonts with a `<link>` tag in the root route head (`src/routes/__root.tsx`), never with a remote `@import` in `src/styles.css`. A remote `@import` there is pushed past Tailwind's inlined output during the build, which makes the stylesheet request fail and the whole page render without any styling.
