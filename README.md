# Studio Atelier — Architect Portfolio

A portfolio site for an architecture practice with:
- **Home** — hero + 2–3 featured projects
- **Projects** — full catalogue, filterable by category
- **Project detail page** — gallery + specs (location, year, area, status)
- **About** / **Contact**
- **Admin dashboard** (`/admin`) — sign in, then **Add Project** with photos and
  details. Anyone not signed in only ever sees a read-only site (visitor role).

Stack: React + Vite + Tailwind + Framer Motion, with Firebase (Auth, Firestore,
Storage) as the backend — no server to run yourself.

---

## 1. Install and run locally

You'll need [Node.js](https://nodejs.org) 18+ installed.

```bash
cd architect-portfolio
npm install
cp .env.example .env
```

Leave `.env` empty for now — you'll fill it in once your Firebase project
exists (step 2). Then:

```bash
npm run dev
```

Visit the printed `localhost` URL.

---

## 2. Set up Firebase (free tier is enough)

1. Go to [console.firebase.google.com](https://console.firebase.google.com) →
   **Add project** → name it (e.g. "studio-atelier") → finish the wizard.
2. **Authentication**: left sidebar → *Build → Authentication* → *Get started*
   → enable the **Email/Password** provider.
   - Then go to the **Users** tab → **Add user** → enter the one email +
     password you (the architect) will log in with. This is your only admin
     account — there's no public sign-up, so no one else can ever create one.
3. **Firestore Database**: *Build → Firestore Database* → *Create database* →
   start in **production mode** → pick a region close to you.
   - Go to the **Rules** tab and replace the contents with the file
     `firestore.rules` from this project, then **Publish**.
4. **Storage**: *Build → Storage* → *Get started* → same region.
   - Go to the **Rules** tab and replace the contents with `storage.rules`
     from this project, then **Publish**.
5. **Get your config**: ⚙️ *Project settings* → scroll to **Your apps** →
   click the **</>** (web) icon → register an app (any nickname) → you'll be
   shown a `firebaseConfig` object. Copy each value into your `.env`:

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

Restart `npm run dev`. Go to `/admin/login`, sign in with the user you
created in step 2, and try **Add Project**.

These config values are safe to expose publicly (they're not secrets) —
what actually protects your data is the rules you published in steps 3 and 4.

---

## 3. (Optional) Contact form emails

The Contact page uses [EmailJS](https://www.emailjs.com) (free tier) so
messages land in your inbox without a backend:

1. Create an account → add an Email Service (e.g. Gmail) → create a Template
   with variables `from_name`, `from_email`, `message`.
2. Copy your Service ID, Template ID, and Public Key into `.env`
   (`VITE_EMAILJS_*`).

If you skip this, the site still works — the Contact form will just show an
error toast until it's configured.

---

## 4. Deploy the site

**Push to GitHub** first:

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/<your-username>/architect-portfolio.git
git push -u origin main
```

**Deploy on [Vercel](https://vercel.com)** (free tier, no credit card needed):

1. Sign up with your GitHub account → **Add New → Project** → import this repo.
2. Vercel auto-detects Vite. Before deploying, open **Environment Variables**
   and add every `VITE_...` key from your `.env` file.
3. Click **Deploy**. You'll get a live URL like `architect-portfolio.vercel.app`
   in about a minute.

Every time you `git push`, Vercel redeploys automatically.

---

## 5. Buy a domain and connect it

1. Buy a domain from any registrar — Namecheap, GoDaddy, Google Domains
   successor (Squarespace Domains), etc. (roughly $10–15/year for a `.com`).
2. In your Vercel project → **Settings → Domains** → enter the domain you
   bought → Vercel will show you one or two DNS records to add
   (usually an `A` record and/or `CNAME`).
3. Go to your registrar's DNS settings for that domain and add the records
   Vercel showed you.
4. Wait for DNS to propagate (usually minutes, sometimes a few hours).
   Vercel will show "Valid Configuration" once it's live, and issues a free
   SSL certificate automatically — your site will be on `https://` at your
   own domain.

---

## 6. Day-to-day: adding a new project (no code needed)

1. Go to `yourdomain.com/admin/login` and sign in.
2. Click **Add Project**.
3. Fill in title, category, year, location, area, status, and a description.
4. Upload a cover photo and (optionally) extra gallery photos.
5. Tick **Feature on homepage** if you want it in the top 3 on the home page.
6. Click **Add Project** — it appears on the site immediately, no redeploy
   needed (project data lives in Firestore, not in the code).

Editing or deleting later works the same way from the dashboard.

---

## 7. Customizing

- **Colors/fonts**: `tailwind.config.js` (`ink`, `paper`, `accent`, etc.) and
  the Google Fonts `<link>` in `index.html`.
- **Homepage copy, About page text, footer contact details**: edit
  `src/pages/Home.jsx`, `src/pages/About.jsx`, `src/components/Footer.jsx`
  directly — these are placeholders written for you to replace.
- **Categories/status options** for projects: top of
  `src/components/ProjectForm.jsx`.

---

## Project structure

```
src/
  components/    Navbar, Footer, ProjectCard, ProjectForm, ProtectedRoute
  context/       AuthContext (signed-in = admin, signed-out = visitor)
  lib/           firebase.js (config), projects.js (Firestore/Storage helpers)
  pages/         Home, Projects, ProjectDetail, About, Contact,
                 AdminLogin, AdminDashboard
firestore.rules  Public read, signed-in-only write
storage.rules    Public read, signed-in-only write, images only, 15MB max
```
