import { useState, useMemo } from "react";
import { usePageTitle } from "@/hooks/use-page-title";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Layout } from "@/components/layout";
import { CalculatorLayout } from "@/components/calculator-layout";
import { CalculatorInput } from "@/components/calculator-input";
import { ResultCard } from "@/components/result-card";
import { formatCurrency } from "@/lib/calculator-data";
import { PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from "recharts";

const COLORS = ["hsl(214, 95%, 42%)", "hsl(33, 95%, 45%)", "hsl(142, 76%, 38%)", "hsl(283, 75%, 42%)"];

export default function MortgageCalculator() {
  usePageTitle("Mortgage Calculator | Calculate Finance", "Calculate your monthly mortgage payment including principal, interest, taxes, and insurance with our free mortgage calculator.");
  const [loanAmount, setLoanAmount] = useState("300000");
  const [interestRate, setInterestRate] = useState("6.5");
  const [loanTerm, setLoanTerm] = useState("30");
  const [downPayment, setDownPayment] = useState("60000");
  const [propertyTax, setPropertyTax] = useState("3600");
  const [insurance, setInsurance] = useState("1200");
  const [showAmortization, setShowAmortization] = useState(false);

  const results = useMemo(() => {
    const principal = Math.max(0, parseFloat(loanAmount) - parseFloat(downPayment || "0"));
    const monthlyRate = parseFloat(interestRate) / 100 / 12;
    const numPayments = parseFloat(loanTerm) * 12;
    const monthlyTax = parseFloat(propertyTax || "0") / 12;
    const monthlyInsurance = parseFloat(insurance || "0") / 12;

    if (principal <= 0 || monthlyRate <= 0 || numPayments <= 0) {
      return { monthlyPayment: 0, totalPayment: 0, totalInterest: 0, principalAndInterest: 0, monthlyTax: 0, monthlyInsurance: 0, amortization: [], balanceData: [], pieData: [] };
    }

    const monthlyPI = (principal * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
    const totalPayment = monthlyPI * numPayments + (monthlyTax + monthlyInsurance) * numPayments;
    const totalInterest = monthlyPI * numPayments - principal;

    const amortization: Array<{ month: number; year: number; payment: number; principal: number; interest: number; balance: number }> = [];
    let balance = principal;
    for (let i = 1; i <= numPayments; i++) {
      const interestPayment = balance * monthlyRate;
      const principalPayment = monthlyPI - interestPayment;
      balance -= principalPayment;
      amortization.push({
        month: i,
        year: Math.ceil(i / 12),
        payment: monthlyPI,
        principal: principalPayment,
        interest: interestPayment,
        balance: Math.max(0, balance),
      });
    }

    const balanceData = amortization.filter((_, i) => i % 12 === 11 || i === 0).map((row) => ({
      year: row.year,
      balance: Math.round(row.balance),
      paid: Math.round(principal - row.balance),
    }));

    const pieData = [
      { name: "Principal", value: principal },
      { name: "Interest", value: totalInterest },
      { name: "Tax", value: parseFloat(propertyTax || "0") * parseFloat(loanTerm) },
      { name: "Insurance", value: parseFloat(insurance || "0") * parseFloat(loanTerm) },
    ].filter((d) => d.value > 0);

    return {
      monthlyPayment: monthlyPI + monthlyTax + monthlyInsurance,
      totalPayment,
      totalInterest,
      principalAndInterest: monthlyPI,
      monthlyTax,
      monthlyInsurance,
      amortization,
      balanceData,
      pieData,
    };
  }, [loanAmount, interestRate, loanTerm, downPayment, propertyTax, insurance]);

  const inputSection = (
    <Card>
      <CardContent className="p-4 md:p-5 space-y-4">
        <CalculatorInput id="loan-amount" label="Home Price" value={loanAmount} onChange={setLoanAmount} prefix="$" tooltip="The total purchase price of the home" />
        <CalculatorInput id="down-payment" label="Down Payment" value={downPayment} onChange={setDownPayment} prefix="$" tooltip="The upfront amount you will pay. Typically 5-20% of home price" />
        <CalculatorInput id="interest-rate" label="Interest Rate" value={interestRate} onChange={setInterestRate} suffix="%" tooltip="Annual interest rate for the mortgage" step={0.1} />
        <CalculatorInput id="loan-term" label="Loan Term (years)" value={loanTerm} onChange={setLoanTerm} tooltip="Length of the mortgage in years" />
        <CalculatorInput id="property-tax" label="Annual Property Tax" value={propertyTax} onChange={setPropertyTax} prefix="$" tooltip="Yearly property tax amount (optional)" />
        <CalculatorInput id="insurance" label="Annual Insurance" value={insurance} onChange={setInsurance} prefix="$" tooltip="Yearly homeowners insurance (optional)" />
      </CardContent>
    </Card>
  );

  const resultSection = (
    <div className="space-y-4">
      <ResultCard
        title="Monthly Payment"
        items={[
          { label: "Total Monthly Payment", value: formatCurrency(results.monthlyPayment), highlight: true, testId: "text-monthly-payment" },
          { label: "Principal & Interest", value: formatCurrency(results.principalAndInterest) },
          { label: "Property Tax", value: formatCurrency(results.monthlyTax) },
          { label: "Insurance", value: formatCurrency(results.monthlyInsurance) },
        ]}
      />
      <ResultCard
        title="Loan Summary"
        items={[
          { label: "Total Amount Paid", value: formatCurrency(results.totalPayment), testId: "text-total-payment" },
          { label: "Total Interest Paid", value: formatCurrency(results.totalInterest), testId: "text-total-interest" },
          { label: "Loan Amount", value: formatCurrency(parseFloat(loanAmount) - parseFloat(downPayment || "0")) },
        ]}
      />
    </div>
  );

  const chartSection = (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card>
        <CardContent className="p-4">
          <h3 className="text-sm font-medium text-muted-foreground mb-3">Cost Breakdown</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={results.pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                {results.pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <RechartsTooltip formatter={(value: number) => formatCurrency(value)} contentStyle={{ borderRadius: "8px", border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }} />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <h3 className="text-sm font-medium text-muted-foreground mb-3">Balance Over Time</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={results.balanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} stroke="hsl(var(--muted-foreground))" />
              <RechartsTooltip formatter={(value: number) => formatCurrency(value)} contentStyle={{ borderRadius: "8px", border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }} />
              <Area type="monotone" dataKey="balance" stroke={COLORS[0]} fill={COLORS[0]} fillOpacity={0.15} name="Remaining Balance" />
              <Area type="monotone" dataKey="paid" stroke={COLORS[2]} fill={COLORS[2]} fillOpacity={0.15} name="Principal Paid" />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );

  const tableSection = (
    <Card>
      <CardContent className="p-4 md:p-5">
        <div className="flex items-center justify-between gap-4 mb-3 flex-wrap">
          <h3 className="text-sm font-medium">Amortization Schedule</h3>
          <Button variant="outline" size="sm" onClick={() => setShowAmortization(!showAmortization)} data-testid="button-toggle-amortization">
            {showAmortization ? "Hide" : "Show"} Schedule
          </Button>
        </div>
        {showAmortization && (
          <div className="overflow-x-auto max-h-96 overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Year</TableHead>
                  <TableHead className="text-xs text-right">Payment</TableHead>
                  <TableHead className="text-xs text-right">Principal</TableHead>
                  <TableHead className="text-xs text-right">Interest</TableHead>
                  <TableHead className="text-xs text-right">Balance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {results.amortization
                  .filter((_, i) => i % 12 === 11)
                  .map((row, i) => {
                    const yearPayments = results.amortization.slice(i * 12, (i + 1) * 12);
                    const totalPrincipal = yearPayments.reduce((s, p) => s + p.principal, 0);
                    const totalInterest = yearPayments.reduce((s, p) => s + p.interest, 0);
                    return (
                      <TableRow key={row.year}>
                        <TableCell className="text-xs tabular-nums">{row.year}</TableCell>
                        <TableCell className="text-xs text-right tabular-nums">{formatCurrency(totalPrincipal + totalInterest)}</TableCell>
                        <TableCell className="text-xs text-right tabular-nums">{formatCurrency(totalPrincipal)}</TableCell>
                        <TableCell className="text-xs text-right tabular-nums">{formatCurrency(totalInterest)}</TableCell>
                        <TableCell className="text-xs text-right tabular-nums">{formatCurrency(row.balance)}</TableCell>
                      </TableRow>
                    );
                  })}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <Layout>
      <CalculatorLayout
        title="Mortgage Calculator"
        description="Calculate your monthly mortgage payment including principal, interest, taxes, and insurance."
        categoryName="Mortgage & Real Estate"
        categorySlug="mortgage-calculators"
        inputSection={inputSection}
        resultSection={resultSection}
        chartSection={chartSection}
        tableSection={tableSection}
        formulaExplanation={`The monthly mortgage payment is calculated using the standard amortization formula:

M = P × [r(1+r)^n] / [(1+r)^n - 1]

Where:
M = Monthly payment (principal and interest)
P = Principal loan amount (home price minus down payment)
r = Monthly interest rate (annual rate / 12)
n = Total number of payments (years × 12)

Property tax and insurance are added to the monthly payment as separate line items. The amortization schedule shows how each payment is split between principal and interest over the life of the loan.

In the early years of a mortgage, most of each payment goes toward interest. As the principal balance decreases, more of each payment goes toward reducing the loan balance.`}
        exampleCalculation={`Home Price: $300,000
Down Payment: $60,000
Loan Amount: $240,000
Interest Rate: 6.5%
Loan Term: 30 years

Monthly Rate: 6.5% / 12 = 0.5417%
Number of Payments: 30 × 12 = 360

Monthly P&I = $240,000 × [0.005417 × (1.005417)^360] / [(1.005417)^360 - 1]
Monthly P&I = $1,517.09

Add monthly tax ($300) and insurance ($100):
Total Monthly Payment = $1,917.09`}
        longFormContent={`A mortgage is one of the most significant financial commitments most people will make in their lifetime. Understanding how mortgage payments work is essential for making informed decisions about home ownership.

When you take out a mortgage, you borrow money from a lender to purchase a home. The loan is secured by the property itself, meaning the lender can foreclose on the home if you fail to make payments. Most mortgages are fully amortizing, which means each payment covers both interest charges and a portion of the principal balance.

The interest rate on your mortgage has a profound impact on both your monthly payment and the total cost of your home over the life of the loan. Even a small difference in interest rates can translate to tens of thousands of dollars over a 30-year mortgage. For example, on a $240,000 loan, the difference between a 6% and 7% interest rate results in approximately $57,000 more in total interest paid.

Fixed-rate mortgages maintain the same interest rate throughout the entire loan term, providing predictable monthly payments. Adjustable-rate mortgages (ARMs) typically offer a lower initial rate that adjusts periodically based on market conditions, which can result in payment changes over time.

Your down payment affects your loan-to-value ratio (LTV), which influences your interest rate and whether you need private mortgage insurance (PMI). Conventional loans typically require PMI for down payments less than 20%. FHA loans require mortgage insurance regardless of the down payment amount.

Property taxes and homeowners insurance are often collected as part of your monthly mortgage payment and held in an escrow account. The lender pays these expenses on your behalf from the escrow funds. These costs can vary significantly based on your location and property value.

When comparing mortgage options, consider the annual percentage rate (APR), which includes the interest rate plus other costs like origination fees and discount points. The APR provides a more complete picture of the true cost of borrowing.

Making extra payments toward your mortgage principal can significantly reduce the total interest paid and shorten your loan term. Even small additional monthly payments can save thousands of dollars over the life of the loan. Many borrowers choose to make bi-weekly payments instead of monthly payments, effectively making one extra payment per year.

Before applying for a mortgage, review your credit score, calculate your debt-to-income ratio, and determine how much house you can comfortably afford. Most financial advisors recommend keeping your total housing costs below 28% of your gross monthly income.`}
        faqs={[
          { question: "How much house can I afford?", answer: "A common guideline is that your monthly housing costs (including mortgage, taxes, and insurance) should not exceed 28% of your gross monthly income. Your total debt payments should stay below 36% of gross income. However, these are general guidelines — your specific situation, including savings, other debts, and financial goals, should also be considered." },
          { question: "What is the difference between interest rate and APR?", answer: "The interest rate is the cost of borrowing the principal loan amount. The Annual Percentage Rate (APR) includes the interest rate plus other costs associated with the loan, such as origination fees, discount points, and mortgage insurance. The APR provides a more accurate picture of the total cost of the mortgage." },
          { question: "Should I choose a 15-year or 30-year mortgage?", answer: "A 15-year mortgage has higher monthly payments but significantly lower total interest costs and a lower interest rate. A 30-year mortgage offers lower monthly payments, providing more financial flexibility, but costs more in total interest. Choose based on your monthly budget, financial goals, and comfort level with the payment amount." },
          { question: "How does my down payment affect my mortgage?", answer: "A larger down payment reduces your loan amount, resulting in lower monthly payments and less total interest paid. Putting down at least 20% typically eliminates the need for private mortgage insurance (PMI), which can save you $100-$300+ per month. However, a smaller down payment lets you buy sooner while retaining more cash reserves." },
          { question: "What is an amortization schedule?", answer: "An amortization schedule is a table showing each mortgage payment broken down into principal and interest components over the life of the loan. Early payments are mostly interest, while later payments apply more toward the principal balance. The schedule helps you understand how your loan balance decreases over time." },
        ]}
      />
    </Layout>
  );
}
