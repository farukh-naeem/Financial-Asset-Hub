# FinCalc - Financial Calculator Website

## Overview
A modern, responsive financial calculator platform with 5 calculators, chart visualizations, dark mode, and SEO-ready content. All calculations run client-side — no database needed.

## Recent Changes
- 2026-02-14: Initial MVP build with homepage, 5 category pages, 5 calculator pages, dark mode, navigation, footer

## Project Architecture
- **Frontend**: React + Vite + TailwindCSS + Recharts
- **Routing**: wouter
- **Components**: Shadcn UI components
- **No backend data** — calculations are client-side only

### Pages
- `/` — Homepage with hero, search bar, category grid, all calculators list
- `/mortgage-calculators`, `/loan-calculators`, etc. — Category pages
- `/mortgage-calculator` — Mortgage Calculator
- `/loan-payment-calculator` — Loan Payment Calculator
- `/compound-interest-calculator` — Compound Interest Calculator
- `/retirement-savings-calculator` — Retirement Savings Calculator
- `/simple-savings-calculator` — Simple Savings Calculator

### Key Components
- `components/layout.tsx` — Main layout with nav + footer
- `components/navigation.tsx` — Sticky top nav with mobile menu
- `components/footer.tsx` — Site footer with links and disclaimer
- `components/calculator-layout.tsx` — Reusable calculator page structure
- `components/calculator-input.tsx` — Reusable input with label/tooltip
- `components/result-card.tsx` — Result display card
- `components/theme-provider.tsx` — Dark mode context
- `lib/calculator-data.ts` — Calculator/category metadata and formatters

## User Preferences
- Clean, professional, trustworthy design
- Mobile-first responsive layout
- SEO-friendly with explanations and FAQs on each calculator page
