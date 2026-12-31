---
title: Work Changelog
description: Dated notes on changed files, deliverables, tooling, checks, and verification.
doc_type: work_log
status: active
created: 2026-07-19
updated: 2026-12-31
tags:
  - project-memory
  - changelog
  - work-log
  - verification
audience:
  - agent
  - maintainer
related:
  - PROJECT_CONTEXT.md
  - DECISIONS.md
  - TASKS.md
---

# Work Changelog

## 2026-12-31

- Added Updates for Agent Skills, Rate Photos and Malaysia Personas v1.0.0. Added Agent Skills and Rate Photos to the catalog without changing the six featured Projects. The local production build contains 15 Projects and 25 Updates.
- Added release notes and direct downloads to First Light, Public Draft Share 1.0.3 and EnjinMel SMTP 0.2.7. Kept their original dates and URLs. Verified all three downloads against GitHub’s SHA-256 checksums and checked the Malaysia Personas sample filters.
- The new catalog and Update expectations failed on the original build. On Node 22.24.0, `npm run check` passed all seven Worker tests, Astro diagnostics, Update fixtures, the build and 49 browser tests. Inspected all six Updates and both new Projects at 390 px and 1440 px locally. No deployment.

## 2026-12-27

- Extended the build hook, fixtures and browser assertions for media, icons, social images, responsive sources and CSS dependencies. The responsive preload fixture failed before the fix. A font change propagated through nested stylesheets without changing an unrelated image URL. Astro checks, seven Worker tests and 49 browser tests passed.

- Replaced manual assetUrl calls with automatic HTML asset versioning at build time. The new static demo fixture failed before the change and passed afterward. All seven Worker and 48 browser tests passed unchanged. Verified all six existing asset URLs stayed stable and edits to fixture CSS and module JavaScript changed only the corresponding versions.
- Added content versions to all six local CSS and JavaScript URLs, including the First Light shell now rendered by Astro. Verified the new check failed on unversioned HTML, then seven Worker and 48 browser tests passed. Two temporary rebuilds confirmed that only edited files changed versions.
- Fixed the First Light transition locally on the Project and Update. The live 760 px poster shrank to a 571 px canvas. Both now use the same 760 × 427.5 px opening shot locally. The poster stays visible while the frame renders. Verified the sizing regression failed before the fix, inspected desktop and mobile, and passed seven Worker and 47 browser tests.
- Added the shared First Light embed after the breakfast example on the SimReady GLB Tools Project page locally. Only the Project and Update containing the embed load its script. Verified the new playback test failed before the change, then all seven Worker and 46 browser tests passed. Inspected the desktop poster and phone playback at 1440 and 390 px.
- Published the embed at `9946a0a`. Verified the live homepage link, scoped headers, deferred model downloads, playback, seeking and credits. The controls overflowed by 18 px at a 390 px viewport with fullscreen available. Set the player footer minimum width to zero and moved phone checks ahead of fullscreen activation. The regression failed before the fix and passed at 320 and 390 px afterward.
- Added a reusable click-to-load player for Updates and a self-hosted First Light build with model credits, a source patch and a scoped Pages policy. Verified the local desktop and mobile layouts, playback under simulated headers, recovery, no-JavaScript link and a second demo fixture. All seven Worker and 45 browser tests passed. Rechecked Astro diagnostics after excluding the prebuilt player assets from TypeScript. Live headers and playback await publication.
- Added the First Light Update locally with a WebP screenshot, demo instructions and model credits from SimReady GLB Tools commit `73e821d`. All seven Worker and 41 browser tests passed. After linking the screenshot, rebuilt and reran four affected tests successfully. Inspected the Update at 390 px and 1440 px.
- Added SimReady GLB Tools first in Selected projects and the catalog, preserving the other five featured projects. Updated filter tests and checked the empty timeline for projects without Updates. Node 22 `npm run check` passed seven Worker tests and 41 browser tests. Verified the 3D filter, homepage card and project page locally at 390 px and 1440 px.

## 2026-12-26

