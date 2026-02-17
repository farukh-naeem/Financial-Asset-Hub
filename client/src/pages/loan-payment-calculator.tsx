import { useState, useMemo } from "react";
import { usePageTitle } from "@/hooks/use-page-title";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout";
import { CalculatorLayout } from "@/components/calculator-layout";
import { CalculatorInput } from "@/components/calculator-input";
import { ResultCard } from "@/components/result-card";
import { formatCurrency } from "@/lib/calculator-data";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from "recharts";

const COLORS = ["hsl(214, 95%, 42%)", "hsl(33, 95%, 45%)"];

export default function LoanPaymentCalculator() {
  usePageTitle("Loan Payment Calculator | Calculate Finance", "Calculate monthly payments for any type of loan. See how interest rates and terms affect your total cost.");
  const [loanAmount, setLoanAmount] = useState("25000");
  const [interestRate, setInterestRate] = useState("7.5");
  const [loanTerm, setLoanTerm] = useState("5");

  const results = useMemo(() => {
    const principal = parseFloat(loanAmount) || 0;
    const monthlyRate = (parseFloat(interestRate) || 0) / 100 / 12;
    const numPayments = (parseFloat(loanTerm) || 0) * 12;

    if (principal <= 0 || monthlyRate <= 0 || numPayments <= 0) {
      return { monthlyPayment: 0, totalPayment: 0, totalInterest: 0, pieData: [], yearlyData: [] };
    }

    const monthlyPayment = (principal * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
    const totalPayment = monthlyPayment * numPayments;
    const totalInterest = totalPayment - principal;

    const pieData = [
      { name: "Principal", value: principal },
      { name: "Interest", value: totalInterest },
    ];

    let balance = principal;
    const yearlyData: Array<{ year: number; principal: number; interest: number; balance: number }> = [];
    for (let year = 1; year <= Math.ceil(numPayments / 12); year++) {
      let yearPrincipal = 0;
      let yearInterest = 0;
      const monthsInYear = Math.min(12, numPayments - (year - 1) * 12);
      for (let m = 0; m < monthsInYear; m++) {
        const intPayment = balance * monthlyRate;
        const prinPayment = monthlyPayment - intPayment;
        yearPrincipal += prinPayment;
        yearInterest += intPayment;
        balance -= prinPayment;
      }
      yearlyData.push({ year, principal: Math.round(yearPrincipal), interest: Math.round(yearInterest), balance: Math.max(0, Math.round(balance)) });
    }

    return { monthlyPayment, totalPayment, totalInterest, pieData, yearlyData };
  }, [loanAmount, interestRate, loanTerm]);

  const inputSection = (
    <Card>
      <CardContent className="p-4 md:p-5 space-y-4">
        <CalculatorInput id="loan-amount" label="Loan Amount" value={loanAmount} onChange={setLoanAmount} prefix="$" tooltip="The total amount you plan to borrow" />
        <CalculatorInput id="interest-rate" label="Interest Rate" value={interestRate} onChange={setInterestRate} suffix="%" tooltip="Annual interest rate" step={0.1} />
        <CalculatorInput id="loan-term" label="Loan Term (years)" value={loanTerm} onChange={setLoanTerm} tooltip="How long you will repay the loan" />
      </CardContent>
    </Card>
  );

  const resultSection = (
    <div className="space-y-4">
      <ResultCard
        title="Loan Payment Results"
        items={[
          { label: "Monthly Payment", value: formatCurrency(results.monthlyPayment), highlight: true, testId: "text-monthly-payment" },
          { label: "Total Amount Paid", value: formatCurrency(results.totalPayment), testId: "text-total-payment" },
          { label: "Total Interest", value: formatCurrency(results.totalInterest), testId: "text-total-interest" },
          { label: "Interest-to-Principal Ratio", value: results.totalPayment > 0 ? `${((results.totalInterest / parseFloat(loanAmount)) * 100).toFixed(1)}%` : "0%" },
        ]}
      />
    </div>
  );

  const chartSection = (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card>
        <CardContent className="p-4">
          <h3 className="text-sm font-medium text-muted-foreground mb-3">Principal vs Interest</h3>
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
          <h3 className="text-sm font-medium text-muted-foreground mb-3">Yearly Breakdown</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={results.yearlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} stroke="hsl(var(--muted-foreground))" />
              <RechartsTooltip formatter={(value: number) => formatCurrency(value)} contentStyle={{ borderRadius: "8px", border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }} />
              <Bar dataKey="principal" stackId="a" fill={COLORS[0]} name="Principal" radius={[0, 0, 0, 0]} />
              <Bar dataKey="interest" stackId="a" fill={COLORS[1]} name="Interest" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <Layout>
      <CalculatorLayout
        title="Loan Payment Calculator"
        description="Calculate monthly payments for any type of loan. See how interest rates and terms affect your total cost."
        categoryName="Loan Calculators"
        categorySlug="loan-calculators"
        inputSection={inputSection}
        resultSection={resultSection}
        chartSection={chartSection}
        formulaExplanation={`The loan payment formula calculates the fixed monthly payment required to fully repay a loan over a set term:

M = P × [r(1+r)^n] / [(1+r)^n - 1]

Where:
M = Monthly payment
P = Principal (the amount borrowed)
r = Monthly interest rate (annual rate divided by 12)
n = Total number of monthly payments (years × 12)

This formula ensures that by the end of the loan term, the entire principal and accumulated interest are paid off through equal monthly installments. The interest portion of each payment decreases over time as the outstanding balance shrinks, while the principal portion increases.`}
        exampleCalculation={`Loan Amount: $25,000
Interest Rate: 7.5% per year
Loan Term: 5 years (60 months)

Monthly Rate: 7.5% / 12 = 0.625%
Number of Payments: 5 × 12 = 60

Monthly Payment = $25,000 × [0.00625 × (1.00625)^60] / [(1.00625)^60 - 1]
Monthly Payment = $501.38

Total Paid: $501.38 × 60 = $30,082.80
Total Interest: $30,082.80 - $25,000 = $5,082.80`}
        longFormContent={`Understanding how loan payments work is fundamental to managing personal finances effectively. Whether you are financing a car, consolidating debt, or funding a major purchase, knowing how to calculate and compare loan options can save you thousands of dollars.

A loan payment consists of two components: principal repayment and interest charges. With each payment, a portion goes toward reducing the original borrowed amount (principal), and the rest covers the interest charged by the lender. In the early stages of a loan, a larger share of each payment goes toward interest. Over time, as the principal balance decreases, more of each payment is applied to the principal.

The interest rate is one of the most important factors affecting your loan cost. Even a difference of one percentage point can significantly change both your monthly payment and the total amount you pay over the life of the loan. For a $25,000 loan over 5 years, the difference between 5% and 8% interest is approximately $2,000 in additional interest charges.

The loan term also plays a crucial role. A shorter term means higher monthly payments but less total interest paid. A longer term reduces monthly payments but increases the total cost of borrowing. Finding the right balance depends on your monthly budget and financial goals.

When comparing loan offers, pay attention to the Annual Percentage Rate (APR), which includes the interest rate plus any fees charged by the lender. The APR gives you a more accurate picture of the true cost of borrowing than the interest rate alone.

Consider making extra payments when possible. Even small additional amounts applied to the principal each month can significantly reduce your total interest costs and help you pay off the loan faster. Before making extra payments, confirm with your lender that there are no prepayment penalties.

Your credit score directly affects the interest rates you qualify for. A higher credit score typically results in lower interest rates, which can save you substantial amounts over the loan term. Before applying for a loan, check your credit report and take steps to improve your score if needed.

Different types of loans serve different purposes. Personal loans are unsecured and can be used for various expenses. Auto loans are secured by the vehicle. Student loans often have special repayment options and potential forgiveness programs. Understanding the terms and conditions specific to each loan type helps you make better borrowing decisions.`}
        faqs={[
          { question: "How is loan interest calculated?", answer: "Loan interest is typically calculated on the outstanding principal balance. Each month, the lender multiplies your remaining balance by the monthly interest rate (annual rate / 12) to determine that month's interest charge. The remainder of your payment goes toward reducing the principal balance." },
          { question: "Does paying extra reduce my total interest?", answer: "Yes. Extra payments applied to the principal reduce the outstanding balance faster, which means less interest accrues in subsequent months. Even modest additional payments can save significant money over the life of the loan and help you pay it off sooner." },
          { question: "What is the difference between fixed and variable rates?", answer: "A fixed interest rate remains the same throughout the loan term, providing predictable payments. A variable (or adjustable) rate can change periodically based on market conditions, which means your payments may increase or decrease over time. Fixed rates offer stability, while variable rates may start lower but carry more risk." },
          { question: "How does my credit score affect my loan rate?", answer: "Your credit score is a major factor in determining the interest rate a lender offers you. Higher credit scores (typically 740+) qualify for the best rates, while lower scores result in higher rates or may make it harder to get approved. Improving your credit score before applying can save you significant money." },
          { question: "Should I choose a shorter or longer loan term?", answer: "A shorter loan term means higher monthly payments but significantly less total interest paid. A longer term lowers monthly payments but costs more overall. Choose based on your monthly budget, financial goals, and how quickly you want to be debt-free." },
        ]}
      />
    </Layout>
  );
}
