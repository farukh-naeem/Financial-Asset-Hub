import { Link } from "wouter";
import { ChevronRight, Calculator, Target, Shield, Users } from "lucide-react";
import { usePageTitle } from "@/hooks/use-page-title";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout";
import { HorizontalAd, NativeAd, NativeAdGrid, InArticleAd, StickyFooterAd } from "@/components/adsense-ad";

const values = [
  {
    icon: Calculator,
    title: "Accuracy First",
    description: "Every calculator uses industry-standard formulas and is rigorously tested to ensure the numbers you see are accurate and reliable.",
  },
  {
    icon: Target,
    title: "Simplicity",
    description: "Complex financial math made simple. Our clean, intuitive interface lets you focus on your financial decisions without distractions.",
  },
  {
    icon: Shield,
    title: "Privacy & Trust",
    description: "Your data stays in your browser. We never store your financial inputs or share any personal information with third parties.",
  },
  {
    icon: Users,
    title: "For Everyone",
    description: "Whether you are buying your first home or planning retirement, our tools are designed for people at every stage of their financial journey.",
  },
];

export default function About() {
  usePageTitle(
    "About Us | Calculate Finance",
    "Learn about Calculate Finance — free, accurate financial calculators for mortgages, loans, investments, and retirement planning."
  );

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 md:py-10">
        <nav className="flex items-center gap-1 text-sm text-muted-foreground mb-5 flex-wrap">
          <Link href="/">
            <span className="cursor-pointer hover:text-foreground transition-colors" data-testid="breadcrumb-home">Home</span>
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground font-medium">About Us</span>
        </nav>

        <h1 className="text-2xl md:text-3xl font-bold mb-3">About Calculate Finance</h1>
        <p className="text-muted-foreground text-sm md:text-base max-w-2xl mb-8 leading-relaxed">
          Calculate Finance provides free, easy-to-use financial calculators that help you make smarter money decisions. From mortgage payments to retirement planning, our tools give you instant, reliable results with clear visual breakdowns.
        </p>

        <HorizontalAd className="my-6" />
        <NativeAd variant="recommendation" />

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-2">Our Mission</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            Financial literacy should not be limited to those who can afford professional advice. Our mission is to put powerful financial planning tools in the hands of everyone, completely free of charge. We believe that when people understand the numbers behind their financial decisions, they make better choices that lead to greater financial security and peace of mind.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Calculate Finance was built with a simple idea: the math behind your biggest financial decisions should be transparent, accessible, and easy to understand. Every calculator on our platform includes detailed explanations of the formulas used, worked examples, and frequently asked questions so you can learn as you plan.
          </p>
        </section>

        <InArticleAd />

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-4">What We Stand For</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((item) => (
              <Card key={item.title} data-testid={`card-value-${item.title.toLowerCase().replace(/\s+/g, "-")}`}>
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center justify-center w-9 h-9 rounded-md bg-primary/10 dark:bg-primary/20 text-primary flex-shrink-0">
                      <item.icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-semibold text-sm">{item.title}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <HorizontalAd className="my-6" />

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-2">Our Calculators</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            Calculate Finance currently offers five core calculators, each designed to address a critical area of personal finance:
          </p>
          <ul className="text-sm text-muted-foreground leading-relaxed space-y-3 list-disc pl-5">
            <li><strong className="text-foreground">Mortgage Calculator</strong> — Estimate your monthly mortgage payments including principal, interest, property taxes, and insurance. View a full amortization schedule and cost breakdown chart.</li>
            <li><strong className="text-foreground">Loan Payment Calculator</strong> — Calculate monthly payments for auto loans, personal loans, or any fixed-term loan. Visualize how your payments split between principal and interest over time.</li>
            <li><strong className="text-foreground">Compound Interest Calculator</strong> — Project the growth of your investments with the power of compound interest. See how regular contributions and compounding frequency affect your returns.</li>
            <li><strong className="text-foreground">Retirement Savings Calculator</strong> — Plan for retirement by projecting how your savings will grow. Find out if you are on track to meet your retirement goals and how much more you may need to save.</li>
            <li><strong className="text-foreground">Simple Savings Calculator</strong> — Estimate how your savings account will grow with regular monthly deposits and compound interest. Set savings goals and track your progress.</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-2">How We Are Different</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            Unlike many financial calculator websites, Calculate Finance focuses on education alongside computation. Every calculator page includes:
          </p>
          <ul className="text-sm text-muted-foreground leading-relaxed space-y-2 list-disc pl-5">
            <li>Clear explanations of the formulas and methodology used</li>
            <li>Step-by-step example calculations you can follow</li>
            <li>In-depth articles explaining the financial concepts involved</li>
            <li>Frequently asked questions with detailed answers</li>
            <li>Interactive charts and visual breakdowns of results</li>
          </ul>
          <p className="text-sm text-muted-foreground leading-relaxed mt-4">
            All calculations run entirely in your browser. We never collect, store, or transmit your financial data. Your numbers stay with you.
          </p>
        </section>

        <NativeAdGrid count={3} />

        <section>
          <h2 className="text-xl font-semibold mb-2">Important Disclaimer</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The calculators and content on Calculate Finance are for informational and educational purposes only. Results are estimates based on the inputs you provide and standard financial formulas. They should not be considered personalized financial, tax, or legal advice. Actual results may vary based on lender terms, market conditions, taxes, fees, and other factors. We recommend consulting a qualified financial advisor before making significant financial decisions.
          </p>
        </section>
        <StickyFooterAd />
      </div>
    </Layout>
  );
}
