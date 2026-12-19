# Migrate mychennaicity.in from Vercel to MilesWeb Cloud Startup

**Goal:** move the **app host** only. Keep **https://mychennaicity.in** live on Vercel until MilesWeb is proven. Then switch DNS. Keep Vercel ready for rollback.

**Do not** cancel Vercel, change nameservers, or point the live domain at MilesWeb until the go-live checklist in §8 is green.

Canonical site: **https://mychennaicity.in** only.

---

## 0. What stays, what moves

| Piece | Today | After cutover | Action |
| --- | --- | --- | --- |
| App (Next.js 16.2.1) | Vercel | MilesWeb Cloud Startup | Move |
| Domain + DNS | BigRock (`dns1`–`dns4.bigrock.in`) | Same | Change **A / www** only at cutover |
| Database | Neon Postgres (`DATABASE_URL`) | **Same Neon project** | Keep. Do not copy data unless you later choose to |
| Git | GitHub | Same | Keep |
| Search Console, GA4, AdSense | Google | Same | Keep. Recheck after cutover |
| SSL | Vercel | MilesWeb Let’s Encrypt | Issue on MilesWeb **before** DNS switch if possible; otherwise immediately after |
| Cron | `vercel.json` | cPanel Cron Jobs | Recreate |
| Preview deploys | Vercel | None | Accept, or keep a second Node app slot for staging |

**Live DNS today (do not change until §8):**

- Apex `mychennaicity.in` → `A 216.198.79.1` (Vercel)
- `www.mychennaicity.in` → `CNAME dcc450b00399ae2a.vercel-dns-017.com`
- TXT `google-site-verification=…` — **leave this**
- No MX on the apex (site mail is Gmail). Still export the full BigRock zone before any edit.

**MilesWeb Cloud Startup (confirm in the cart before you pay):** 5 vCPU, 5 GB RAM, 100 GB NVMe, 3 Node.js apps, SSH + Git, cPanel, cron, free SSL, India DC, LiteSpeed + CDN. Node versions listed up to **22.9**. Next.js 16 needs **Node.js 20.9+**. Pick **22.x** if the panel offers it.

This plan is **cPanel Node app hosting**, not a VPS. You do not get root. Passenger / Application Manager starts the Node process.

---

## 1. Hard rules (seamless)

1. Vercel stays **Production** until MilesWeb has served real pages for several days on a **test hostname**.
2. Neon stays the production database the whole time. Both hosts may read it. Only **one** host should run cron after cutover.
3. Never paste `DATABASE_URL` or passwords into chat, tickets, or git.
4. Do not switch BigRock **nameservers** to MilesWeb. Keep BigRock DNS. Change only the website A / www records.
5. Lower DNS TTL **48 hours before** cutover.
6. Keep the Vercel project, env vars, and domain attachment for **at least 14 days** after cutover.

---

## 2. Before you buy — ask MilesWeb support (ticket)

Send this list and wait for a yes:

1. Cloud Startup can run **Next.js 16** (`next build` + `next start`) on **Node 20.9+ / 22**.
2. SSH is enabled on the account.
3. Outbound HTTPS from the Node app to **Neon** (`*.neon.tech`, port 443) is allowed. This app uses `@neondatabase/serverless` over HTTP, not a raw Postgres socket.
4. `next build` can run on the account, **or** you may upload a prebuilt `.next` from your PC / GitHub Actions.
5. Cron can `curl` the live site with an `Authorization: Bearer` header.
6. India datacenter.
7. Whether they will do the **free migration**. If yes, still follow this plan: they copy files; **you** still own DNS timing, env vars, and the live-site freeze.

If build RAM is refused or `next build` dies with OOM, build off-server (step 6B). Do not fight a 5 GB box.

---

## 3. Inventory (day 0, live site untouched)

### 3.1 Export secrets (your machine only)

From Vercel → Project **mychennaicity** → Settings → Environment Variables, copy **Production** values into a local file that is gitignored (for example `secrets/milesweb.production.env`). Do not commit it.

Minimum set (from `.env.example` and the live project):