- Featured Malaysia Persona first on the homepage and updated the introduction to include the research tool. The other four projects keep their order. Verified the filters, WebMCP and generated Markdown with `npm run check` (seven Worker tests and 41 browser tests passed). Inspected the homepage at 390 px and 1440 px.
- Added the non-featured [Malaysia Persona Project](https://liewcf.org/projects/malaysia-persona/) and [checkout comparison Update](https://liewcf.org/updates/malaysia-persona-page-comparison/) locally. Updated the catalog counts and browser tests. On Node 22.24.0, `npm run check` passed all seven Worker tests, Astro checks, Update fixtures, the static build and 41 browser tests. Inspected both pages at 390 px and 1440 px and verified both public GitHub links.

## 2026-12-25

- Added the non-featured [Frens Window Resizer Project](https://liewcf.org/projects/frens-window-resizer/) and [1.0.2 Update](https://liewcf.org/updates/frens-window-resizer-1-0-2/). The public Chrome Web Store listed version 1.0.2 before publication; the tagged manifest confirms removal of the unnecessary windows permission. Updated catalog, release, outbound link, and responsive checks. Node 22.24.0: the full npm run check passed all seven Worker tests, Astro diagnostics, fixture checks, static build and all 41 browser tests (including 390 px and 1440 px).

## 2026-12-24

- Added the [Image Zoom 0.2.0 Update](https://liewcf.org/updates/imagezoom-0-2-0/) and revised the [Project](https://liewcf.org/projects/imagezoom/). Added direct store links, a butterfly comparison for the page and link previews, and a self-hosted 15-second demo with English captions.
- The new browser test first returned 404 for the missing Update. After the changes, `npm run check` passed all seven Worker tests and 41 browser tests. Checked the homepage, Project, Update, RSS, sitemap, generated Markdown and responsive layouts locally.

## 2026-12-22

- Added the [Image Zoom v0.1.6 Update](https://liewcf.org/updates/imagezoom-0-1-6/) about hidden images and the new homepage changelog. Confirmed the Chrome Web Store listed 0.1.6. Updated the published count and Playwright coverage. `npm run check` passed all seven Worker tests and 40 browser tests. Inspected the page at 390 px and 1440 px.

## 2026-12-12

- Added the Public Draft Share 1.0.3 Update and revised the Project instructions for saving a draft, checking expiry, and retrying Disable. Updated the inventory and browser tests. Local npm run check passed, including 40 browser tests and both pages at 390 px and 1440 px. No deployment.

- Added the EnjinMel SMTP 0.2.7 release candidate to Updates and the Playwright expectations. Verified the homepage, Updates index, Project timeline, RSS, sitemap, and generated Markdown locally. Inspected the detail page at 390 px and 1440 px. No deployment.

## 2026-12-02

- Updated the Verified Person Research Project and added a dated v0.2 Update covering research routing, evidence checks, and report saving. Both pages link to the repository’s release and verification records.
- Passed `npm run check` with seven Worker tests and 40 Playwright tests. Verified the release on the homepage, Updates index, Project timeline, RSS, sitemap, and generated Markdown. Rechecked the final content against `origin/main` at `4e4d24a` and inspected both detail pages at 1440 px and 390 px.

## 2026-12-01

- Added MovieMode to the Projects catalog with setup instructions and a universal Mac download. Added the [v0.3.0 release](https://github.com/liewcf/movie-mode/releases/tag/v0.3.0) to Updates. The local production build includes it on the homepage, the Project timeline, RSS, the sitemap, and generated Markdown. `npm run check` passed seven Worker tests and 40 Playwright tests. Inspected the catalog card and both detail pages at 1440 px and 390 px.
- Cloudflare Pages published [`51d2834`](https://github.com/liewcf/liewcf-org/commit/51d28343eb4d9f0c5ba6ba01432ac2fd13ffde85) from `main` as [deployment `a146a707`](https://a146a707.liewcf-org.pages.dev/). Both live detail pages and their indexes returned HTTP 200. Verified the canonical URLs, the links between the Project and Update, the ZIP download link, and the GitHub release link.

## 2026-11-30

- Added Rewrite Text after ImageZoom in the homepage’s Selected Projects. Removed Verified Person Research and Public Draft Share from the selection. Both remain in the full catalog. The full local check passed, including 40 Playwright tests. Inspected the section at 1440 px and 390 px.
- Cloudflare Pages deployed `d1e81fc` from `main` to production as `66256815`. The live Selected Projects HTML matched the deployment exactly. Rewrite Text appeared after ImageZoom, the two removed cards were absent, and all three project detail pages returned HTTP 200. [Commit](https://github.com/liewcf/liewcf-org/commit/d1e81fcf1722db261a51ec9ac829e159dcae4082) · [Cloudflare deployment](https://66256815.liewcf-org.pages.dev/) · [Live homepage](https://liewcf.org/)

- Marked Hydrogen Review as retired in the Projects catalog and removed it from the featured homepage and WebMCP results. Added an Update linking to the [GitHub retirement notice](https://github.com/liewcf/hydrogen-review-skill/releases/tag/v0.1.0) and linked it from the original launch post. The full local check passed, including seven Worker tests and 40 Playwright tests.

## 2026-11-29

- Simplified the invalid email popup to “Please enter a valid email address.” Verified the wording at desktop and mobile widths and that correcting the address clears the error. The full local check passed.

- Required a dot in the email domain on the contact form. Chrome blocked `asdf@asdf` and `first.last@example` before submission and allowed `visitor@example.org` through to the mocked Worker. The full local check passed.

- Removed the contact form’s spam-check messages. The Send button still requires a current Turnstile token. Verified email validation feedback at 390 px and 1440 px with mocked services. Seven Worker tests, Astro diagnostics, fixtures, the production build and all 40 project browser tests passed.

- Reviewed the three unique commits on the former accessibility branch. Ported the required-field notice and spam-check feedback to the current contact page. The Send button exposes the current check and submission feedback as its accessible description. Verified unavailable, expired, recovered, retry and accepted states with mocked services.
- Added checks for one main landmark per published page and intrinsic dimensions on the portrait. At 390 px and 1440 px, inspected the unavailable contact form and verified keyboard focus and visible Project action text. The full local check passed seven Worker tests, Astro diagnostics, fixtures, the build and 40 browser tests in 26.31 s. Playwright took 16.5 s. Its slowest cases were the three 404 routes (2.9 s) and keyboard/overflow coverage at both viewport widths (2.5 s).

- Reworked the local release check. It runs the valid fixture and generated catalog cases in a disposable Astro build, then builds and serves the clean site. Consolidated repeated browser visits, the reveal observer and shared hero styling. Added regression properties and proof arguments in [Historical regression coverage](regression-properties.md).
- Timed two interleaved runs of each revision with Node 22.13.0, the same locked dependencies, `ASTRO_TELEMETRY_DISABLED=1`, and `PLAYWRIGHT_CHROMIUM_CHANNEL=chrome npm run check`. Commit `970cfdd` took 55.51 s and 43.62 s. The revised gate took 36.96 s and 32.81 s, a 1.42× speedup by mean elapsed time. Both revised runs passed seven offline Worker tests, Astro diagnostics, catalog fixtures, a 27-page build and 38 browser tests. The browser phase alone took 19.9–25.9 s. A three-worker trial encountered teardown contention and was discarded.
- Counted physical lines across all repository JS, MJS, TS, Astro and CSS files, including scripts, tests and their executable configuration. The baseline had 3,826 lines and the revised tree has 3,782. This excludes data fixtures, Markdown, generated output and dependencies. Both numerical targets remain open.
- Confirmed that the original production build accepted a noncanonical repository URL and a draft with a missing Project, and placed an unranked Project before the maximum valid featured rank. Replayed the original six-build fixture harness against the revised source. All original expectations passed.
- Compared both builds. All 49 output paths matched and 46 files were byte-identical. The homepage, Projects index and stylesheet contain the intended changes. All 24 viewport screenshot pairs for the homepage, About, both indexes and representative detail pages matched at 390 px and 1440 px in light and dark mode.

- Added Rewrite Text to the Projects catalog with a shortcut download and setup instructions. Added its [v1.0.0 release](https://github.com/liewcf/rewrite-text-shortcut/releases/tag/v1.0.0) to Updates and confirmed that it appears on the homepage, the Project timeline, RSS, the sitemap, and generated Markdown.
- Verified the local Astro build, Update fixtures, five Worker tests, and 42 Playwright tests using installed Chrome. Inspected the new Project and Update pages at 1440 px and 390 px.
- Renamed the extension to Watch Later Manager for YouTube™ in the Project catalog, About page, and Update titles. Kept the existing Project and 0.1.6 Update URLs. Added a 0.1.7 release note and installation links after verifying the name and version in the [Chrome Web Store](https://chromewebstore.google.com/detail/jleceiefdnhnjifpebbnlgjbmhijnmpn).
- Verified the local build with Astro diagnostics, Update fixtures, five Worker tests, and 42 Playwright tests. Inspected the homepage, Project page, and release note at 1440 px and 390 px.
- Added the Image Zoom 0.1.5 Update after confirming the version in Google's Chrome extension update feed and on the [Chrome Web Store listing](https://chromewebstore.google.com/detail/lkegbkodpcgmeaphnkmfcbdmdbnnaini).
- Astro diagnostics, Update fixtures, the production build, five Worker tests, and all 42 Playwright tests passed locally. Verified the Update on the homepage, Updates index, ImageZoom Project timeline, RSS, sitemap, and generated Markdown.
- Cloudflare Pages deployed [`bad2079`](https://github.com/liewcf/liewcf-org/commit/bad20792d7c861a10af65a908621d88d45765ce4) from `main`. Verified the [release note](https://liewcf.org/updates/imagezoom-0-1-5/) and its Chrome Web Store and GitHub links, plus the release entry on the live homepage, Updates index, ImageZoom Project timeline, RSS, sitemap, and generated Markdown.

## 2026-11-28

- Added the Hydrogen Review Project and its public launch Update from the [initial public source](https://github.com/liewcf/hydrogen-review-skill/commit/35f68b5cae6d3eadce53ebec38904dfeb05caa78). The Update appears on the homepage, in RSS, and on the Project timeline.
- The local Node 22 build, Astro diagnostics, Update fixtures, five Worker tests, and 42 Playwright tests passed. Inspected both new pages at 1440 px and 390 px.
- Pushed [`3bea360`](https://github.com/liewcf/liewcf-org/commit/3bea36092a11d68dccdad20f03ead1c5bd3ab026) to `main`. Cloudflare Pages deployment `d0bc4feb` succeeded. Verified both canonical pages and their links, the homepage announcement, the Projects and Updates indexes, the RSS entry, the sitemap, and the generated Markdown on `liewcf.org`.
- Featured Hydrogen Review as the sixth homepage Project in [`be411b6`](https://github.com/liewcf/liewcf-org/commit/be411b604683f7f0470c1bbda7dba9b47b305956). The full check passed with 42 Playwright tests, and the card was inspected at 1440 px and 390 px. Cloudflare Pages deployment `e2417b32` succeeded. Verified the live homepage card, categories, and links, and the canonical Project page.
- Moved Hydrogen Review to the first featured position in [`0ce3f3e`](https://github.com/liewcf/liewcf-org/commit/0ce3f3e2bb1f5301b5fd1ae4476b8596c295c6e1). The full check passed with 42 Playwright tests, and the first card was inspected at 1440 px and 390 px. Cloudflare Pages deployment `f784c5b9` succeeded. Verified the order on the live homepage and in the Projects catalog.

## 2026-11-26

- Added Public Draft Share and Project Memory with dated Updates for the October preview-link fixes and November handoffs. Featured Public Draft Share, linked Project Memory from About, and switched four project headings to their product names.
- Preserved Auto-Tomato’s project and Update URLs while removing its unavailable GitHub link from cards, project details, and generated Markdown. Repository URLs remain required for featured projects.
- Verified the local production build on Node 22.13. Astro diagnostics, Update fixtures, five Worker tests, and 42 Playwright tests passed. Inspected the revised pages at 1440 px and 390 px.
- Cloudflare Pages published [`24c6a98`](https://github.com/liewcf/liewcf-org/commit/24c6a98043e4a58179270d5e61be5d3964239011) in [deployment 5d079f73](https://5d079f73.liewcf-org.pages.dev/). Verified nine canonical pages on liewcf.org, both new project timelines, the homepage and About links, seven Projects in the sitemap, eight Updates in RSS, the generated Markdown entries, and removal of the unavailable Auto-Tomato link.

- Pushed the contact confirmation panel to `main` in [`0f43a06`](https://github.com/liewcf/liewcf-org/commit/0f43a06b2550a1ea7ca166db8f3fbe38abf8e007). A clean copy of that commit passed `npm run check` on Node 22.13, including five Worker tests and 42 browser tests. Local checks covered focus after success, retry after failure, and opening a fresh form. Inspected the panel at 1440 px and 390 px.

- Added the contact form, fixed-recipient Worker, direct email fallback, and local coverage for accepted and failed sends. Replaced the contact redirects and updated the sitemap, WebMCP contact links, and agent discovery guide.
- Node 22.13 passed the full release check with five Worker tests and 42 Playwright tests. Wrangler bundled the Worker in a dry run. The local Pages emulator served the contact-specific CSP and the original About CSP. Inspected the contact page at 1440 px and 390 px. A subsequent production test is recorded below.
- Committed and pushed the feature as `112be8e`. Cloudflare activated [Pages deployment 63654900](https://63654900.liewcf-org.pages.dev/) and the separate Worker on `/api/contact`. Reused existing Email Routing and Turnstile configuration. Verified the homepage and About contact links, the contact-specific CSP, and the public form. One browser retained the old permanent redirect during rollout. A fresh request to the canonical URL served the form.
- Submitted one message through the live form. Gmail received it in Spam with the expected Reply-To and passing SPF and DKIM. Inbox placement remains open.
- Added Contact after Updates in the shared header. The navigation test checks its destination and current-page state.

## 2026-11-19

- Added project-specific accessible names for card actions, current-section semantics on detail pages, and the missing `/contact` redirect rule. Migrated the three homepage WebMCP tools to `document.modelContext.registerTool()`. The CSP was preserved.
- Confirmed the WebMCP zone setting was enabled by a dashboard update on 2026-08-06. With owner authorization, disabled zone Web Analytics auto-injection and verified that Home, About, Projects, and Updates returned no beacon in HTML or browser requests. The CSP and bridge were preserved.
- The full `npm run check` passed on Node 22 with 40 Playwright tests in isolated Chrome. An additional local preview check registered and executed all three tools in Chrome 158 with the WebMCP testing feature enabled. Inspected the detail navigation at 1440 px and 390 px. Cloudflare redirects were verified in the generated configuration.
- Pushed [`4076118`](https://github.com/liewcf/liewcf-org/commit/40761187d7d3b6bcdec1b51ebac46167376f030c) to `main`. Cloudflare Pages marked [deployment `637ca0d1`](https://637ca0d1.liewcf-org.pages.dev/) successful at 16:07 MYT and identified the commit as the canonical production deployment.
- Verified that live `/contact` and `/contact/` each return one 301 to `/`, which returns 200. In Chrome 158 with WebMCP testing enabled, `get_profile_summary`, `list_featured_projects`, and `get_contact_links` registered and returned the expected profile, four featured Projects, and contact links. The zone bridge was enabled, served identical bytes, and ran with no tool packs selected.
- The live CSP matched the pre-release policy on Home, About, Projects, and Updates. Chrome found no analytics beacon in the HTML and made no analytics requests on those four pages after deployment. Closed the audit fixes.

## 2026-10-05

- User subsequently authorized commit and push of the full validated refresh on 2026-10-05. Remote synchronization was checked before publication; deployment success must be verified separately.

### GitHub content refresh

- Read the public `liewcf` repository listing and recent commits/releases for existing catalog projects through the GitHub API. Inspected exact implementation, documentation, and verification patches for four meaningful changes.
- Added source-linked articles for YouTube Watchlist Manager 0.1.6 watched-first repair (22 September), ImageZoom 0.1.4 overlay listener lifecycle (22 September), Verified Person Research evidence/identity guidance corrections (8 September source record), and EnjinMel SMTP WordPress 7.1-RC4 testing (19 August source record).
- Kept Chrome Web Store availability unconfirmed, distinguished research contract validation from behavioral reruns, and kept RC4 testing separate from final WordPress compatibility. Auto-Tomato API reads were unavailable; its existing historical article remains unchanged.
- Updated public-surface tests, project counts, and current task state. `npm run check` passed under Node 22.13.0: zero Astro diagnostics, all fixture expectations, 16-page build, and 40/40 Playwright checks. New coverage verifies source links and propagation into homepage, RSS, Markdown, and Project timelines.
- Local content only; no commit, push, or deployment.

### Site audit

- Audited local Astro source, page content, shared components, generated discovery contracts, and tests. An independent read-only source audit confirmed the no-JavaScript visibility defect and unsupported homepage generalizations.
- Refreshed homepage/About copy with existing Project examples; synchronized the Markdown introduction; replaced repetitive proof copy with the latest two published Updates, and added catalog/RSS links plus shared RSS autodiscovery. No new release claims or publication dates were invented.
- Made reveal content visible by default, hid filter controls until initialized, added navigation/repository/title wrapping, preserved list semantics, and removed unused proof-list styles.
- Added no-JavaScript regression coverage. Consolidated the current task file; historical completion evidence remains in this changelog.
- Preview inspected at desktop and mobile sizes. Required checks initially encountered sandbox port restrictions and a missing Playwright browser; rerun uses Node 22.13.0 and a matching test browser downloaded into `/tmp/liewcf-playwright`.
- Validation: Astro type checking passed with zero errors/warnings/hints, all Update fixture expectations passed, and the 12-page production build succeeded. The first runnable E2E pass found an outdated About-copy assertion; after aligning it with the revised copy, all 39 Playwright checks passed (8.3s). `git diff --check` passed. Desktop/mobile visual inspection passed. No commit, push, deployment, or external mutation.

## 2026-07-31

- Added `src/content/projects/auto-tomato.md` as a published, non-featured fifth Project and expanded `src/content/projects/verified-person-research.md` into an evidence-bounded case study. Both cover the problem, design decisions, implementation, verification evidence, limitations, and current status.
- Added published Updates `auto-tomato-1-1-1-manual-package.md` and `verified-person-research-codex-first-release.md`, each with an independent slug and a typed reference to its Project.
- Updated `tests/e2e/navigation.spec.ts` for the five-Project catalog, both case studies and timelines, two-entry Updates index/RSS, generated Markdown, sitemap, metadata, draft exclusion, keyboard focus, and desktop/mobile overflow while preserving the four-item homepage/WebMCP feature contract.
- Updated `AGENTS.md` and project memory to replace the launch-era four-Project/zero-Update state, then reconciled the final committed and deployed status.
- Verified the Verified Person Research source package with `python3 scripts/validate.py` and inspected Auto-Tomato read-only. Final status checks found unrelated uncommitted work in both source repositories; none was altered by this task.
- `npm run check` passed: 0 Astro diagnostics, all Update fixture expectations, a 12-page static `dist/` build, and 38/38 Playwright checks.
- Production-preview visual QA passed at 1440×900 and 390×844 for the catalog, both affected Project pages, Updates index, and both Update details. Every route had no horizontal overflow, the Auto-Tomato card revealed after scroll, and the skip link became visibly focused. Console result: 0 errors and one non-blocking existing font-preload timing warning.
- Committed the content and regression work as `38e4e2f`, pushed `main` to `origin`, and live-verified both affected Projects, the Updates index, both Update details, RSS, sitemap, generated Markdown, homepage featured-card boundary, and empty API catalog on Cloudflare Pages.
- Committed the deployment-status memory closeout as `79427e1`; local `main` and `origin/main` matched at that checkpoint.

## 2026-05-10

- Added a committed design spec for replacing the Astro site with a static one-page profile.
- Migrated the live site surface to `index.html`, `styles.css`, root-level assets, and `robots.txt`.
- Replaced Astro/Tailwind tooling with a tiny Vite preview command and Playwright smoke checks.
- Removed Astro source, content collections, Cloudflare contact API, and old framework configuration.
- Updated README, AGENTS.md, and project memory for the static one-page architecture.

## 2026-05-11

- Updated README and CLAUDE.md so Cloudflare Pages deploys static root files with build command `exit 0`; `npm run check` remains local/CI verification.
- Refined `index.html` copy to simpler profile wording and changed the section label from "Proof points" to "Things I've Built".
- Switched the hero image from the landscape WordCamp photo to `assets/liewcf-profile.jpg` so mobile cropping shows the person clearly.
- Updated `tests/e2e/navigation.spec.ts` to expect the portrait hero image alt text.
- Verified the current static site with `npm run check`; Playwright reported 2 passing tests.
- Added a static featured GitHub projects section with three placeholder project cards, responsive styling, and Playwright coverage for the new section.
- Verified the featured projects update with `npm run check`; Playwright reported 2 passing tests. Previewed desktop and mobile widths with no horizontal overflow.
- Replaced the featured-project placeholders with `project-memory`, `QuickRes`, `enjinmel-smtp`, and `public-draft-share`, then adjusted the project grid to a two-column desktop layout.
- Updated Playwright coverage to assert the four featured project names and verified with `npm run check`; Playwright reported 2 passing tests.
- Removed ignored generated leftovers (`.astro/`, `dist/`, Playwright reports/results, local notes, `.DS_Store`) and unused tracked assets no longer referenced by `index.html`.
- Verified the cleanup with `npm run check`; Playwright reported 2 passing tests.
- Fixed Cloudflare Pages deployment: added `"build": "exit 0"` to package.json scripts (Pages runs `npm run build` by default) and changed the output directory from `dist` to `/` in Cloudflare Dashboard to match the static root structure.
- Confirmed live site at `https://liewcf.org` (custom domain, backed by Cloudflare Pages on `liewcf-org.pages.dev`) matches local `index.html` after redeploy.
- Added `sitemap.xml` with canonical `https://liewcf.org/` and referenced it from `robots.txt`.
- Added static `Person` and `WebSite` JSON-LD to `index.html` with absolute production URLs.
- Tightened page `<title>` and added `og:site_name` meta.
- Extended Playwright tests to assert sitemap, robots.txt sitemap line, and JSON-LD presence/parsing.
- Verified with `npm run check`; 4 Playwright tests passing.
- Committed and pushed the SEO/static cleanup work to `origin/main` as `02a7557` (`Improve static site SEO metadata and sitemap`).
- Updated project memory to record the static SEO architecture and remaining external validation follow-up.

## 2026-05-12

- Added `assets/liewcf-profile.avif` and `assets/liewcf-profile.webp`, updated the hero image to use AVIF/WebP/JPG fallback, and added `fetchpriority="high"` plus `decoding="async"` for the LCP image.
- Extended Playwright coverage for the modern hero image sources and LCP attributes; verified with `npm run check` reporting 4 passing tests.
- Pushed `e57b5f9` (`Optimize hero image delivery`); PageSpeed API retest reported 100 scores for performance, accessibility, best practices, and SEO on both mobile and desktop.
- Added root `_redirects` rules so removed legacy routes redirect to `/` with 301 status on Cloudflare Pages.
- Extended Playwright coverage to assert `_redirects` contains `/about/`, `/blog/`, `/projects/`, and `/contact/` rules; verified with `npm run check` reporting 5 passing tests.
- Pushed `c65c5b1` (`Redirect removed routes to homepage`).
- Added Cloudflare Pages `_headers` with homepage Link headers for `/.well-known/api-catalog` and the Agent Skills index, plus content-type overrides for the discovery files.
- Added `Content-Signal: ai-train=yes, search=yes, ai-input=yes` to `robots.txt`.
- Added `/.well-known/api-catalog` as an empty `application/linkset+json` Linkset because the site has no real API.
- Added `/.well-known/agent-skills/index.json` and `/.well-known/agent-skills/liewcf-profile/SKILL.md` with a verified SHA-256 digest.
- Added read-only WebMCP tools in `index.html` for profile summary, featured projects, and contact links when `navigator.modelContext` is available.
- Extended Playwright coverage for agent-readiness headers, Content Signals, discovery files, digest verification, and WebMCP registration; verified the focused spec with 9 passing tests.

## 2026-05-14

- Reduced referenced image/icon asset weight without changing dimensions: rebuilt the legacy ICO favicon and recompressed the profile JPG/WebP/AVIF fallbacks.

## 2026-05-20

- Applied small accessibility/UI polish in `styles.css`: darker muted text, smooth link/button color transitions, and 48px touch targets for profile, project, and footer links on coarse-pointer devices. Verified with `npm run check` reporting 9 passing Playwright tests, then pushed commit `d887244`.
- Completed post-deployment Search Console validation for homepage indexing and sitemap submission.
- Updated project memory to record the completed `www` redirect/Search Console validation and the Cloudflare Markdown for Agents limitation on the current Cloudflare Free account.

## 2026-05-22

- Referenced the scratch preview in `/Users/cheonfongliew/.gemini/antigravity/scratch/liewcf-preview/` and updated `index.html`/`styles.css` with tighter editorial copy, light/dark styling tokens, visible focus states, numbered focus tiles, project repo labels, and a static category filter for featured projects.
- Preserved the existing no-contact-form direction: kept contact as outbound `mailto:` links and did not copy the scratch preview's form section or external font links.
- Extended Playwright coverage for external link safety, static project filtering, and outbound-only contact.
- Added root `favicon.ico`, updated the homepage ICO link to `/favicon.ico`, and added Playwright coverage so browser chrome and tools that probe the conventional favicon path get a 200 response; regenerated both ICO files from `assets/apple-touch-icon.png` after the previous ICO rendered blank.

## 2026-05-23

- Removed cleanup candidates that no longer matched the static site: ignored `test-results/` and `.superpowers/` generated leftovers, duplicate `assets/favicon.ico`, and stale Prettier config files that referenced old Astro/Tailwind plugins without an active formatting script.
- Fixed the modern web audit findings by adding explicit list semantics to styled homepage lists, switching base font sizes from `px` to `rem`, and adding Playwright regression coverage.

## 2026-05-31

- Added a root `404.html` so Cloudflare Pages can serve unknown routes with a real 404 response instead of the homepage SPA fallback.
- Added site-wide Cloudflare Pages security headers in `_headers`: HSTS, CSP with `frame-ancestors 'none'`, `X-Frame-Options: DENY`, `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy`.
- Added `/.well-known/security.txt`, `/llms.txt`, and `/index.md`, plus explicit content-type rules for those files.
- Extended Playwright smoke coverage for the audit fixes: 404 page source, security headers, security contact file, and agent-facing text files.

## 2026-07-04

- Applied the `Leonxlnx/taste-skill` `redesign-existing-projects` skill in a new git worktree on branch `redesign/taste-skill` (sibling dir `liewcf.org-redesign`); `main` checkout untouched.
- Changed `styles.css`: added `@font-face` for self-hosted Outfit (latin variable woff2); dropped Georgia serif from `h1`/`h2`/`.tile-number`; normalized `font-weight: 750` → 600; neutralized the palette (`--paper` `#fafaf9`, `--ink` `#18181b`, `--line` `#e4e4e7`, neutral shadows) while keeping terracotta as the single accent; swapped the graph-paper `body::before` for a dot grid and added a fixed `body::after` grain overlay; widened `.page-shell`/`.site-footer` 1120px → 1200px; bumped `.section` padding 54px → 72px; `100vh` → `100dvh`; softened card radius 8px → 14px and hero-image 8px → 12px; reworked the focus grid into an asymmetric zig-zag with per-tile `margin-top` offsets; added `:active` scale, card hover lift, true-glassmorphism inner border, `text-wrap: balance/pretty`, `scroll-behavior: smooth`, skip-link styles, and staggered reveal transitions.
- Changed `index.html`: added a font preload link, a "Skip to content" link, and an `IntersectionObserver` reveal script (before the WebMCP guard) with a no-IO fallback; existing filter logic and WebMCP registration unchanged.
- Added `assets/fonts/outfit-latin.woff2` (Outfit variable, latin subset, 32 KB) and `assets/grain.svg` (tiled `feTurbulence` noise, 323 B).
- Verified with `npm run check`: 18/18 Playwright tests pass. Curl-checked both new assets serve 200 (`font/woff2`, `image/svg+xml`). Audited: no inline `style=""`, no external font/style/script refs, no `font-size: 18px`/`16px` in `styles.css`. Captured desktop + mobile screenshots; note: visual self-review was limited because the executing model cannot process image input.

## 2026-07-19

- Refreshed the `AGENTS.md` project-memory requirement, added Project Memory Metadata v1 frontmatter to all four `docs/*.md` memory files, and normalized `docs/TASKS.md` with recommended-next-action and verification sections.
- Verified the setup and metadata repair scripts are idempotent and `git diff --check` passes.
- Replaced the featured homepage projects with the user-curated set `youtube-watchlist-manager`, `enjinmel-smtp`, `verified-person-research`, and `imagezoom`; synchronized the filters, Markdown profile, read-only WebMCP list, Playwright assertions, and future-agent guidance.
- Verified the update with `npm run check` (18/18 passing), desktop and mobile previews, and a 390px overflow check (`scrollWidth` equals `clientWidth`).

## 2026-07-26

- Configured Matt engineering skills in `CLAUDE.md` and `docs/agents/` with a private local Markdown issue tracker, default triage statuses, and single-context domain-doc conventions.
- Added `.scratch/` to `.gitignore` so private specs and issues stay out of the public repository.
- Recorded `/grill-with-docs` as the next step for defining the requested Astro migration; `CONTEXT.md` and ADRs remain lazy outputs of that flow rather than empty setup files.
- Verified nested `.scratch/` spec and issue paths resolve to the ignore rule, the `CLAUDE.md` setup block is unique, `git diff --check` passes, and all 18 Playwright checks pass.
- Completed `/grill-with-docs` for the Astro migration and created `CONTEXT.md` with the canonical Project and Update language.
- Added accepted ADR 0001 for reintroducing Astro as a fully static multi-page site while preserving the current design and deferring Decap CMS.
- Recorded `/to-spec` as the next flow; no site implementation changed during the interview.
- Published the Astro migration specification to the gitignored private local tracker with `ready-for-agent` status.
- Defined `npm run check` as the single production-output acceptance seam and recorded `/to-tickets` as the next flow.
- Published seven gitignored `ready-for-agent` Astro migration tickets as separate tracer-bullet files with explicit blocking edges.
- Recorded ticket 01 as the initial implementation frontier; tickets 04 and 05 form the only parallel branch after ticket 03.
- Implemented ticket 01 by moving the unchanged visitor-facing homepage and branded 404 onto Astro 7 fully static production output without an adapter or browser framework runtime.
- Moved stable public CSS, images, fonts, crawler/security/agent resources, redirects, and headers under `public/` so their generated URLs remain unchanged.
- Replaced Vite/no-op build commands with Astro development, type-check, build, and production-preview commands bound to `0.0.0.0:4321`.
- Adapted Playwright coverage to the generated `dist/` seam and added production-output, reveal fallback, reduced-motion, keyboard-focus, real-404, and externally callable WebMCP assertions.
- Upgraded the new Astro toolchain to the audit-recommended patched major and applied non-breaking transitive updates; `npm audit` reports 0 vulnerabilities.
- Verified `npm run check`: Astro reported 0 errors, 0 warnings, and 0 hints; the static build generated two pages; all 21 Playwright tests passed.
- Implemented ticket 02 with a reusable Astro site shell for shared metadata, Home/About navigation, accessible current-page state, skip-link/main focus behavior, structure, footer, and responsive layout.
- Added the factual canonical `/about/` page covering the established WordPress, macOS utility, browser-extension, developer-tool, practical problem-solving, and durable-website themes with outbound-only email contact.
- Migrated the homepage into the shared shell without changing its content, project filtering, reveal motion, structured data, or WebMCP behavior; removed only the obsolete About redirect and added the live About canonical to the sitemap.
- Extended production-output Playwright coverage for About, shared navigation, metadata/content boundaries, outbound contact, keyboard focus, preserved homepage contracts, and no horizontal overflow at 1440px and 390px.
- Implemented ticket 03 with a typed Astro Project collection whose required publishing fields are validated and whose optional presentation metadata is limited to status, live URL, and stable `/uploads/` cover-image URLs.
- Added the canonical `/projects/` catalog and four repository-name detail routes in the established order, sourced the concise case studies from established copy and public repository documentation, and rendered only applicable metadata/content sections.
- Shared Project cards and accessible category filtering between the homepage and catalog, added Project detail and GitHub links, exposed Projects in navigation only after all routes existed, and kept Updates absent except for a truthful per-Project no-publications message.
- Added a local draft fixture and production filtering across Project indexes, homepage featuring, generated routes, and sitemap; removed the obsolete Projects redirect while preserving Blog/contact redirects and the API-catalog rewrite.
- Added the Project canonicals to the sitemap, kept `/assets/` URLs unchanged, documented `/uploads/` media support, and added the missing explicit Node type dependency needed for clean-install Astro diagnostics.
- Verified ticket 03 with `npm run check`: Astro diagnostics reported 0 errors, 0 warnings, and 0 hints; eight static pages built; all 29 Playwright checks passed, including desktop/mobile overflow coverage.
- Verified draft preview separately with `astro dev`: `/projects/draft-preview/` returned HTTP 200 locally, then the development server was stopped.
- Hardened optional Project live URLs after review so only credential-free HTTP(S) destinations validate before being rendered as external links; added focused acceptance coverage for allowed web URLs and rejected JavaScript, FTP, username-only, and username/password URLs.
- Implemented ticket 04 by replacing the separate launch-order helper, hard-coded homepage filters, and duplicated WebMCP Project array with validated `featured`/`featuredOrder` Project metadata and build-time derivation from published featured entries.
- Kept the four established homepage Projects and order, exposed every featured category as a filter, preserved accessible pressed/live-status behavior and distinct detail/GitHub actions, and synchronized WebMCP names, summaries, categories, repository URLs, and canonical detail URLs with visible cards.
- Extended Playwright coverage for explicit manual featuring/order, draft and non-featured exclusion, all derived filter counts, the four-card link/content contract, absence of homepage fetches, and exact visible/WebMCP data equality.
- Verified ticket 04 with `npm run check`: Astro diagnostics reported 0 errors, 0 warnings, and 0 hints; eight static pages built; all 31 Playwright checks passed. Browser QA at 1440×900 and 390×844 found no horizontal overflow or console errors and confirmed desktop/mobile filter interactions.
- Implemented ticket 05 with a typed Update collection requiring title, summary, publication date, draft state, Markdown body, and exactly one existing Project reference.
- Added the canonical zero-entry `/updates/` index, repository-name-independent Update detail routes, chronological Project timelines, final Home/About/Projects/Updates navigation, and focused Update styling.
- Replaced the static sitemap with production-aware generation, added zero-item Project-ready RSS with a Cloudflare content-type override, removed the Blog redirect, and preserved the `/contact/` redirect.
- Added production filtering for draft Updates across routes, indexes, Project timelines, RSS, sitemap, and existing agent/WebMCP surfaces; verified `/updates/draft-preview/` returns HTTP 200 locally and relates to `imagezoom`.
- Added temporary acceptance builds that prove a valid published Update renders and relates across detail/Project/RSS/sitemap surfaces, while missing, multiple, and nonexistent Project references and an empty draft body fail before deployment.
- Isolated Playwright preview on port 4332 to prevent linked worktrees from reusing an unrelated stale server.
- Closed the Ticket 05 review gap by enforcing non-empty Markdown bodies for every Update before production draft filtering and adding an invalid empty draft-body fixture.
- Verified ticket 05 with `npm run check`: Astro diagnostics reported 0 errors, 0 warnings, and 0 hints; one valid and four invalid fixture builds passed their expectations; nine static pages built with zero public Update details; all 35 Playwright checks passed.
- Implemented ticket 06 by replacing the hand-maintained `public/index.md` Project list with a generated `/index.md` route sourced from published Projects and Updates, including truthful links to Home, About, Projects, Updates, and the current empty Update state.
- Added explicit published-only Project and Update helpers for sitemap and agent-facing generation; retained the factual homepage `Person`/`WebSite` graph and emitted no unsupported additional structured data.
- Updated `llms.txt` and the public Agent Skill for the expanded static site, regenerated the matching SHA-256 discovery digest, and preserved the stable robots, Content Signals, security contact, API catalog, Agent Skills, and WebMCP URLs.
- Extended `npm run check` coverage for unique canonical/social metadata, factual structured-data scope, exact sitemap membership/exclusions, generated Markdown synchronization, stable discovery links, digest integrity, crawler policy, draft exclusion, and human/WebMCP Project consistency.
- Verified ticket 06 with `npm run check`: Astro diagnostics reported 0 errors, 0 warnings, and 0 hints; all Update fixture expectations passed; all eight published human-facing pages, the branded 404, and generated crawler/agent routes built; all 37 Playwright checks passed.
- Implemented Ticket 07 as the static migration release handoff without deploying: locked the exact generated Cloudflare redirect rules and security/discovery/content-type headers, verified all established public asset/discovery URLs, and asserted the absence of admin, Decap, authentication, adapter, runtime configuration, and Blog surfaces.
- Expanded the production-output browser matrix at 1440×900 and 390×844 across the homepage, About, Project catalog, all four Project details, Updates index, and branded 404, including first-link keyboard behavior, visible focus, reduced motion, and horizontal overflow.
- Replaced the obsolete pre-Astro `docs/HANDOFF.md`, refreshed `README.md`, and marked the one-page SEO plan historical so current documentation records the Astro architecture, commands, Cloudflare `npm run build`/`dist` contract, no-runtime boundary, future Decap compatibility, and explicitly unperformed deployment.
- Visual inspection found the hidden skip-link border touching the desktop viewport edge; moved its resting position from `-48px` to `-56px`, then verified the final screenshot and bounding-box/focus behavior.
- Verified Ticket 07 with Node 22.13.0 `npm run check`: 0 Astro errors, warnings, or hints; the valid Update fixture and all four invalid fixture expectations passed; nine static pages built; all 38 Playwright checks passed. No specification deviation was accepted, and no production, Cloudflare dashboard, or DNS change was performed.
- Reviewed and integrated Ticket 07 as main commit `271ecc2cf8bdac1c3a272f5b50f41bf8aec05035`, reran the complete release gate successfully from the integrated worktree, and resolved all seven entries in the private local migration tracker.
- Fixed the post-integration review findings by keeping branded 404 content visibly revealed without homepage JavaScript and rejecting published Updates that reference draft Projects before any production surface can expose them.
- Added computed 404 opacity/transform assertions and a published-Update-to-draft-Project fixture to the release gate.
- Reviewed all 2026-07-26 Codex tasks associated with this repository, including the coordinating migration task, seven ticket worktrees, the stopped duplicate Ticket 02 worktree, and the post-integration diff review; reconciled their durable outcomes against the current checkout.
- Switched pre-deployment manual testing from draft-aware `astro dev` to the built `astro preview` surface. Verified 200 responses for Home, About, Projects, a Project detail, Updates, and RSS, plus 404 responses for a draft Project and an unknown route; no push, deployment, Cloudflare dashboard, or DNS change occurred.
- Pushed the complete Astro migration and post-integration fixes through commit `2353fbd`, then authorized the existing Cloudflare account with Wrangler and resolved the exact `liewcf-org` Pages project without creating a new target.
- Found that the Git-triggered production deployment for `2353fbd` served 404 at its Pages deployment URL. Rebuilt the clean static output locally and deployed `dist/` directly to the existing production branch as deployment `1f5b11e8`.
- Live-verified 200 responses for the deployment URL, Home, About, Projects, Updates, RSS, generated Markdown, and the API catalog; verified branded 404 responses for a draft Project and an unknown route; and verified the permanent `www`-to-apex 301 redirect.
- Recorded the Git build configuration as follow-up work because direct upload is currently the verified release path; no DNS change was required.
- Diagnosed the Pages Git integration through the Cloudflare API: cloning and `npm ci && npm run build` succeeded, but the configured output directory was blank, so successful Git deployments published no site files and returned 404.
- Changed only the existing `liewcf-org` Pages output directory to `dist`, preserving the GitHub repository, production branch `main`, build command, domains, and automatic-deployment settings.
- Retried Git-triggered commit `5f4a651` as deployment `5fa3c773`; all Cloudflare stages passed. Verified the unique deployment and custom domain routes, generated Markdown, API-catalog rewrite, branded 404, and production security/discovery headers.
- Confirmed the repair with a subsequent normal `main` push: Cloudflare independently created deployment `98aba6ea`, all stages passed, and public route/rewrite/404 checks succeeded without direct upload.
