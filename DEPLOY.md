# KSK Advisors — Deployment Guide

## Step 1: Create GitHub Repository

1. Go to github.com → New Repository
2. Name: `ksk-advisors`
3. Private repository (recommended)
4. Don't initialise with README (we have one)
5. Click **Create repository**

## Step 2: Push Code to GitHub

Run these commands in your terminal (or Working Copy on iPad):

```bash
cd ksk-advisors
git init
git add .
git commit -m "feat: initial KSK Advisors website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ksk-advisors.git
git push -u origin main
```

## Step 3: Deploy on Vercel

### Option A — Vercel Dashboard (Easiest, works on iPad)
1. Go to [vercel.com](https://vercel.com) → Sign in with GitHub
2. Click **Add New → Project**
3. Select `ksk-advisors` from your repos
4. Framework: **Next.js** (auto-detected)
5. Root directory: `./` (default)
6. Add Environment Variables (click "Environment Variables"):
   ```
   CONTACT_EMAIL = kshambhu2006@gmail.com
   NEXT_PUBLIC_SITE_URL = https://your-domain.vercel.app
   ```
7. Click **Deploy** → ✅ Live in ~2 minutes

### Option B — Custom Domain (kskadvisors.in)
1. After deployment, go to **Project Settings → Domains**
2. Add `kskadvisors.in` and `www.kskadvisors.in`
3. Update DNS records at your domain registrar:
   - `A` record: `76.76.21.21`
   - `CNAME` www: `cname.vercel-dns.com`
4. Vercel auto-provisions SSL certificate

## Step 4: GitHub Actions Secrets (for CI/CD)

In GitHub repo → Settings → Secrets and Variables → Actions:

| Secret | Value |
|--------|-------|
| `VERCEL_TOKEN` | From vercel.com/account/tokens |
| `VERCEL_ORG_ID` | From .vercel/project.json after first deploy |
| `VERCEL_PROJECT_ID` | From .vercel/project.json after first deploy |

## Step 5: Email Integration (Optional)

To receive contact form emails, update `/app/api/contact/route.ts`:

```typescript
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: 587,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS, // Gmail App Password
  }
});

await transporter.sendMail({
  from: `"KSK Website" <${process.env.SMTP_USER}>`,
  to: 'kshambhu2006@gmail.com',
  subject: `New Enquiry from ${name}`,
  html: `<p><b>Name:</b> ${name}</p><p><b>Phone:</b> ${phone}</p>...`
});
```

Then add to Vercel environment:
- `SMTP_HOST` = smtp.gmail.com
- `SMTP_USER` = kshambhu2006@gmail.com
- `SMTP_PASS` = [Gmail App Password — generated from Google Account → Security → App Passwords]

---

**Support:** Refer to README.md for full feature list and tech stack.
