# ADR-0002: Internationalization (PT/EN)

- **Status:** Accepted
- **Date:** 2026-12-06

## Context

The site must be available in Portuguese and English. Portuguese is aimed at
employers in Portugal; English is aimed at international companies and
recruiters, and at anyone who does not read Portuguese.

The Portuguese version should use European Portuguese (pt-PT), since the target
audience is in Portugal. A Brazilian Portuguese (pt-BR) version is not planned,
but should not be ruled out.

Requirements:

- Each language must have its own URL, so a recruiter can share or bookmark the
  right version, and search engines can index both (see ADR-0003).
- Both versions must be prerendered as static HTML (see ADR-0001), including the
  page title, description and `lang` attribute in the correct language.
- The visitor must be able to switch language at any time and stay on the same
  page or section.
- Most translatable text is content (profile, projects, experience), not
  interface labels. Only a small number of fixed labels exist (navigation,
  buttons, section headings).
- Translations are written and reviewed by us, not by a professional translation
  team, so the workflow should be simple to edit by hand.

## Options considered

### Option 1: Angular built-in i18n (`@angular/localize`)

Texts are marked in templates with `i18n` attributes, extracted to translation
files (XLIFF) and compiled into one separate build per language
(e.g. `/pt/` and `/en/`).

- ✅ Official Angular solution, maintained with the framework
- ✅ No runtime cost: each build already contains its language
- ✅ Works with prerendering; each language gets its own folder and URLs
- ❌ Designed for interface labels, not for content stored in data files
- ❌ XLIFF files are verbose and awkward to edit by hand
- ❌ Switching language reloads the page into the other build
- ❌ Builds and deploy configuration become more complex (one build per locale)

### Option 2: Runtime translation library (e.g. Transloco)

Translations live in one JSON file per language and are loaded at runtime. The
active language comes from the URL.

- ✅ Simple JSON files, easy to edit by hand
- ✅ One build; switching language is instant, without reloading the page
- ✅ Mature library with features such as lazy loading and pluralization
- ❌ Third-party dependency that must keep up with Angular releases
- ❌ Needs extra setup so translations are loaded during prerendering
- ❌ Solves label translation, but the content still comes from per-language
  data files anyway

### Option 3: Own lightweight solution

The language comes from the URL (`/:lang/...`). Content is read from
per-language data files (see the content source ADR), and the few fixed labels
live in a small typed dictionary per language. Dates are formatted with
Angular's locale-aware pipes.

- ✅ No extra dependency; the whole mechanism is a few small, testable files
- ✅ Content and labels follow the same simple model
- ✅ TypeScript checks that every label exists in both languages
- ✅ One build; works with prerendering through normal route parameters
- ❌ Features like pluralization or complex formatting must be added by hand
  if ever needed
- ❌ Custom code to maintain, without a community behind it

## Decision

We will use our own lightweight solution (Option 3), because most translatable
text is content that already lives in per-language data files, and the few
remaining labels do not justify a framework or a third-party library.

In practice:

- Supported languages are a fixed TypeScript type: `'pt' | 'en'`. Portuguese
  (`pt-PT`) is the default.
- The active language comes from the first segment of the URL (`/pt/...`,
  `/en/...`). The URL structure itself is defined in ADR-0003.
- A small language service exposes the active language as a signal, derived from
  the route, so components react to changes without reloading the page.
- Fixed labels (navigation, buttons, section headings) live in one typed
  dictionary per language. The English dictionary must satisfy the same type as
  the Portuguese one, so a missing translation fails the build.
- Content (profile, projects, experience) comes from per-language data files,
  as defined in the content source ADR.
- For each language, the page sets the `<html lang>` attribute, the page title,
  the meta description and `hreflang` links to the other version.
- Dates and other formatted values use Angular's locale-aware pipes, with locale
  data registered for `pt-PT` and `en`.
- The language switcher links to the same path in the other language, so both
  versions are normal, prerendered pages.

## Consequences

- **Positive:**
  - No extra dependency to keep up to date with Angular releases.
  - Content and labels follow the same simple model: one file per language,
    easy to edit by hand and, later, by a CMS.
  - Missing label translations are caught at build time by TypeScript.
  - Each language is a normal prerendered page with its own URL, so links,
    the back button and search engines all work without special handling.

- **Negative:**
  - We own the i18n code, including its tests and any bugs.
  - Pluralization, gender agreement or complex message formatting are not
    supported out of the box; they must be handled by hand if they appear.
  - Missing translations in content data files are not caught by the type
    system unless the data is also typed (see the content source ADR).

- **Future:**
  - Adding a language (e.g. `pt-BR` or Spanish) means adding it to the language
    type, creating its label dictionary and its content files. The type system
    will point to every missing piece.
  - If the number of labels grows a lot, or translation management becomes a
    team task, migrating to a library such as Transloco is straightforward,
    because labels are already isolated in dictionaries.