- `DATABASE_URL`
- `NEXT_PUBLIC_SITE_URL=https://mychennaicity.in`
- `AUTH_SECRET`, `AUTH_URL=https://mychennaicity.in`
- `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`
- `SUPER_ADMIN_EMAIL`, `SUPER_ADMIN_PASSWORD_HASH`
- `CRON_SECRET`, `REVALIDATE_SECRET`
- `WHATSAPP_COMMUNITY_INVITE_URL`, `WHATSAPP_BUSINESS_E164`, `WHATSAPP_PRINT_ENQUIRY_E164`
- WhatsApp flags (`WHATSAPP_COMMUNITY_ACCEPTING`, `NEXT_PUBLIC_*`)
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`
- AdSense ids if set
- `ANALYTICS_EXCLUDE_IPS` if set
- Any other Production key that is set on Vercel today

`NEXT_PUBLIC_*` values are baked in at **`next build`**. Set them **before** the MilesWeb build.

### 3.2 Snapshot DNS and Vercel

1. BigRock → DNS: screenshot / export every record.
2. Vercel → Domains: screenshot apex + www.
3. Vercel → Deployments: note the current Production deployment id (rollback target).
4. Confirm live: `https://mychennaicity.in`, `/chennai-local-news`, `/chennai-jobs`, `/chennai-local-events`, `/super-admin`, `/ads.txt`, `/sitemap.xml`.

### 3.3 Code that will break on MilesWeb unless changed

These are **Vercel-only** today. Change them **before** cutover. Shipping the same commit to Vercel first is safe if you keep `VERCEL_ENV=production` behaviour on Vercel.

| File | Problem on MilesWeb |
| --- | --- |
| `src/lib/env.ts` `getSiteUrl()` | Forces canonical URL only when `VERCEL_ENV === "production"`. On MilesWeb that env is missing. |
| `src/middleware.ts` | Wrong-host 308 (`www`, `.com`, …) runs only when `VERCEL_ENV === "production"`. |
| `vercel.json` `crons` | Ignored. Gold rate and WhatsApp retention stop unless cPanel cron calls the same URLs. |
| `@vercel/analytics` / Speed Insights | No-op off Vercel. GA4 still works. |

Treat **`NODE_ENV === "production"`** (or a new `HOST_ENV=production`) as the live-host signal. Keep the Vercel check as an extra, do not rely on it alone.

Cron routes already accept `Authorization: Bearer $CRON_SECRET` or `?secret=$REVALIDATE_SECRET`. Set `CRON_SECRET` on MilesWeb. Vercel will no longer inject it.

---

## 4. Buy and open the MilesWeb account (live site untouched)

1. Buy **Cloud Startup**. Choose **India**. Prefer a 12- or 36-month term only if you accept the lock-in; monthly is safer for a first Next.js host.
2. When asked for a domain, use a **temporary** name MilesWeb gives you, or a subdomain you control later. **Do not** enter `mychennaicity.in` as the primary domain yet if that would try to change nameservers.
3. Log in to cPanel. Enable **SSH**. Note the server IP (needed later for the A record).
4. Confirm **Setup Node.js App** or **Application Manager** is in cPanel → Software.
5. Open Terminal / SSH. Run `node -v`. Must be **≥ 20.9**.

---

## 5. Staging hostname (live site untouched)

Pick one:

- **A (best):** `staging.mychennaicity.in`  
  In **BigRock only**, add `A staging → MilesWeb server IP`. Leave apex and www on Vercel.  
  In MilesWeb, add `staging.mychennaicity.in` as the Node app URL. Issue SSL for staging.
- **B:** MilesWeb temporary URL / server hostname, if they provide HTTPS.

Use staging for every test in §7. Search engines should not treat staging as the live site (`noindex` if you add a staging flag; at minimum do not submit staging sitemaps).

On staging, set:

- `NEXT_PUBLIC_SITE_URL` = the staging origin **during staging tests**, then switch to `https://mychennaicity.in` and **rebuild** before cutover.
- `AUTH_URL` = same origin as the hostname you are testing.

Auth cookies and login will fail if `AUTH_URL` does not match the browser URL.

---

## 6. Put the app on MilesWeb (live site untouched)

### 6.1 Get the code

Preferred: cPanel → Git Version Control → clone the GitHub repo into the Node app root (example `~/mychennaicity`). Use a deploy key or HTTPS token. Do not upload `node_modules` or `.env.local` from your PC.

Alternate: `git clone` over SSH.

### 6.2 Create the Node.js app

cPanel → Setup Node.js App (or Application Manager):

| Field | Value |
| --- | --- |
| Node.js version | 22.x if listed, else 20.x ≥ 20.9 |
| Application mode | Production |
| Application root | the git clone folder |
| Application URL | staging hostname |
| Startup file | see 6.3 |

Add every Production env var from §3.1. Also set:

- `NODE_ENV=production`
- `NEXT_PUBLIC_SITE_URL` as in §5
- `AUTH_URL` as in §5

Do **not** set `VERCEL_ENV`. After the code change in §3.3, production behaviour must not depend on it.

### 6.3 Install, build, start

SSH, then activate the Node env with the **exact** `source …/activate` line shown in the Node.js App panel.

```bash
cd ~/mychennaicity   # or your app root
npm ci
npm run build
```

`package.json` already has `"build": "next build"` and `"start": "next start"`. `prebuild` runs `scripts/sync-ads-txt.ts`.

