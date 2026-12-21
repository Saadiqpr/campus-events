# Campus Events

Campus Events is a CSC337 Next.js App Router project with sample campus activities. It uses local JSON data and needs no database or account.

## Run locally

From this directory, use PowerShell:

```powershell
npm.cmd ci
Copy-Item .env.example .env.local
```

If `.env.local` already exists, skip the copy. Set `CAMPUS_REGION=Islamabad` in `.env.local`. Visit `http://localhost:3000` after starting the server:

```powershell
npm.cmd run dev
```

The public `/api/events` response contains public event fields. The server-only configuration flag is available through `/api/events?view=operations` when a valid bearer token configured in `CAMPUS_STATUS_TOKEN` is provided. Leave that variable unset when operations access is unnecessary. Git ignores `.env.local`.

The public API accepts a single `limit` from 1 to 99. Invalid queries receive 400. The request budget defaults to 60 requests per client per minute within one function instance. For a local check, set `EVENTS_RATE_LIMIT=5` and send six sequential local requests. A 429 response includes `Retry-After`. On Vercel the limiter uses the platform-provided client address, and its counters are local to an individual runtime instance.

To verify the project, stop the dev server with Ctrl+C and run:

```powershell
npm.cmd run lint
npm.cmd run build
```

## Routes

| Route | Behavior |
| --- | --- |
| `/` | Server Component showing featured events |
| `/events` | Server Component reads the local data and passes it to the interactive client filter |
| `/about` | Server Component documenting the sample data |
| `/events/open-source-huddle` | Example detail page from the dynamic `/events/[id]` route |
| `/api/events` | Public JSON Route Handler with a token-gated operations view |
| `/events/does-not-exist` | Custom 404 for an unknown event |

## Screenshot checklist

Use full-window screenshots and caption them in your report. Label any setup replay as a recreation.

| Report step | Capture |
| --- | --- |
| 3.1 Environment check | One terminal with `node -v`, `npm -v`, and `git --version` visible. Use `npm.cmd -v` if PowerShell blocks `npm.ps1`. |
| 3.2 Project creation | The create-next-app command and options in your terminal. The flags for this scaffold are shown below. If replaying, create a separate folder. |
| 3.3 Project structure | The editor tree with `app/`, `components/`, `data/`, and `lib/` expanded. |
| 3.4 Local run | The `npm.cmd run dev` terminal and the homepage at `localhost:3000`. |
| 3.5a Navigation | The Home, Events, and About links and their corresponding pages. |
| 3.5b Shared layout | `app/layout.tsx` and at least two pages with the same header and student footer. |
| 3.5c Dynamic route | The detail page at `/events/open-source-huddle`, with the URL visible. |
| 3.5d Server data | `data/events.json`, its import in `lib/events.ts`, and the Server Component call in `app/events/page.tsx`. |
| 3.5e Client state | On `/events`, search for `photowalk`. Capture the input and the single matching result. |
| 3.5f JSON Route Handler | Open `/api/events` in the browser and capture the JSON and the URL. |
| 3.5g Environment variable | Capture `app/api/events/route.ts` showing the server-side read. For the Assignment 3 baseline, capture `campusConfigured: true` in the response, plus the Vercel setting at Step 3.9. |
| 3.5h 404 | Open `/events/does-not-exist` and capture the custom 404 with the address bar. |
| 3.6 Production build | The output of `npm.cmd run build`, including the route list and rendering symbols. |
| 3.7 Git and GitHub | The terminal with Git initialization, commit, remote, and push, plus the repository in GitHub. A private repo requires instructor access for `tekmode`. |
| 3.8 Vercel import | The Import Project screen with the repository selected. |
| 3.9 Environment variable | `CAMPUS_REGION` under Vercel Environment Variables with its value hidden. Set it for Production. |
| 3.10 First deployment | A successful build log and the deployment dashboard. |
| 3.11 Live site | The browser's production URL and the student name and registration number in the footer. |
| 3.12 Automatic redeploy | Make a visible change to the greeting in `app/page.tsx`. Capture your commit and push, the new deployment in Vercel, and the updated live page. |

Scaffold options for Step 3.2:

```powershell
npx.cmd --yes create-next-app@latest campus-events-replay --typescript --eslint --app --no-tailwind --no-src-dir --use-npm --import-alias '@/*' --disable-git --skip-install --yes
```
