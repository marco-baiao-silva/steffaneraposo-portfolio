# ADR-0006: Content source

- **Status:** Accepted
- **Date:** 2026-12-06

## Context

The site's content is her professional profile: summary, about text, skills,
projects, experience, education, contact details, a photo, project images and
her CV as PDF, in Portuguese and English (see ADR-0002).

The content will change from time to time and not on a fixed schedule: she may
want to update her photo, add a project or adjust a text (see ADR-0001). At
first the developer will make these changes, but she may later want to edit
content herself, without touching code or Git.

Constraints from earlier decisions:

- Pages are prerendered at build time (ADR-0001), so all content must be
  available during the build.
- Hosting is static and free (ADR-0004); there is no server or database.
- Components display content they receive and do not know where it comes from
  (ADR-0005).
- Missing translations in content should be caught before deployment, not by a
  visitor (ADR-0002).
- Project slugs must be stable and defined in the content (ADR-0003).

Some content is personal (photo, CV). Only the public versions should ever be
committed, because everything in Git history is permanent.

## Options considered

### Option 1: Typed TypeScript data files in the repository

One TypeScript file per language (e.g. `content/pt.ts`, `content/en.ts`)
exporting the content as constants that must satisfy shared content types.

- ✅ The compiler checks structure and completeness: a missing field or
  translation fails the build
- ✅ Content is available at build time with a simple import; no extra tooling
- ✅ Every change is versioned and reviewed in a pull request
- ❌ Only someone comfortable with code and Git can edit it
- ❌ A Git-based CMS cannot easily edit TypeScript files, so a future CMS would
  require converting the content first

### Option 2: JSON or YAML data files in the repository, validated by a schema

Content in plain data files per language, checked against a schema in CI and
read through typed models in the app.

- ✅ Plain data that a Git-based CMS (e.g. Decap CMS) can edit directly later,
  giving her an editing interface with no server or database
- ✅ Versioned and reviewed in pull requests, like code
- ✅ Validation in CI catches missing fields or translations before deployment
- ❌ Needs a schema and a validation step, which TypeScript would otherwise
  give for free
- ❌ Errors appear in CI or at build time, not while typing in the editor
  (unless the editor is configured with the schema)

### Option 3: Hosted headless CMS (e.g. Sanity, Storyblok, Contentful)

Content edited in a hosted CMS and fetched from its API during the build; a
webhook triggers a new deployment when content changes.

- ✅ A polished editing interface for her, including image management
- ✅ Content changes do not require a developer
- ❌ External dependency with its own account, API tokens and free-tier limits
- ❌ The build depends on the CMS being available
- ❌ Content is no longer versioned in the repository; more setup for a site
  of this size

### Option 4: Own backend API with a database

A dedicated service (e.g. Quarkus with PostgreSQL) storing the content and
serving it through an API, with an admin interface.

- ✅ Full control, and a full-stack showcase project
- ❌ Requires hosting a server and a database, which conflicts with free static
  hosting (ADR-0004)
- ❌ Authentication, security, backups and maintenance for content that changes
  occasionally
- ❌ Far more work than the first version needs

## Decision

We will store content as JSON files in the repository, validated against a
schema (Option 2), because it keeps content versioned and reviewed like code,
catches errors before deployment, and leaves a direct path to a Git-based CMS
if she wants to edit content herself, without adding a server or database.

In practice:

- Content lives in `src/content/`, one folder per language:
  `src/content/pt/` and `src/content/en/`. Each folder holds one file per
  content area (`profile.json`, `skills.json`, `experience.json`,
  `education.json`) and one file per project in `projects/<slug>.json`.
- The schema is written once in TypeScript with a validation library (Zod), and
  the content types used by the app are inferred from it, so the schema and the
  types can never disagree.
- A `content:check` script validates every file and checks that both languages
  have the same projects, slugs and dates. It runs in CI before the build, so
  invalid or incomplete content cannot be deployed.
- The content service in `core/content` is the only code that reads these files;
  pages get content from it and pass it to sections (ADR-0005).
- Images and CV files live in `public/` (e.g. `public/images/`, `public/cv/`),
  referenced by path from the content files. Only public versions are
  committed.
- Dates are stored as `YYYY-MM` and formatted per language when displayed.

## Consequences

- **Positive:**
  - Content is versioned with the code: every change has a history and can be
    reviewed, with a preview URL, before going live.
  - Invalid or incomplete content (including missing translations) is caught in
    CI and never deployed.
  - One schema defines both validation and app types, so they stay in sync.
  - Components stay independent of the storage format (ADR-0005).
  - The file layout is ready for a Git-based CMS without restructuring.

- **Negative:**
  - At first, only the developer can update content, through a pull request.
  - Adds a dependency (Zod) and a validation script to maintain.
  - Shared values (slugs, dates, images) are repeated in each language's files
    and must be kept consistent; the validation script checks this.
  - Large images in Git make the repository grow; images must be optimized
    before they are committed.

- **Future:**
  - If she wants to edit content herself, a Git-based CMS (e.g. Decap CMS) can
    be configured on top of these files: her edits become commits, CI validates
    them, and the site redeploys automatically.
  - If content needs outgrow files (e.g. frequent posts, comments, per-visitor
    data), the content service can switch to an API, such as a headless CMS or
    our own backend (ADR-0001, Future), without changing the components.
