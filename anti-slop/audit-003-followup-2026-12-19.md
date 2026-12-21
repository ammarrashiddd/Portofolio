# Audit 003 Follow-up

Finding #1 was approved and resolved. Project screenshots now open in a centered, bounded dialog rather than filling the screen. Its image area scrolls while the page behind it stays fixed; Escape, the close button, and clicking the backdrop dismiss it, and focus returns to the thumbnail that opened it. The delegated handlers continue working after Astro client-side navigation.

## Verification

- `npm run build` passed and generated all 9 pages.
- Browser check at 390px: preview dialog measured 358×717px in a 390×844px viewport, its image area scrolled, Escape closed it, and focus returned to the thumbnail.
- Browser check after client-side navigation to MONO: preview opened, the close button dismissed it, and focus returned to its thumbnail.
- Browser check at 1440px: preview dialog measured 1024×765px in a 1440×900px viewport; Escape closed it and focus returned to the thumbnail.
- While open on mobile, the page body remained fixed during a wheel scroll; clicking inside the preview kept the dialog open, while clicking outside closed it.
- Escape and the close button both released the scroll lock; closing restored the prior page scroll position and returned focus to the thumbnail.
- `git diff --check` passed.
