# Browser UI audit

Run `npm ci --ignore-scripts`, `npx playwright install --with-deps chromium`, then `npm run build && node scripts/audit-ui.mjs`. Run against an already served production build with `PREVIEW_URL` (include the trailing slash). Chromium path can be overridden with `CHROMIUM_PATH`. The workflow keeps the complete JSON report as an Actions artifact, even on failure. `AUDIT_PATHS`, `AUDIT_MATRIX`, and `AUDIT_REPORT` select local iterations without changing the CI matrix.

The suite covers all 87 catalogued tools and Home, About, Support, and Privacy, in light and dark modes at 1440 × 900 and 375 × 812. Each view is loaded directly. It checks the applied theme, viewport width, clipping/overflow of controls and output, unexpected Unicode replacement characters, JavaScript and Vue errors, failed HTTP requests, and axe color-contrast violations. Expected external endpoints are replaced with controlled local responses; unexpected contacts fail the run. The report retains axe inconclusive selectors for manual review separately from failures.

Functional fixtures check observable per-route behavior, including Unicode rendering/round trips, text and structured conversions, manipulations and generated CSS, data-entry and results, image and PDF workflows, downloads, and controlled network results. MediaRecorder uses synthetic Chromium input, not a physical microphone or OS sharing permission picker. Browser video, PDF, and image uploads use deterministic small fixtures. Neither the typeface rendering quality nor actual audio output is asserted.

## Fixes found during the audit

| Tool | Defect corrected |
| --- | --- |
| Slug Generator, Lorem Picsum | Generic field styles stretched checkboxes; native choice controls now have explicit square dimensions. |
| Grid Playground, CSS Triangle | Intrinsic code/preview width could exceed the mobile screen; output wraps and preview stays inside its column. |
| Favicon | Large image previews overflowed a narrow screen after upload; previews now scale proportionally. |
| Base64 | Browser binary strings failed on Cyrillic and emoji; the tool now encodes and decodes UTF-8 bytes. |
| File Format Info | Text and image metadata are asynchronous; their result cards could render null metadata. The tool now waits for those results, ignores stale updates and revokes image URLs. Signature matching now removes display-only hex spacing so PNG/PDF and other known headers are recognized. |
| Diff Checker, File Checksum, Regex Tester, Images to PDF, Twitter Splitter | Fixed readable foreground/background combinations on populated results. |
| Home | Active favorite stars now use a theme-aware warning color and expose their pressed state. The browser fixture checks the control and its contrast in both themes. |
| Twitter Splitter | A single oversized word produced an empty or oversize tweet. Long tokens now split at grapheme boundaries with the existing counting budget. |

## Limits

HEIC, OCR, and audible text-to-speech are mounted and layout/contrast checked, but do not yet have functional fixtures in this matrix. They need a compatible HEIC fixture, deterministic OCR language assets and a voice/audio environment, respectively. Axe warnings marked incomplete, particularly canvas and complex backgrounds, need manual evaluation. The tests do not represent Safari/Firefox or an exhaustive accessibility certification.
