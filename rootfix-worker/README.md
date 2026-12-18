# RootFix AI scan Worker

The backend for the AI Shop Scan on rootfix.in. The shop owner types a name, a city and a type, and optionally a Google Maps link, website and Instagram. The Worker then finds the rest:

| Source | What it reads | Checks |
| --- | --- | --- |
| Google Places API (New) | Profile, hours, photos, rating, reviews, competitors within 5 km, search positions | A1–A6, C1–C3, D1–D3, H1–H3 |
| The shop's website | HTTPS, WhatsApp and call buttons, map, schema, Analytics and Pixel, prices, language | B1, B4, B6, B8–B12, D8, G6 |
| PageSpeed Insights API | Mobile speed and phone setup | B2, B3 |
| Instagram Business Discovery | Followers, posts in 30 days, reels share, likes and comments | F1, F3–F5 |
| Claude with web search | JustDial, IndiaMART, Zomato and other listings, mentions, YouTube, Facebook | C8, D4, D7, F7, F8 |
| Claude Haiku | Category fit, first screen, prices, complaints, bio, offer; a summary, strengths and 5 ideas for the shop | A2, A4, B5, B7, C7, D5, D6, F2, G1–G4, G7, H6 |

The owner ticks 15 boxes on the page for what no API can see (WhatsApp habits, customer list, ads).

## Endpoints

- `POST /api/find` with `{name, city, maps}` returns up to 3 Google matches.
- `POST /api/scan` with `{id, name, city, type, site, insta}` returns `profile`, `checks`, `summary`, `strengths`, `ideas` and `hints`.

## Deploy

1. In Google Cloud, enable **Places API (New)** and **PageSpeed Insights API**. Create one API key restricted to those two APIs.
2. In the Claude Console, create an API key and set a monthly spend limit.
3. Optional, for Instagram: a Meta app with RootFix's own Instagram business account. You need its Instagram user ID and a token with `instagram_basic` and `pages_read_engagement`. A system user token doesn't expire.
4. From this folder:

```
npm install
npx wrangler login
npx wrangler secret put GOOGLE_KEY
npx wrangler secret put ANTHROPIC_KEY
npx wrangler secret put IG_USER_ID
npx wrangler secret put IG_TOKEN
npx wrangler deploy
```

5. Copy the Worker URL, for example `https://rootfix-scan.<you>.workers.dev`. Set `SCAN_API` in `build/data4.py` to that URL plus `/api` and rebuild the site.

Without the Instagram secrets the scan still runs, and the Instagram checks are left for a person to finish. Without `SCAN_API` the site runs a quick scan: website speed in the browser plus the owner's ticks.

## Settings

| Variable | Default | Use |
| --- | --- | --- |
| `ALLOWED_ORIGINS` | rootfix.in, mokaseshu.github.io | Sites allowed to call the Worker |
| `MODEL` | `claude-haiku-5-5` | Claude model |
| `SEARCH_TOOL` | `web_search_20250305` | Web search tool version |
| `ANTHROPIC_VERSION` | `2023-06-01` | API version header |
| `GRAPH_VERSION` | `v26.0` | Meta Graph API version |
| `PSI_KEY` | uses `GOOGLE_KEY` | Separate PageSpeed key |

## Cost per scan

One Place Details call (Enterprise + Atmosphere), one competitor search (Enterprise) and two ID-only searches: inside Google's monthly free caps up to about 7,000 scans at India pricing. PageSpeed is free. Two web searches cost $0.02, and the Haiku calls about $0.01. That's about ₹3 a scan in total.

If a request fails with error 1102, the Worker ran past the free plan's 10 ms CPU limit; move to Workers Paid.

## Test

`npm test` runs the Worker against mocked Google, website, PageSpeed, Instagram and Claude responses.
