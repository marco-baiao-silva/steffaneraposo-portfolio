# Steffane Raposo — Personal Website

Personal portfolio website of Steffane Raposo, transport engineer.
Available in Portuguese and English.

**Live:** https://steffaneraposo-portfolio.stefanneraposo.workers.dev/

## Tech stack

- [Angular](https://angular.dev) with static prerendering (SSG)
- TypeScript, SCSS
- Content in JSON files validated with Zod
- Hosted on Cloudflare (Workers with static assets)
- CI/CD with GitHub Actions

## Getting started

### Prerequisites

- Node.js, version in [`.node-version`](.node-version)
  (with [fnm](https://github.com/Schniz/fnm), it switches automatically)
- npm (comes with Node.js)

### Install and run

```bash
npm ci
npm start
```

Open http://localhost:4200.

### Scripts

| Command                | What it does                                         |
| ---------------------- | ---------------------------------------------------- |
| `npm start`            | Development server with live reload                  |
| `npm test`             | Unit tests                                           |
| `npm run build`        | Production build with prerendered pages              |
| `npm run lint`         | Lint TypeScript and templates with ESLint            |
| `npm run format`       | Format all files with Prettier                       |
| `npm run format:check` | Check formatting without changing files (used in CI) |

## Project structure

```
src/
  app/
    core/       app-wide layout and services (i18n, content, SEO)
    shared/     reusable UI building blocks
    features/   pages and their sections
  content/      site content per language (pt, en)
public/         images and CV files, copied as-is
docs/adr/       architecture decision records
```

## Workflow

- `main` is protected: changes go through pull requests only.
- One branch per change, named by type: `feat/…`, `fix/…`, `docs/…`, `ci/…`,
  `chore/…`.
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org).
- CI runs tests and the build on every pull request; it must pass before merging.
- Pull requests are squash-merged and reference their issue (`Closes #N`).
- Commits are signed.

## Architecture decisions

Main technical decisions are documented in [`docs/adr`](docs/adr/README.md).

## License

The source code is licensed under the [MIT License](LICENSE).
The site content (texts, photos, images and CV) belongs to [Her Name]
and is not covered by this license.
