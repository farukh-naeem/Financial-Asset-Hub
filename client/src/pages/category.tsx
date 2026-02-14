import { Link, useLocation, Redirect } from "wouter";
import { ArrowRight, ChevronRight, Lightbulb } from "lucide-react";
import { usePageTitle } from "@/hooks/use-page-title";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout";
import { HorizontalAd, InArticleAd } from "@/components/adsense-ad";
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
    intro: "Whether you are financing a car, consolidating debt, or covering an unexpected expense, understanding the true cost of a loan is critical. Our loan calculators let you compare different interest rates and repayment terms so you can see exactly how much you will pay each month and in total. Use these tools to find the most affordable borrowing option and create a plan to become debt-free faster.",
    tips: [
      "The shorter the loan term, the less total interest you will pay — but make sure the monthly payment fits comfortably in your budget.",
      "Check your credit score before applying. A higher score typically qualifies you for lower interest rates, saving you hundreds or thousands.",
      "Make extra payments toward the principal when you can. Even small additional amounts reduce your total interest and shorten the payoff timeline.",
      "Watch out for prepayment penalties. Some lenders charge fees for paying off a loan early, which can offset the savings from extra payments.",
      "Compare the Annual Percentage Rate (APR), not just the interest rate. APR includes fees and gives a more accurate picture of total borrowing cost.",
    ],
    learnMore: "Use our Loan Payment Calculator to calculate monthly payments for any fixed-rate loan. See a visual breakdown of how each payment splits between principal and interest over the life of the loan.",
  },
  "investment-calculators": {
    intro: "Investing is one of the most effective ways to build wealth over time. The key is understanding how compound interest works — earning returns not just on your original investment, but on the accumulated interest from previous periods. Our investment calculators help you project the growth of your portfolio, compare the impact of different contribution amounts, and see how time and compounding frequency affect your long-term returns.",
    tips: [
      "Start investing as early as possible. Thanks to compound interest, time is the single most powerful factor in building wealth.",
      "Diversify your portfolio across asset classes (stocks, bonds, real estate) to reduce risk while maintaining growth potential.",
      "Take advantage of tax-advantaged accounts like 401(k)s and IRAs before investing in taxable accounts.",
      "Reinvest your dividends and interest to maximize the compounding effect. Automatic reinvestment keeps your money working for you.",
      "Stay consistent with regular contributions regardless of market conditions. Dollar-cost averaging helps smooth out the impact of market volatility.",
    ],
    learnMore: "Use our Compound Interest Calculator to see how your investments grow over time. Adjust your initial investment, monthly contributions, interest rate, and compounding frequency to explore different scenarios.",
  },
  "retirement-calculators": {
    intro: "Retirement planning is a long-term process that requires careful thought and regular review. The earlier you start, the more time your savings have to grow through compound interest. Our retirement calculators help you project how your savings will accumulate over the years, determine whether you are on track to meet your goals, and calculate how much more you may need to contribute each month to reach your target retirement nest egg.",
    tips: [
      "Contribute at least enough to your employer's 401(k) to get the full company match — it is essentially free money added to your retirement savings.",
      "Use the 4% rule as a starting point: multiply your desired annual retirement income by 25 to estimate how much you need saved.",
      "Increase your contributions by 1% each year. Most people barely notice the difference in take-home pay, but it compounds significantly over time.",
      "Consider a Roth IRA for tax-free withdrawals in retirement, especially if you expect to be in a higher tax bracket later.",
      "Review and rebalance your retirement portfolio at least once a year to maintain your target asset allocation as you age.",
    ],
    learnMore: "Use our Retirement Savings Calculator to estimate your savings at retirement. See whether you are on track to meet your goal and find out exactly how much you need to save each month to get there.",
  },
  "personal-finance-calculators": {
    intro: "Good personal finance habits start with understanding where your money goes and setting clear savings goals. Whether you are building an emergency fund, saving for a vacation, or putting money aside for a major purchase, knowing how your savings grow over time helps you stay motivated and on track. Our personal finance calculators make it easy to project your savings growth with regular deposits and compound interest.",
    tips: [
      "Build an emergency fund that covers 3 to 6 months of essential living expenses before focusing on other savings goals.",
      "Follow the 50/30/20 rule: allocate 50% of income to needs, 30% to wants, and 20% to savings and debt repayment.",
      "Automate your savings by setting up recurring transfers from checking to savings on each payday. What you do not see, you do not spend.",
      "Shop around for high-yield savings accounts. Online banks often offer rates 10 to 50 times higher than traditional brick-and-mortar banks.",
      "Set specific, measurable savings goals with deadlines. Knowing exactly how much you need and when helps you calculate the required monthly contribution.",
    ],
    learnMore: "Use our Simple Savings Calculator to project how your savings will grow with regular monthly deposits. See how different interest rates and time horizons affect your final balance.",
  },
};

export default function CategoryPage() {
  const [location] = useLocation();
  const slug = location.replace("/", "");
  const category = getCategoryBySlug(slug);

  usePageTitle(
    category ? `${category.name} | FinCalc` : "FinCalc",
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
            </section>
          </>
        )}
      </div>
    </Layout>
  );
}