**Startup (pick what the panel allows):**

1. **Preferred:** startup file that runs the Next server, for example `server.js`:

```js
const { createServer } = require("http");
const { parse } = require("url");
const next = require("next");

const port = process.env.PORT || 3000;
const app = next({ dev: false });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer((req, res) => handle(req, res, parse(req.url, true))).listen(port);
});
```

2. If the panel can run an npm script, use `npm start` (`next start`) and honour `PORT`.

Passenger must proxy to this process. After start, open the staging URL.

**If `next build` runs out of memory (6B):**

1. On your PC or GitHub Actions (Linux, Node 22): set the same Production env, `npm ci && npm run build`.
2. Upload `.next`, `public`, `package.json`, `package-lock.json`, `next.config.ts`, and `node_modules` **or** run `npm ci --omit=dev` on the server.
3. `next start` still needs `next` and production dependencies on the server.
4. `sharp` must be the **Linux** binary. A Windows `node_modules` upload will break image optimisation. Prefer `npm ci` **on the server**.

Keep `private/downloads/` on the server. The butter-mistakes PDF is not under `public/`.

### 6.4 Process health

- Restart the Node app from cPanel after every env or code change.
- Confirm the process stays up after you close SSH (Passenger should keep it alive).
- Hit `/` twice. Second hit should still show news from Neon (`force-dynamic` routes).

---

## 7. Staging test checklist (live site still on Vercel)

Use the staging hostname. Compare with live Vercel.

**Pages**

- [ ] `/` shows the news bulletin (not an empty home)
- [ ] `/chennai-local-news` and one article slug
- [ ] `/chennai-jobs` and one job slug
- [ ] `/chennai-local-events` and one event slug
- [ ] `/chennai-classifieds`, `/chennai-pg`
- [ ] `/chennai-gold-rate`
- [ ] Tamil twin if you use one (example `/chennai-today-tamil`)
- [ ] `/ads.txt` is `text/plain`
- [ ] `/sitemap.xml`, `/robots.txt`, `/llms.txt`
- [ ] One `/_next/image?...` URL returns an image
- [ ] Hero images under `/images/articles/` load

**App behaviour**

- [ ] `/super-admin` login works (`AUTH_URL` matches staging)
- [ ] Job / classified / stay phone-reveal APIs work
- [ ] WhatsApp join form loads (`/whatsapp-community/join`)
- [ ] Contact WhatsApp redirect does not leak the business number in HTML
- [ ] Canonical / OG URLs use the staging origin you set (will become `.in` after rebuild)

**Cron (manual, staging)**

```bash
curl -sS -H "Authorization: Bearer $CRON_SECRET" "https://STAGING_HOST/api/cron/gold-rate"
```

Expect JSON `ok`. Repeat is safe (upsert). Do **not** enable the monthly WhatsApp retention job on staging against production data until you intend to.

**Load (short)**

Open 10–20 tabs of news/jobs. Watch cPanel resource graphs. Cloud Startup allows about **100 concurrent connections** and **20 Mbps IO**. This site uses many `force-dynamic` pages, so each view hits Node + Neon. If the panel shows CPU/RAM faults, stop and upgrade or stay on Vercel.

**Neon**

From your PC: `npm run db:check:live` still talks to the same production DB. Staging must use that same `DATABASE_URL`. Do not run `db:push` or seeds against production from MilesWeb unless you already do that from your PC.

---

## 8. Go-live (the only moment the public hostname moves)

Do this on a quiet weekday morning IST. Keep Vercel Production deployed.

### 8.1 Freeze

1. Stop content deploys for a few hours (no Vercel git push, no live seeds unless needed).
2. 48 hours earlier: BigRock TTL for apex `A` and `www` → **300 seconds** (5 minutes). Wait for old TTL to expire (today default TTL is ~10 hours).

### 8.2 Point MilesWeb at the real domain (still no public DNS change)

1. In MilesWeb, add `mychennaicity.in` and `www.mychennaicity.in` to the account / Node app.
2. Issue SSL for both names if the panel allows HTTP-01 on a temporary URL; if it requires the domain to already resolve here, issue SSL **immediately after** the DNS switch and accept a short certificate gap, or use a MilesWeb-provided cert method they document.
3. Set env:
   - `NEXT_PUBLIC_SITE_URL=https://mychennaicity.in`
   - `AUTH_URL=https://mychennaicity.in`
   - `NODE_ENV=production`
4. **Rebuild** (`NEXT_PUBLIC_*` is compile-time). Restart the app.
5. On your PC, test with a hosts-file override (does not affect other visitors):

```text
MILESWEB_SERVER_IP  mychennaicity.in
MILESWEB_SERVER_IP  www.mychennaicity.in
```

