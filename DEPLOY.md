# Deployment

In **Settings → Pages**, choose **GitHub Actions**. The workflow tests PRs without deploying them. A successful build of `main` is published at https://pvtarget-glitch.github.io/AdsFreeTools/. Bookmark tools with their full hash URL (for example `#/tools/json-formatter`). The sitemap lists the single indexable document. A project-level robots.txt is included, but host-wide crawlers use the host-root robots.txt on github.io.

For Docker, run `docker compose up -d --build` and open http://localhost:8080/. Build uses `VITE_BASE=/`. Deploy behind an HTTPS reverse proxy at the origin root and preserve both isolation headers. For a public mirror, set `SITE_URL` to the canonical deployment URL.

If you configure a real TRON address, set `VITE_USDT_TRC20_ADDRESS` before building (or set the repository Actions variable with that name for Pages). It is intentionally public in the bundle. Without it, USDT is hidden; GitHub Stars remain available.
