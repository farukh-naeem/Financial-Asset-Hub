import { useState, useMemo } from "react";
import { usePageTitle } from "@/hooks/use-page-title";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout";
import { CalculatorLayout } from "@/components/calculator-layout";
import { CalculatorInput } from "@/components/calculator-input";
import { ResultCard } from "@/components/result-card";
import { formatCurrency } from "@/lib/calculator-data";
import { PieChart, Pie, Cell, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from "recharts";
import { Badge } from "@/components/ui/badge";

const COLORS = ["hsl(214, 95%, 42%)", "hsl(142, 76%, 38%)", "hsl(33, 95%, 45%)", "hsl(283, 75%, 42%)"];

export default function DebtToIncomeCalculator() {
  usePageTitle("Debt-to-Income Ratio Calculator | Calculate Finance", "Calculate your DTI ratio to understand your borrowing capacity. Lenders use this key metric to evaluate mortgage and loan applications.");
  const [grossIncome, setGrossIncome] = useState("6000");
  const [mortgagePayment, setMortgagePayment] = useState("1500");
  const [carPayment, setCarPayment] = useState("350");
  const [studentLoan, setStudentLoan] = useState("250");
  const [creditCardMin, setCreditCardMin] = useState("100");
  const [otherDebt, setOtherDebt] = useState("0");

  const results = useMemo(() => {
    const income = parseFloat(grossIncome) || 0;
    const mortgage = parseFloat(mortgagePayment) || 0;
    const car = parseFloat(carPayment) || 0;
    const student = parseFloat(studentLoan) || 0;
    const credit = parseFloat(creditCardMin) || 0;
    const other = parseFloat(otherDebt) || 0;

    const totalDebt = mortgage + car + student + credit + other;
    const nonHousingDebt = car + student + credit + other;
    const remaining = Math.max(0, income - totalDebt);

    const frontEndDTI = income > 0 ? (mortgage / income) * 100 : 0;
    const backEndDTI = income > 0 ? (totalDebt / income) * 100 : 0;

    let rating = "Excellent";
    let ratingColor = "bg-green-100 text-green-700 dark:bg-green-950/30 dark:text-green-400";
    if (backEndDTI > 43) {
      rating = "High Risk";
      ratingColor = "bg-red-100 text-red-700 dark:bg-red-950/30 dark:text-red-400";
    } else if (backEndDTI > 36) {
      rating = "Caution";
      ratingColor = "bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400";
    } else if (backEndDTI > 20) {
      rating = "Good";
      ratingColor = "bg-blue-100 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400";
    }

    const pieData = [
      { name: "Housing", value: Math.round(mortgage), color: COLORS[0] },
      { name: "Other Debt", value: Math.round(nonHousingDebt), color: COLORS[2] },
      { name: "Remaining Income", value: Math.round(remaining), color: COLORS[1] },
    ].filter((d) => d.value > 0);

    return { frontEndDTI, backEndDTI, totalDebt, remaining, rating, ratingColor, pieData, income };
  }, [grossIncome, mortgagePayment, carPayment, studentLoan, creditCardMin, otherDebt]);

  const inputSection = (
    <Card>
      <CardContent className="p-4 md:p-5 space-y-4">
        <CalculatorInput id="gross-income" label="Gross Monthly Income" value={grossIncome} onChange={setGrossIncome} prefix="$" tooltip="Your total monthly income before taxes and deductions" />
        <CalculatorInput id="mortgage-payment" label="Monthly Mortgage / Rent" value={mortgagePayment} onChange={setMortgagePayment} prefix="$" tooltip="Monthly housing payment including mortgage, rent, HOA, or property tax" />
        <CalculatorInput id="car-payment" label="Monthly Car Payment" value={carPayment} onChange={setCarPayment} prefix="$" tooltip="Total monthly auto loan or lease payments" />
        <CalculatorInput id="student-loan" label="Monthly Student Loan" value={studentLoan} onChange={setStudentLoan} prefix="$" tooltip="Monthly student loan payment" />
        <CalculatorInput id="credit-card-min" label="Monthly Credit Card Minimum" value={creditCardMin} onChange={setCreditCardMin} prefix="$" tooltip="Total minimum payments across all credit cards" />
        <CalculatorInput id="other-debt" label="Other Monthly Debt Payments" value={otherDebt} onChange={setOtherDebt} prefix="$" tooltip="Any other recurring debt payments (personal loans, alimony, etc.)" />
      </CardContent>
    </Card>
  );

  const resultSection = (
    <div className="space-y-4">
      <ResultCard
        title="DTI Ratio Summary"
        items={[
          { label: "Front-End DTI (Housing)", value: `${results.frontEndDTI.toFixed(1)}%`, testId: "text-front-end-dti" },
          { label: "Back-End DTI (All Debt)", value: `${results.backEndDTI.toFixed(1)}%`, highlight: true, testId: "text-back-end-dti" },
          { label: "Total Monthly Debt", value: formatCurrency(results.totalDebt), testId: "text-total-debt" },
          { label: "Remaining Income", value: formatCurrency(results.remaining), testId: "text-remaining-income" },
        ]}
      />
      <Card>
        <CardContent className="p-4 md:p-5">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <span className="text-sm text-muted-foreground">DTI Rating</span>
            <Badge variant="secondary" className={results.ratingColor} data-testid="text-dti-rating">
              {results.rating} — {results.backEndDTI.toFixed(1)}%
            </Badge>
          </div>
          <div className="mt-4 space-y-2">
            <div className="w-full h-3 rounded-full bg-muted overflow-hidden flex">
              <div className="h-full bg-green-500" style={{ width: "20%" }} />
              <div className="h-full bg-blue-500" style={{ width: "16%" }} />
              <div className="h-full bg-amber-500" style={{ width: "7%" }} />
              <div className="h-full bg-red-500" style={{ width: "57%" }} />
            </div>
            <div className="flex justify-between gap-2 text-xs text-muted-foreground flex-wrap">
              <span>0-20% Excellent</span>
              <span>20-36% Good</span>
              <span>36-43% Caution</span>
              <span>43%+ High Risk</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const chartSection = (
    <Card>
      <CardContent className="p-4">
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Income Allocation</h3>
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={results.pieData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
              nameKey="name"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              labelLine={false}
            >
              {results.pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <RechartsTooltip
              formatter={(value: number) => formatCurrency(value)}
              contentStyle={{ borderRadius: "8px", border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }}
            />
            <Legend wrapperStyle={{ fontSize: "12px" }} />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );

  return (
    <Layout>
      <CalculatorLayout
        title="Debt-to-Income Calculator"
        description="Calculate your debt-to-income ratio to understand your borrowing capacity and financial health."
        categoryName="Personal Finance"
        categorySlug="personal-finance-calculators"
        inputSection={inputSection}
        resultSection={resultSection}
        chartSection={chartSection}
        formulaExplanation={`The debt-to-income (DTI) ratio compares your monthly debt payments to your gross monthly income. Lenders use two types of DTI ratios:

Front-End DTI = (Monthly Housing Payment / Gross Monthly Income) × 100

This measures only your housing costs relative to income. Most lenders prefer a front-end DTI of 28% or less for conventional mortgages.

Back-End DTI = (Total Monthly Debt Payments / Gross Monthly Income) × 100

This includes all recurring debt obligations — housing, car loans, student loans, credit card minimums, and any other monthly debt payments. Most conventional mortgage lenders prefer a back-end DTI of 36% or less, though some loan programs allow up to 43% or even 50% in certain cases.

Your DTI ratio does not directly impact your credit score, but it is one of the most important factors lenders consider when evaluating loan applications. A lower DTI indicates that you have a good balance between income and debt, making you a lower-risk borrower.

To improve your DTI ratio, you can either increase your income or reduce your monthly debt payments by paying down balances or refinancing to lower payments.`}
        exampleCalculation={`Gross Monthly Income: $6,000

Monthly Debts:
  Mortgage/Rent: $1,500
  Car Payment: $350
  Student Loan: $250
  Credit Card Minimum: $100
  Other Debt: $0

Total Monthly Debt: $2,200

Front-End DTI: $1,500 / $6,000 = 25.0%
Back-End DTI: $2,200 / $6,000 = 36.7%

Remaining Income: $6,000 - $2,200 = $3,800
Rating: Caution (36-43% range)

This borrower may face some scrutiny from lenders but could still qualify for most mortgage programs.`}
        longFormContent={`The debt-to-income ratio is one of the most critical financial metrics that lenders examine when you apply for a mortgage, car loan, or any other form of credit. Understanding your DTI ratio helps you gauge your financial health and anticipate how lenders will view your loan application.

Lenders use the DTI ratio as a measure of your ability to manage monthly payments and repay borrowed money. A low DTI ratio indicates that you have a healthy balance between your income and debt obligations. Conversely, a high DTI ratio signals that you may be overextended and could struggle to make payments if your financial situation changes.

The front-end DTI ratio focuses specifically on housing costs. This includes your mortgage payment or rent, property taxes, homeowners insurance, and any homeowners association dues. For conventional mortgages, most lenders prefer a front-end DTI of 28% or less, though some programs may allow higher ratios. FHA loans, for example, may permit front-end ratios up to 31%.

The back-end DTI ratio provides a more comprehensive picture by including all recurring debt payments. In addition to housing costs, this includes auto loans, student loans, credit card minimum payments, personal loans, child support, and alimony. Most conventional lenders look for a back-end DTI of 36% or less. However, qualified borrowers with strong credit scores and substantial savings may be approved with higher ratios.

Different loan programs have different DTI requirements. Conventional mortgages typically cap at 43% back-end DTI, though some may go to 50% with compensating factors. FHA loans allow up to 43% in most cases, while VA loans do not have a hard DTI limit but use 41% as a guideline. USDA loans generally require a DTI of 41% or less.

Reducing your DTI ratio before applying for a mortgage can significantly improve your chances of approval and may help you qualify for better interest rates. Strategies include paying down existing debt, avoiding new debt, increasing your income, and choosing a less expensive home. Even small reductions in your monthly debt payments can make a meaningful difference in your ratio.

It is important to note that your DTI ratio uses gross income, not net income. Gross income is your total earnings before taxes and other deductions. This means your actual take-home pay available for debt payments is lower than what the DTI calculation suggests. Budget carefully to ensure you can comfortably afford your obligations with your net income.

Your DTI ratio does not appear on your credit report and does not directly affect your credit score. However, the underlying debts that contribute to a high DTI ratio — particularly high credit card balances — can impact your credit utilization ratio, which does affect your score. Managing both metrics together gives you the strongest financial profile for lending decisions.

Monitoring your DTI ratio regularly is a good practice even when you are not planning to apply for credit. It serves as a quick health check on your finances and can alert you if your debt levels are creeping up relative to your income. Many financial advisors recommend keeping your total DTI below 36% as a long-term financial goal.`}
        faqs={[
          { question: "What is a good debt-to-income ratio?", answer: "A DTI ratio of 36% or less is generally considered good by most lenders. Under 20% is excellent, 20-36% is healthy, 36-43% requires caution, and over 43% may make it difficult to qualify for most conventional loans. Some government-backed loan programs allow higher ratios." },
          { question: "Does my DTI ratio affect my credit score?", answer: "No, your DTI ratio does not directly affect your credit score. It is not reported to the credit bureaus and is not a factor in FICO score calculations. However, lenders calculate your DTI independently when you apply for credit, and high debt levels can indirectly impact your credit utilization ratio, which does affect your score." },
          { question: "What debts are included in the DTI calculation?", answer: "DTI includes all recurring monthly debt obligations: mortgage or rent, car loans, student loans, credit card minimum payments, personal loans, child support, alimony, and any other required monthly debt payments. It does not include expenses like utilities, groceries, insurance premiums, or subscriptions." },
          { question: "How can I lower my DTI ratio?", answer: "You can lower your DTI by paying off existing debts (focus on the highest monthly payment first for maximum DTI impact), avoiding new debt, increasing your income through raises or side income, refinancing loans to extend terms and lower monthly payments, or consolidating multiple debts into a single lower-payment loan." },
          { question: "Can I get a mortgage with a high DTI ratio?", answer: "It is possible but more challenging. FHA loans may allow DTI ratios up to 50% with compensating factors like strong credit or significant cash reserves. VA loans have flexible DTI guidelines. However, higher DTI ratios typically result in higher interest rates and stricter qualification requirements. Working to lower your DTI before applying is strongly recommended." },
        ]}
      />
    </Layout>
  );
}