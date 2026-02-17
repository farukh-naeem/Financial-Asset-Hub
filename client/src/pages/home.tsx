import { useState, useMemo } from "react";
import { Link } from "wouter";
import {
  Search,
  ArrowRight,
  Calculator,
  TrendingUp,
  Shield,
  Zap,
  BarChart3,
  CheckCircle2,
  Users,
  Clock,
  Star,
} from "lucide-react";
import { usePageTitle } from "@/hooks/use-page-title";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Layout } from "@/components/layout";
import {
  HorizontalAd,
  InArticleAd,
  NativeAd,
  NativeAdGrid,
  MultiplexAd,
  InFeedAd,
  StickyFooterAd,
  InterstitialAd,
  LargeRectangleAd,
} from "@/components/adsense-ad";
import { categories, getAllCalculators } from "@/lib/calculator-data";

import heroImage from "../assets/images/hero-finance.jpg";
import mortgageImage from "../assets/images/category-mortgage.jpg";
import loanImage from "../assets/images/category-loan.jpg";
import investmentImage from "../assets/images/category-investment.jpg";
import retirementImage from "../assets/images/category-retirement.jpg";
import personalImage from "../assets/images/category-personal.jpg";
import trustImage from "../assets/images/trust-advisor.jpg";

const categoryImages: Record<string, string> = {
  mortgage: mortgageImage,
  loan: loanImage,
  investment: investmentImage,
  retirement: retirementImage,
  "personal-finance": personalImage,
};

const stats = [
  { value: "13+", label: "Free Calculators", icon: Calculator },
  { value: "5", label: "Finance Categories", icon: BarChart3 },
  { value: "100%", label: "Free to Use", icon: Shield },
  { value: "Instant", label: "Results & Charts", icon: Zap },
];

const howItWorks = [
  {
    step: "1",
    title: "Choose a Calculator",
    description:
      "Browse 13 financial calculators across mortgages, loans, investments, retirement, and personal finance.",
  },
  {
    step: "2",
    title: "Enter Your Numbers",
    description:
      "Input your financial details like loan amount, interest rate, income, or savings goals into intuitive fields.",
  },
  {
    step: "3",
    title: "Get Instant Results",
    description:
      "See your results instantly with visual charts, detailed breakdowns, and actionable insights to make smarter decisions.",
  },
];

