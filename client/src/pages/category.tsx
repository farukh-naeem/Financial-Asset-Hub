import { Link, useLocation, Redirect } from "wouter";
import { ArrowRight, ChevronRight, Lightbulb } from "lucide-react";
import { usePageTitle } from "@/hooks/use-page-title";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout";
import { HorizontalAd, InArticleAd, NativeAd, NativeAdGrid, StickyFooterAd, MultiplexAd, RelatedCalculatorsAd } from "@/components/adsense-ad";
import { getCategoryBySlug } from "@/lib/calculator-data";

interface CategoryContent {
  intro: string;
  tips: string[];
  learnMore: string;
}

const categoryContent: Record<string, CategoryContent> = {
  "mortgage-calculators": {
    intro: "Buying a home is one of the biggest financial decisions you will make. Understanding your mortgage options — from monthly payment amounts to total interest paid over the life of the loan — is essential for making an informed purchase. Our mortgage calculators help you explore different scenarios by adjusting the home price, down payment, interest rate, and loan term to find a payment plan that fits your budget.",
    tips: [
      "Aim for a down payment of at least 20% to avoid private mortgage insurance (PMI), which adds to your monthly costs.",
      "A 15-year mortgage has higher monthly payments than a 30-year mortgage, but you will pay significantly less interest over the life of the loan.",
      "Get pre-approved before house hunting so you know your budget and can move quickly when you find the right home.",
      "Compare offers from multiple lenders — even a 0.25% difference in interest rate can save you thousands over 30 years.",
      "Factor in property taxes, homeowners insurance, HOA fees, and maintenance costs when calculating what you can afford.",
    ],
    learnMore: "Use our Mortgage Calculator to estimate your monthly payment, view a full amortization schedule, and see a cost breakdown chart that shows how much goes to principal, interest, taxes, and insurance over the life of your loan.",
  },
  "loan-calculators": {
    intro: "Whether you are financing a car, consolidating debt, or covering an unexpected expense, understanding the true cost of a loan is critical. Our suite of loan calculators covers general loan payments, early repayment strategies with extra payments, and specialized auto loan calculations. Use these tools to compare interest rates, repayment terms, and payoff strategies so you can find the most affordable path to becoming debt-free.",
    tips: [
      "The shorter the loan term, the less total interest you will pay — but make sure the monthly payment fits comfortably in your budget.",
      "Check your credit score before applying. A higher score typically qualifies you for lower interest rates, saving you hundreds or thousands.",
      "Use our Loan Repayment Calculator to see how even small extra monthly payments can save thousands in interest and shorten your loan term.",
      "When financing a car, remember to factor in sales tax, dealer fees, and your trade-in value — our Car Loan Calculator handles all of these.",
      "Compare the Annual Percentage Rate (APR), not just the interest rate. APR includes fees and gives a more accurate picture of total borrowing cost.",
    ],
    learnMore: "Start with our Loan Payment Calculator for general loan estimates, use the Loan Repayment Calculator to plan an early payoff strategy, or try the Car Loan Calculator for detailed auto financing calculations.",
  },
  "investment-calculators": {
    intro: "Investing is one of the most effective ways to build wealth over time. Our investment calculators help you understand compound interest, project portfolio growth, and calculate your actual return on investment. Whether you are planning long-term contributions or evaluating past investment performance, these tools give you the numbers you need to make confident decisions.",
    tips: [
      "Start investing as early as possible. Thanks to compound interest, time is the single most powerful factor in building wealth.",
      "Diversify your portfolio across asset classes (stocks, bonds, real estate) to reduce risk while maintaining growth potential.",
      "Take advantage of tax-advantaged accounts like 401(k)s and IRAs before investing in taxable accounts.",
      "Reinvest your dividends and interest to maximize the compounding effect. Automatic reinvestment keeps your money working for you.",
      "Stay consistent with regular contributions regardless of market conditions. Dollar-cost averaging helps smooth out the impact of market volatility.",
    ],
    learnMore: "Use our Compound Interest Calculator to project long-term growth, or try the Investment Return Calculator to evaluate the performance of existing investments and compare annualized returns.",
  },
  "retirement-calculators": {
    intro: "Planning for retirement and future education costs requires foresight and consistent saving. Our calculators help you project how your savings will accumulate over the years, determine whether you are on track to meet your retirement goals, and estimate how much you need to save for college tuition. Start early, contribute consistently, and let compound interest work in your favor.",
    tips: [
      "Contribute at least enough to your employer's 401(k) to get the full company match — it is essentially free money added to your retirement savings.",
      "Use the 4% rule as a starting point: multiply your desired annual retirement income by 25 to estimate how much you need saved.",
      "Increase your contributions by 1% each year. Most people barely notice the difference in take-home pay, but it compounds significantly over time.",
      "Consider a Roth IRA for tax-free withdrawals in retirement, especially if you expect to be in a higher tax bracket later.",
      "Review and rebalance your retirement portfolio at least once a year to maintain your target asset allocation as you age.",
    ],
    learnMore: "Use our Retirement Savings Calculator to project your nest egg growth and check if you are on track, or try the College Savings Calculator to plan for education costs with tuition inflation factored in.",
  },
  "personal-finance-calculators": {
    intro: "Good personal finance starts with understanding your money — from savings growth and credit health to tax obligations and borrowing capacity. Our comprehensive suite of personal finance calculators helps you set savings goals, estimate your credit score, calculate your debt-to-income ratio, project tax obligations, and plan your financial future with confidence.",
    tips: [
      "Build an emergency fund that covers 3 to 6 months of essential living expenses before focusing on other savings goals.",
      "Check your debt-to-income ratio before applying for a loan — lenders typically prefer a back-end DTI below 36%.",
      "Use our Credit Score Calculator to understand which factors impact your score most and where to focus improvement efforts.",
      "Set specific savings goals with deadlines using our Savings Goal Calculator to know exactly how much to save each month.",
      "Estimate your tax obligation throughout the year to avoid surprises at tax time — our Tax Calculator uses current federal brackets.",
    ],
    learnMore: "Explore our full collection: Simple Savings Calculator for deposit growth, Savings Goal Calculator for target planning, Credit Score Calculator for score estimation, Debt-to-Income Calculator for loan readiness, and Tax Calculator for federal tax estimates.",
  },
};

