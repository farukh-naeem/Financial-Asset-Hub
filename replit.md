# Calculate Finance - Financial Calculator Website

## Overview
A modern, responsive financial calculator platform with 13 calculators across 5 categories, chart visualizations, dark mode, SEO-ready content, blog system with admin panel, and AdSense ad integration. Features a professional category-based navigation with dropdown menus.

## Recent Changes
- 2026-02-16: Added 8 new calculators (Loan Repayment, Car Loan, Investment Return, College Savings, Credit Score, Debt-to-Income, Savings Goal, Tax), redesigned navigation with category dropdown menus, added About/Contact/Privacy pages
- 2026-02-14: Added blog system with admin panel, 10 SEO blog articles, AdSense ads integration
- 2026-02-14: Initial MVP build with homepage, 5 category pages, 5 calculator pages, dark mode, navigation, footer

## Project Architecture
- **Frontend**: React + Vite + TailwindCSS + Recharts
- **Backend**: Express + PostgreSQL + Drizzle ORM
- **Auth**: express-session + bcrypt (admin panel only)
- **Routing**: wouter
- **Components**: Shadcn UI components (including NavigationMenu for nav dropdowns)

### Database
- `users` table — admin users (default: admin/admin123)
- `blog_posts` table — blog articles with title, slug, content, excerpt, meta description, published status
- Session store via connect-pg-simple

### Pages — Calculators (13 total)
- `/mortgage-calculator` — Mortgage Calculator (Mortgage & Real Estate)
- `/loan-payment-calculator` — Loan Payment Calculator (Loan Calculators)
- `/loan-repayment-calculator` — Loan Repayment Calculator with extra payments (Loan Calculators)
- `/car-loan-calculator` — Car Loan Calculator (Loan Calculators)
- `/compound-interest-calculator` — Compound Interest Calculator (Investment Calculators)
- `/investment-return-calculator` — Investment Return Calculator (Investment Calculators)
- `/retirement-savings-calculator` — Retirement Savings Calculator (Retirement & Education)
- `/college-savings-calculator` — College Savings Calculator (Retirement & Education)
- `/simple-savings-calculator` — Simple Savings Calculator (Personal Finance)
- `/savings-goal-calculator` — Savings Goal Calculator (Personal Finance)
- `/debt-to-income-calculator` — Debt-to-Income Ratio Calculator (Personal Finance)
- `/credit-score-calculator` — Credit Score Estimator (Personal Finance)
- `/tax-calculator` — Federal Tax Calculator (Personal Finance)

### Pages — Other
- `/` — Homepage with hero, search bar, category grid, all calculators list
- `/mortgage-calculators`, `/loan-calculators`, `/investment-calculators`, `/retirement-calculators`, `/personal-finance-calculators` — Category pages with SEO content
- `/blog` — Blog listing page (published posts)
- `/blog/:slug` — Individual blog post page
- `/about` — About Us page
- `/contact` — Contact page with form
- `/privacy` — Privacy Policy page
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
- `components/navigation.tsx` — Professional nav with category dropdown menus (Radix NavigationMenu) + mobile accordion menu
- `components/footer.tsx` — Site footer with links and disclaimer
- `components/calculator-layout.tsx` — Reusable calculator page structure (inputs, results, charts, formula, example, long-form, FAQs)
- `components/calculator-input.tsx` — Reusable input with label/tooltip
- `components/result-card.tsx` — Result display card
- `components/theme-provider.tsx` — Dark mode context
- `components/adsense-ad.tsx` — AdSense ad components (HorizontalAd, InArticleAd, SidebarAd)
- `lib/calculator-data.ts` — Calculator/category metadata and formatters (5 categories, 13 calculators)

## User Preferences
- Clean, professional, trustworthy design
- Mobile-first responsive layout
- Professional category-wise navigation with dropdowns
- SEO-friendly with explanations and FAQs on each calculator page
- AdSense ads in appropriate locations
- Admin panel for blog management
