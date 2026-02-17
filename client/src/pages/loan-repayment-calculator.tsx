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

export default function LoanRepaymentCalculator() {
  usePageTitle("Loan Repayment Calculator | Calculate Finance", "See how extra payments can reduce your loan term and save thousands in interest. Plan your loan payoff strategy.");
  const [loanAmount, setLoanAmount] = useState("25000");
  const [interestRate, setInterestRate] = useState("6.5");
  const [loanTerm, setLoanTerm] = useState("5");
  const [extraPayment, setExtraPayment] = useState("100");

  const results = useMemo(() => {
    const principal = parseFloat(loanAmount) || 0;
    const monthlyRate = (parseFloat(interestRate) || 0) / 100 / 12;
    const numPayments = (parseFloat(loanTerm) || 0) * 12;
    const extra = parseFloat(extraPayment) || 0;

    if (principal <= 0 || monthlyRate <= 0 || numPayments <= 0) {
      return { monthlyPayment: 0, totalInterestWithout: 0, totalInterestWith: 0, interestSaved: 0, timeSaved: 0, chartData: [] };
    }

    const monthlyPayment = (principal * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
    const totalWithout = monthlyPayment * numPayments;
    const totalInterestWithout = totalWithout - principal;

    let balanceWithout = principal;
    let balanceWith = principal;
    let totalInterestWith = 0;
    let monthsWith = 0;
    let paidOffWith = false;

    const chartData: Array<{ month: number; withoutExtra: number; withExtra: number }> = [];

    for (let m = 0; m <= numPayments; m++) {
      chartData.push({
        month: m,
        withoutExtra: Math.round(Math.max(0, balanceWithout)),
        withExtra: Math.round(Math.max(0, balanceWith)),
      });

      if (m < numPayments) {
        const intWithout = balanceWithout * monthlyRate;
        balanceWithout -= (monthlyPayment - intWithout);

        if (!paidOffWith) {
          const intWith = balanceWith * monthlyRate;
          totalInterestWith += intWith;
          const prinWith = monthlyPayment + extra - intWith;
          balanceWith -= prinWith;
          monthsWith = m + 1;
          if (balanceWith <= 0) {
            balanceWith = 0;
            paidOffWith = true;
          }
        }
      }
    }

    const interestSaved = totalInterestWithout - totalInterestWith;
    const timeSaved = numPayments - monthsWith;

    return {
      monthlyPayment,
      totalInterestWithout,
      totalInterestWith,
      interestSaved,
      timeSaved,
      chartData,
    };
  }, [loanAmount, interestRate, loanTerm, extraPayment]);

  const formatMonths = (months: number) => {
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    if (years > 0 && remainingMonths > 0) return `${years} yr ${remainingMonths} mo`;
    if (years > 0) return `${years} yr`;
    return `${remainingMonths} mo`;
  };

  const inputSection = (
    <Card>
      <CardContent className="p-4 md:p-5 space-y-4">
        <CalculatorInput id="loan-amount" label="Loan Amount" value={loanAmount} onChange={setLoanAmount} prefix="$" tooltip="The total amount you owe on the loan" />
        <CalculatorInput id="interest-rate" label="Interest Rate" value={interestRate} onChange={setInterestRate} suffix="%" tooltip="Annual interest rate on the loan" step={0.1} />
        <CalculatorInput id="loan-term" label="Loan Term (years)" value={loanTerm} onChange={setLoanTerm} tooltip="Original loan term in years" />
        <CalculatorInput id="extra-payment" label="Extra Monthly Payment" value={extraPayment} onChange={setExtraPayment} prefix="$" tooltip="Additional amount paid each month toward principal" />
      </CardContent>
    </Card>
  );

  const resultSection = (
    <div className="space-y-4">
      <ResultCard
        title="Repayment Results"
        items={[
          { label: "Monthly Payment (base)", value: formatCurrency(results.monthlyPayment), highlight: true, testId: "text-monthly-payment" },
          { label: "Total Interest (without extra)", value: formatCurrency(results.totalInterestWithout), testId: "text-interest-without" },
          { label: "Total Interest (with extra)", value: formatCurrency(results.totalInterestWith), testId: "text-interest-with" },
          { label: "Interest Saved", value: formatCurrency(results.interestSaved), testId: "text-interest-saved" },
          { label: "Time Saved", value: results.timeSaved > 0 ? formatMonths(results.timeSaved) : "0 mo", testId: "text-time-saved" },
        ]}
      />
    </div>
  );

  const chartSection = (
    <Card>
      <CardContent className="p-4">
        <h3 className="text-sm font-medium text-muted-foreground mb-3">Balance Over Time</h3>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={results.chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" label={{ value: "Month", position: "insideBottom", offset: -5, fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} stroke="hsl(var(--muted-foreground))" />
            <RechartsTooltip formatter={(value: number) => formatCurrency(value)} contentStyle={{ borderRadius: "8px", border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }} />
            <Legend wrapperStyle={{ fontSize: "12px" }} />
            <Area type="monotone" dataKey="withoutExtra" stroke={COLORS[0]} fill={COLORS[0]} fillOpacity={0.15} name="Without Extra Payments" />
            <Area type="monotone" dataKey="withExtra" stroke={COLORS[1]} fill={COLORS[1]} fillOpacity={0.15} name="With Extra Payments" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );

  return (
    <Layout>
      <CalculatorLayout
        title="Loan Repayment Calculator"
        description="See how extra payments can reduce your loan term and save thousands in interest. Plan your optimal payoff strategy."
        categoryName="Loan Calculators"
        categorySlug="loan-calculators"
        inputSection={inputSection}
        resultSection={resultSection}
        chartSection={chartSection}
        formulaExplanation={`The standard loan payment formula calculates the fixed monthly payment:

M = P × [r(1+r)^n] / [(1+r)^n - 1]

Where:
M = Monthly payment
P = Principal (loan balance)
r = Monthly interest rate (annual rate / 12)
n = Total number of payments (years × 12)

When you make extra payments, the additional amount is applied directly to the principal balance. This reduces the outstanding balance faster, which means less interest accrues in subsequent months. The calculator simulates month-by-month amortization for both scenarios — with and without extra payments — to show the cumulative impact.

Each month, interest is calculated on the remaining balance: Interest = Balance × Monthly Rate. The principal portion of your regular payment plus the extra payment reduces the balance. Over time, this acceleration compounds, often saving years off the loan and thousands in interest.`}
        exampleCalculation={`Loan Amount: $25,000
Interest Rate: 6.5% per year
Loan Term: 5 years (60 months)
Extra Monthly Payment: $100

Monthly Rate: 6.5% / 12 = 0.5417%
Base Monthly Payment: $489.15

Without Extra Payments:
Total Paid: $489.15 × 60 = $29,349.00
Total Interest: $4,349.00

With $100 Extra Per Month:
Loan paid off in approximately 48 months
Total Interest: $3,301
Interest Saved: ~$1,048
Time Saved: ~12 months`}
        longFormContent={`Making extra payments on a loan is one of the most effective strategies for reducing total borrowing costs and achieving financial freedom sooner. Even small additional amounts applied to your principal each month can compound into significant savings over the life of a loan.

When you make a standard loan payment, a portion covers the interest that has accrued since your last payment, and the remainder reduces your principal balance. In the early months of a loan, most of your payment goes toward interest. Extra payments change this dynamic by directly reducing the principal, which means less interest accrues in every subsequent month.

The impact of extra payments depends on several factors: your interest rate, remaining balance, loan term, and how much extra you can afford. Higher interest rate loans benefit the most from extra payments because the interest savings compound more dramatically. A $100 extra payment on a 7% loan saves more than the same amount on a 3% loan.

Before committing to extra payments, verify that your lender does not charge prepayment penalties. Most personal loans, auto loans, and modern mortgages allow prepayment without fees, but some older loans or specific lending agreements may include penalties for paying off the loan early.

There are several strategies for making extra payments. The most common is adding a fixed amount to your regular monthly payment. Another approach is making bi-weekly payments instead of monthly ones, which results in 26 half-payments per year — equivalent to 13 full payments instead of 12. You can also make lump-sum payments when you receive bonuses, tax refunds, or other windfall income.

The debt avalanche method suggests directing extra payments toward the highest-interest debt first, as this minimizes total interest paid across all your debts. The debt snowball method, by contrast, focuses on the smallest balance first for psychological motivation. Both strategies are valid, and the best choice depends on your personal preferences and financial situation.

Consider the opportunity cost of extra loan payments. If your loan has a low interest rate, you might earn a higher return by investing the extra money instead. Generally, if your after-tax investment return exceeds your loan interest rate, investing may be more beneficial. However, the guaranteed return of paying down debt provides certainty that market investments cannot match.

Automating your extra payments helps ensure consistency. Set up an automatic transfer or adjust your payment amount with your lender so the extra contribution happens without requiring manual action each month. Consistency is key to realizing the full benefits of an accelerated repayment strategy.

Tracking your progress is motivating and informative. Use this calculator periodically to update your remaining balance and see how your payoff timeline has improved. Watching the gap between the standard and accelerated repayment schedules widen over time reinforces the value of your commitment to extra payments.`}
        faqs={[
          { question: "How do extra payments reduce my loan term?", answer: "Extra payments are applied directly to the principal balance, reducing the amount on which interest is calculated each month. This means more of each subsequent regular payment goes toward principal rather than interest, creating a compounding effect that shortens the loan term significantly." },
          { question: "Should I make extra payments or invest the money?", answer: "It depends on your loan interest rate and expected investment returns. If your loan rate is higher than your expected after-tax investment return, paying down the loan is usually better. If your loan rate is low (e.g., 3-4%), investing may provide higher long-term returns. Paying off debt offers a guaranteed return equal to your interest rate." },
          { question: "Are there prepayment penalties on loans?", answer: "Most personal loans, auto loans, and modern mortgages do not have prepayment penalties. However, some lenders may include them, especially on older loans or certain commercial products. Check your loan agreement or contact your lender to confirm before making extra payments." },
          { question: "Is it better to pay extra monthly or make lump-sum payments?", answer: "Both approaches reduce your principal and save interest. Monthly extra payments provide consistent savings throughout the year. Lump-sum payments from bonuses or tax refunds can make a bigger immediate impact. The best strategy is whichever one you can sustain consistently over time." },
          { question: "How much should I pay extra on my loan?", answer: "Any amount helps, but even $50 to $100 extra per month can save hundreds or thousands in interest over the loan term. Use the calculator to experiment with different extra payment amounts and find a level that meaningfully reduces your interest without straining your monthly budget." },
        ]}
      />
    </Layout>
  );
}