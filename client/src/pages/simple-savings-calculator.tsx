import { useState, useMemo } from "react";
import { usePageTitle } from "@/hooks/use-page-title";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout";
import { CalculatorLayout } from "@/components/calculator-layout";
import { CalculatorInput } from "@/components/calculator-input";
import { ResultCard } from "@/components/result-card";
import { formatCurrency } from "@/lib/calculator-data";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from "recharts";

const COLORS = ["hsl(214, 95%, 42%)", "hsl(142, 76%, 38%)"];

export default function SimpleSavingsCalculator() {
  usePageTitle("Simple Savings Calculator | Calculate Finance", "Calculate how your savings grow with regular monthly deposits and compound interest.");
  const [initialDeposit, setInitialDeposit] = useState("5000");
  const [monthlyDeposit, setMonthlyDeposit] = useState("300");
  const [annualRate, setAnnualRate] = useState("4.5");
  const [years, setYears] = useState("10");

  const results = useMemo(() => {
    const initial = parseFloat(initialDeposit) || 0;
    const monthly = parseFloat(monthlyDeposit) || 0;
    const rate = (parseFloat(annualRate) || 0) / 100;
    const t = parseInt(years) || 0;

    if (t <= 0) {
      return { finalBalance: initial, totalDeposits: initial, totalInterest: 0, chartData: [] };
    }

    const monthlyRate = rate / 12;
    const chartData: Array<{ year: number; deposits: number; interest: number }> = [];
    let balance = initial;
    let totalDeposits = initial;

    for (let y = 1; y <= t; y++) {
      for (let m = 0; m < 12; m++) {
        balance = balance * (1 + monthlyRate) + monthly;
        totalDeposits += monthly;
      }
      chartData.push({
        year: y,
        deposits: Math.round(totalDeposits),
        interest: Math.round(balance - totalDeposits),
      });
    }

    return {
      finalBalance: balance,
      totalDeposits,
      totalInterest: balance - totalDeposits,
      chartData,
    };
  }, [initialDeposit, monthlyDeposit, annualRate, years]);

  const inputSection = (
    <Card>
      <CardContent className="p-4 md:p-5 space-y-4">
        <CalculatorInput id="initial-deposit" label="Initial Deposit" value={initialDeposit} onChange={setInitialDeposit} prefix="$" tooltip="Starting balance in your savings account" />
        <CalculatorInput id="monthly-deposit" label="Monthly Deposit" value={monthlyDeposit} onChange={setMonthlyDeposit} prefix="$" tooltip="How much you add each month" />
        <CalculatorInput id="annual-rate" label="Annual Interest Rate" value={annualRate} onChange={setAnnualRate} suffix="%" tooltip="Annual percentage yield (APY) on your savings" step={0.1} />
        <CalculatorInput id="years" label="Time Period (years)" value={years} onChange={setYears} tooltip="How many years you plan to save" />
      </CardContent>
    </Card>
  );

  const resultSection = (
    <ResultCard
      title="Savings Summary"
      items={[
        { label: "Final Balance", value: formatCurrency(results.finalBalance), highlight: true, testId: "text-final-balance" },
        { label: "Total Deposits", value: formatCurrency(results.totalDeposits), testId: "text-total-deposits" },
        { label: "Interest Earned", value: formatCurrency(results.totalInterest), testId: "text-interest-earned" },
        { label: "Effective Growth", value: results.totalDeposits > 0 ? `${((results.totalInterest / results.totalDeposits) * 100).toFixed(1)}%` : "0%" },
      ]}
    />
  );

  const chartSection = (
    <Card>
      <CardContent className="p-4">
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Savings Growth</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={results.chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" label={{ value: "Years", position: "insideBottom", offset: -5, fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} stroke="hsl(var(--muted-foreground))" />
            <RechartsTooltip formatter={(value: number) => formatCurrency(value)} contentStyle={{ borderRadius: "8px", border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }} />
            <Legend wrapperStyle={{ fontSize: "12px" }} />
            <Bar dataKey="deposits" stackId="a" fill={COLORS[0]} name="Total Deposits" />
            <Bar dataKey="interest" stackId="a" fill={COLORS[1]} name="Interest Earned" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );

  return (
    <Layout>
      <CalculatorLayout
        title="Simple Savings Calculator"
        description="Calculate how your savings will grow with regular monthly deposits and compound interest."
        categoryName="Personal Finance"
        categorySlug="personal-finance-calculators"
        inputSection={inputSection}
        resultSection={resultSection}
        chartSection={chartSection}
        formulaExplanation={`The savings calculator uses the compound interest formula with regular monthly deposits:

FV = PV × (1 + r/12)^(12t) + PMT × [((1 + r/12)^(12t) - 1) / (r/12)]

Where:
FV = Future value (final balance)
PV = Present value (initial deposit)
PMT = Monthly deposit amount
r = Annual interest rate (decimal)
t = Number of years

Interest is compounded monthly, meaning each month the interest earned is added to the balance, and the next month's interest is calculated on the new, higher balance. Regular deposits also benefit from compounding over the remaining savings period.

The effective annual rate may differ from the stated rate depending on the compounding frequency. Monthly compounding yields slightly more than the nominal annual rate would suggest.`}
        exampleCalculation={`Initial Deposit: $5,000
Monthly Deposit: $300
Annual Interest Rate: 4.5%
Time Period: 10 years

Monthly Rate: 4.5% / 12 = 0.375%
Total Months: 10 × 12 = 120

Final Balance: $50,467.77
Total Deposits: $5,000 + ($300 × 120) = $41,000
Interest Earned: $9,467.77

Your deposits of $41,000 grew to $50,467.77 — earning $9,467.77 in interest over 10 years.`}
        longFormContent={`Building a savings habit is one of the most fundamental steps toward financial security. Whether you are saving for an emergency fund, a vacation, a down payment on a home, or any other goal, understanding how your savings grow over time helps you plan effectively and stay motivated.

The most important factor in building savings is consistency. Regular monthly deposits, even modest ones, accumulate significantly over time. Automating your savings by setting up automatic transfers from your checking account to your savings account on each payday removes the temptation to spend that money and ensures consistent progress toward your goals.

Interest rates on savings accounts vary widely among financial institutions. Traditional brick-and-mortar banks often offer minimal interest rates, sometimes as low as 0.01%. Online banks and high-yield savings accounts typically offer significantly better rates, often 4% or higher. Shopping around for the best rate can make a meaningful difference in your earnings over time.

An emergency fund is often the first savings goal financial experts recommend. This fund should cover 3 to 6 months of essential expenses and be kept in a liquid, easily accessible account. Having an emergency fund provides a financial buffer against unexpected events like job loss, medical expenses, or major car repairs, preventing you from going into debt.

The power of compound interest works in your favor when saving. Each month, interest is calculated on your total balance including previously earned interest. Over time, this compounding effect accelerates your balance growth. The higher the interest rate and the longer you save, the more pronounced this effect becomes.

When setting savings goals, be specific about the amount you need and the timeline. This allows you to calculate exactly how much you need to deposit each month to reach your target. Breaking a large goal into smaller monthly targets makes it feel more achievable and helps you track progress.

Consider the impact of taxes on your savings interest. Interest earned in a standard savings account is generally taxable as ordinary income. Tax-advantaged accounts like Roth IRAs or Health Savings Accounts offer ways to earn interest or investment returns without the tax burden, though they come with contribution limits and usage restrictions.

Inflation is another factor to consider. If the interest rate on your savings account is lower than the inflation rate, your money is actually losing purchasing power over time. This is why financial advisors often recommend investing for long-term goals while keeping short-term savings in high-yield accounts that at least keep pace with inflation.

Certificates of Deposit (CDs) offer another option for savers. They typically pay higher interest rates than savings accounts in exchange for locking up your money for a fixed term. CD laddering — splitting your savings across CDs with staggered maturity dates — provides both higher yields and periodic access to funds.`}
        faqs={[
          { question: "How much should I save each month?", answer: "A common guideline is the 50/30/20 rule: 50% of income for needs, 30% for wants, and 20% for savings and debt repayment. However, the right amount depends on your income, expenses, and financial goals. Start with whatever you can afford and increase gradually as your income grows." },
          { question: "What is the best type of savings account?", answer: "High-yield savings accounts from online banks typically offer the best interest rates — often 10 to 50 times higher than traditional bank accounts. Look for FDIC-insured accounts with no minimum balance requirements and no monthly fees. Compare annual percentage yields (APY) to find the best current rates." },
          { question: "How big should my emergency fund be?", answer: "Most financial experts recommend 3 to 6 months of essential living expenses. If your income is variable or your job is less stable, aim for 6 months or more. Your emergency fund should be in a liquid, easily accessible account so you can access it quickly when needed." },
          { question: "Should I save or invest?", answer: "For short-term goals (under 3-5 years), a high-yield savings account is generally safer since you will not risk losing principal to market fluctuations. For long-term goals like retirement, investing in a diversified portfolio typically provides higher returns that outpace inflation. Many people do both — save for short-term needs while investing for the future." },
          { question: "How does compound interest help my savings grow?", answer: "Compound interest means you earn interest on both your original deposits and on previously earned interest. Over time, this creates exponential growth. For example, $10,000 at 4.5% compounded monthly grows to about $15,669 in 10 years without any additional deposits — earning $5,669 just from interest compounding on itself." },
        ]}
      />
    </Layout>
  );
}
