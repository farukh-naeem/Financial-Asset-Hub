import { useState, useMemo } from "react";
import { usePageTitle } from "@/hooks/use-page-title";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout";
import { CalculatorLayout } from "@/components/calculator-layout";
import { CalculatorInput } from "@/components/calculator-input";
import { ResultCard } from "@/components/result-card";
import { formatCurrency } from "@/lib/calculator-data";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend, ReferenceLine } from "recharts";

const COLORS = ["hsl(214, 95%, 42%)", "hsl(142, 76%, 38%)", "hsl(283, 75%, 42%)"];

export default function RetirementSavingsCalculator() {
  usePageTitle("Retirement Savings Calculator | Calculate Finance", "Estimate how much you need for retirement and whether you are on track to meet your savings goals.");
  const [currentAge, setCurrentAge] = useState("30");
  const [retirementAge, setRetirementAge] = useState("65");
  const [currentSavings, setCurrentSavings] = useState("50000");
  const [monthlyContribution, setMonthlyContribution] = useState("500");
  const [annualReturn, setAnnualReturn] = useState("7");
  const [retirementGoal, setRetirementGoal] = useState("1000000");

  const results = useMemo(() => {
    const age = parseInt(currentAge) || 30;
    const retAge = parseInt(retirementAge) || 65;
    const savings = parseFloat(currentSavings) || 0;
    const monthly = parseFloat(monthlyContribution) || 0;
    const rate = (parseFloat(annualReturn) || 0) / 100;
    const goal = parseFloat(retirementGoal) || 1000000;
    const yearsToRetirement = Math.max(0, retAge - age);

    if (yearsToRetirement <= 0) {
      return { totalAtRetirement: savings, totalContributions: savings, totalInterest: 0, goalMet: savings >= goal, shortfall: Math.max(0, goal - savings), chartData: [], monthlyNeeded: 0 };
    }

    const monthlyRate = rate / 12;
    const totalMonths = yearsToRetirement * 12;

    const chartData: Array<{ age: number; balance: number; contributions: number; goal: number }> = [];
    let balance = savings;
    let totalDeposits = savings;

    for (let y = 0; y <= yearsToRetirement; y++) {
      chartData.push({
        age: age + y,
        balance: Math.round(balance),
        contributions: Math.round(totalDeposits),
        goal,
      });
      for (let m = 0; m < 12 && y < yearsToRetirement; m++) {
        balance = balance * (1 + monthlyRate) + monthly;
        totalDeposits += monthly;
      }
    }

    const totalAtRetirement = balance;
    const totalInterest = totalAtRetirement - totalDeposits;
    const shortfall = Math.max(0, goal - totalAtRetirement);

    let monthlyNeeded = 0;
    if (totalAtRetirement < goal) {
      const fvPrincipal = savings * Math.pow(1 + monthlyRate, totalMonths);
      const remaining = goal - fvPrincipal;
      if (monthlyRate > 0) {
        monthlyNeeded = remaining / ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate);
      } else {
        monthlyNeeded = remaining / totalMonths;
      }
    }

    return {
      totalAtRetirement,
      totalContributions: totalDeposits,
      totalInterest,
      goalMet: totalAtRetirement >= goal,
      shortfall,
      chartData,
      monthlyNeeded: Math.max(0, monthlyNeeded),
    };
  }, [currentAge, retirementAge, currentSavings, monthlyContribution, annualReturn, retirementGoal]);

  const inputSection = (
    <Card>
      <CardContent className="p-4 md:p-5 space-y-4">
        <CalculatorInput id="current-age" label="Current Age" value={currentAge} onChange={setCurrentAge} tooltip="Your current age" />
        <CalculatorInput id="retirement-age" label="Retirement Age" value={retirementAge} onChange={setRetirementAge} tooltip="The age you plan to retire" />
        <CalculatorInput id="current-savings" label="Current Savings" value={currentSavings} onChange={setCurrentSavings} prefix="$" tooltip="How much you have saved so far" />
        <CalculatorInput id="monthly-contribution" label="Monthly Contribution" value={monthlyContribution} onChange={setMonthlyContribution} prefix="$" tooltip="How much you save each month" />
        <CalculatorInput id="annual-return" label="Expected Annual Return" value={annualReturn} onChange={setAnnualReturn} suffix="%" tooltip="Expected average annual investment return" step={0.1} />
        <CalculatorInput id="retirement-goal" label="Retirement Goal" value={retirementGoal} onChange={setRetirementGoal} prefix="$" tooltip="Your target savings at retirement" />
      </CardContent>
    </Card>
  );

  const resultSection = (
    <div className="space-y-4">
      <ResultCard
        title="Retirement Projection"
        items={[
          { label: "Estimated Savings at Retirement", value: formatCurrency(results.totalAtRetirement), highlight: true, testId: "text-total-retirement" },
          { label: "Total Contributions", value: formatCurrency(results.totalContributions) },
          { label: "Interest Earned", value: formatCurrency(results.totalInterest) },
          { label: "Retirement Goal", value: formatCurrency(parseFloat(retirementGoal) || 0) },
        ]}
      />
      <Card>
        <CardContent className="p-4 md:p-5">
          <div className={`text-center p-3 rounded-md ${results.goalMet ? "bg-green-50 dark:bg-green-950/30" : "bg-amber-50 dark:bg-amber-950/30"}`}>
            {results.goalMet ? (
              <>
                <p className="text-sm font-semibold text-green-700 dark:text-green-400" data-testid="text-goal-status">You are on track to meet your goal</p>
                <p className="text-xs text-green-600 dark:text-green-500 mt-1">
                  You will exceed your goal by {formatCurrency(results.totalAtRetirement - (parseFloat(retirementGoal) || 0))}
                </p>
              </>
            ) : (
              <>
                <p className="text-sm font-semibold text-amber-700 dark:text-amber-400" data-testid="text-goal-status">You are short of your goal</p>
                <p className="text-xs text-amber-600 dark:text-amber-500 mt-1">
                  Shortfall: {formatCurrency(results.shortfall)}. You need {formatCurrency(results.monthlyNeeded)}/month to reach your goal.
                </p>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const chartSection = (
    <Card>
      <CardContent className="p-4">
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Savings Growth Projection</h3>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={results.chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="age" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" label={{ value: "Age", position: "insideBottom", offset: -5, fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} stroke="hsl(var(--muted-foreground))" />
            <RechartsTooltip formatter={(value: number) => formatCurrency(value)} contentStyle={{ borderRadius: "8px", border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }} />
            <Legend wrapperStyle={{ fontSize: "12px" }} />
            <Area type="monotone" dataKey="balance" stroke={COLORS[0]} fill={COLORS[0]} fillOpacity={0.15} name="Projected Balance" />
            <Area type="monotone" dataKey="contributions" stroke={COLORS[1]} fill={COLORS[1]} fillOpacity={0.1} name="Total Contributions" strokeDasharray="5 5" />
            <ReferenceLine y={parseFloat(retirementGoal) || 0} stroke={COLORS[2]} strokeDasharray="8 4" label={{ value: "Goal", position: "right", fontSize: 11 }} />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );

  return (
    <Layout>
      <CalculatorLayout
        title="Retirement Savings Calculator"
        description="Estimate how much you need for retirement and whether you are on track to meet your goals."
        categoryName="Retirement Calculators"
        categorySlug="retirement-calculators"
        inputSection={inputSection}
        resultSection={resultSection}
        chartSection={chartSection}
        formulaExplanation={`Retirement savings projections use the future value formula with regular contributions:

FV = PV × (1 + r/n)^(n×t) + PMT × [((1 + r/n)^(n×t) - 1) / (r/n)]

Where:
FV = Future value (savings at retirement)
PV = Present value (current savings)
PMT = Monthly contribution
r = Annual return rate (decimal)
n = Compounding periods per year (12 for monthly)
t = Years until retirement

The calculator also determines whether your projected savings will meet your stated retirement goal. If there is a shortfall, it calculates the additional monthly contribution needed using the same formula solved for PMT.

This projection assumes a constant rate of return, which in reality will fluctuate. Market volatility, inflation, and changes in your contribution rate will affect actual results. Use this as a planning tool and review your strategy regularly.`}
        exampleCalculation={`Current Age: 30
Retirement Age: 65
Years to Retirement: 35
Current Savings: $50,000
Monthly Contribution: $500
Expected Return: 7% annually
Retirement Goal: $1,000,000

Projected Savings at Age 65: $1,131,059
Total Contributions: $50,000 + ($500 × 420 months) = $260,000
Interest Earned: $871,059

Result: You exceed your $1,000,000 goal by $131,059.`}
        longFormContent={`Planning for retirement is one of the most important financial tasks you will undertake. The decisions you make today about saving and investing will determine your quality of life in retirement. Starting early and contributing consistently are the two most powerful strategies for building a comfortable retirement nest egg.

The amount you need for retirement depends on several factors, including your desired lifestyle, expected expenses, Social Security benefits, and how long you expect to live in retirement. A common guideline is the 4% rule, which suggests that you can safely withdraw 4% of your retirement savings each year without running out of money over a 30-year retirement. Under this rule, $1 million in savings would provide roughly $40,000 per year in retirement income.

Social Security provides a foundation of retirement income, but it was never intended to be the sole source. The average Social Security benefit replaces only about 40% of pre-retirement income. To maintain your current standard of living, you likely need additional savings through employer-sponsored plans and personal investments.

Employer-sponsored retirement plans like 401(k)s and 403(b)s offer significant advantages. Many employers provide matching contributions, which is essentially free money. Contributing enough to receive the full employer match should be a top priority. These plans also offer tax advantages — traditional contributions reduce your current taxable income, while Roth contributions grow tax-free.

Individual Retirement Accounts (IRAs) provide additional tax-advantaged savings options. Traditional IRAs offer tax-deductible contributions and tax-deferred growth. Roth IRAs are funded with after-tax dollars but provide tax-free withdrawals in retirement. Choosing between them depends on whether you expect to be in a higher or lower tax bracket in retirement.

Asset allocation is crucial for long-term growth. Younger investors can typically afford to take more risk with a higher allocation to stocks, which have historically provided higher returns. As you approach retirement, gradually shifting toward more conservative investments like bonds can help protect your savings from market volatility.

Inflation erodes purchasing power over time. Even at a modest 3% inflation rate, prices double roughly every 24 years. Your retirement savings need to grow faster than inflation to maintain their real value. This is why keeping all your savings in low-yielding accounts like savings accounts or CDs may not be sufficient for retirement.

Healthcare costs are a significant consideration in retirement planning. Medicare covers many medical expenses starting at age 65, but it does not cover everything. Long-term care insurance and health savings accounts (HSAs) can help address potential gaps in coverage.

Regularly reviewing and adjusting your retirement plan is essential. Life changes, market conditions, and evolving goals may require modifications to your savings rate, investment strategy, or retirement timeline. Annual check-ins with a financial advisor can help keep your plan on track.`}
        faqs={[
          { question: "How much should I save for retirement?", answer: "A common guideline is to save 15% of your gross income for retirement, including any employer match. Your specific target depends on your desired retirement lifestyle, expected Social Security benefits, and other income sources. Using the 4% withdrawal rule, you would need 25 times your desired annual retirement income in savings." },
          { question: "When should I start saving for retirement?", answer: "The best time to start is as early as possible. Starting in your 20s gives your money decades to compound. Even small contributions made early can grow to substantial amounts. If you start later, you will need to save more aggressively to reach the same goals, but it is never too late to begin." },
          { question: "What is the 4% rule?", answer: "The 4% rule suggests that retirees can withdraw 4% of their initial retirement portfolio each year (adjusted for inflation) with a high probability of not running out of money over 30 years. For example, with $1 million saved, you could withdraw $40,000 in the first year of retirement. This guideline is based on historical market data." },
          { question: "Should I prioritize paying off debt or saving for retirement?", answer: "It depends on the type of debt and interest rate. Always contribute enough to get your full employer 401(k) match first — that is a guaranteed 100% return. Then pay off high-interest debt (credit cards, personal loans). After high-interest debt is eliminated, maximize retirement contributions while managing lower-interest debt like mortgages." },
          { question: "How does inflation affect my retirement savings?", answer: "Inflation reduces the purchasing power of money over time. At 3% annual inflation, $1 today will be worth about $0.48 in 25 years. Your retirement investments need to earn returns above the inflation rate to maintain real value. This is why growth-oriented investments like stocks are important for long-term retirement savings." },
        ]}
      />
    </Layout>
  );
}
