import { useState, useMemo } from "react";
import { usePageTitle } from "@/hooks/use-page-title";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout";
import { CalculatorLayout } from "@/components/calculator-layout";
import { CalculatorInput } from "@/components/calculator-input";
import { ResultCard } from "@/components/result-card";
import { formatCurrency } from "@/lib/calculator-data";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from "recharts";

const COLORS = ["hsl(214, 95%, 42%)", "hsl(142, 76%, 38%)", "hsl(33, 95%, 45%)", "hsl(283, 75%, 42%)"];

export default function InvestmentReturnCalculator() {
  usePageTitle("Investment Return Calculator | Calculate Finance", "Calculate your total return on investment, annualized returns, and growth projection. Compare performance of different investments.");
  const [initialInvestment, setInitialInvestment] = useState("10000");
  const [finalValue, setFinalValue] = useState("25000");
  const [duration, setDuration] = useState("5");
  const [monthlyContributions, setMonthlyContributions] = useState("200");

  const results = useMemo(() => {
    const initial = parseFloat(initialInvestment) || 0;
    const final_ = parseFloat(finalValue) || 0;
    const years = parseFloat(duration) || 0;
    const monthly = parseFloat(monthlyContributions) || 0;

    if (initial <= 0 || years <= 0) {
      return { totalReturn: 0, totalReturnPercent: 0, annualizedReturn: 0, totalContributions: 0, chartData: [] };
    }

    const totalContributions = initial + monthly * years * 12;
    const totalReturn = final_ - totalContributions;
    const totalReturnPercent = totalContributions > 0 ? (totalReturn / totalContributions) * 100 : 0;

    let annualizedReturn = 0;
    if (years > 0 && initial > 0) {
      if (monthly === 0) {
        annualizedReturn = (Math.pow(final_ / initial, 1 / years) - 1) * 100;
      } else {
        let low = -0.5;
        let high = 5.0;
        for (let iter = 0; iter < 100; iter++) {
          const mid = (low + high) / 2;
          const monthlyRate = mid / 12;
          let projected = initial;
          for (let m = 0; m < years * 12; m++) {
            projected = projected * (1 + monthlyRate) + monthly;
          }
          if (projected < final_) {
            low = mid;
          } else {
            high = mid;
          }
        }
        annualizedReturn = ((low + high) / 2) * 100;
      }
    }

    const impliedRate = annualizedReturn / 100;
    const monthlyRate = impliedRate / 12;
    const chartData: Array<{ year: number; balance: number; contributions: number }> = [];
    let balance = initial;
    let totalDeposits = initial;

    for (let y = 0; y <= Math.ceil(years); y++) {
      chartData.push({
        year: y,
        balance: Math.round(balance),
        contributions: Math.round(totalDeposits),
      });
      for (let m = 0; m < 12 && y < years; m++) {
        balance = balance * (1 + monthlyRate) + monthly;
        totalDeposits += monthly;
      }
    }

    return {
      totalReturn,
      totalReturnPercent,
      annualizedReturn,
      totalContributions,
      chartData,
    };
  }, [initialInvestment, finalValue, duration, monthlyContributions]);

  const inputSection = (
    <Card>
      <CardContent className="p-4 md:p-5 space-y-4">
        <CalculatorInput id="initial-investment" label="Initial Investment" value={initialInvestment} onChange={setInitialInvestment} prefix="$" tooltip="The amount you initially invested" />
        <CalculatorInput id="final-value" label="Final Value" value={finalValue} onChange={setFinalValue} prefix="$" tooltip="The current or final value of your investment" />
        <CalculatorInput id="duration" label="Investment Duration (years)" value={duration} onChange={setDuration} tooltip="How long you held the investment" step={0.5} />
        <CalculatorInput id="monthly-contributions" label="Additional Contributions (monthly)" value={monthlyContributions} onChange={setMonthlyContributions} prefix="$" tooltip="Regular monthly contributions during the investment period" />
      </CardContent>
    </Card>
  );

  const resultSection = (
    <div className="space-y-4">
      <ResultCard
        title="Investment Return Results"
        items={[
          { label: "Total Return ($)", value: formatCurrency(results.totalReturn), highlight: true, testId: "text-total-return" },
          { label: "Total Return (%)", value: `${results.totalReturnPercent.toFixed(2)}%`, testId: "text-return-percent" },
          { label: "Annualized Return (%)", value: `${results.annualizedReturn.toFixed(2)}%`, testId: "text-annualized-return" },
          { label: "Total Contributions", value: formatCurrency(results.totalContributions), testId: "text-total-contributions" },
        ]}
      />
    </div>
  );

  const chartSection = (
    <Card>
      <CardContent className="p-4">
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Investment Growth Projection</h3>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={results.chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" label={{ value: "Year", position: "insideBottom", offset: -5, fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} stroke="hsl(var(--muted-foreground))" />
            <RechartsTooltip formatter={(value: number) => formatCurrency(value)} contentStyle={{ borderRadius: "8px", border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }} />
            <Legend wrapperStyle={{ fontSize: "12px" }} />
            <Area type="monotone" dataKey="balance" stroke={COLORS[0]} fill={COLORS[0]} fillOpacity={0.15} name="Portfolio Value" />
            <Area type="monotone" dataKey="contributions" stroke={COLORS[1]} fill={COLORS[1]} fillOpacity={0.1} name="Total Contributions" strokeDasharray="5 5" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );

  return (
    <Layout>
      <CalculatorLayout
        title="Investment Return Calculator"
        description="Calculate your total return on investment, annualized returns, and growth projection. Compare the performance of different investments."
        categoryName="Investment Calculators"
        categorySlug="investment-calculators"
        inputSection={inputSection}
        resultSection={resultSection}
        chartSection={chartSection}
        formulaExplanation={`The total return on an investment measures the overall gain or loss:

Total Return = Final Value - Total Contributions
Total Return (%) = (Total Return / Total Contributions) × 100

The annualized return converts the total return into an equivalent annual rate, accounting for compounding:

For investments without additional contributions:
Annualized Return = (Final Value / Initial Investment)^(1/years) - 1

For investments with regular contributions, the annualized return is calculated using an iterative approach that finds the annual rate which, when applied with monthly compounding and contributions, produces the observed final value.

The annualized return is the most useful metric for comparing investments of different durations. A 50% total return over 10 years is very different from 50% over 2 years, and annualized returns make this distinction clear.`}
        exampleCalculation={`Initial Investment: $10,000
Final Value: $25,000
Duration: 5 years
Monthly Contributions: $200

Total Contributions: $10,000 + ($200 × 60) = $22,000
Total Return: $25,000 - $22,000 = $3,000
Total Return (%): ($3,000 / $22,000) × 100 = 13.64%

Annualized Return: ~4.95%
(This is the annual rate that, with monthly compounding and $200/month contributions, grows $10,000 to $25,000 in 5 years)`}
        longFormContent={`Understanding investment returns is fundamental to building wealth and making informed financial decisions. Whether you are evaluating a stock portfolio, mutual fund, real estate investment, or any other asset, knowing how to calculate and interpret returns helps you assess performance accurately.

Total return measures the complete gain or loss from an investment, including capital appreciation, dividends, and interest. It provides a straightforward view of how much money you have made or lost. However, total return alone can be misleading because it does not account for the time period over which the return was earned. A 100% return over 20 years is very different from 100% over 2 years.

Annualized return solves this problem by converting any total return into an equivalent annual rate, making it possible to compare investments of different durations on an equal basis. This metric accounts for the compounding effect of returns, giving you a more accurate picture of investment performance than simple averages.

The distinction between nominal and real returns is important for long-term planning. Nominal returns are the raw percentage gains, while real returns adjust for inflation. If your investment earns 8% annually but inflation is 3%, your real return is approximately 5%. Over decades, this distinction can mean the difference between achieving your financial goals and falling short.

Diversification is a key strategy for managing investment risk. Spreading your money across different asset classes — stocks, bonds, real estate, and other investments — reduces the impact of poor performance in any single area. A well-diversified portfolio may have lower peak returns than a concentrated one but typically provides more consistent performance over time.

Regular contributions through dollar-cost averaging can improve your long-term results. By investing a fixed amount each month regardless of market conditions, you automatically buy more shares when prices are low and fewer when prices are high. This strategy reduces the impact of market volatility and removes the temptation to time the market.

Tax considerations significantly affect your net investment returns. Capital gains taxes, dividend taxes, and the tax treatment of different account types (traditional vs. Roth IRA, taxable vs. tax-deferred) all influence how much of your returns you actually keep. Tax-efficient investing strategies can add meaningfully to your wealth over time.

Past performance does not guarantee future results. Historical returns provide context for setting expectations, but economic conditions, market dynamics, and countless other factors influence future performance. Use historical data as a guide, not a guarantee, and maintain a long-term perspective that accounts for inevitable periods of volatility.

Risk and return are fundamentally linked in investing. Higher expected returns generally come with higher risk. Understanding your personal risk tolerance — how much volatility you can withstand without making emotional decisions — is essential for choosing an appropriate investment strategy that you can maintain through market ups and downs.

Fees and expenses directly reduce your investment returns. Management fees, expense ratios, trading costs, and advisory fees compound over time and can significantly erode your wealth. A 1% difference in annual fees on a $100,000 portfolio over 30 years can cost more than $100,000 in lost growth. Seek low-cost investment options when possible.`}
        faqs={[
          { question: "What is the difference between total return and annualized return?", answer: "Total return is the overall percentage gain or loss on your investment. Annualized return converts that total return into an equivalent yearly rate, accounting for compounding. For example, a 50% total return over 5 years equals roughly 8.4% annualized. Annualized return is more useful for comparing investments held for different time periods." },
          { question: "What is a good annualized return?", answer: "Historically, the U.S. stock market (S&P 500) has returned approximately 10% annually before inflation, or about 7% after inflation. A 'good' return depends on your investment type, risk level, and market conditions. Conservative investments like bonds may yield 3-5%, while aggressive growth strategies may target 10-15% or more with higher risk." },
          { question: "How do contributions affect my return calculation?", answer: "Regular contributions increase your total invested amount, which changes both your total and percentage returns. The annualized return calculation accounts for the timing of contributions using an iterative method. Without accounting for contributions, your return percentage would appear artificially low because the denominator (total contributions) is larger." },
          { question: "Should I focus on total return or income?", answer: "It depends on your goals. Total return investing focuses on overall portfolio growth (capital appreciation plus income) and is typically better for long-term wealth building. Income investing emphasizes dividends and interest payments, which is often preferred by retirees who need regular cash flow. A total return approach generally provides more flexibility." },
          { question: "How does inflation affect my investment returns?", answer: "Inflation reduces the purchasing power of your investment gains. If your portfolio returns 8% but inflation is 3%, your real return is approximately 5%. Over long periods, inflation's compounding effect is significant. For example, at 3% inflation, $100,000 today has the purchasing power of roughly $55,000 in 20 years. Always consider real (inflation-adjusted) returns when planning." },
        ]}
      />
    </Layout>
  );
}