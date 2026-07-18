# REST API Tester

A tiny deployable app with a full CRUD REST API (`GET`, `POST`, `PUT`, `DELETE`)
plus a browser UI for poking at it manually — built for practicing API testing
with Playwright.

Data resets on cold start by design (like JSONPlaceholder): every write
returns a realistic response, but nothing persists between requests. That
keeps tests repeatable and safe to run in parallel — no shared state to
clean up between test runs.

## API reference

| Method | Path              | Description                          |
|--------|-------------------|---------------------------------------|
| GET    | `/api/items`      | List all items                        |
| GET    | `/api/items/:id`  | Get one item (404 if not found)       |
| POST   | `/api/items`      | Create an item (400 if `name` missing)|
| PUT    | `/api/items/:id`  | Update an item                        |
| DELETE | `/api/items/:id`  | Delete an item (404 if not found)     |

Every response is JSON: `{ success, data }` on success, `{ success: false, error }` on failure.

## Deploy to Vercel (recommended — zero config)

1. Push this folder to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo, click **Deploy**.
3. Vercel auto-detects `/api/items.js` and `/api/items/[id].js` as serverless
   functions and serves `index.html` as the static site. No settings to change.

Or from the CLI, inside this folder:
```
npm i -g vercel
vercel
```

## Deploy to Netlify

1. Push this folder to a GitHub repo.
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site** → import the repo.
3. Build settings are already set in `netlify.toml` (publish dir `.`, functions
   dir `netlify/functions`, with redirects mapping `/api/items*` to the
   functions). Just click **Deploy**.

Or from the CLI:
```
npm i -g netlify-cli
netlify deploy --prod
```

## Local development

Vercel:
```
npx vercel dev
```
Netlify:
```
npx netlify dev
```
Either serves the site at `http://localhost:3000` (Vercel) or `http://localhost:8888` (Netlify).

## Running the Playwright tests

```
npm install
npx playwright install
BASE_URL=https://your-deployed-url.vercel.app npx playwright test
```

`tests/api.spec.js` has example tests for all four verbs, plus a couple of
error-path cases (missing `name` on POST, 404 on unknown id) — good starting
points to extend for a class exercise.

The `index.html` UI also has `data-testid` attributes on every input/button/
response block (e.g. `get-all-btn`, `post-response`, `delete-id-input`) if
you'd rather have students drive the UI end-to-end with Playwright instead
of hitting the API directly.
