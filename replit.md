# FinCalc - Financial Calculator Website

## Overview
A modern, responsive financial calculator platform with 5 calculators, chart visualizations, dark mode, SEO-ready content, blog system with admin panel, and AdSense ad integration.

## Recent Changes
- 2026-02-14: Added blog system with admin panel, 10 SEO blog articles, AdSense ads integration
- 2026-02-14: Initial MVP build with homepage, 5 category pages, 5 calculator pages, dark mode, navigation, footer

## Project Architecture
- **Frontend**: React + Vite + TailwindCSS + Recharts
- **Backend**: Express + PostgreSQL + Drizzle ORM
- **Auth**: express-session + bcrypt (admin panel only)
- **Routing**: wouter
- **Components**: Shadcn UI components

### Database
- `users` table — admin users (default: admin/admin123)
- `blog_posts` table — blog articles with title, slug, content, excerpt, meta description, published status
- Session store via connect-pg-simple

### Pages
- `/` — Homepage with hero, search bar, category grid, all calculators list
- `/mortgage-calculators`, `/loan-calculators`, etc. — Category pages
- `/mortgage-calculator` — Mortgage Calculator
- `/loan-payment-calculator` — Loan Payment Calculator
- `/compound-interest-calculator` — Compound Interest Calculator
- `/retirement-savings-calculator` — Retirement Savings Calculator
- `/simple-savings-calculator` — Simple Savings Calculator
- `/blog` — Blog listing page (published posts)
- `/blog/:slug` — Individual blog post page
- `/admin/login` — Admin login page
- `/admin` — Admin dashboard (blog management)

### API Routes
- `GET /api/blog` — Published blog posts
- `GET /api/blog/:slug` — Single published post
- `POST /api/admin/login` — Admin login
- `POST /api/admin/logout` — Admin logout
- `GET /api/admin/me` — Auth check
- `GET /api/admin/blog` — All posts (admin)
- `POST /api/admin/blog` — Create post (admin)
- `PUT /api/admin/blog/:id` — Update post (admin)
- `DELETE /api/admin/blog/:id` — Delete post (admin)

### Key Components
- `components/layout.tsx` — Main layout with nav + footer
- `components/navigation.tsx` — Sticky top nav with mobile menu + blog link
- `components/footer.tsx` — Site footer with links and disclaimer
- `components/calculator-layout.tsx` — Reusable calculator page structure
- `components/calculator-input.tsx` — Reusable input with label/tooltip
- `components/result-card.tsx` — Result display card
- `components/theme-provider.tsx` — Dark mode context
- `components/adsense-ad.tsx` — AdSense ad components (HorizontalAd, InArticleAd, SidebarAd)
- `lib/calculator-data.ts` — Calculator/category metadata and formatters

## User Preferences
- Clean, professional, trustworthy design
- Mobile-first responsive layout
- SEO-friendly with explanations and FAQs on each calculator page
- AdSense ads in appropriate locations
- Admin panel for blog management
