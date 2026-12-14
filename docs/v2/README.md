# Ridho Hariadi · V2 review
15 December 2026 · Local branch `codex/editorial-v2` · No deployment

[Desktop before](before-desktop.jpg) / [after](after-desktop.jpg) · [Tablet before](before-tablet.jpg) / [after](after-tablet.jpg) · [Mobile before](before-mobile.jpg) / [after](after-mobile.jpg)

## Source and editorial decisions

The local eight-page draft omitted the bilingual homepage and customer data exercise. The repository's default master branch also diverged from production. The English homepage on [the live site](https://ridhohariadi.com/) matched origin/main at f47fb21 byte for byte. The new clone isolates changes from the original workspace. There were no repository AGENTS.md files or GitHub workflow files on that branch.

The original spotlight covered parts of the headline with a second sentence. The photograph fell below the mobile fold and the navigation wrapped. A visitor had to infer Ridho's role from a metaphor. The inner pages used a separate green visual system. Large PNGs added transfer cost. The original site already had strong semantic markup and good lab scores.

| Direction | Credibility and identity | Reading on mobile | Motion and engineering |
| --- | --- | --- | --- |
| Cinematic editorial, selected | The actual portrait and name identify Ridho immediately. The orbit connects service and digital work. | Two short lines, concrete role and two actions precede the portrait. | One SVG and responsive stills give a distinct signature. Two small source modules manage the motion. |
| Swiss minimalism | Strong professional hierarchy, less individual character | Easiest dense résumé reading | Lightest and easiest to maintain, limited space for interactive work |
| Interactive studio | Strongest emphasis on design craft, risks obscuring hospitality leadership | Pointer-driven discovery needs a separate touch pattern | Most animation potential and highest testing cost |

The homepages lead with work samples and retain the experience, competencies, credentials and contact anchors. Case pages preserve contribution, methods and deliverables. The data case remains explicitly synthetic. Existing contact links, copy and print controls, canonical and language metadata, JSON-LD, redirects, verification file, CNAME, headers and workers remain in place. No analytics tag was found in the portfolio HTML. No architecture migration or new service is required.

## Design and motion

Use warm paper #f6f5f0, ink #181815, orange #ff511b for graphic accents, Hanken Grotesk for reading and IBM Plex Mono for labels. Keep text links underlined where they share a line with other text. The cover grid is 52/48, with a single column at 740px. Project stages pair each real desktop screenshot with its phone capture. Reuse the story, stage, wide, phone and caption classes when adding a case. Keep the numbered index in sync across both languages.

- assets/edition.css governs the two homepages. assets/pages.css extends the existing inner templates while retaining print rules. assets/pages.js preserves the original controls with corrected menu labels.
- assets/start.js waits for portrait decoding and a paint opportunity. scripts/edition.js compiles to assets/edition.js. GSAP staggers the name and DrawSVG traces twelve offset ellipses. ScrollTrigger rotates the group, unmasks each project and shifts the phone with scroll. Motion Mini springs only the wide screenshot on fine pointer hover or focus. CSS handles links and buttons.
- GSAP matchMedia reverts timelines on preference changes. The hover cleanup aborts listeners and cancels animations. Reduced motion leaves a static composition. The clock refreshes once per minute. Links, previews and all text are present without the bundle.
- The earlier mobile run scored 88 with a 3.92 s LCP. Reducing portrait weight, adding the 800px candidate, preloading the selected source and moving animation startup past first paint reduced the delay. The static server serves uncompressed assets.

## Verification

Mobile Lighthouse 12.8.2, Chrome 158, local static servers, simulated network and 4× CPU slowdown. Each column is a single lab run. See [raw summary](benchmark.json). Baseline screenshots came from production at 1440×900, 820×1080 and 390×844. Baseline measurements used a local export of the matching homepage and assets. Lighthouse traces were recorded locally in /tmp/rhqa and excluded from the public repository.

| Metric | Before | After |
| --- | ---: | ---: |
| Performance | 99 | 100 |
| Accessibility | 100 | 100 |
| SEO | 100 | 100 |
| First contentful paint | 1.36 s | 1.06 s |
| Largest contentful paint | 1.96 s | 1.81 s |
| Layout shift | 0.015 | 0 |
| Total blocking time | 0 ms | 0 ms |
| Network bytes | 1,124,058 | 444,306 |

Chrome Event Timing recorded a maximum of 32 ms on both versions across three simulated navigation taps. Field INP remains unknown. No production traffic was measured.

Playwright 1.66 checked Chromium 158 and WebKit 27.2 at 320, 390, 820 and 1440px on both homepages and eight inner routes. No horizontal overflow, image decode failures, HTTP errors or console errors surfaced in the final core pass. Touch navigation, Escape to close, email URI, mocked clipboard write, reduced motion, SVG draw and scroll transforms passed. Chromium also verified keyboard skip navigation, focus, hover scaling, the JS-disabled heading and project link, and loading the three interactive demos. A wrong root-relative product image in the bundled Fresh Soy Tempeh demo was corrected. Some demo imagery and fonts still depend on external providers.

Axe 4.14.1 found zero WCAG A/AA violations through 2.1 at 390px on the ten core pages. Automated checks cannot establish full conformance. Physical devices, screen-reader narration, mail delivery, OS clipboard permissions, external booking flows and production cache behavior were not tested. No messages or forms were submitted.

## Build, licensing and recovery

Run from the clone with Node 22 and Python 3.

```sh
rtk npm ci
rtk npm run build
rtk npm test
rtk python3 -m http.server 8173 --bind 127.0.0.1
```

The built static files are tracked for GitHub Pages. No lint or type-check scripts exist. The two Python tests and customer data, link, fragment and asset checks passed. npm audit --omit=dev reported zero known vulnerabilities. The existing package declares ISC. Third-party assets retain their own terms.

| Component | Terms and use |
| --- | --- |
| GSAP 3.15.1, ScrollTrigger, DrawSVG | [Standard license](https://gsap.com/standard-license/), [commercial use announcement](https://webflow.com/updates/gsap-becomes-free). Bundle notices in assets/edition.js.LEGAL.txt. |
| Motion 15.0.2 | MIT, notices in assets/motion-licenses.txt. No premium features. |
| esbuild 0.28.2 | MIT, local development only |
| Hanken Grotesk and IBM Plex Mono | Existing local font files. Keep upstream OFL notices with redistribution. |
| Portrait and work | Derivatives of existing repository assets. Original files retained. |

No new paid services or subscriptions. QA packages were installed separately in a temporary directory.

Review Lawang/Malang location and availability for regular outlet visits before approving release. Confirm the GitHub Pages publishing source against main given the divergent default branch. Preserve the current domain and redirects. No push, publish, DNS or account change has occurred.

Checkpoints are 5b30f89 for baseline images, d22adc5 for the redesign and 486a7de for deferred startup. To inspect the original with a clean working tree, use `rtk git switch --detach f47fb21`. Return with `rtk git switch codex/editorial-v2`. To undo the implementation on a shared branch that contains these commits, revert 486a7de then d22adc5 in that order. If merged as a squash, revert the squash commit instead.
