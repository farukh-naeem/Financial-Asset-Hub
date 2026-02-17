# Calculate Finance - Financial Calculator Website

## Overview
A modern, responsive financial calculator platform with 13 calculators across 5 categories, chart visualizations, dark mode, SEO-ready content, blog system with professional admin panel, and ad-free design. Features professional category-based navigation with dropdown menus.

## Recent Changes
- 2026-02-17: Blog pages redesign — featured hero post, category filters, search, reading time, grid card layout, reading progress bar, table of contents, share buttons, related posts, tags display, category & tags in admin editor
- 2026-02-17: Comprehensive admin dashboard upgrade — TipTap rich text editor, image upload (multer), meta title/description with character counters, SEO preview, post search/filter, stats overview, duplicate post, tabbed editor (Editor/SEO/Preview), cover image upload + URL support
- 2026-02-17: Fixed navigation dropdown positioning — dropdowns now open directly below each trigger item
- 2026-02-17: Removed all advertisements from the site
- 2026-02-16: Added 8 new calculators, redesigned navigation with category dropdown menus, added About/Contact/Privacy pages
- 2026-02-14: Added blog system with admin panel, 10 SEO blog articles
- 2026-02-14: Initial MVP build with homepage, 5 category pages, 5 calculator pages, dark mode, navigation, footer

## Project Architecture
- **Frontend**: React + Vite + TailwindCSS + Recharts + TipTap (rich text editor)
- **Backend**: Express + PostgreSQL + Drizzle ORM + Multer (image uploads)
- **Auth**: express-session + bcrypt (admin panel only)
- **Routing**: wouter
- **Components**: Shadcn UI components (including NavigationMenu for nav dropdowns)

### Database
- `users` table — admin users (default: admin/admin123)
- `blog_posts` table — blog articles with title, slug, content, excerpt, metaTitle, metaDescription, coverImage, category, tags[], published, createdAt, updatedAt
- Session store via connect-pg-simple

### File Uploads
- Images uploaded to `/uploads` directory via multer
- Served statically at `/uploads/:filename`
- Max file size: 5MB, allowed types: JPEG, PNG, GIF, WebP, SVG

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
- `/admin` — Admin dashboard (blog management with rich editor)

### API Routes
- `GET /api/blog` — Published blog posts
- `GET /api/blog/:slug` — Single published post
- `POST /api/admin/login` — Admin login
- `POST /api/admin/logout` — Admin logout
- `GET /api/admin/me` — Auth check
- `GET /api/admin/blog` — All posts (admin)
- `GET /api/admin/blog/stats` — Blog stats (total/published/drafts)
- `POST /api/admin/blog` — Create post (admin)
- `PUT /api/admin/blog/:id` — Update post (admin)
- `DELETE /api/admin/blog/:id` — Delete post (admin)
- `POST /api/admin/upload` — Upload image file (admin, multipart form)

### Key Components
- `components/layout.tsx` — Main layout with nav + footer
- `components/navigation.tsx` — Professional nav with category dropdown menus (per-item positioned) + mobile accordion menu
- `components/footer.tsx` — Site footer with links and disclaimer
- `components/calculator-layout.tsx` — Reusable calculator page structure (inputs, results, charts, formula, example, long-form, FAQs)
- `components/calculator-input.tsx` — Reusable input with label/tooltip
- `components/result-card.tsx` — Result display card
- `components/theme-provider.tsx` — Dark mode context
- `components/rich-text-editor.tsx` — TipTap rich text editor with full toolbar (bold, italic, underline, headings, lists, links, images, alignment, code, highlight, undo/redo)
- `lib/calculator-data.ts` — Calculator/category metadata and formatters (5 categories, 13 calculators)

### Admin Dashboard Features
- Dashboard overview with stats (total posts, published, drafts)
- Post list with search and filter (all/published/draft)
- Post cards with cover image thumbnails, excerpts, timestamps, status badges
- Duplicate post functionality
- View published posts in new tab
- Tabbed blog editor: Editor, SEO & Meta, Preview
- TipTap rich text editor with full formatting toolbar
- Cover image upload (file upload + URL input)
- Meta title and meta description fields with character count indicators
- SEO preview showing Google search result appearance
- Live post preview
- Draft/Publish workflow with separate buttons

## User Preferences
- Clean, professional, trustworthy design
- Mobile-first responsive layout
- Professional category-wise navigation with dropdowns
- SEO-friendly with explanations and FAQs on each calculator page
- Ad-free site
- Professional admin panel for blog management with rich text editor
