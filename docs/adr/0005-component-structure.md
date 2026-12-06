# ADR-0005: Component structure

- **Status:** Accepted
- **Date:** 2026-12-06

## Context

The site is built with Angular and starts as a one-page portfolio with seven
sections (hero, about, skills, projects, experience, education, contact), plus
a header, a footer and, later, project detail pages and possibly a personal
section (see ADR-0003).

The code structure should:

- Make it obvious where each piece lives, so a new section or page can be added
  without reorganizing existing code.
- Keep sections independent, so each one can be built, reviewed and tested in
  its own pull request.
- Separate what is shown from where the data comes from, so the content source
  can change later (e.g. to a CMS) without touching the components
  (see ADR-0006).
- Share small building blocks (buttons, cards, tags, section headings) instead of
  repeating markup and styles in every section.
- Follow current Angular practices (standalone components, signals), so the code
  reflects how Angular is used today.

The project is maintained by one developer, so the structure should stay simple:
clear conventions matter more than layers of abstraction.

## Options considered

### Option 1: Flat structure

All components in one folder (e.g. `src/app/components/`), services in another.

- ✅ Simplest possible start; nothing to decide
- ❌ Sections, pages, layout and small UI blocks end up mixed together
- ❌ Becomes hard to navigate as pages and sections are added
- ❌ No clear rule for where new code should go

### Option 2: By technical type

Folders by kind of file: `components/`, `services/`, `models/`, `pipes/`, …

- ✅ Familiar to many developers
- ✅ Easy to find "all services" or "all models"
- ❌ One feature is spread across several folders (its component, its model,
  its data access), so changing it means jumping around the tree
- ❌ Does not show the structure of the site itself

### Option 3: By feature, with `core` and `shared`

Code grouped by what it does for the site:

- `core/`: app-wide pieces used once (layout, language, content and SEO services)
- `shared/`: small reusable UI building blocks with no knowledge of the content
- `features/`: one folder per page or area (home with its sections, project
  details, later travel), each holding everything it needs
- ✅ Everything about one feature lives together
- ✅ Adding a page or section means adding a folder, not editing many
- ✅ Common convention in Angular projects, easy to explain
- ❌ Requires a rule for deciding between `core`, `shared` and `features`
- ❌ Slightly more folders than the site strictly needs at the start

## Decision

We will organize code by feature, with `core` and `shared` (Option 3), because
it keeps each part of the site in one place, scales by adding folders, and is a
common, easy-to-explain Angular convention.

Folder structure:

```
src/app/
  core/
    layout/        header, footer, language switcher
    i18n/          language service, label dictionaries (ADR-0002)
    content/       content service and content types (ADR-0006)
    seo/           title, meta, hreflang
  shared/
    ui/            button, card, tag, section-heading, …
  features/
    home/
      home-page    reads content, passes it to the sections
      sections/
        hero/ about/ skills/ projects/ experience/ education/ contact/
    project-detail/
  app.routes.ts
  app.routes.server.ts
```

Rules:

- **Where code goes:** used once and aware of the app → `core`; small, reusable
  and unaware of the content → `shared`; belongs to one page or area →
  `features`.
- **Dependencies point one way:** `features` may use `core` and `shared`;
  `shared` uses nothing from `core` or `features`; features do not import each
  other.
- **Pages load data, sections display it:** a page component gets content from
  the content service and passes it to its sections through inputs. Sections do
  not fetch data themselves, which keeps them simple to test and independent of
  the content source.
- **Angular practices:** standalone components, signal-based inputs
  (`input()`), built-in control flow (`@if`, `@for`) and `OnPush` change
  detection. File and class names follow the Angular CLI defaults.
- **Styles:** each component has its own scoped stylesheet and uses only the
  design tokens defined globally; no hardcoded colors or sizes.

## Consequences

- **Positive:**
  - Each section and page lives in its own folder and can be built, reviewed
    and tested in its own pull request.
  - Sections are presentational: they can be tested with sample data, without
    mocking services, and do not change if the content source changes.
  - New pages or areas (e.g. project details, travel) are new folders under
    `features`, without reorganizing existing code.
  - Shared UI blocks keep the visual style consistent across sections.

- **Negative:**
  - Deciding between `core`, `shared` and `features` takes some judgement; the
    rules above must be followed consistently.
  - Passing content from the page to each section through inputs adds some
    wiring compared with letting sections fetch their own data.
  - Some folders (e.g. `project-detail`) exist before they are fully needed.

- **Future:**
  - The dependency rules can be enforced automatically with lint rules (e.g.
    restricting imports between folders), if the codebase grows or more people
    contribute.
  - If a feature grows large enough (e.g. a travel section with its own pages),
    it can be split into lazy-loaded routes without changing the overall
    structure.
