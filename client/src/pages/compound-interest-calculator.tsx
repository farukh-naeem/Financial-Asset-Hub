import { useState, useMemo } from "react";
import { usePageTitle } from "@/hooks/use-page-title";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Layout } from "@/components/layout";
import { CalculatorLayout } from "@/components/calculator-layout";
import { CalculatorInput } from "@/components/calculator-input";
import { ResultCard } from "@/components/result-card";
import { formatCurrency } from "@/lib/calculator-data";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from "recharts";

const COLORS = ["hsl(214, 95%, 42%)", "hsl(142, 76%, 38%)", "hsl(33, 95%, 45%)"];

export default function CompoundInterestCalculator() {
  usePageTitle("Compound Interest Calculator | Calculate Finance", "See how your money grows over time with compound interest and regular contributions. Free compound interest calculator with charts.");
  const [principal, setPrincipal] = useState("10000");
  const [monthlyContribution, setMonthlyContribution] = useState("200");
  const [interestRate, setInterestRate] = useState("8");
  const [years, setYears] = useState("20");
  const [compounding, setCompounding] = useState("12");

  const results = useMemo(() => {
    const P = parseFloat(principal) || 0;
    const PMT = parseFloat(monthlyContribution) || 0;
    const r = (parseFloat(interestRate) || 0) / 100;
    const t = parseFloat(years) || 0;
    const n = parseInt(compounding) || 12;

    if (t <= 0) {
      return { futureValue: P, totalContributions: P, totalInterest: 0, chartData: [] };
    }

    const ratePerPeriod = r / n;
    const totalPeriods = n * t;
    const periodsPerMonth = n / 12;

    const chartData: Array<{ year: number; balance: number; contributions: number; interest: number }> = [];
    let balance = P;
    let totalDeposits = P;

    for (let year = 1; year <= t; year++) {
      for (let period = 0; period < n; period++) {
        balance *= (1 + ratePerPeriod);
        const monthsInPeriod = 12 / n;
        balance += PMT * monthsInPeriod;
        totalDeposits += PMT * monthsInPeriod;
      }
      chartData.push({
        year,
        balance: Math.round(balance),
        contributions: Math.round(totalDeposits),
        interest: Math.round(balance - totalDeposits),
      });
    }

    return {
      futureValue: balance,
      totalContributions: totalDeposits,
      totalInterest: balance - totalDeposits,
      chartData,
    };
  }, [principal, monthlyContribution, interestRate, years, compounding]);

  const inputSection = (
    <Card>
      <CardContent className="p-4 md:p-5 space-y-4">
        <CalculatorInput id="principal" label="Initial Investment" value={principal} onChange={setPrincipal} prefix="$" tooltip="The starting amount of your investment" />
        <CalculatorInput id="monthly-contribution" label="Monthly Contribution" value={monthlyContribution} onChange={setMonthlyContribution} prefix="$" tooltip="How much you add each month" />
        <CalculatorInput id="interest-rate" label="Annual Interest Rate" value={interestRate} onChange={setInterestRate} suffix="%" tooltip="Expected annual return rate" step={0.1} />
        <CalculatorInput id="years" label="Time Period (years)" value={years} onChange={setYears} tooltip="How long you plan to invest" />
        <div className="space-y-1.5">
          <Label className="text-sm font-medium">Compounding Frequency</Label>
          <Select value={compounding} onValueChange={setCompounding}>
            <SelectTrigger data-testid="select-compounding">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">Annually</SelectItem>
              <SelectItem value="2">Semi-Annually</SelectItem>
              <SelectItem value="4">Quarterly</SelectItem>
              <SelectItem value="12">Monthly</SelectItem>
              <SelectItem value="365">Daily</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );

  const resultSection = (
    <ResultCard
      title="Investment Growth"
      items={[
        { label: "Future Value", value: formatCurrency(results.futureValue), highlight: true, testId: "text-future-value" },
        { label: "Total Contributions", value: formatCurrency(results.totalContributions), testId: "text-total-contributions" },
        { label: "Total Interest Earned", value: formatCurrency(results.totalInterest), testId: "text-total-interest" },
        { label: "Return on Investment", value: results.totalContributions > 0 ? `${((results.totalInterest / results.totalContributions) * 100).toFixed(1)}%` : "0%" },
      ]}
    />
  );

  const chartSection = (
    <Card>
      <CardContent className="p-4">
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Growth Over Time</h3>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={results.chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" label={{ value: "Years", position: "insideBottom", offset: -5, fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} stroke="hsl(var(--muted-foreground))" />
            <RechartsTooltip formatter={(value: number) => formatCurrency(value)} contentStyle={{ borderRadius: "8px", border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }} />
            <Legend wrapperStyle={{ fontSize: "12px" }} />
            <Area type="monotone" dataKey="balance" stroke={COLORS[0]} fill={COLORS[0]} fillOpacity={0.15} name="Total Balance" />
            <Area type="monotone" dataKey="contributions" stroke={COLORS[1]} fill={COLORS[1]} fillOpacity={0.1} name="Contributions" strokeDasharray="5 5" />
            <Area type="monotone" dataKey="interest" stroke={COLORS[2]} fill={COLORS[2]} fillOpacity={0.1} name="Interest Earned" strokeDasharray="3 3" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );

  return (
    <Layout>
      <CalculatorLayout
        title="Compound Interest Calculator"
        description="See how your money grows over time with the power of compound interest and regular contributions."
        categoryName="Investment Calculators"
        categorySlug="investment-calculators"
        inputSection={inputSection}
        resultSection={resultSection}
        chartSection={chartSection}
        formulaExplanation={`Compound interest is calculated using the formula:

A = P(1 + r/n)^(nt) + PMT × [((1 + r/n)^(nt) - 1) / (r/n)]

Where:
A = Future value of the investment
P = Principal (initial investment)
PMT = Regular contribution amount
r = Annual interest rate (decimal)
n = Number of compounding periods per year
t = Number of years

Compound interest differs from simple interest because you earn interest not only on your original investment but also on the accumulated interest from previous periods. This "interest on interest" effect accelerates your wealth growth, especially over longer time periods.

The frequency of compounding also matters. More frequent compounding (daily vs. annually) results in slightly higher returns because interest is calculated and added to the balance more often.`}
        exampleCalculation={`Initial Investment: $10,000
Monthly Contribution: $200
Annual Interest Rate: 8%
Time Period: 20 years
Compounding: Monthly

After 20 years:
Total Contributions: $10,000 + ($200 × 240 months) = $58,000
Future Value: $142,510.28
Total Interest Earned: $84,510.28

Your money nearly tripled thanks to compound interest — earning $84,510 on $58,000 in contributions.`}
        longFormContent={`Compound interest is often called the eighth wonder of the world, and for good reason. It is the most powerful force in building wealth over time, turning modest savings into substantial fortunes through the simple mechanism of earning interest on interest.

The concept is straightforward: when your investment earns interest, that interest is added to your principal balance. In the next period, you earn interest on the new, larger balance. Over time, this creates an exponential growth curve that accelerates the longer you stay invested.

The key to maximizing compound interest is time. Starting to invest early, even with small amounts, can be more beneficial than starting later with larger contributions. This is because the earlier investments have more time to compound and grow. A 25-year-old who invests $200 per month at 8% annual return will have approximately $702,000 by age 65, while a 35-year-old investing the same amount will have about $298,000 — less than half the amount, despite investing for only 10 fewer years.

The rate of return is another critical factor. Higher returns lead to faster compounding, but they typically come with higher risk. A diversified investment portfolio that balances growth and stability is essential for long-term wealth building. Historically, the stock market has averaged annual returns of about 10% before inflation, while bonds and savings accounts offer lower but more stable returns.

Regular contributions amplify the power of compounding. Even small monthly additions to your investment can make a dramatic difference over time. The discipline of consistent investing — regardless of market conditions — is known as dollar-cost averaging and helps smooth out the impact of market volatility.

Compounding frequency affects your returns, though the differences between monthly and daily compounding are relatively small. Annual compounding yields the least, while continuous compounding yields the most, but for practical purposes, monthly compounding is the standard for most investment calculations.

Inflation is an important consideration when projecting compound growth. While your investments may grow at 8% annually, if inflation averages 3%, your real purchasing power grows at roughly 5%. This is why it is important to invest in assets that have historically outpaced inflation.

Tax implications can also affect your compound growth. Tax-advantaged accounts like 401(k)s and IRAs allow your investments to grow without annual tax drag, significantly improving long-term results. In a taxable account, investment gains are subject to capital gains taxes, which reduces the effective compounding rate.

The rule of 72 is a useful shortcut for estimating how long it takes for an investment to double. Simply divide 72 by your annual return rate. At 8% returns, your investment doubles approximately every 9 years. At 12%, it doubles every 6 years.`}
        faqs={[
          { question: "What is the difference between simple and compound interest?", answer: "Simple interest is calculated only on the original principal amount. Compound interest is calculated on both the principal and the accumulated interest from previous periods. Over time, compound interest grows significantly faster because you are earning 'interest on interest.'" },
          { question: "How often should interest compound for the best results?", answer: "More frequent compounding produces slightly higher returns. Daily compounding yields more than monthly, which yields more than annually. However, the practical differences between daily and monthly compounding are small. The compounding frequency matters less than the rate of return and the length of time invested." },
          { question: "How does the Rule of 72 work?", answer: "The Rule of 72 is a quick way to estimate how long it takes for an investment to double. Divide 72 by your annual interest rate to get the approximate number of years. For example, at 8% interest, your money doubles in roughly 72/8 = 9 years. This is an approximation that works well for rates between 4% and 12%." },
          { question: "Why is starting early so important?", answer: "Starting early gives your money more time to compound. The exponential nature of compound growth means the final years of a long investment period generate the most growth. Someone who starts investing at 25 can end up with significantly more than someone who starts at 35, even if the later investor contributes more money overall." },
          { question: "What is a realistic rate of return to expect?", answer: "Historical stock market returns average about 10% annually before inflation (roughly 7% after inflation). A diversified portfolio of stocks and bonds might average 6-8%. Conservative investments like savings accounts and CDs typically offer 1-5%. Your expected return should reflect your risk tolerance and investment strategy." },
        ]}
      />
    </Layout>
  );
}
