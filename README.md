# KSK Advisors — Official Website

> **Banking Experience. Business Results.**

A full-stack Next.js 14 website for KSK Advisors — India's premier project finance, real estate funding, investment planning, and corporate training consultancy based in Indirapuram, Ghaziabad.

---

## 🚀 Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/ksk-advisors.git
cd ksk-advisors

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your values

# 4. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Fonts | Cormorant Garamond + DM Sans |
| Animations | CSS Keyframes (no JS dependency) |
| Deployment | Vercel (Mumbai / bom1 region) |
| Email | Nodemailer (SMTP) |

---

## 🗂️ Project Structure

```
ksk-advisors/
├── app/
│   ├── layout.tsx          # Root layout with SEO metadata
│   ├── page.tsx            # Main page (assembles all sections)
│   ├── globals.css         # Design system, CSS variables
│   └── api/
│       ├── contact/        # Contact form POST endpoint
│       └── schedule/       # Consultation booking endpoint
├── components/
│   ├── Logo.tsx            # SVG logo with hexagon mark
│   ├── Header.tsx          # Sticky nav with mobile menu
│   ├── Hero.tsx            # Hero with animated counters
│   ├── About.tsx           # Company overview
│   ├── Services.tsx        # Tabbed 4-vertical service panel
│   ├── Team.tsx            # Leadership cards
│   ├── Portfolio.tsx       # Active client projects
│   ├── Testimonials.tsx    # Auto-rotating testimonials
│   ├── ROICalculator.tsx   # Interactive loan EMI calculator
│   ├── Insights.tsx        # Knowledge centre / blog
│   ├── Schedule.tsx        # 3-step consultation scheduler
│   ├── Contact.tsx         # Contact form + office info
│   ├── Footer.tsx          # Full sitemap footer
│   └── FloatingActions.tsx # WhatsApp + call + scroll-top
└── public/
    └── favicon.svg         # SVG favicon
```

---

## 🎨 Design System

### Colours
| Name | Hex | Usage |
|------|-----|-------|
| Navy 950 | `#040e20` | Background |
| Navy 900 | `#091a3a` | Alt sections |
| Gold 500 | `#C9A84C` | Primary accent |
| Gold 300 | `#edc048` | Hover / highlight |
| White | `#ffffff` | Text |

### Typography
- **Display**: Cormorant Garamond (headings, pull quotes)
- **Body**: DM Sans (all UI text, labels, CTAs)

---

## ⚡ Features

### Marketing & Sales
- ✅ Animated stats counter (80+ years, 500+ projects, ₹200Cr+)
- ✅ Interactive loan EMI / project finance calculator
- ✅ 3-step consultation booking scheduler
- ✅ WhatsApp floating chat button (pulsing animation)
- ✅ One-click call button
- ✅ Newsletter subscription widget
- ✅ Knowledge centre with 4 insight articles
- ✅ Social proof testimonials carousel (auto-rotate)
- ✅ Active client portfolio (Satya, Vastu, Gulshan, Aditya Groups)

### UX & Branding
- ✅ Custom hexagon + rising bars SVG logo
- ✅ Gold shimmer animated text
- ✅ Glass morphism cards
- ✅ Geometric grid backgrounds
- ✅ Scroll-triggered animations
- ✅ Fully responsive (mobile-first)
- ✅ Sticky header with scroll detection

### Technical
- ✅ Next.js 14 App Router
- ✅ SEO metadata (OG, Twitter, robots)
- ✅ API routes for contact & scheduling
- ✅ TypeScript throughout
- ✅ Vercel optimised (bom1/Mumbai region)

---

## 🚢 Deployment (Vercel)

### Option A — Vercel Dashboard (recommended for iPad)
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import `ksk-advisors` repository
4. Add environment variables from `.env.example`
5. Deploy → live at `*.vercel.app`

### Option B — Vercel CLI
```bash
npm i -g vercel
vercel --prod
```

---

## 🔧 Integrations (Planned / TODO)

| Feature | Integration |
|---------|-------------|
| Email notifications | Nodemailer + Gmail SMTP |
| WhatsApp alerts | WhatsApp Business API / Twilio |
| Calendar booking | Google Calendar API |
| CRM | Zoho CRM / HubSpot webhook |
| Analytics | Google Analytics 4 |
| Chat widget | Crisp / Tawk.to embed |
| Payment (retainer) | Razorpay |

---

## 📞 Contact

**KSK Advisors**  
Aditya City Centre, Indirapuram, Ghaziabad  
📱 +91 98912 16570  
📧 kshambhu2006@gmail.com

---

*Built with Next.js 14 · Deployed on Vercel · © 2025 KSK Advisors*
