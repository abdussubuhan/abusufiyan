# Abu Sufiyan — Florist Portfolio

## 🌐 Live Site
Deployed at: `https://YOUR_GITHUB_USERNAME.github.io/abu-sufiyan-florist`

---

## 🚀 One-Time Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Set up Convex
```bash
npx convex dev
```
- Sign in / create account at [convex.dev](https://convex.dev)
- Copy your **Deployment URL** (looks like `https://xyz-123.convex.cloud`)
- Copy your **HTTP Actions URL** (looks like `https://xyz-123.convex.site`)

### 3. Set your Convex URL
Open `js/config.js` and replace the placeholder:
```js
CONVEX_SITE_URL: "https://YOUR-DEPLOYMENT.convex.site"
```

### 4. Deploy Convex functions
```bash
npx convex deploy
```

---

## 🔑 GitHub Secrets (for CI/CD)
In your GitHub repo → Settings → Secrets and variables → Actions, add:

| Secret | Value |
|---|---|
| `CONVEX_DEPLOY_KEY` | From Convex dashboard → Settings → Deploy key |

---

## 📦 Deploy to GitHub Pages
```bash
git add .
git commit -m "Initial portfolio"
git push origin main
```
GitHub Actions will automatically deploy to GitHub Pages.

Enable Pages in: Repo Settings → Pages → Source: **GitHub Actions**

---

## 📬 View Enquiries (Admin)
```bash
npx convex dashboard
```
Or visit: https://dashboard.convex.dev
