import { useState, useMemo } from "react";
import { usePageTitle } from "@/hooks/use-page-title";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout";
import { CalculatorLayout } from "@/components/calculator-layout";
import { CalculatorInput } from "@/components/calculator-input";
import { ResultCard } from "@/components/result-card";
import { formatCurrency } from "@/lib/calculator-data";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from "recharts";

const COLORS = ["hsl(214, 95%, 42%)", "hsl(142, 76%, 38%)", "hsl(33, 95%, 45%)", "hsl(283, 75%, 42%)"];

export default function CarLoanCalculator() {
  usePageTitle("Car Loan Calculator | Calculate Finance", "Calculate your monthly car payment including price, down payment, trade-in value, and sales tax. Compare auto financing options.");
  const [vehiclePrice, setVehiclePrice] = useState("35000");
  const [downPayment, setDownPayment] = useState("5000");
  const [tradeInValue, setTradeInValue] = useState("0");
  const [salesTaxRate, setSalesTaxRate] = useState("7");
  const [loanTerm, setLoanTerm] = useState("5");
  const [interestRate, setInterestRate] = useState("6.5");

  const results = useMemo(() => {
    const price = parseFloat(vehiclePrice) || 0;
    const down = parseFloat(downPayment) || 0;
    const tradeIn = parseFloat(tradeInValue) || 0;
    const taxRate = (parseFloat(salesTaxRate) || 0) / 100;
    const monthlyRate = (parseFloat(interestRate) || 0) / 100 / 12;
    const numPayments = (parseFloat(loanTerm) || 0) * 12;

    const taxableAmount = Math.max(0, price - tradeIn);
    const salesTax = taxableAmount * taxRate;
    const amountFinanced = Math.max(0, price - down - tradeIn + salesTax);

    if (amountFinanced <= 0 || monthlyRate <= 0 || numPayments <= 0) {
      return { monthlyPayment: 0, amountFinanced: 0, totalInterest: 0, totalCost: 0, salesTax: 0, pieData: [], yearlyData: [] };
    }

    const monthlyPayment = (amountFinanced * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
    const totalPaid = monthlyPayment * numPayments;
    const totalInterest = totalPaid - amountFinanced;
    const totalCost = totalPaid + down + tradeIn;

    const pieData = [
      { name: "Principal", value: Math.round(amountFinanced) },
      { name: "Interest", value: Math.round(totalInterest) },
      { name: "Sales Tax", value: Math.round(salesTax) },
    ].filter((d) => d.value > 0);

    let balance = amountFinanced;
    const yearlyData: Array<{ year: number; principal: number; interest: number }> = [];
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
      yearlyData.push({ year, principal: Math.round(yearPrincipal), interest: Math.round(yearInterest) });
    }

    return { monthlyPayment, amountFinanced, totalInterest, totalCost, salesTax, pieData, yearlyData };
  }, [vehiclePrice, downPayment, tradeInValue, salesTaxRate, loanTerm, interestRate]);

  const inputSection = (
    <Card>
      <CardContent className="p-4 md:p-5 space-y-4">
        <CalculatorInput id="vehicle-price" label="Vehicle Price" value={vehiclePrice} onChange={setVehiclePrice} prefix="$" tooltip="The total purchase price of the vehicle" />
        <CalculatorInput id="down-payment" label="Down Payment" value={downPayment} onChange={setDownPayment} prefix="$" tooltip="Cash paid upfront toward the vehicle" />
        <CalculatorInput id="trade-in-value" label="Trade-in Value" value={tradeInValue} onChange={setTradeInValue} prefix="$" tooltip="Value of your current vehicle if trading it in" />
        <CalculatorInput id="sales-tax-rate" label="Sales Tax Rate" value={salesTaxRate} onChange={setSalesTaxRate} suffix="%" tooltip="State and local sales tax rate" step={0.1} />
        <CalculatorInput id="loan-term" label="Loan Term (years)" value={loanTerm} onChange={setLoanTerm} tooltip="Length of the auto loan in years" />
        <CalculatorInput id="interest-rate" label="Interest Rate" value={interestRate} onChange={setInterestRate} suffix="%" tooltip="Annual interest rate on the auto loan" step={0.1} />
      </CardContent>
    </Card>
  );

  const resultSection = (
    <div className="space-y-4">
      <ResultCard
        title="Car Loan Results"
        items={[
          { label: "Monthly Payment", value: formatCurrency(results.monthlyPayment), highlight: true, testId: "text-monthly-payment" },
          { label: "Total Amount Financed", value: formatCurrency(results.amountFinanced), testId: "text-amount-financed" },
          { label: "Total Interest", value: formatCurrency(results.totalInterest), testId: "text-total-interest" },
          { label: "Total Cost of Vehicle", value: formatCurrency(results.totalCost), testId: "text-total-cost" },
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
          <h3 className="text-sm font-medium text-muted-foreground mb-3">Yearly Principal vs Interest</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={results.yearlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} stroke="hsl(var(--muted-foreground))" />
              <RechartsTooltip formatter={(value: number) => formatCurrency(value)} contentStyle={{ borderRadius: "8px", border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }} />
              <Bar dataKey="principal" stackId="a" fill={COLORS[0]} name="Principal" radius={[0, 0, 0, 0]} />
              <Bar dataKey="interest" stackId="a" fill={COLORS[2]} name="Interest" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <Layout>
      <CalculatorLayout
        title="Car Loan Calculator"
        description="Calculate your monthly car payment including price, down payment, trade-in value, and sales tax. Compare auto financing options."
        categoryName="Loan Calculators"
        categorySlug="loan-calculators"
        inputSection={inputSection}
        resultSection={resultSection}
        chartSection={chartSection}
        formulaExplanation={`The car loan payment is calculated using the standard amortization formula:

M = P × [r(1+r)^n] / [(1+r)^n - 1]

Where:
M = Monthly payment
P = Amount financed (vehicle price - down payment - trade-in + sales tax)
r = Monthly interest rate (annual rate / 12)
n = Total number of payments (years × 12)

The amount financed includes the sales tax, which is calculated on the vehicle price minus the trade-in value (in most states). The down payment and trade-in value are subtracted from the purchase price before adding tax to determine the total financed amount.

Each monthly payment consists of a principal portion and an interest portion. Early in the loan, most of the payment covers interest. Over time, as the balance decreases, more of each payment goes toward reducing the principal.`}
        exampleCalculation={`Vehicle Price: $35,000
Down Payment: $5,000
Trade-in Value: $0
Sales Tax Rate: 7%
Loan Term: 5 years (60 months)
Interest Rate: 6.5%

Taxable Amount: $35,000 - $0 = $35,000
Sales Tax: $35,000 × 7% = $2,450
Amount Financed: $35,000 - $5,000 - $0 + $2,450 = $32,450

Monthly Rate: 6.5% / 12 = 0.5417%
Monthly Payment = $32,450 × [0.005417 × (1.005417)^60] / [(1.005417)^60 - 1]
Monthly Payment = $634.72

Total Paid: $634.72 × 60 = $38,083.20
Total Interest: $38,083.20 - $32,450 = $5,633.20
Total Cost: $38,083.20 + $5,000 = $43,083.20`}
        longFormContent={`Purchasing a vehicle is one of the largest financial decisions most people make after buying a home. Understanding how car loans work and the factors that influence your total cost can help you negotiate better terms and make a more informed buying decision.

The total cost of a vehicle extends well beyond the sticker price. Sales tax, interest charges, dealer fees, and other costs can add thousands to your final bill. This calculator helps you see the complete financial picture before you sign any paperwork.

Your down payment is one of the most important factors in determining your monthly payment and total loan cost. A larger down payment means borrowing less, which results in lower monthly payments and less interest paid over the life of the loan. Financial experts typically recommend putting down at least 20% of the vehicle price to avoid being upside down on the loan — owing more than the vehicle is worth.

Trade-in value can function similarly to a down payment by reducing the amount you need to finance. Research your current vehicle's market value using resources like Kelley Blue Book or Edmunds before visiting a dealership. Knowing your car's worth gives you negotiating leverage and helps you evaluate trade-in offers accurately.

Interest rates on auto loans vary significantly based on your credit score, loan term, and the age of the vehicle. New car loans typically carry lower rates than used car loans. Borrowers with excellent credit (750+) can often secure rates 2-3 percentage points lower than those with average credit. Even a small difference in interest rate can save hundreds or thousands over a 5-year loan.

The loan term directly affects both your monthly payment and total interest cost. Shorter terms like 36 or 48 months result in higher monthly payments but significantly less total interest. Longer terms of 72 or 84 months lower the monthly payment but increase the total cost and the risk of negative equity. Most financial advisors recommend keeping auto loan terms at 60 months or less.

Sales tax on vehicle purchases varies by state and locality. Some states apply tax to the full vehicle price, while others only tax the difference between the purchase price and trade-in value. Understanding your local tax rules can help you accurately estimate the total cost and potentially save money by timing your purchase or trade-in strategically.

Pre-approval from your bank or credit union before visiting a dealership gives you significant advantages. You will know your budget, have a benchmark rate to compare against dealer financing, and can negotiate from a position of strength. Dealer financing may sometimes offer promotional rates, especially on new vehicles, but compare the total cost carefully.

Consider the total cost of ownership beyond the loan payment. Insurance premiums, fuel costs, maintenance, and depreciation all contribute to the true cost of vehicle ownership. A less expensive vehicle with lower insurance and maintenance costs may be a better financial decision than stretching your budget for a more expensive model.

Beyond the purchase price, factor in registration fees, title fees, and any dealer-added accessories or protection packages. These extras can add hundreds or thousands to your total cost. Evaluate each add-on critically and remember that many dealer-offered products like extended warranties and paint protection can often be purchased independently for less.`}
        faqs={[
          { question: "How much should I put down on a car?", answer: "Financial experts recommend a down payment of at least 20% for new cars and 10% for used cars. A larger down payment reduces your loan amount, lowers monthly payments, and decreases the risk of being upside down on the loan (owing more than the vehicle is worth). It also typically qualifies you for better interest rates." },
          { question: "Should I finance through the dealer or my bank?", answer: "Compare both options. Get pre-approved by your bank or credit union first to establish a baseline rate. Then compare the dealer's offer. Dealers sometimes offer manufacturer-subsidized rates (like 0% or 1.9%) on new vehicles that beat bank rates. For used vehicles, bank or credit union financing is often cheaper than dealer financing." },
          { question: "How does my credit score affect my car loan rate?", answer: "Credit score is a major factor in auto loan rates. Excellent credit (750+) may qualify for rates as low as 3-5%, while poor credit (below 600) could result in rates of 15% or higher. Improving your credit score before applying can save thousands over the loan term. Even a 2% difference in rate on a $30,000 loan saves over $1,500 in interest." },
          { question: "Is a longer loan term better for lower payments?", answer: "A longer term (72-84 months) does lower monthly payments, but it significantly increases total interest paid and extends the period during which you may owe more than the car is worth. A 60-month or shorter term is generally recommended to balance affordable payments with reasonable total cost. Only extend the term if absolutely necessary for your budget." },
          { question: "Should I pay off my car loan early?", answer: "Paying off your car loan early saves interest and frees up monthly cash flow. Check your loan agreement for prepayment penalties first (most auto loans do not have them). If your loan has a low interest rate, you might consider investing extra money instead, but the guaranteed savings from paying off debt is often the safer choice." },
        ]}
      />
    </Layout>
  );
}