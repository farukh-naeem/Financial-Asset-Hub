import { useState, useMemo, useEffect } from "react";
import { usePageTitle } from "@/hooks/use-page-title";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout";
import { CalculatorLayout } from "@/components/calculator-layout";
import { CalculatorInput } from "@/components/calculator-input";
import { ResultCard } from "@/components/result-card";
import { formatCurrency } from "@/lib/calculator-data";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

const COLORS = ["hsl(214, 95%, 42%)", "hsl(142, 76%, 38%)", "hsl(33, 95%, 45%)", "hsl(283, 75%, 42%)"];

const STANDARD_DEDUCTIONS: Record<string, number> = {
  single: 14600,
  mfj: 29200,
  mfs: 14600,
  hoh: 21900,
};

const TAX_BRACKETS: Record<string, Array<{ min: number; max: number; rate: number }>> = {
  single: [
    { min: 0, max: 11600, rate: 0.10 },
    { min: 11600, max: 47150, rate: 0.12 },
    { min: 47150, max: 100525, rate: 0.22 },
    { min: 100525, max: 191950, rate: 0.24 },
    { min: 191950, max: 243725, rate: 0.32 },
    { min: 243725, max: 609350, rate: 0.35 },
    { min: 609350, max: Infinity, rate: 0.37 },
  ],
  mfj: [
    { min: 0, max: 23200, rate: 0.10 },
    { min: 23200, max: 94300, rate: 0.12 },
    { min: 94300, max: 201050, rate: 0.22 },
    { min: 201050, max: 383900, rate: 0.24 },
    { min: 383900, max: 487450, rate: 0.32 },
    { min: 487450, max: 731200, rate: 0.35 },
    { min: 731200, max: Infinity, rate: 0.37 },
  ],
  mfs: [
    { min: 0, max: 11600, rate: 0.10 },
    { min: 11600, max: 47150, rate: 0.12 },
    { min: 47150, max: 100525, rate: 0.22 },
    { min: 100525, max: 191950, rate: 0.24 },
    { min: 191950, max: 243725, rate: 0.32 },
    { min: 243725, max: 365600, rate: 0.35 },
    { min: 365600, max: Infinity, rate: 0.37 },
  ],
  hoh: [
    { min: 0, max: 16550, rate: 0.10 },
    { min: 16550, max: 63100, rate: 0.12 },
    { min: 63100, max: 100500, rate: 0.22 },
    { min: 100500, max: 191950, rate: 0.24 },
    { min: 191950, max: 243700, rate: 0.32 },
    { min: 243700, max: 609350, rate: 0.35 },
    { min: 609350, max: Infinity, rate: 0.37 },
  ],
};