Browse `https://mychennaicity.in` and repeat the §7 page list. Confirm HTTPS, login, and canonical tags say `https://mychennaicity.in`. Remove the hosts lines after the test.

### 8.3 DNS cutover (BigRock)

Change **only**:

| Type | Host | New value |
| --- | --- | --- |
| A | `@` | MilesWeb server IP (from cPanel) |
| CNAME or A | `www` | MilesWeb target they specify, or the same IP if they want an A record |

Leave TXT, and any mail records, unchanged.

Do **not** change nameservers.

Wait until:

```text
nslookup mychennaicity.in 8.8.8.8
```

shows the MilesWeb IP, not `216.198.79.1`.

### 8.4 Cron on MilesWeb (cPanel → Cron Jobs)

Match `vercel.json` (UTC on Vercel; confirm the panel timezone, often IST):

| Job | Vercel schedule (UTC) | Path |
| --- | --- | --- |
| Gold rate | `30 0 * * *` and `30 12 * * *` | `GET /api/cron/gold-rate` |
| WhatsApp join retention | `30 3 1 * *` | `GET /api/cron/whatsapp-join-retention` |

Example (adjust host and secret; store the secret in the cron command only if the panel has no secret store):

```bash
curl -fsS -H "Authorization: Bearer CRON_SECRET_HERE" "https://mychennaicity.in/api/cron/gold-rate"
```

Then **remove or disable** the same crons on Vercel so gold rate is not written twice. Double gold-rate sync is mostly harmless; double retention is not worth the risk.

### 8.5 Same-day live checks

- [ ] `https://mychennaicity.in` HTTPS, padlock, no cert warning
- [ ] `https://www.mychennaicity.in` → 308 to apex `.in`
- [ ] Home bulletin, news, jobs, events
- [ ] `/super-admin` login
- [ ] `/ads.txt` still valid for AdSense
- [ ] GA4 realtime shows hits
- [ ] Search Console URL inspection on the home page
- [ ] Gold-rate cron returns 200
- [ ] Phone view from Jio / Airtel (India DC)

If anything is badly wrong: **rollback** (§10) first, debug second.

---

## 9. First 14 days

1. Watch MilesWeb CPU, RAM, IO, and error logs daily.
2. Watch Search Console Coverage and Core Web Vitals. A host change can move TTFB.
3. Keep Vercel Production running. Do not delete the project.
4. After 14 clean days: remove `mychennaicity.in` from the Vercel project (optional), then cancel Vercel if you want. Keep Neon.
5. Update deploy docs: production env lives in **MilesWeb Node app env**, not Vercel. Seeds from your PC still use `.env.production.local` with the same Neon `DATABASE_URL`.
6. New habit after this move: `git pull` on the server → `npm ci` → `npm run build` → restart Node app. There is no Vercel auto-deploy unless you add a GitHub Action + SSH.

---

## 10. Rollback (minutes, if TTL is 300)

1. BigRock: apex `A` back to `216.198.79.1`.
2. `www` CNAME back to `dcc450b00399ae2a.vercel-dns-017.com`.
3. Re-enable Vercel crons.
4. Confirm `https://mychennaicity.in` is Vercel again.
5. Leave MilesWeb staging up for the post-mortem.

If you had already raised TTL, rollback waits on DNS cache. That is why TTL is lowered **before** cutover.

---

## 11. What this plan does not do

- Does not move Neon to MilesWeb MySQL/PostgreSQL. That is a second project (dump, restore, connection string, Drizzle driver). Skip it unless Neon cost or latency forces it.
- Does not move the domain registrar.
- Does not turn Cloud Startup into a VPS. If Node 22, SSH, or `next build` is blocked, stop and use a VPS / keep Vercel.
- Does not replace the Vercel firewall rule that blocks the Tencent crawl ASN. After the move, add equivalent bot protection in MilesWeb WAF / LiteSpeed if crawl bills or CPU spike.

---

## 12. One-page order of work

1. Ticket MilesWeb with the §2 questions.  
2. Export Vercel env + BigRock DNS.  
3. Code: production host detection without `VERCEL_ENV`; plan cPanel cron. Deploy that commit to **Vercel** first and confirm live is unchanged.  
4. Buy Cloud Startup (India). Enable SSH.  
5. Staging hostname. Clone, env, `npm ci`, `npm run build`, start.  
6. Full §7 checklist on staging.  
7. Lower TTL. Rebuild with production `NEXT_PUBLIC_SITE_URL`. Hosts-file test.  
8. Switch BigRock A / www. SSL. Cron. Live checklist.  
9. Watch 14 days. Rollback DNS if needed.  
10. Only then retire Vercel.
