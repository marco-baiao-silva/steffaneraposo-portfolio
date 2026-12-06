# ADR-0001: Rendering strategy

- **Status:** Accepted
- **Date:** 2026-12-06

## Context

This project is a personal website for a transport engineer looking for a job in
Portugal. Its main purpose is to present her professional portfolio (projects,
skills, experience and education) in Portuguese and English, and to show a bit
more of who she is than a CV can. It may later include a more personal side,
such as travel, but the professional portfolio remains the focus.

The site is shared with recruiters through job applications, LinkedIn and
messages. The content is the same for every visitor: there is no user login and
no data that depends on the person visiting.

The content will change from time to time, and not always on a fixed schedule:
she may want to update her photo, add projects or adjust texts. These updates
should be possible without rebuilding the site by hand.

Constraints:

- Hosting must be free, which in practice means static hosting (e.g. Cloudflare
  Pages or GitHub Pages) with no always-on server.
- A first version should be online as soon as possible.

What matters for visitors:

- Fast loading, including on mobile networks.
- Good search engine indexing of her name and profile.
- Correct link previews (title, description, image) when the URL is shared.

The project was created with `ng new --ssr`, so it already includes Angular's
server-side rendering setup.

## Options considered

### Option 1: Client-side rendering (CSR)

The server sends an almost empty HTML page and the browser builds the content
with JavaScript.

- ✅ Simplest Angular setup; works on any static hosting
- ✅ Content updates only require a new build
- ❌ The initial HTML has no content: slower first display, especially on mobile
- ❌ Weaker search engine indexing, and link previews (LinkedIn, messaging apps)
  usually fail, because their crawlers do not run JavaScript
- ❌ Opening a deep link or refreshing a page needs extra hosting configuration

### Option 2: Server-side rendering on every request (SSR)

A Node.js server renders each page when it is requested.

- ✅ Full HTML on every request: good indexing and link previews
- ✅ Content can change without a new build
- ❌ Needs an always-on server or serverless functions, which conflicts with the
  free static hosting constraint and adds operational work
- ❌ Each request costs server time, for content that is the same for everyone

### Option 3: Static prerendering at build time (SSG)

Every page is rendered to HTML once, during the build, and served as static
files. Angular then hydrates the page in the browser, so it stays fully
interactive.

- ✅ Full HTML from the start: fast display, good indexing and link previews
- ✅ Served as plain files from a CDN: free, fast and with no server to maintain
- ✅ Keeps all client-side interactivity (language switch, navigation, animations)
- ❌ Content changes need a new build and deploy (automated by CI, a few minutes)
- ❌ Not suitable for data that depends on the visitor or changes every minute

## Decision

We will use static prerendering at build time (Option 3), because it gives full
HTML for fast loading, search indexing and link previews, while fitting free
static hosting with no server to maintain. The content does not depend on the
visitor, so rendering it once per build is enough.

In practice:

- The build output mode is set to static.
- All routes use `RenderMode.Prerender` in `app.routes.server.ts`.
- Client hydration stays enabled, so the site is fully interactive after loading.
- The server entry (`server.ts`) and its Express dependency are removed, since
  nothing runs on a server. They can be added back if a route ever needs
  server rendering.
- Content updates are published by the CI pipeline: every merge to `main`
  rebuilds and deploys the site automatically.

## Consequences

- **Positive:**
  - Every page is complete HTML from the first byte: fast to display, easy for
    search engines to index, and correct link previews when shared.
  - Hosting is free and simple: plain files served from a CDN, with no server to
    run, patch or pay for.
  - Fewer moving parts and dependencies, which means less maintenance and a
    smaller attack surface.

- **Negative:**
  - Every content change requires a new build and deploy. With CI this is
    automatic and takes a few minutes, but changes are not instant.
  - Code must not depend on request-time information (e.g. the visitor's headers
    or cookies), because pages are rendered before anyone visits.
  - Browser-only APIs (e.g. `window`, `localStorage`) must be used carefully, since
    the code also runs during the build, outside a browser.

- **Future:**
  - If she needs to edit content without touching the repository, a CMS can feed
    the same build (see the content source ADR); the site stays static.
  - If a feature ever needs data per visitor or real-time content (e.g. a
    backoffice, comments, a blog with frequent updates), the affected routes can
    switch to `RenderMode.Server` or `RenderMode.Client`, with a backend added
    for them. Angular allows this per route, so the rest of the site can stay
    prerendered.
