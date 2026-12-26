# Router Project

A small React site for practising client-side routing. It has a home page with a live route map, an about page, a contact form and a GitHub profile viewer. There is no backend.

Live: https://routingtech.netlify.app

## Setup

Needs Node 22.12 or newer.

```bash
npm install
npm run dev
```

Everything except the contact form works without configuration. To turn the form on, copy `.env.example` to `.env` and set one of these:

| Variable | Purpose |
|---|---|
| `VITE_CONTACT_ENDPOINT` | HTTPS URL that accepts a JSON POST with `name`, `email`, `tel` and `message` (a Formspree form, for example). Success is shown only after a 2xx response. |
| `VITE_CONTACT_EMAIL` | Used when there is no endpoint. The form opens a pre-filled draft in the visitor's email app. |

With neither set, the page links to GitHub and LinkedIn and shows no form. Vite puts both values in the public bundle, so never use a secret, and rebuild after changing them.

## Scripts

| Command | Does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm run preview` | Production build into `dist/`, then serve it locally |
| `npm run lint` | ESLint |
| `npm test` | Vitest and Testing Library, with GitHub and the form endpoint mocked |

## Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/contact` | Contact form, handled by a route action |
| `/github?user=<name>&sort=stars\|updated` | GitHub search, with the state in the URL |
| `/user/:userid` | The same profile, by path |
| `*` | Not found |

## Structure

```
src/
  app/          routes, layout, error and not-found pages, title and focus hooks
  components/   layout (header, footer, theme toggle) and ui primitives
  config/       site links and contact settings
  features/     home, about, contact, github
tests/          route-level tests that render the real route tree
```

- Each page is a lazy chunk. A page that fails to load shows an error inside the layout, so the navigation still works.
- GitHub loaders start the request without waiting for it. TanStack Query then caches the result for five minutes.
- GitHub is called without a token: 60 profile lookups an hour and 10 repository searches a minute per network. The page explains when the limit is reached and when it resets.

## Deploying

Serve `dist/` as a single-page app: unknown paths must return `index.html`, or opening `/about` directly gives a 404. `public/_redirects` does this on Netlify. Other hosts need an equivalent rewrite rule.
