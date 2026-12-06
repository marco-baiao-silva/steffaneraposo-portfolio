# ADR-0004: Hosting and deployment

- **Status:** Accepted
- **Date:** 2026-12-06

## Context

The site is built as static files (see ADR-0001) and needs a host that serves
them reliably, for free, on a custom domain with HTTPS.

The hosting choice must support what earlier decisions require:

- Serving prerendered HTML for every route, including detail pages (ADR-0003).
- A redirect from the root (`/`) to the default language (ADR-0003).
- A custom 404 page.
- A custom domain, registered in her name, with automatic HTTPS.

The development workflow also has needs:

- Every merge to `main` must deploy automatically, with no manual steps.
- Every pull request should get a preview URL, so changes can be reviewed (also
  by her) before they go live.
- Deploy credentials must be kept as secrets, never in the repository.

Possible future needs, which should not be blocked:

- Small serverless functions (e.g. a contact form).
- A content management system that triggers a rebuild when content changes.

The repository is public on GitHub, and CI already runs on GitHub Actions.

## Options considered

### Option 1: GitHub Pages

Static hosting built into GitHub, deployed from a GitHub Actions workflow.

- ✅ Free for public repositories; everything stays on GitHub
- ✅ Custom domain with automatic HTTPS; custom 404 page
- ✅ Native deploy from GitHub Actions, no extra account or secrets
- ❌ No server-side redirects: the root redirect would rely on an HTML/JS
  fallback page
- ❌ No built-in preview deployments for pull requests
- ❌ Soft limits (100 GB bandwidth per month, 1 GB site size); no serverless
  functions for future needs

### Option 2: Cloudflare (Workers with static assets)

Cloudflare's current recommended way to host static sites, deployed from
GitHub Actions with Wrangler (or through Cloudflare's Git integration).

- ✅ Requests to static assets are free and unlimited
- ✅ Preview URLs for pull requests
- ✅ Redirects and custom 404 handling are supported
- ✅ Serverless functions can be added later in the same project (e.g. a contact
  form), and DNS can be managed on the same platform
- ❌ One more account and an API token stored as a GitHub secret
- ❌ Configuration is more involved than GitHub Pages (Wrangler config file)

### Option 3: Netlify (Free plan)

Static hosting with Git integration and built-in forms.

- ✅ Unlimited deploy previews; built-in form handling
- ✅ Simple redirects configuration
- ❌ Credit-based free plan: each production deploy consumes credits, and the
  project pauses until the next month if credits run out
- ❌ Frequent content updates (each one a production deploy) work against the
  credit limit

### Option 4: Vercel (Hobby plan)

Hosting with Git integration and preview deployments.

- ✅ Preview deployments and a polished developer experience
- ❌ The free plan is restricted to personal, non-commercial use, which leaves
  room for doubt for a site used to look for paid work
- ❌ Strongest support is for its own frameworks; Angular is supported but less
  central

## Decision

We will host the site on Cloudflare, using Workers with static assets
(Option 2), because it meets every requirement from earlier decisions (redirects,
custom 404, custom domain with HTTPS), offers preview URLs for pull requests,
serves static files for free without usage limits that could pause the site,
and leaves room for serverless functions later.

In practice:

- Deployment runs from GitHub Actions with Wrangler, so build, test and deploy
  live in one pipeline that we control and can read in the repository.
- A `wrangler.jsonc` file in the repository configures the project: the static
  assets directory (Angular's browser build output) and the 404 handling.
- Every merge to `main` deploys to production. Every pull request uploads a
  preview version, and its URL is posted on the pull request.
- Deployment only runs after the build and tests pass.
- Credentials are stored as GitHub Actions secrets (`CLOUDFLARE_API_TOKEN`,
  `CLOUDFLARE_ACCOUNT_ID`). The API token is scoped to the minimum permissions
  needed to deploy this project.
- The root redirect to `/pt` is configured as a static redirect in the build
  output, with the prerendered fallback page from ADR-0003 as a safety net.
- Until the custom domain is registered, the site uses the free
  `*.workers.dev` subdomain.
- The Cloudflare account is managed by the developer; the domain itself will be
  registered in her name (see the domain issue).

## Consequences

- **Positive:**
  - Free hosting with no usage limit that could take the site offline during
    her job search.
  - Every pull request has a preview URL that can be shared with her before
    changes go live.
  - Build, tests and deployment run in one GitHub Actions pipeline, versioned
    with the code.
  - Serverless functions (e.g. a contact form) can be added to the same project
    later, without moving hosts.

- **Negative:**
  - One more account to secure (two-factor authentication) and one API token to
    manage and rotate.
  - The deploy depends on Wrangler and Cloudflare's configuration format, which
    must be kept up to date.
  - The site is tied to a provider: moving away later means rewriting the deploy
    workflow and the redirect and 404 configuration.

- **Future:**
  - If Cloudflare changes its free offering, the static build can be moved to
    another static host (e.g. GitHub Pages) with changes to the deploy workflow
    only; the site itself does not depend on Cloudflare.
  - If a backend is needed, it can start as Workers functions in the same
    project, or move to a separate service if it grows.
