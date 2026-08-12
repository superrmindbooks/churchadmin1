# Riverside Community Church — Website + Admin Panel

A complete church website with a private admin login where you can update everything
yourself — no coding required after setup. Built with Next.js, deployed on Cloudflare
Workers, with a Cloudflare D1 (SQLite) database.

## What's included

**Public site:** Home page with service times & map, "I'm New"/Plan Your Visit, Events,
Sermon library, Livestream page, Online giving link, Ministries, Prayer request form,
Staff & leadership, About/beliefs.

**Admin panel** (`/admin`, password-protected): edit every one of those sections —
church settings, events, sermons, staff, ministries — and read prayer requests
submitted by visitors.

---

## 1. One-time setup

You'll need **Node.js** installed on your computer. If you don't have it:

1. Go to [nodejs.org](https://nodejs.org) and download the **LTS** version.
2. Run the installer, clicking "Next" through the defaults.
3. Open a terminal (Mac: **Terminal** app; Windows: **PowerShell**) and confirm it worked:
   ```
   node -v
   ```
   You should see something like `v22.x.x`.

Then, in the same terminal, move into this project folder and install its dependencies
(this downloads all the code libraries the site needs — only needs to be done once):

```
cd path/to/church-admin
npm install
```

This will take a minute or two.

## 2. Set your admin login

1. In the project folder, find the file **`.env.example`**. Make a copy of it named **`.env`**
   (same folder, just remove `.example` from the name).
2. Open `.env` in any text editor and fill in:
   - `ADMIN_EMAIL` — the email you'll log in with
   - `ADMIN_PASSWORD` — a password, at least 8 characters
   - `SESSION_SECRET` — replace with a random string. You can generate one by running:
     ```
     node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
     ```
     Paste the result in as the value.
3. Create the database tables in your local dev database (only needed once):
   ```
   npx wrangler d1 execute church-admin-db --local --file=./migrations/0001_init.sql
   ```
4. Save `.env`, then run:
   ```
   npm run create-admin
   ```
   This creates your admin account. You can re-run this anytime to reset your password
   if you forget it.

**Keep `.env` private.** Never share it or upload it anywhere public — it holds your
password and secret key.

## 3. Run the site on your computer

```
npm run dev
```

Leave that terminal window open — it's running your website. Then open a browser to:

- **http://localhost:3000** — your public site
- **http://localhost:3000/login** — sign in with the email/password from your `.env`
- **http://localhost:3000/admin** — your admin panel, once signed in

To stop the site, click back in that terminal and press `Ctrl+C`.

### First things to do in the admin panel

1. Go to **Church settings** first — fill in your church name, service times, address,
   about/beliefs text, and (optionally) a Google Maps link and giving link. This
   information shows up across the whole public site.
2. Then add a few **Events**, **Sermons**, **Staff** profiles, and **Ministries** from
   the sidebar — each has an "Add" button and a simple form.
3. Check **Prayer requests** occasionally — that's where visitor submissions land
   (they're private; nothing submitted there shows up on the public site).
4. Visit **My account** to change your password any time.

Everything you save shows up on the live site immediately — there's no separate
"publish" step.

---

## 4. Putting it online on Cloudflare

This project deploys to **Cloudflare Workers**, using
[OpenNext's Cloudflare adapter](https://opennext.js.org/cloudflare) to run Next.js there,
and **Cloudflare D1** (Cloudflare's built-in SQLite database) instead of a file on disk —
Workers can't write to a local file the way your own computer can, so D1 is the
Cloudflare-native equivalent that this project already speaks, since D1 is SQLite
under the hood.

1. Install Wrangler (Cloudflare's CLI) once if you haven't:
   ```
   npm install -g wrangler
   wrangler login
   ```
2. Create the D1 database:
   ```
   npx wrangler d1 create church-admin-db
   ```
   This prints a `database_id`. Open **`wrangler.jsonc`** and paste that value in place
   of `REPLACE_WITH_YOUR_DATABASE_ID`.
3. Create the database tables (run once against the live database):
   ```
   npx wrangler d1 execute church-admin-db --remote --file=./migrations/0001_init.sql
   ```
4. Set your real secrets (these should **not** go in `.env` or `wrangler.jsonc` — they're
   pushed straight to Cloudflare):
   ```
   npx wrangler secret put SESSION_SECRET
   npx wrangler secret put ADMIN_PASSWORD
   ```
   (Paste a long random string for `SESSION_SECRET` — the same command from step 2 of
   this README works — and your chosen admin password for `ADMIN_PASSWORD`.) Also update
   `ADMIN_EMAIL` inside `wrangler.jsonc` to your real email.
5. Create your admin login in the live database:
   ```
   npm run create-admin -- --remote
   ```
6. Deploy:
   ```
   npm run deploy
   ```
   Wrangler prints a live URL like `church-admin.<your-subdomain>.workers.dev`. You can
   attach a custom domain afterwards from the Cloudflare dashboard under
   **Workers & Pages → your worker → Domains**.

**If you're deploying via a connected GitHub repo instead** (Cloudflare building on every
push): in the Cloudflare dashboard, set the **Build command** to `npm run build` and
**Deploy command** to `npx opennextjs-cloudflare deploy`, and add `ADMIN_EMAIL`,
`SESSION_SECRET`, and `ADMIN_PASSWORD` as environment variables/secrets in
**Settings → Variables**. Steps 2–3 and 5 above (creating the D1 database and the admin
account) still need to be run once from your own computer with `wrangler`, since they
touch the database directly rather than the build.

### Local development with Cloudflare bindings

`npm run dev` uses Next's normal dev server, which now also loads the D1 binding so
`getDb()` works locally. The first time, create the tables in your **local** dev
database too:
```
npx wrangler d1 execute church-admin-db --local --file=./migrations/0001_init.sql
npm run create-admin
```
Then `npm run dev` as usual, and sign in at `/login` with your `.env` credentials.

## Later: making changes

- To rename the church, change fonts/colors, or add a new section — just ask, describing
  what you'd like.
- To find any file: public pages are in `app/` (e.g. `app/events/page.tsx`), admin pages
  are in `app/admin/`, and shared styling is in `app/globals.css`.

## Project structure (for reference)

```
app/                    Pages (public site + admin panel)
components/             Reusable UI pieces
lib/db.ts               D1 database binding accessor
lib/data.ts             All the functions that read/write content
lib/auth.ts             Login/password logic
middleware.ts           Blocks /admin unless logged in
scripts/create-admin.js The "npm run create-admin" script
migrations/0001_init.sql  D1 table definitions (run once via wrangler)
wrangler.jsonc          Cloudflare Worker + D1 binding configuration
open-next.config.ts     OpenNext Cloudflare adapter configuration
```
