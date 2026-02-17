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

export default function CollegeSavingsCalculator() {
  usePageTitle("College Savings Calculator | Calculate Finance", "Estimate how much you need to save for college tuition. Account for education cost inflation and project your 529 plan growth.");
  const [currentAge, setCurrentAge] = useState("5");
  const [collegeStartAge, setCollegeStartAge] = useState("18");
  const [currentSavings, setCurrentSavings] = useState("10000");
  const [monthlyContribution, setMonthlyContribution] = useState("300");
  const [annualReturn, setAnnualReturn] = useState("7");
  const [annualCollegeCost, setAnnualCollegeCost] = useState("25000");
  const [costIncrease, setCostIncrease] = useState("5");

  const results = useMemo(() => {
    const age = parseInt(currentAge) || 0;
    const startAge = parseInt(collegeStartAge) || 18;
    const savings = parseFloat(currentSavings) || 0;
    const monthly = parseFloat(monthlyContribution) || 0;
    const rate = (parseFloat(annualReturn) || 0) / 100;
    const collegeCost = parseFloat(annualCollegeCost) || 25000;
    const inflationRate = (parseFloat(costIncrease) || 0) / 100;
    const yearsUntilCollege = Math.max(0, startAge - age);

    if (yearsUntilCollege <= 0) {
      const totalCost = collegeCost * 4;
      const shortfall = Math.max(0, totalCost - savings);
      return { projectedSavings: savings, totalCollegeCost: totalCost, shortfall, surplus: Math.max(0, savings - totalCost), monthlyNeeded: 0, chartData: [] };
    }

    const monthlyRate = rate / 12;
    let balance = savings;
    let totalDeposits = savings;

    const chartData: Array<{ age: number; savings: number; contributions: number }> = [];

    for (let y = 0; y <= yearsUntilCollege; y++) {
      chartData.push({
        age: age + y,
        savings: Math.round(balance),
        contributions: Math.round(totalDeposits),
      });
      for (let m = 0; m < 12 && y < yearsUntilCollege; m++) {
        balance = balance * (1 + monthlyRate) + monthly;
        totalDeposits += monthly;
      }
    }

    const projectedSavings = balance;

    let totalCollegeCost = 0;
    for (let yr = 0; yr < 4; yr++) {
      totalCollegeCost += collegeCost * Math.pow(1 + inflationRate, yearsUntilCollege + yr);
    }

    const shortfall = Math.max(0, totalCollegeCost - projectedSavings);
    const surplus = Math.max(0, projectedSavings - totalCollegeCost);

    let monthlyNeeded = 0;
    if (projectedSavings < totalCollegeCost) {
      const totalMonths = yearsUntilCollege * 12;
      const fvPrincipal = savings * Math.pow(1 + monthlyRate, totalMonths);
      const remaining = totalCollegeCost - fvPrincipal;
      if (monthlyRate > 0) {
        monthlyNeeded = remaining / ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate);
      } else {
        monthlyNeeded = remaining / totalMonths;
      }
    }

    return {
      projectedSavings,
      totalCollegeCost,
      shortfall,
      surplus,
      monthlyNeeded: Math.max(0, monthlyNeeded),
      chartData,
    };
  }, [currentAge, collegeStartAge, currentSavings, monthlyContribution, annualReturn, annualCollegeCost, costIncrease]);

  const inputSection = (
    <Card>
      <CardContent className="p-4 md:p-5 space-y-4">
        <CalculatorInput id="current-age" label="Child's Current Age" value={currentAge} onChange={setCurrentAge} tooltip="Your child's current age" />
        <CalculatorInput id="college-start-age" label="College Start Age" value={collegeStartAge} onChange={setCollegeStartAge} tooltip="Age when your child will start college" />
        <CalculatorInput id="current-savings" label="Current Savings" value={currentSavings} onChange={setCurrentSavings} prefix="$" tooltip="Amount already saved for college" />
        <CalculatorInput id="monthly-contribution" label="Monthly Contribution" value={monthlyContribution} onChange={setMonthlyContribution} prefix="$" tooltip="Amount you save each month for college" />
        <CalculatorInput id="annual-return" label="Expected Annual Return" value={annualReturn} onChange={setAnnualReturn} suffix="%" tooltip="Expected average annual investment return" step={0.1} />
        <CalculatorInput id="annual-college-cost" label="Annual College Cost" value={annualCollegeCost} onChange={setAnnualCollegeCost} prefix="$" tooltip="Current annual cost of college tuition and expenses" />
        <CalculatorInput id="cost-increase" label="Annual Cost Increase" value={costIncrease} onChange={setCostIncrease} suffix="%" tooltip="Expected annual rate of college cost inflation" step={0.1} />
      </CardContent>
    </Card>
  );

  const resultSection = (
    <div className="space-y-4">
      <ResultCard
        title="College Savings Projection"
        items={[
          { label: "Projected Savings at College", value: formatCurrency(results.projectedSavings), highlight: true, testId: "text-projected-savings" },
          { label: "Total College Cost (4 years)", value: formatCurrency(results.totalCollegeCost), testId: "text-total-college-cost" },
          { label: results.surplus > 0 ? "Surplus" : "Shortfall", value: formatCurrency(results.surplus > 0 ? results.surplus : results.shortfall), testId: "text-shortfall-surplus" },
          { label: "Monthly Needed for Full Cost", value: results.monthlyNeeded > 0 ? formatCurrency(results.monthlyNeeded) : "On track", testId: "text-monthly-needed" },
        ]}
      />
      <Card>
        <CardContent className="p-4 md:p-5">
          <div className={`text-center p-3 rounded-md ${results.surplus > 0 ? "bg-green-50 dark:bg-green-950/30" : "bg-amber-50 dark:bg-amber-950/30"}`}>
            {results.surplus > 0 ? (
              <>
                <p className="text-sm font-semibold text-green-700 dark:text-green-400" data-testid="text-savings-status">You are on track to cover college costs</p>
                <p className="text-xs text-green-600 dark:text-green-500 mt-1">
                  Projected surplus of {formatCurrency(results.surplus)}
                </p>
              </>
            ) : (
              <>
                <p className="text-sm font-semibold text-amber-700 dark:text-amber-400" data-testid="text-savings-status">Additional savings needed</p>
                <p className="text-xs text-amber-600 dark:text-amber-500 mt-1">
                  You need {formatCurrency(results.monthlyNeeded)}/month to fully cover projected college costs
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
            <XAxis dataKey="age" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" label={{ value: "Child's Age", position: "insideBottom", offset: -5, fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} stroke="hsl(var(--muted-foreground))" />
            <RechartsTooltip formatter={(value: number) => formatCurrency(value)} contentStyle={{ borderRadius: "8px", border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }} />
            <Legend wrapperStyle={{ fontSize: "12px" }} />
            <Area type="monotone" dataKey="savings" stroke={COLORS[0]} fill={COLORS[0]} fillOpacity={0.15} name="Projected Savings" />
            <Area type="monotone" dataKey="contributions" stroke={COLORS[1]} fill={COLORS[1]} fillOpacity={0.1} name="Total Contributions" strokeDasharray="5 5" />
            <ReferenceLine y={results.totalCollegeCost} stroke={COLORS[3]} strokeDasharray="8 4" label={{ value: "College Cost", position: "right", fontSize: 11 }} />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );

  return (
    <Layout>
      <CalculatorLayout
        title="College Savings Calculator"
        description="Estimate how much you need to save for college tuition. Account for education cost inflation and project your 529 plan or savings growth."
        categoryName="Retirement & Education"
        categorySlug="retirement-calculators"
        inputSection={inputSection}
        resultSection={resultSection}
        chartSection={chartSection}
        formulaExplanation={`College savings projections use the future value formula with regular contributions:

FV = PV × (1 + r/n)^(n×t) + PMT × [((1 + r/n)^(n×t) - 1) / (r/n)]

Where:
FV = Future value (projected savings when child starts college)
PV = Present value (current savings)
PMT = Monthly contribution
r = Annual return rate (decimal)
n = Compounding periods per year (12 for monthly)
t = Years until college

The total college cost accounts for education inflation:
Year 1 Cost = Current Annual Cost × (1 + inflation rate)^years until college
Total 4-Year Cost = Sum of each year's inflated cost

If the projected savings fall short of the total college cost, the calculator determines the monthly contribution needed to close the gap using the future value of annuity formula solved for PMT.`}
        exampleCalculation={`Child's Current Age: 5
College Start Age: 18
Years Until College: 13
Current Savings: $10,000
Monthly Contribution: $300
Expected Return: 7% annually
Annual College Cost (today): $25,000
Annual Cost Increase: 5%

Projected Savings at Age 18: $82,614

College Costs (inflated):
Year 1: $25,000 × (1.05)^13 = $47,388
Year 2: $25,000 × (1.05)^14 = $49,757
Year 3: $25,000 × (1.05)^15 = $52,245
Year 4: $25,000 × (1.05)^16 = $54,857
Total 4-Year Cost: $204,247

Shortfall: $204,247 - $82,614 = $121,633
Monthly Needed: ~$474/month to cover full cost`}
        longFormContent={`Planning for your child's college education is one of the most significant financial undertakings a family can face. With tuition costs rising faster than general inflation, starting early and saving consistently are critical to reducing the financial burden when enrollment day arrives.

The cost of higher education has increased dramatically over the past several decades. According to historical data, college costs have risen at approximately 5-8% per year, outpacing general inflation by a significant margin. A four-year degree at a public university that costs $25,000 per year today could easily cost $50,000 or more per year by the time a young child reaches college age.

529 plans are the most popular and tax-efficient vehicle for college savings. Named after Section 529 of the Internal Revenue Code, these state-sponsored investment plans offer tax-free growth and tax-free withdrawals when funds are used for qualified education expenses. Many states also offer state income tax deductions or credits for 529 contributions, providing an immediate tax benefit.

There are two types of 529 plans: savings plans and prepaid tuition plans. Savings plans work like investment accounts, allowing you to choose from a menu of investment options. Your returns depend on market performance. Prepaid tuition plans let you lock in today's tuition rates at participating colleges, but they are less flexible and not available in all states.

Coverdell Education Savings Accounts (ESAs) are another tax-advantaged option, offering similar tax benefits to 529 plans but with lower contribution limits ($2,000 per year per child). ESAs can be used for K-12 expenses in addition to college costs, providing more flexibility for families who want to fund private school tuition.

Financial aid is an important consideration in college savings planning. The Free Application for Federal Student Aid (FAFSA) determines eligibility for federal grants, loans, and work-study programs. Parent-owned 529 plans are reported on the FAFSA but have a relatively small impact on aid eligibility — only up to 5.64% of the account value is considered in the Expected Family Contribution (EFC) calculation.

Scholarships and grants can significantly reduce college costs and should be part of every family's college funding strategy. Encourage your child to pursue academic achievement, extracurricular activities, and community involvement that can lead to scholarship opportunities. Even partial scholarships can save thousands of dollars over four years.

Starting early is the single most important factor in college savings success. Thanks to compound interest, money invested when a child is born has 18 years to grow. Even modest monthly contributions of $200-$300 can accumulate to substantial sums over nearly two decades. Waiting until a child is in middle school or high school dramatically reduces the impact of compounding and requires much larger monthly contributions to reach the same savings goal.

Consider the total cost of attendance, not just tuition. Room and board, textbooks, transportation, and personal expenses can add 50% or more to the tuition-only cost. A comprehensive savings plan should account for these additional expenses to avoid surprises when the bills arrive.

If you are starting late or facing a significant savings gap, remember that college costs do not need to be fully funded from savings alone. A combination of savings, current income during college years, scholarships, grants, work-study programs, and modest student loans can work together to cover the total cost. The goal is to minimize borrowing while ensuring your child receives a quality education.`}
        faqs={[
          { question: "What is a 529 plan and how does it work?", answer: "A 529 plan is a tax-advantaged savings account specifically designed for education expenses. Contributions grow tax-free, and withdrawals are tax-free when used for qualified education expenses including tuition, room and board, books, and supplies. Many states offer additional tax deductions for contributions. You can open a 529 plan in any state, regardless of where you live or where your child attends college." },
          { question: "How much should I save for college?", answer: "The amount depends on the type of institution and when your child will attend. A general target is to save one-third of the projected total cost, covering the rest with current income, financial aid, and modest loans. For a public university, aim to save $50,000-$100,000; for a private university, $100,000-$200,000 or more. Starting early with consistent contributions is more important than the exact target." },
          { question: "Does saving for college affect financial aid eligibility?", answer: "Parent-owned 529 plans have a minimal impact on financial aid. Under the FAFSA formula, only up to 5.64% of parent assets (including 529 plans) are considered in the Expected Family Contribution. Student-owned assets are assessed at 20%, so it is generally better for parents to own the account. Overall, having savings rarely costs more in lost aid than the savings themselves provide." },
          { question: "What if my child does not go to college?", answer: "529 plan funds can be transferred to another family member (sibling, cousin, parent, or even yourself) for their qualified education expenses without penalty. Recent legislation also allows up to $35,000 to be rolled into a Roth IRA for the beneficiary. If funds are withdrawn for non-education purposes, earnings are subject to income tax and a 10% penalty, but contributions can be withdrawn tax and penalty-free." },
          { question: "When should I start saving for college?", answer: "The best time to start is as early as possible — ideally at birth or even before. Starting when your child is born gives you 18 years of compound growth. A $300 monthly contribution starting at birth could grow to over $100,000 by age 18 at a 7% return. Starting at age 10 would require nearly $700 per month to reach the same amount. Even small early contributions make a significant difference." },
        ]}
      />
    </Layout>
  );
}