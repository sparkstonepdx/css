---
"@sparkstone/css": minor
---

`.app-shell` and `.app-scroll`: the app's layout with the dock as its second row, so the page scrolls inside `.app-scroll`, the document never does, and nothing has to be measured to keep a page above the dock (build-docs DECISIONS 2026-11-29). `.dock` inside the shell is static; on its own it stays fixed, so apps not on the shell don't change. Proposal, see DESIGN-REVIEW.md.
