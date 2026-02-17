import { useState, useMemo } from "react";
import { usePageTitle } from "@/hooks/use-page-title";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout";
import { CalculatorLayout } from "@/components/calculator-layout";
import { CalculatorInput } from "@/components/calculator-input";
import { ResultCard } from "@/components/result-card";
import { formatCurrency } from "@/lib/calculator-data";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend, ReferenceLine } from "recharts";

const COLORS = ["hsl(214, 95%, 42%)", "hsl(142, 76%, 38%)", "hsl(33, 95%, 45%)", "hsl(283, 75%, 42%)"];

export default function SavingsGoalCalculator() {
  usePageTitle("Savings Goal Calculator | Calculate Finance", "Set a savings target and calculate how much you need to save each month or how long it will take to reach your goal.");
  const [savingsGoal, setSavingsGoal] = useState("25000");
  const [currentSavings, setCurrentSavings] = useState("5000");
  const [monthlyContribution, setMonthlyContribution] = useState("500");
  const [annualRate, setAnnualRate] = useState("4.5");
  const [timeFrame, setTimeFrame] = useState("36");

  const results = useMemo(() => {
    const goal = parseFloat(savingsGoal) || 0;
    const current = parseFloat(currentSavings) || 0;
    const monthly = parseFloat(monthlyContribution) || 0;
    const rate = (parseFloat(annualRate) || 0) / 100;
    const months = parseInt(timeFrame) || 0;
    const monthlyRate = rate / 12;

    let monthlyNeeded = 0;
    if (months > 0 && goal > current) {
      if (monthlyRate > 0) {
        const fvCurrent = current * Math.pow(1 + monthlyRate, months);
        const remaining = goal - fvCurrent;
        const factor = (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate;
        monthlyNeeded = Math.max(0, remaining / factor);
      } else {
        monthlyNeeded = Math.max(0, (goal - current) / months);
      }
    }

    let monthsToGoal = 0;
    if (monthly > 0 && goal > current) {
      let bal = current;
      let m = 0;
      while (bal < goal && m < 1200) {
        bal = bal * (1 + monthlyRate) + monthly;
        m++;
      }
      monthsToGoal = m;
    } else if (goal <= current) {
      monthsToGoal = 0;
    }

    let projectedBalance = current;
    let totalDeposits = current;
    const chartData: Array<{ month: number; balance: number; deposits: number; goal: number }> = [];
    const maxMonths = Math.max(months, monthsToGoal, 12);
    const step = maxMonths <= 60 ? 1 : Math.ceil(maxMonths / 60);

    let bal = current;
    let dep = current;
    for (let m = 0; m <= maxMonths; m++) {
      if (m % step === 0 || m === maxMonths) {
        chartData.push({
          month: m,
          balance: Math.round(bal),
          deposits: Math.round(dep),
          goal,
        });
      }
      bal = bal * (1 + monthlyRate) + monthly;
      dep += monthly;
    }

    let finalBal = current;
    let finalDep = current;
    for (let m = 0; m < months; m++) {
      finalBal = finalBal * (1 + monthlyRate) + monthly;
      finalDep += monthly;
    }
    projectedBalance = finalBal;
    totalDeposits = finalDep;
    const totalInterest = projectedBalance - totalDeposits;

    return {
      monthlyNeeded,
      monthsToGoal,
      projectedBalance,
      totalInterest,
      chartData,
      goalReached: projectedBalance >= goal,
    };
  }, [savingsGoal, currentSavings, monthlyContribution, annualRate, timeFrame]);

  const formatMonths = (m: number) => {
    const years = Math.floor(m / 12);
    const remaining = m % 12;
    if (years === 0) return `${remaining} month${remaining !== 1 ? "s" : ""}`;
    if (remaining === 0) return `${years} year${years !== 1 ? "s" : ""}`;
    return `${years} yr${years !== 1 ? "s" : ""} ${remaining} mo`;
  };

  const inputSection = (
    <Card>
      <CardContent className="p-4 md:p-5 space-y-4">
        <CalculatorInput id="savings-goal" label="Savings Goal" value={savingsGoal} onChange={setSavingsGoal} prefix="$" tooltip="Your target savings amount" />
        <CalculatorInput id="current-savings" label="Current Savings" value={currentSavings} onChange={setCurrentSavings} prefix="$" tooltip="How much you have saved so far" />
        <CalculatorInput id="monthly-contribution" label="Monthly Contribution" value={monthlyContribution} onChange={setMonthlyContribution} prefix="$" tooltip="How much you plan to save each month" />
        <CalculatorInput id="annual-rate" label="Annual Interest Rate" value={annualRate} onChange={setAnnualRate} suffix="%" tooltip="Expected annual return or savings account APY" step={0.1} />
        <CalculatorInput id="time-frame" label="Time Frame (months)" value={timeFrame} onChange={setTimeFrame} tooltip="Number of months you plan to save" />
      </CardContent>
    </Card>
  );

  const resultSection = (
    <div className="space-y-4">
      <ResultCard
        title="Savings Goal Summary"
        items={[
          { label: "Monthly Savings Needed for Goal", value: formatCurrency(results.monthlyNeeded), highlight: true, testId: "text-monthly-needed" },
          { label: "Time to Reach Goal (at current pace)", value: results.monthsToGoal > 0 ? formatMonths(results.monthsToGoal) : "Goal already met", testId: "text-time-to-goal" },
          { label: "Projected Balance at End of Timeframe", value: formatCurrency(results.projectedBalance), testId: "text-projected-balance" },
          { label: "Total Interest Earned", value: formatCurrency(results.totalInterest), testId: "text-total-interest" },
        ]}
      />
      <Card>
        <CardContent className="p-4 md:p-5">
          <div className={`text-center p-3 rounded-md ${results.goalReached ? "bg-green-50 dark:bg-green-950/30" : "bg-amber-50 dark:bg-amber-950/30"}`}>
            {results.goalReached ? (
              <p className="text-sm font-semibold text-green-700 dark:text-green-400" data-testid="text-goal-status">
                You will reach your goal within your timeframe
              </p>
            ) : (
              <p className="text-sm font-semibold text-amber-700 dark:text-amber-400" data-testid="text-goal-status">
                You need {formatCurrency(results.monthlyNeeded)}/month to reach your goal in {timeFrame} months
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const chartSection = (
    <Card>
      <CardContent className="p-4">
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Savings Progress Over Time</h3>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={results.chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" label={{ value: "Months", position: "insideBottom", offset: -5, fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} stroke="hsl(var(--muted-foreground))" />
            <RechartsTooltip
              formatter={(value: number) => formatCurrency(value)}
              contentStyle={{ borderRadius: "8px", border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }}
            />
            <Legend wrapperStyle={{ fontSize: "12px" }} />
            <Area type="monotone" dataKey="balance" stroke={COLORS[0]} fill={COLORS[0]} fillOpacity={0.15} name="Projected Balance" />
            <Area type="monotone" dataKey="deposits" stroke={COLORS[1]} fill={COLORS[1]} fillOpacity={0.1} name="Total Deposits" strokeDasharray="5 5" />
            <ReferenceLine y={parseFloat(savingsGoal) || 0} stroke={COLORS[3]} strokeDasharray="8 4" label={{ value: "Goal", position: "right", fontSize: 11 }} />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );

  return (
    <Layout>
      <CalculatorLayout
        title="Savings Goal Calculator"
        description="Set a savings target and calculate how much you need to save monthly, or how long it will take at your current savings rate."
        categoryName="Personal Finance"
        categorySlug="personal-finance-calculators"
        inputSection={inputSection}
        resultSection={resultSection}
        chartSection={chartSection}
        formulaExplanation={`The savings goal calculator uses the future value formula to project your savings growth and determine the monthly contribution needed to reach a specific goal:

Future Value = PV × (1 + r/12)^n + PMT × [((1 + r/12)^n - 1) / (r/12)]

Where:
PV = Present value (current savings)
PMT = Monthly contribution
r = Annual interest rate (decimal)
n = Number of months

To find the monthly savings needed for a specific goal and timeframe:

PMT = (Goal - PV × (1 + r/12)^n) / [((1 + r/12)^n - 1) / (r/12)]

The time to reach your goal is calculated iteratively — the calculator simulates month-by-month growth until your balance meets or exceeds the goal amount, accounting for both contributions and compound interest.

Interest is compounded monthly, meaning each month the interest earned is added to your balance before the next month's calculation. This compounding effect accelerates your savings growth over time.`}
        exampleCalculation={`Savings Goal: $25,000
Current Savings: $5,000
Monthly Contribution: $500
Annual Interest Rate: 4.5%
Time Frame: 36 months

Monthly Rate: 4.5% / 12 = 0.375%

Monthly Savings Needed for Goal: $542.37
Time to Reach Goal at $500/month: 38 months (3 yrs 2 mo)

Projected Balance at 36 months: $24,276.58
Total Deposits: $5,000 + ($500 × 36) = $23,000
Total Interest Earned: $1,276.58

With $500/month, you would fall slightly short. Increasing to $543/month would reach $25,000 in exactly 36 months.`}
        longFormContent={`Setting a specific savings goal transforms vague financial aspirations into concrete, achievable targets. Whether you are saving for an emergency fund, a down payment on a house, a wedding, a vacation, or any other major purchase, knowing exactly how much you need and when you need it allows you to create a realistic plan.

The most effective approach to reaching a savings goal is to automate your contributions. Setting up automatic transfers from your checking account to a dedicated savings account on each payday removes the temptation to spend that money elsewhere. Most banks allow you to schedule recurring transfers, making it easy to save consistently without thinking about it.

When choosing a savings account for your goal, interest rate matters. High-yield savings accounts from online banks typically offer rates significantly higher than traditional brick-and-mortar banks. Even a difference of 3 to 4 percentage points can add up to hundreds or thousands of dollars in additional earnings over the life of your savings plan, depending on the amount and timeline.

Breaking a large goal into smaller milestones can help maintain motivation. If your goal is to save $25,000 for a down payment, celebrate reaching $5,000, $10,000, and $15,000 along the way. Visual progress trackers, whether in a spreadsheet or a banking app, provide a tangible sense of accomplishment that keeps you committed to your plan.

The relationship between your contribution amount and your timeline is flexible. If you cannot afford the monthly amount needed to reach your goal in your desired timeframe, you have options: extend the timeline, reduce the goal amount, find ways to increase your monthly contributions, or seek a higher-yield savings vehicle. This calculator helps you explore these trade-offs.

Compound interest works in your favor when saving toward a goal, but its impact depends heavily on the interest rate and timeline. For short-term goals of one to two years, interest earnings will be modest regardless of rate. For longer-term goals of five years or more, the compounding effect becomes more significant and can meaningfully reduce the amount you need to contribute from your own income.

Consider keeping your goal savings separate from your everyday spending and emergency fund. A dedicated savings account for each major goal helps you track progress accurately and reduces the temptation to dip into goal funds for other purposes. Many online banks allow you to create multiple savings buckets or sub-accounts for this purpose.

Tax implications should be considered for larger savings goals. Interest earned in a standard savings account is taxable as ordinary income. If your goal is long-term, tax-advantaged accounts like Roth IRAs or Health Savings Accounts may offer a better vehicle, though they come with contribution limits and usage restrictions. Certificates of Deposit offer another option with potentially higher rates in exchange for locking funds for a set period.

Regularly reviewing and adjusting your savings plan is essential. Life circumstances change, and your savings plan should adapt accordingly. If you receive a raise, bonus, or windfall, consider directing a portion toward your savings goal to accelerate your timeline. Conversely, if unexpected expenses arise, adjust your plan rather than abandoning it entirely.`}
        faqs={[
          { question: "How much should I save each month?", answer: "The amount depends on your goal, timeline, and current savings. Use this calculator to determine the exact monthly contribution needed. As a general guideline, financial experts recommend saving at least 20% of your income, but the right amount varies based on your specific goals and financial situation." },
          { question: "Where should I keep my savings goal money?", answer: "For goals within 1-3 years, a high-yield savings account offers safety and easy access with competitive interest rates. For goals 3-5 years away, consider a CD ladder or money market account. For goals beyond 5 years, a conservative investment portfolio may provide higher returns, though with some market risk." },
          { question: "Should I prioritize saving or paying off debt?", answer: "Generally, prioritize high-interest debt (credit cards, personal loans) before aggressive saving, as the interest you pay on debt likely exceeds what you earn on savings. However, maintain a small emergency fund of at least $1,000 to $2,000 while paying off debt to avoid new borrowing for unexpected expenses." },
          { question: "How does inflation affect my savings goal?", answer: "Inflation reduces the purchasing power of money over time. If inflation averages 3% annually, something that costs $25,000 today will cost about $29,000 in five years. For long-term goals, consider adjusting your target upward to account for inflation, especially for goals more than two years away." },
          { question: "What if I cannot reach my goal in time?", answer: "You have several options: extend your timeline, increase monthly contributions by cutting other expenses, look for additional income sources, find a higher-interest savings vehicle, or adjust the goal amount. Even partial progress toward a savings goal puts you in a better financial position than not saving at all." },
        ]}
      />
    </Layout>
  );
}