export default function TaxCalculator() {
  usePageTitle("Tax Calculator - Federal Income Tax Estimator | Calculate Finance", "Estimate your federal income tax based on filing status, income, and deductions. See your effective tax rate and marginal bracket for 2024.");
  const [grossIncome, setGrossIncome] = useState("85000");
  const [filingStatus, setFilingStatus] = useState("single");
  const [deductionType, setDeductionType] = useState("standard");
  const [deductionAmount, setDeductionAmount] = useState("14600");
  const [dependents, setDependents] = useState("0");

  useEffect(() => {
    if (deductionType === "standard") {
      setDeductionAmount(String(STANDARD_DEDUCTIONS[filingStatus] || 14600));
    }
  }, [filingStatus, deductionType]);

  const results = useMemo(() => {
    const income = parseFloat(grossIncome) || 0;
    const deduction = parseFloat(deductionAmount) || 0;
    const numDependents = parseInt(dependents) || 0;
    const dependentCredit = numDependents * 2000;

    const taxableIncome = Math.max(0, income - deduction);
    const brackets = TAX_BRACKETS[filingStatus] || TAX_BRACKETS.single;

    let totalTax = 0;
    let marginalRate = 0;
    const bracketBreakdown: Array<{ bracket: string; taxable: number; tax: number; rate: number }> = [];

    let remainingIncome = taxableIncome;
    for (const bracket of brackets) {
      const bracketWidth = bracket.max === Infinity ? remainingIncome : bracket.max - bracket.min;
      const taxableInBracket = Math.min(remainingIncome, bracketWidth);

      if (taxableInBracket > 0) {
        const taxInBracket = taxableInBracket * bracket.rate;
        totalTax += taxInBracket;
        marginalRate = bracket.rate;
        bracketBreakdown.push({
          bracket: `${(bracket.rate * 100).toFixed(0)}%`,
          taxable: Math.round(taxableInBracket),
          tax: Math.round(taxInBracket),
          rate: bracket.rate,
        });
        remainingIncome -= taxableInBracket;
      }
      if (remainingIncome <= 0) break;
    }

    const taxAfterCredits = Math.max(0, totalTax - dependentCredit);
    const effectiveRate = income > 0 ? (taxAfterCredits / income) * 100 : 0;
    const taxPerMonth = taxAfterCredits / 12;
    const afterTaxIncome = income - taxAfterCredits;

    const pieData = [
      { name: "Federal Tax", value: Math.round(taxAfterCredits), color: COLORS[2] },
      { name: "Take-Home", value: Math.round(afterTaxIncome), color: COLORS[1] },
    ].filter((d) => d.value > 0);

    return {
      taxableIncome,
      totalTax: taxAfterCredits,
      effectiveRate,
      marginalRate: marginalRate * 100,
      taxPerMonth,
      afterTaxIncome,
      bracketBreakdown,
      pieData,
      dependentCredit: Math.min(dependentCredit, totalTax),
    };
  }, [grossIncome, filingStatus, deductionAmount, dependents]);

  const filingStatusLabel: Record<string, string> = {
    single: "Single",
    mfj: "Married Filing Jointly",
    mfs: "Married Filing Separately",
    hoh: "Head of Household",
  };

  const inputSection = (
    <Card>
      <CardContent className="p-4 md:p-5 space-y-4">
        <CalculatorInput id="gross-income" label="Annual Gross Income" value={grossIncome} onChange={setGrossIncome} prefix="$" tooltip="Your total annual income before taxes" />
        <div className="space-y-1.5">
          <Label className="text-sm font-medium">Filing Status</Label>
          <Select value={filingStatus} onValueChange={setFilingStatus}>
            <SelectTrigger data-testid="select-filing-status">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="single">Single</SelectItem>
              <SelectItem value="mfj">Married Filing Jointly</SelectItem>
              <SelectItem value="mfs">Married Filing Separately</SelectItem>
              <SelectItem value="hoh">Head of Household</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label className="text-sm font-medium">Deduction Type</Label>
          <Select value={deductionType} onValueChange={setDeductionType}>
            <SelectTrigger data-testid="select-deduction-type">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="standard">Standard Deduction</SelectItem>
              <SelectItem value="itemized">Itemized Deduction</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <CalculatorInput
          id="deduction-amount"
          label="Deduction Amount"
          value={deductionAmount}
          onChange={setDeductionAmount}
          prefix="$"
          tooltip={deductionType === "standard" ? "Standard deduction based on filing status" : "Total itemized deductions"}
        />
        <CalculatorInput id="dependents" label="Number of Dependents" value={dependents} onChange={setDependents} tooltip="Number of qualifying dependents ($2,000 child tax credit each)" />
      </CardContent>
    </Card>
  );

  const resultSection = (
    <ResultCard
      title="Federal Tax Estimate (2024)"
      items={[
        { label: "Taxable Income", value: formatCurrency(results.taxableIncome), testId: "text-taxable-income" },
        { label: "Estimated Federal Tax", value: formatCurrency(results.totalTax), highlight: true, testId: "text-federal-tax" },
        { label: "Effective Tax Rate", value: `${results.effectiveRate.toFixed(2)}%`, testId: "text-effective-rate" },
        { label: "Marginal Tax Bracket", value: `${results.marginalRate.toFixed(0)}%`, testId: "text-marginal-bracket" },
        { label: "Tax Per Month", value: formatCurrency(results.taxPerMonth), testId: "text-tax-per-month" },
        { label: "After-Tax Income", value: formatCurrency(results.afterTaxIncome), testId: "text-after-tax-income" },
      ]}
    />
  );

  const chartSection = (
    <div className="space-y-4">
      <Card>
        <CardContent className="p-4">
          <h3 className="text-sm font-medium text-muted-foreground mb-3">Tax by Bracket</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={results.bracketBreakdown}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="bracket" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} stroke="hsl(var(--muted-foreground))" />
              <RechartsTooltip
                formatter={(value: number, name: string) => [formatCurrency(value), name]}
                contentStyle={{ borderRadius: "8px", border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }}
              />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
              <Bar dataKey="taxable" fill={COLORS[0]} name="Taxable Amount" />
              <Bar dataKey="tax" fill={COLORS[2]} name="Tax Owed" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <h3 className="text-sm font-medium text-muted-foreground mb-3">Tax vs. Take-Home</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={results.pieData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={90}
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
    </div>
  );

  return (
    <Layout>
      <CalculatorLayout
        title="Tax Calculator"
        description="Estimate your 2024 federal income tax based on filing status, income, and deductions. See your effective tax rate and marginal bracket."
        categoryName="Personal Finance"
        categorySlug="personal-finance-calculators"
        inputSection={inputSection}
        resultSection={resultSection}
        chartSection={chartSection}
        formulaExplanation={`Federal income tax is calculated using a progressive bracket system. Your income is taxed at increasingly higher rates as it moves through each bracket:

Taxable Income = Gross Income - Deductions

The 2024 tax brackets for Single filers are:
10%: $0 - $11,600
12%: $11,601 - $47,150
22%: $47,151 - $100,525
24%: $100,526 - $191,950
32%: $191,951 - $243,725
35%: $243,726 - $609,350
37%: Over $609,350

Only the income within each bracket is taxed at that bracket's rate. For example, a single filer with $85,000 in taxable income pays 10% on the first $11,600, 12% on the next $35,550, and 22% on the remaining $37,850.

Effective Tax Rate = Total Tax / Gross Income × 100

The effective rate is always lower than your marginal (highest) bracket rate because lower portions of your income are taxed at lower rates.

Standard deductions for 2024: Single $14,600, Married Filing Jointly $29,200, Married Filing Separately $14,600, Head of Household $21,900. The Child Tax Credit provides up to $2,000 per qualifying dependent.`}
        exampleCalculation={`Annual Gross Income: $85,000
Filing Status: Single
Deduction: Standard ($14,600)
Dependents: 0

Taxable Income: $85,000 - $14,600 = $70,400

Tax Calculation:
10% on first $11,600 = $1,160
12% on $11,601 - $47,150 ($35,550) = $4,266
22% on $47,151 - $70,400 ($23,250) = $5,115

Total Federal Tax: $10,541
Effective Tax Rate: $10,541 / $85,000 = 12.40%
Marginal Tax Bracket: 22%
Tax Per Month: $878.42
After-Tax Income: $74,459`}
        longFormContent={`Understanding how federal income tax works is essential for financial planning and making informed decisions about your money. The United States uses a progressive tax system, meaning that higher portions of your income are taxed at higher rates. This system is designed so that those who earn more contribute a larger percentage of their income in taxes.

The most common misconception about tax brackets is the belief that moving into a higher bracket means all of your income is taxed at the higher rate. In reality, only the income within each bracket is taxed at that bracket's rate. If you are a single filer earning $50,000, you do not pay 22% on your entire income. Instead, you pay 10% on the first $11,600, 12% on income from $11,601 to $47,150, and 22% only on the portion from $47,151 to $50,000.

Deductions reduce your taxable income, which is the amount of income subject to taxation. The standard deduction is a fixed amount that varies by filing status and is adjusted annually for inflation. For 2024, the standard deduction is $14,600 for single filers, $29,200 for married filing jointly, $14,600 for married filing separately, and $21,900 for head of household. Alternatively, you can itemize deductions if your qualifying expenses exceed the standard deduction amount.

Common itemized deductions include state and local taxes (capped at $10,000), mortgage interest, charitable contributions, and certain medical expenses exceeding 7.5% of adjusted gross income. Since the Tax Cuts and Jobs Act of 2017 nearly doubled the standard deduction, fewer taxpayers benefit from itemizing. Currently, about 87% of taxpayers use the standard deduction.

Tax credits directly reduce the amount of tax you owe, making them more valuable than deductions dollar-for-dollar. The Child Tax Credit provides up to $2,000 per qualifying dependent child under 17. Other common credits include the Earned Income Tax Credit for lower-income workers, education credits like the American Opportunity Credit and Lifetime Learning Credit, and energy efficiency credits for home improvements.

Your filing status significantly affects your tax calculation. Married couples filing jointly generally benefit from wider tax brackets, meaning more income is taxed at lower rates compared to single filers. Head of household status, available to unmarried individuals who support dependents, also provides more favorable brackets than single filing. Choosing the correct filing status can result in meaningful tax savings.

Tax planning strategies can help minimize your tax burden legally. Contributing to tax-deferred retirement accounts like traditional 401(k)s and IRAs reduces your current taxable income. Health Savings Accounts offer a triple tax advantage for those with qualifying high-deductible health plans. Timing income and deductions strategically, such as bunching charitable contributions in alternating years, can also optimize your tax situation.

This calculator estimates federal income tax only and does not include state income taxes, Social Security tax (6.2% on income up to $168,600 in 2024), Medicare tax (1.45% on all earnings, plus 0.9% surcharge on high earners), or self-employment taxes. Your total tax burden includes all of these components, so your actual take-home pay will be lower than the after-tax income shown here.

Withholding accuracy is important to avoid surprises at tax time. If too little tax is withheld from your paychecks throughout the year, you may owe a large balance and potentially penalties when you file. If too much is withheld, you receive a refund but have essentially given the government an interest-free loan. Reviewing your W-4 form periodically, especially after life changes like marriage, having children, or changing jobs, helps ensure your withholding aligns with your actual tax liability.`}
        faqs={[
          { question: "What is the difference between marginal and effective tax rate?", answer: "Your marginal tax rate is the rate applied to your last dollar of taxable income — it is your highest bracket. Your effective tax rate is your total tax divided by your total income, representing the average rate you actually pay. The effective rate is always lower than the marginal rate because lower portions of income are taxed at lower bracket rates." },
          { question: "Should I take the standard deduction or itemize?", answer: "Take whichever is larger. For 2024, the standard deduction is $14,600 (single) or $29,200 (married filing jointly). If your itemizable expenses — including state/local taxes (capped at $10,000), mortgage interest, and charitable contributions — exceed the standard deduction, itemizing saves you more. About 87% of taxpayers benefit from the standard deduction." },
          { question: "How do tax brackets work?", answer: "Tax brackets are progressive, meaning different portions of your income are taxed at different rates. Only the income within each bracket is taxed at that rate. For example, a single filer earning $50,000 pays 10% on the first $11,600, 12% on income from $11,601-$47,150, and 22% only on income from $47,151-$50,000. Moving into a higher bracket does not increase tax on your lower income." },
          { question: "What tax credits am I eligible for?", answer: "Common credits include the Child Tax Credit ($2,000 per qualifying child), Earned Income Tax Credit (for lower-income workers), education credits (American Opportunity up to $2,500, Lifetime Learning up to $2,000), and energy efficiency credits. Credits reduce your tax bill dollar-for-dollar, making them more valuable than deductions. Eligibility depends on income, filing status, and specific circumstances." },
          { question: "Does this calculator include state taxes?", answer: "No, this calculator estimates federal income tax only. State income tax rates and rules vary significantly — some states have no income tax, while others have rates up to 13.3%. Your total tax burden also includes Social Security tax (6.2%), Medicare tax (1.45%), and potentially local taxes. Consider your total tax picture when planning finances." },
        ]}
      />
    </Layout>
  );
}