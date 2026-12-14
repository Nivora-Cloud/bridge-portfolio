# Nivora Bridge

A bilingual software engineering portfolio frontend built with Next.js 16, React 19 and TypeScript. It presents a family of product concepts through shared branding and reusable UI components.

## Engineering highlights

- Server-rendered language and theme preferences using asynchronous request APIs.
- Turkish and English translation catalogue, reusable product cards and responsive layouts.
- Accessible navigation, metadata, sitemap, health endpoint and baseline security headers.
- Containerized standalone build with a non-root runtime user.
- Centralized product metadata and configurable canonical site URL.

## Run locally

Use a supported Node.js release compatible with Next.js 16 (Node.js 20.9 or newer).

```sh
cd web
npm ci
npm run dev
```

Open http://localhost:3000. For a production build, run `npm run build` and `npm start`.

Alternatively, from the repository root:

```sh
docker compose up --build
```

## Structure

| Path | Purpose |
| --- | --- |
| `web/app/` | Pages, metadata, styles and health endpoint |
| `web/components/` | UI, theme and localization providers |
| `web/lib/` | Branding, project metadata and translations |
| `web/Dockerfile` | Standalone container build |

## Public edition

This is a standalone portfolio edition of the frontend, with fresh Git history. Original deployment settings, internal notes and personal contact information are excluded. Product destinations are placeholders; the site is not a live commercial service. The upstream preparation revision passed its production build, Gitleaks scan and production dependency audit. This edition has its own CI checks; see Actions for its actual results.

Source is made available for portfolio review. No open-source license is granted. See [Mahir Serdar](https://github.com/mahir-serdar) and [Nivora Cloud](https://github.com/Nivora-Cloud).
