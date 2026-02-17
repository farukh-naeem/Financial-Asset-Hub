import { useState, useMemo } from "react";
import { usePageTitle } from "@/hooks/use-page-title";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout";
import { CalculatorLayout } from "@/components/calculator-layout";
import { CalculatorInput } from "@/components/calculator-input";
import { ResultCard } from "@/components/result-card";
import { formatCurrency } from "@/lib/calculator-data";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";

const COLORS = ["hsl(214, 95%, 42%)", "hsl(142, 76%, 38%)", "hsl(33, 95%, 45%)", "hsl(283, 75%, 42%)"];

export default function CreditScoreCalculator() {
  usePageTitle("Credit Score Estimator | Calculate Finance", "Estimate your credit score range based on key financial factors. Understand what impacts your FICO score and how to improve it.");
  const [paymentHistory, setPaymentHistory] = useState("excellent");
  const [utilization, setUtilization] = useState(25);
  const [historyLength, setHistoryLength] = useState("7-15");
  const [numAccounts, setNumAccounts] = useState("8");
  const [hardInquiries, setHardInquiries] = useState("1");
  const [derogatoryMarks, setDerogatoryMarks] = useState("none");

  const results = useMemo(() => {
    const paymentScores: Record<string, number> = { excellent: 95, good: 80, fair: 60, poor: 30 };
    const historyScores: Record<string, number> = { "<1": 20, "1-3": 40, "3-7": 65, "7-15": 85, "15+": 95 };
    const derogatoryScores: Record<string, number> = { none: 100, "1": 60, "2-3": 30, "4+": 10 };

    const paymentScore = paymentScores[paymentHistory] || 50;

    let utilizationScore = 100;
    if (utilization <= 10) utilizationScore = 100;
    else if (utilization <= 30) utilizationScore = 85;
    else if (utilization <= 50) utilizationScore = 60;
    else if (utilization <= 75) utilizationScore = 35;
    else utilizationScore = 15;

    const historyScore = historyScores[historyLength] || 50;

    const accounts = parseInt(numAccounts) || 0;
    let creditMixScore = 30;
    if (accounts >= 10) creditMixScore = 90;
    else if (accounts >= 6) creditMixScore = 80;
    else if (accounts >= 3) creditMixScore = 60;
    else if (accounts >= 1) creditMixScore = 40;

    const inquiries = parseInt(hardInquiries) || 0;
    let newCreditScore = 100;
    if (inquiries === 0) newCreditScore = 100;
    else if (inquiries === 1) newCreditScore = 85;
    else if (inquiries <= 3) newCreditScore = 65;
    else if (inquiries <= 5) newCreditScore = 40;
    else newCreditScore = 20;

    const derogatoryPenalty = derogatoryScores[derogatoryMarks] || 50;
    const adjustedPayment = paymentScore * (derogatoryPenalty / 100);

    const weightedScore =
      adjustedPayment * 0.35 +
      utilizationScore * 0.30 +
      historyScore * 0.15 +
      creditMixScore * 0.10 +
      newCreditScore * 0.10;

    const estimatedScore = Math.round(300 + (weightedScore / 100) * 550);
    const scoreLow = Math.max(300, estimatedScore - 30);
    const scoreHigh = Math.min(850, estimatedScore + 30);

    let rating = "Poor";
    let ratingColor = "text-red-600 dark:text-red-400";
    if (estimatedScore >= 750) { rating = "Excellent"; ratingColor = "text-green-600 dark:text-green-400"; }
    else if (estimatedScore >= 700) { rating = "Good"; ratingColor = "text-blue-600 dark:text-blue-400"; }
    else if (estimatedScore >= 650) { rating = "Fair"; ratingColor = "text-amber-600 dark:text-amber-400"; }

    const factorData = [
      { name: "Payment History", weight: 35, score: Math.round(adjustedPayment), fill: COLORS[0] },
      { name: "Credit Utilization", weight: 30, score: Math.round(utilizationScore), fill: COLORS[1] },
      { name: "History Length", weight: 15, score: Math.round(historyScore), fill: COLORS[2] },
      { name: "Credit Mix", weight: 10, score: Math.round(creditMixScore), fill: COLORS[3] },
      { name: "New Credit", weight: 10, score: Math.round(newCreditScore), fill: "hsl(350, 75%, 42%)" },
    ];

    return { estimatedScore, scoreLow, scoreHigh, rating, ratingColor, factorData };
  }, [paymentHistory, utilization, historyLength, numAccounts, hardInquiries, derogatoryMarks]);

  const inputSection = (
    <Card>
      <CardContent className="p-4 md:p-5 space-y-4">
        <div className="space-y-1.5">
          <Label className="text-sm font-medium">Payment History</Label>
          <Select value={paymentHistory} onValueChange={setPaymentHistory}>
            <SelectTrigger data-testid="select-payment-history">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="excellent">Excellent - Always on time</SelectItem>
              <SelectItem value="good">Good - Rarely late</SelectItem>
              <SelectItem value="fair">Fair - Occasional late payments</SelectItem>
              <SelectItem value="poor">Poor - Frequent late payments</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label className="text-sm font-medium">Credit Utilization: {utilization}%</Label>
          <Slider
            value={[utilization]}
            onValueChange={(v) => setUtilization(v[0])}
            min={0}
            max={100}
            step={1}
            data-testid="slider-utilization"
          />
          <p className="text-xs text-muted-foreground">Percentage of available credit you are using</p>
        </div>
        <div className="space-y-1.5">
          <Label className="text-sm font-medium">Length of Credit History</Label>
          <Select value={historyLength} onValueChange={setHistoryLength}>
            <SelectTrigger data-testid="select-history-length">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="<1">Less than 1 year</SelectItem>
              <SelectItem value="1-3">1 - 3 years</SelectItem>
              <SelectItem value="3-7">3 - 7 years</SelectItem>
              <SelectItem value="7-15">7 - 15 years</SelectItem>
              <SelectItem value="15+">15+ years</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <CalculatorInput id="num-accounts" label="Number of Credit Accounts" value={numAccounts} onChange={setNumAccounts} tooltip="Total number of open credit accounts (cards, loans, etc.)" />
        <CalculatorInput id="hard-inquiries" label="Recent Hard Inquiries (last 2 years)" value={hardInquiries} onChange={setHardInquiries} tooltip="Number of hard credit pulls in the past 24 months" />
        <div className="space-y-1.5">
          <Label className="text-sm font-medium">Derogatory Marks</Label>
          <Select value={derogatoryMarks} onValueChange={setDerogatoryMarks}>
            <SelectTrigger data-testid="select-derogatory-marks">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">None</SelectItem>
              <SelectItem value="1">1</SelectItem>
              <SelectItem value="2-3">2 - 3</SelectItem>
              <SelectItem value="4+">4 or more</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );

  const resultSection = (
    <div className="space-y-4">
      <Card>
        <CardContent className="p-4 md:p-5">
          <h3 className="text-sm font-medium text-muted-foreground mb-1">Estimated Credit Score Range</h3>
          <p className="text-xs text-muted-foreground mb-3">This is an estimate only and may differ from your actual FICO score.</p>
          <div className="text-center py-3">
            <span className="text-3xl md:text-4xl font-bold tabular-nums" data-testid="text-score-range">
              {results.scoreLow} - {results.scoreHigh}
            </span>
            <div className="mt-2">
              <Badge variant="secondary" className={`${results.ratingColor} text-sm`} data-testid="text-score-rating">
                {results.rating}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
      <ResultCard
        title="Factor Breakdown (Score out of 100)"
        items={results.factorData.map((f) => ({
          label: `${f.name} (${f.weight}%)`,
          value: `${f.score}/100`,
          testId: `text-factor-${f.name.toLowerCase().replace(/\s+/g, "-")}`,
        }))}
      />
    </div>
  );

  const chartSection = (
    <Card>
      <CardContent className="p-4">
        <h3 className="text-sm font-medium text-muted-foreground mb-3">FICO Factor Weights</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={results.factorData} layout="vertical" margin={{ left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" tickFormatter={(v) => `${v}%`} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" width={110} />
            <RechartsTooltip
              formatter={(value: number, name: string) => [`${value}%`, name]}
              contentStyle={{ borderRadius: "8px", border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }}
            />
            <Bar dataKey="weight" radius={[0, 4, 4, 0]} name="Weight">
              {results.factorData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );

  return (
    <Layout>
      <CalculatorLayout
        title="Credit Score Calculator"
        description="Estimate your credit score range based on key financial factors. This is an estimator — your actual score may vary based on your full credit report."
        categoryName="Personal Finance"
        categorySlug="personal-finance-calculators"
        inputSection={inputSection}
        resultSection={resultSection}
        chartSection={chartSection}
        formulaExplanation={`This credit score estimator uses a weighted scoring model based on the five factors that FICO uses to calculate credit scores:

1. Payment History (35%) — Whether you have paid past credit accounts on time. This is the single most important factor.

2. Credit Utilization (30%) — The ratio of your current credit card balances to your credit limits. Lower utilization is better, with under 30% considered good and under 10% considered excellent.

3. Length of Credit History (15%) — How long your credit accounts have been open. A longer credit history generally improves your score.

4. Credit Mix (10%) — The variety of credit accounts you have, including credit cards, installment loans, mortgages, and retail accounts.

5. New Credit (10%) — The number of recently opened accounts and hard inquiries. Opening several new accounts in a short period can indicate higher risk.

The estimator assigns a score from 0-100 for each factor based on your inputs, applies the FICO weights, and maps the weighted total to the 300-850 FICO score range. Derogatory marks (collections, bankruptcies, etc.) reduce your payment history score significantly.

Important: This is an estimate only. Actual FICO scores are calculated using proprietary algorithms with detailed credit bureau data that this tool cannot replicate. Use this as a general guide to understand your credit health.`}
        exampleCalculation={`Payment History: Excellent (score: 95/100)
Credit Utilization: 25% (score: 85/100)
History Length: 7-15 years (score: 85/100)
Number of Accounts: 8 (score: 80/100)
Hard Inquiries: 1 (score: 85/100)
Derogatory Marks: None (no penalty)

Weighted Score Calculation:
Payment: 95 × 0.35 = 33.25
Utilization: 85 × 0.30 = 25.50
History: 85 × 0.15 = 12.75
Credit Mix: 80 × 0.10 = 8.00
New Credit: 85 × 0.10 = 8.50
Total Weighted Score: 88.00/100

Estimated FICO Score: 300 + (88/100 × 550) = 784
Estimated Range: 754 - 814
Rating: Excellent`}
        longFormContent={`Your credit score is a three-digit number that represents your creditworthiness to lenders, landlords, and other entities. It is one of the most important numbers in your financial life, influencing your ability to borrow money, the interest rates you pay, and sometimes even your employment prospects.

FICO scores, created by the Fair Isaac Corporation, are the most widely used credit scores in the United States. They range from 300 to 850, with higher scores indicating lower credit risk. About 90% of top lenders use FICO scores when making lending decisions, making it the standard benchmark for creditworthiness.

Payment history is the most heavily weighted factor at 35% of your total score. Lenders want to know whether you have reliably paid your bills on time. Even a single missed payment can significantly impact your score, and the effect is greater for people with otherwise clean histories. Late payments, collections, bankruptcies, and foreclosures all fall under this category.

Credit utilization, accounting for 30% of your score, measures how much of your available credit you are using. If you have a credit card with a $10,000 limit and a $3,000 balance, your utilization is 30%. Most credit scoring experts recommend keeping utilization below 30%, and ideally below 10%, for the best impact on your score. This factor can change quickly as you pay down or accumulate balances.

The length of your credit history makes up 15% of your score. This factor considers the age of your oldest account, the age of your newest account, and the average age of all your accounts. Generally, a longer credit history provides more data points for scoring models and tends to improve your score. This is one reason why financial advisors often suggest keeping old accounts open even if you rarely use them.

Credit mix contributes 10% to your FICO score. Having a variety of credit types — such as credit cards, auto loans, student loans, and mortgages — shows lenders that you can manage different types of credit responsibly. You do not need to have every type of account, but having a mix can help your score. Opening accounts solely to improve your credit mix is generally not recommended if it means taking on unnecessary debt.

New credit accounts for 10% of your score. Each time you apply for credit, a hard inquiry appears on your credit report and may slightly lower your score. Opening several new accounts in a short period can signal financial stress to lenders. However, rate shopping for a mortgage or auto loan within a 14 to 45 day window typically counts as a single inquiry.

Improving your credit score takes time and consistent financial behavior. The most impactful steps you can take are paying all bills on time, reducing credit card balances to lower your utilization ratio, avoiding unnecessary new credit applications, and keeping old accounts open. Checking your credit reports regularly for errors and disputing any inaccuracies with the credit bureaus is also essential.

Understanding the factors that influence your score empowers you to make strategic financial decisions. While this estimator provides a useful approximation, obtaining your actual FICO score from one of the three major credit bureaus — Equifax, Experian, and TransUnion — gives you the most accurate picture of your credit health. Many banks and credit card companies now provide free FICO score access to their customers.`}
        faqs={[
          { question: "What is a good credit score?", answer: "FICO scores range from 300 to 850. Generally, 750 and above is considered excellent, 700-749 is good, 650-699 is fair, and below 650 is considered poor. A score of 700 or higher will qualify you for competitive interest rates on most loan products." },
          { question: "How often does my credit score change?", answer: "Your credit score can change every time new information is reported to the credit bureaus, which typically happens monthly. Paying down a credit card balance, opening a new account, or missing a payment can all cause your score to change. Significant changes are usually reflected within 30 to 45 days." },
          { question: "Does checking my own credit score lower it?", answer: "No. Checking your own credit score or credit report is a soft inquiry and does not affect your score at all. Only hard inquiries from lenders when you apply for credit can potentially lower your score, typically by a few points for a short period." },
          { question: "How long do negative items stay on my credit report?", answer: "Most negative items remain on your credit report for 7 years from the date of the first delinquency. Bankruptcies can stay for 7 to 10 years depending on the type. Hard inquiries remain for 2 years but only affect your score for about 12 months. As negative items age, their impact on your score diminishes." },
          { question: "How accurate is this credit score estimator?", answer: "This estimator provides a general approximation based on FICO factor weights, but it cannot replicate the exact proprietary algorithms used by FICO. Your actual score depends on detailed credit bureau data including specific payment dates, account ages, balance-to-limit ratios on individual cards, and many other nuanced factors. Use this as a directional guide, not an exact score." },
        ]}
      />
    </Layout>
  );
}