export default function CategoryPage() {
  const [location] = useLocation();
  const slug = location.replace("/", "");
  const category = getCategoryBySlug(slug);

  usePageTitle(
    category ? `${category.name} | Calculate Finance` : "Calculate Finance",
    category?.description
  );

  if (!category) {
    return <Redirect to="/" />;
  }

  const content = categoryContent[slug];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-10">
        <nav className="flex items-center gap-1 text-sm text-muted-foreground mb-5 flex-wrap">
          <Link href="/">
            <span className="cursor-pointer hover:text-foreground transition-colors" data-testid="breadcrumb-home">Home</span>
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground font-medium">{category.name}</span>
        </nav>

        <div className="flex items-start gap-3 mb-6">
          <div className="flex items-center justify-center w-10 h-10 rounded-md bg-primary/10 dark:bg-primary/20 text-primary flex-shrink-0">
            <category.icon className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-1">{category.name}</h1>
            <p className="text-muted-foreground text-sm md:text-base max-w-xl">{category.description}</p>
          </div>
        </div>

        {content && (
          <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl mb-8">
            {content.intro}
          </p>
        )}

        <HorizontalAd className="my-4" />
        <NativeAd variant="sponsored" />

        <h2 className="text-lg font-semibold mb-4">Available Calculators</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {category.calculators.map((calc) => (
            <Link key={calc.slug} href={`/${calc.slug}`}>
              <Card className="h-full hover-elevate cursor-pointer transition-all duration-200" data-testid={`card-calc-${calc.id}`}>
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-md bg-primary/10 dark:bg-primary/20 text-primary flex-shrink-0">
                      <calc.icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-semibold text-sm">{calc.name}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                    {calc.description}
                  </p>
                  <div className="flex items-center text-xs text-primary font-medium gap-1">
                    Open calculator
                    <ArrowRight className="h-3 w-3" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {content && (
          <>
            <InArticleAd />
            <NativeAdGrid count={3} />

            <section className="max-w-3xl mb-10">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="h-5 w-5 text-primary" />
                <h2 className="text-lg font-semibold">Tips & Best Practices</h2>
              </div>
              <ul className="space-y-3">
                {content.tips.map((tip, i) => (
                  <li key={i} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                    <span className="flex items-center justify-center w-6 h-6 rounded-md bg-primary/10 dark:bg-primary/20 text-primary text-xs font-semibold flex-shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="max-w-3xl mb-6">
              <h2 className="text-lg font-semibold mb-2">Get Started</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {content.learnMore}
              </p>
              <HorizontalAd />
              <MultiplexAd />
            </section>
          </>
        )}
        <StickyFooterAd />
      </div>
    </Layout>
  );
}