export default function Home() {
  usePageTitle(
    "Calculate Finance - Free Financial Calculators | Mortgage, Loan, Investment Tools",
    "Free online financial calculators for mortgages, loans, investments, retirement, and personal finance. Get instant results with interactive charts and expert guidance."
  );
  const [searchQuery, setSearchQuery] = useState("");
  const allCalculators = getAllCalculators();

  const filtered = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return allCalculators.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.shortDescription.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
    );
  }, [searchQuery, allCalculators]);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden" data-testid="section-hero">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Financial planning and calculator tools"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/65 to-black/50" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-28">
          <div className="max-w-2xl">
            <Badge variant="secondary" className="mb-4 bg-white/15 text-white border-white/20">
              Trusted by thousands of users
            </Badge>
            <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight text-white leading-tight">
              Smart Financial Decisions Start Here
            </h1>
            <p className="text-white/80 text-base md:text-lg mb-8 leading-relaxed max-w-xl">
              Plan your mortgage, optimize loan payments, grow your investments,
              and secure your retirement with 13 free, professional-grade
              calculators. Instant results with interactive charts.
            </p>
            <div className="relative max-w-md mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                type="search"
                placeholder="Search calculators (e.g. mortgage, loan, tax)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-white dark:bg-card"
                data-testid="input-search-calculators"
              />
              {filtered.length > 0 && (
                <Card className="absolute top-full mt-1 w-full z-50">
                  <CardContent className="p-2">
                    {filtered.map((calc) => (
                      <Link key={calc.slug} href={`/${calc.slug}`}>
                        <div
                          className="flex items-center gap-3 p-2.5 rounded-md hover-elevate cursor-pointer"
                          data-testid={`search-result-${calc.id}`}
                        >
                          <calc.icon className="h-4 w-4 text-primary flex-shrink-0" />
                          <div className="text-left min-w-0">
                            <div className="text-sm font-medium truncate">
                              {calc.name}
                            </div>
                            <div className="text-xs text-muted-foreground truncate">
                              {calc.shortDescription}
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </CardContent>
                </Card>
              )}
              {searchQuery.trim() && filtered.length === 0 && (
                <Card className="absolute top-full mt-1 w-full z-50">
                  <CardContent className="p-4 text-center">
                    <p className="text-sm text-muted-foreground">
                      No calculators found
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/mortgage-calculator">
                <Button variant="default" data-testid="button-hero-mortgage">
                  Mortgage Calculator
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
              <Link href="/compound-interest-calculator">
                <Button
                  variant="secondary"
                  data-testid="button-hero-investment"
                >
                  Investment Calculator
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-b bg-card" data-testid="section-stats">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-3"
                data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-md bg-primary/10 dark:bg-primary/20 text-primary flex-shrink-0">
                  <stat.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-lg font-bold">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ad after hero */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-6">
        <HorizontalAd />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <NativeAd variant="sponsored" />
      </div>

      {/* Category Sections with Images */}
      <section
        className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16"
        data-testid="section-categories"
      >
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Financial Tools for Every Need
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From buying your first home to planning retirement, our calculators
            help you make confident financial decisions backed by clear data and
            visual insights.
          </p>
        </div>

        <div className="space-y-6">
          {categories.map((cat, index) => {
            const imgSrc = categoryImages[cat.id];
            const isReversed = index % 2 === 1;
            return (
              <div key={cat.id}>
                <Card
                  className="overflow-visible"
                  data-testid={`card-category-${cat.id}`}
                >
                  <CardContent className="p-0">
                    <div
                      className={`flex flex-col ${isReversed ? "md:flex-row-reverse" : "md:flex-row"}`}
                    >
                      <div className="md:w-2/5 relative">
                        <img
                          src={imgSrc}
                          alt={cat.name}
                          className={`w-full h-48 md:h-full object-cover ${
                            isReversed
                              ? "md:rounded-r-md"
                              : "md:rounded-l-md"
                          } rounded-t-md md:rounded-t-none`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent md:hidden" />
                      </div>
                      <div className="md:w-3/5 p-5 md:p-8 flex flex-col justify-center">
                        <div className="flex items-center gap-2 mb-2">
                          <cat.icon className="h-5 w-5 text-primary" />
                          <h3 className="text-lg md:text-xl font-bold">
                            {cat.name}
                          </h3>
                        </div>
                        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                          {cat.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {cat.calculators.map((calc) => (
                            <Link key={calc.slug} href={`/${calc.slug}`}>
                              <Badge
                                variant="secondary"
                                className="cursor-pointer"
                                data-testid={`badge-calc-${calc.id}`}
                              >
                                {calc.name}
                              </Badge>
                            </Link>
                          ))}
                        </div>
                        <Link href={`/${cat.slug}`}>
                          <Button variant="outline" size="sm" data-testid={`button-view-${cat.id}`}>
                            View All {cat.name}
                            <ArrowRight className="h-3.5 w-3.5 ml-1" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                {index === 1 && <InFeedAd />}
                {index === 2 && <NativeAd variant="inline" />}
                {index === 3 && <InArticleAd />}
              </div>
            );
          })}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <HorizontalAd />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <NativeAdGrid count={3} />
      </div>

      {/* How It Works */}
      <section
        className="bg-card border-y py-12 md:py-16"
        data-testid="section-how-it-works"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Get accurate financial calculations in seconds. No sign-ups, no
              fees, no hidden costs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {howItWorks.map((item) => (
              <div
                key={item.step}
                className="text-center"
                data-testid={`how-step-${item.step}`}
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground mx-auto mb-4 text-lg font-bold">
                  {item.step}
                </div>
                <h3 className="font-semibold text-base mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <InArticleAd />
      </div>

      {/* Trust / Industry Section with Image */}
      <section
        className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16"
        data-testid="section-trust"
      >
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="md:w-1/2">
            <img
              src={trustImage}
              alt="Professional financial guidance"
              className="w-full h-64 md:h-80 object-cover rounded-md"
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Built for Accuracy, Designed for Simplicity
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Our calculators use the same formulas trusted by financial
              professionals, mortgage brokers, and certified financial planners.
              Every tool provides transparent calculations so you can verify the
              math yourself.
            </p>
            <div className="space-y-3">
              {[
                "Industry-standard amortization and compounding formulas",
                "Interactive charts for visual understanding",
                "Detailed breakdowns with no hidden assumptions",
                "Educational content and FAQs with every calculator",
                "Regularly updated for current tax brackets and rates",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <HorizontalAd />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <NativeAd variant="recommendation" />
      </div>

      {/* All Calculators Grid */}
      <section
        className="bg-card border-y py-12 md:py-16"
        data-testid="section-all-calculators"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              All Calculators
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Jump directly to any calculator for instant results with charts
              and detailed breakdowns.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {allCalculators.map((calc) => (
              <Link key={calc.slug} href={`/${calc.slug}`}>
                <Card
                  className="hover-elevate cursor-pointer h-full"
                  data-testid={`card-calc-${calc.id}`}
                >
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="flex items-center justify-center w-9 h-9 rounded-md bg-primary/10 dark:bg-primary/20 text-primary flex-shrink-0">
                      <calc.icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium truncate">
                        {calc.name}
                      </div>
                      <div className="text-xs text-muted-foreground truncate">
                        {calc.shortDescription}
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0" />
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <MultiplexAd />
      </div>

      {/* Social Proof */}
      <section
        className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16"
        data-testid="section-social-proof"
      >
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Why Users Trust Calculate Finance
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Thousands of individuals and families use Calculate Finance to make
            important financial decisions every day.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              quote:
                "Calculate Finance helped me understand exactly how much I could afford before visiting the bank. The mortgage calculator breakdown was incredibly detailed.",
              name: "Sarah M.",
              role: "First-Time Homebuyer",
              icon: Users,
            },
            {
              quote:
                "I use the investment return calculator weekly to track my portfolio performance. The charts make it easy to see growth over time.",
              name: "James R.",
              role: "Individual Investor",
              icon: TrendingUp,
            },
            {
              quote:
                "The retirement calculator showed me I needed to increase my monthly contributions. That simple insight could save my retirement.",
              name: "Linda K.",
              role: "Planning for Retirement",
              icon: Clock,
            },
          ].map((testimonial) => (
            <Card key={testimonial.name} data-testid={`testimonial-${testimonial.name.replace(/\s+/g, "-").toLowerCase()}`}>
              <CardContent className="p-5">
                <div className="flex gap-0.5 mb-3">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className="h-3.5 w-3.5 fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 dark:bg-primary/20 text-primary">
                    <testimonial.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">
                      {testimonial.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <HorizontalAd />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <NativeAd variant="inline" />
      </div>

      {/* SEO Content Section */}
      <section
        className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16"
        data-testid="section-seo-content"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            Your Complete Guide to Financial Calculators
          </h2>

          <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
            <p>
              Making sound financial decisions requires more than intuition - it
              demands accurate calculations and clear data. Whether you are
              buying your first home, comparing auto loan offers, planning for
              retirement, or estimating your tax liability, having the right
              calculator at your fingertips can save you thousands of dollars and
              countless hours of uncertainty. Calculate Finance provides 13 free,
              professional-grade financial calculators designed to give you the
              same analytical power used by financial advisors and mortgage
              brokers.
            </p>

            <h3 className="text-lg font-semibold text-foreground">
              Mortgage & Home Buying Calculators
            </h3>
            <p>
              Purchasing a home is the largest financial decision most people
              will ever make. Our mortgage calculator breaks down your monthly
              payment into principal, interest, property taxes, and homeowner's
              insurance, giving you a complete picture of your housing costs. You
              can compare different loan terms - such as 15-year versus 30-year
              mortgages - and see how even a small difference in interest rates
              affects the total cost of your home over the life of the loan. The
              interactive amortization chart shows exactly how each payment is
              split between principal reduction and interest.
            </p>

            <h3 className="text-lg font-semibold text-foreground">
              Loan & Debt Management Tools
            </h3>
            <p>
              Understanding the true cost of borrowing is essential for
              maintaining financial health. Our loan calculators cover general
              loans, auto financing, and accelerated repayment strategies. The
              car loan calculator factors in down payments, trade-in values,
              sales tax, and dealer fees to show your real monthly payment. The
              loan repayment calculator demonstrates how extra monthly payments
              can dramatically reduce your total interest paid and shorten your
              payoff timeline - sometimes by years.
            </p>

            <InArticleAd />

            <h3 className="text-lg font-semibold text-foreground">
              Investment & Wealth Building
            </h3>
            <p>
              The power of compound interest is one of the most important
              concepts in personal finance. Our compound interest calculator
              visualizes how your investments grow over time with regular
              contributions and different compounding frequencies - daily,
              monthly, quarterly, or annually. The investment return calculator
              helps you evaluate the performance of any investment by calculating
              total return, annualized return, and gain or loss. These tools make
              it easy to compare investment strategies and set realistic wealth
              building goals.
            </p>

            <h3 className="text-lg font-semibold text-foreground">
              Retirement & Education Planning
            </h3>
            <p>
              Planning for the future starts today. Our retirement savings
              calculator projects your nest egg growth based on current savings,
              monthly contributions, expected returns, and your target
              retirement age. It shows whether you are on track to maintain your
              lifestyle in retirement. The college savings calculator helps
              parents estimate the true cost of higher education after accounting
              for tuition inflation, and calculates how much to save monthly in a
              529 plan or other education savings vehicle.
            </p>

            <h3 className="text-lg font-semibold text-foreground">
              Personal Finance & Budgeting
            </h3>
            <p>
              Strong personal finances are built on understanding your complete
              financial picture. Our personal finance suite includes a simple
              savings calculator, savings goal planner, debt-to-income ratio
              calculator, credit score estimator, and federal tax calculator.
              Lenders use your debt-to-income ratio as a primary qualification
              metric for mortgages and loans, so knowing your DTI before
              applying gives you a significant advantage. The tax calculator
              estimates your federal income tax across all brackets for any
              filing status, helping you plan for tax season and optimize your
              withholdings.
            </p>

            <NativeAd variant="sponsored" />

            <h3 className="text-lg font-semibold text-foreground">
              Why Accuracy Matters
            </h3>
            <p>
              All Calculate Finance tools use industry-standard financial formulas
              including standard amortization schedules, time-value-of-money
              calculations, and the latest federal tax brackets. Every calculator
              includes a formula explanation section so you can understand and
              verify the math. We also provide worked examples, educational
              content, and frequently asked questions to help you build lasting
              financial literacy - not just get a number.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <LargeRectangleAd />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <NativeAdGrid count={3} />
      </div>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-12 md:py-16" data-testid="section-cta">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Ready to Take Control of Your Finances?
          </h2>
          <p className="text-primary-foreground/80 mb-6 max-w-xl mx-auto">
            Start with any calculator - it only takes seconds to get
            professional-quality financial insights, completely free.
          </p>
          <div className="flex flex-wrap justify-center gap-3" data-testid="cta-buttons">
            <Link href="/mortgage-calculator">
              <Button
                variant="secondary"
                data-testid="button-cta-mortgage"
              >
                Calculate Mortgage
              </Button>
            </Link>
            <Link href="/compound-interest-calculator">
              <Button
                variant="secondary"
                data-testid="button-cta-investment"
              >
                Grow Investments
              </Button>
            </Link>
            <Link href="/retirement-savings-calculator">
              <Button
                variant="secondary"
                data-testid="button-cta-retirement"
              >
                Plan Retirement
              </Button>
            </Link>
          </div>
        </div>
      </section>
      <StickyFooterAd />
      <InterstitialAd />
    </Layout>
  );
}
