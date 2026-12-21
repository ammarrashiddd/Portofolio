# Audit 004 Follow-up

Finding #1 was approved and resolved. Preview closing now restores the saved page position with an explicit instant scroll, bypassing the global `scroll-smooth` behavior.

## Verification

- `npm run build` passed; Astro generated all 9 pages.
- Browser check on `/projects/mono`: opened the preview at scroll position 600, closed it with the close button, and observed scroll position 600 after 50 ms and 300 ms.
- While the dialog was open, the body remained `position: fixed`.
- VS Code Problems reported no errors in `src/pages/projects/[slug].astro`.
- `git diff --check` passed.
