import { Home, Landmark, TrendingUp, PiggyBank, Wallet, Calculator, Car, GraduationCap, Target, Receipt, BarChart3, Scale, CreditCard, Percent } from "lucide-react";

export interface CalculatorInfo {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  category: string;
  categorySlug: string;
  icon: typeof Calculator;
}

export interface CategoryInfo {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: typeof Calculator;
  calculators: CalculatorInfo[];
}

export const categories: CategoryInfo[] = [
  {
    id: "mortgage",
    name: "Mortgage & Real Estate",
    slug: "mortgage-calculators",
    description: "Calculate mortgage payments, compare rates, and plan your home purchase with our comprehensive mortgage tools.",
    icon: Home,
    calculators: [
      {
        id: "mortgage",
        name: "Mortgage Calculator",
        slug: "mortgage-calculator",
        description: "Calculate your monthly mortgage payment including principal, interest, taxes, and insurance. Plan your home purchase with our detailed amortization schedule.",
        shortDescription: "Calculate monthly mortgage payments with taxes and insurance",
        category: "Mortgage & Real Estate",
        categorySlug: "mortgage-calculators",
        icon: Home,
      },
    ],
  },
  {
    id: "loan",
    name: "Loan Calculators",
    slug: "loan-calculators",
    description: "Calculate loan payments, compare interest rates, and understand the true cost of borrowing with our loan tools.",
    icon: Landmark,
    calculators: [
      {
        id: "loan-payment",
        name: "Loan Payment Calculator",
        slug: "loan-payment-calculator",
        description: "Calculate your monthly loan payment and total interest paid over the life of any loan. Compare different loan terms and interest rates.",
        shortDescription: "Calculate monthly payments for any type of loan",
        category: "Loan Calculators",
        categorySlug: "loan-calculators",
        icon: Landmark,
      },
      {
        id: "loan-repayment",
        name: "Loan Repayment Calculator",
        slug: "loan-repayment-calculator",
        description: "Plan your loan payoff strategy with extra payments. See how additional monthly or one-time payments reduce your total interest and shorten your loan term.",
        shortDescription: "Plan early payoff with extra payments",
        category: "Loan Calculators",
        categorySlug: "loan-calculators",
        icon: Percent,
      },
      {
        id: "car-loan",
        name: "Car Loan Calculator",
        slug: "car-loan-calculator",
        description: "Calculate monthly car payments including price, down payment, trade-in value, sales tax, and dealer fees. Compare financing options for your next vehicle.",
        shortDescription: "Calculate monthly auto loan payments",
        category: "Loan Calculators",
        categorySlug: "loan-calculators",
        icon: Car,
      },
    ],
  },
  {
    id: "investment",
    name: "Investment Calculators",
    slug: "investment-calculators",
    description: "Project investment growth, compare returns, and make informed investment decisions with our financial tools.",
    icon: TrendingUp,
    calculators: [
      {
        id: "compound-interest",
        name: "Compound Interest Calculator",
        slug: "compound-interest-calculator",
        description: "See how your money grows over time with the power of compound interest. Visualize the impact of regular contributions and different compounding frequencies.",
        shortDescription: "Calculate how your investments grow with compound interest",
        category: "Investment Calculators",
        categorySlug: "investment-calculators",
        icon: TrendingUp,
      },
      {
        id: "investment-return",
        name: "Investment Return Calculator",
        slug: "investment-return-calculator",
        description: "Calculate your total return on investment, annualized returns, and gain or loss. Compare the performance of different investments side by side.",
        shortDescription: "Calculate ROI and annualized returns",
        category: "Investment Calculators",
        categorySlug: "investment-calculators",
        icon: BarChart3,
      },
    ],
  },
  {
    id: "retirement",
    name: "Retirement & Education",
    slug: "retirement-calculators",
    description: "Plan for a comfortable retirement and future education costs by projecting savings growth and setting achievable goals.",
    icon: PiggyBank,
    calculators: [
      {
        id: "retirement-savings",
        name: "Retirement Savings Calculator",
        slug: "retirement-savings-calculator",
        description: "Estimate how much you need to save for retirement. Project your savings growth and determine if you're on track to meet your retirement goals.",
        shortDescription: "Plan and project your retirement savings growth",
        category: "Retirement & Education",
        categorySlug: "retirement-calculators",
        icon: PiggyBank,
      },
      {
        id: "college-savings",
        name: "College Savings Calculator",
        slug: "college-savings-calculator",
        description: "Estimate how much you need to save for college tuition. Account for education cost inflation and project your 529 plan or savings growth over time.",
        shortDescription: "Plan and project college savings needs",
        category: "Retirement & Education",
        categorySlug: "retirement-calculators",
        icon: GraduationCap,
      },
    ],
  },
  {
    id: "personal-finance",
    name: "Personal Finance",
    slug: "personal-finance-calculators",
    description: "Manage your personal finances with tools for savings goals, budgeting, credit health, tax estimates, and financial planning.",
    icon: Wallet,
    calculators: [
      {
        id: "simple-savings",
        name: "Simple Savings Calculator",
        slug: "simple-savings-calculator",
        description: "Calculate how your savings will grow with regular deposits and interest. Set goals and find out how long it takes to reach them.",
        shortDescription: "Calculate savings growth with regular deposits",
        category: "Personal Finance",
        categorySlug: "personal-finance-calculators",
        icon: Wallet,
      },
      {
        id: "savings-goal",
        name: "Savings Goal Calculator",
        slug: "savings-goal-calculator",
        description: "Set a savings target and find out exactly how much you need to save each month to reach it, or how long it will take at your current savings rate.",
        shortDescription: "Calculate monthly savings needed for your goal",
        category: "Personal Finance",
        categorySlug: "personal-finance-calculators",
        icon: Target,
      },
      {
        id: "debt-to-income",
        name: "Debt-to-Income Calculator",
        slug: "debt-to-income-calculator",
        description: "Calculate your debt-to-income ratio to understand your borrowing capacity. Lenders use this key metric to evaluate loan applications.",
        shortDescription: "Calculate your DTI ratio for loan eligibility",
        category: "Personal Finance",
        categorySlug: "personal-finance-calculators",
        icon: Scale,
      },
      {
        id: "credit-score",
        name: "Credit Score Calculator",
        slug: "credit-score-calculator",
        description: "Estimate your credit score range based on key financial factors. Understand what impacts your score and get tips to improve it.",
        shortDescription: "Estimate your credit score range",
        category: "Personal Finance",
        categorySlug: "personal-finance-calculators",
        icon: CreditCard,
      },
      {
        id: "tax-calculator",
        name: "Tax Calculator",
        slug: "tax-calculator",
        description: "Estimate your federal income tax based on filing status, income, and deductions. See your effective tax rate and marginal bracket.",
        shortDescription: "Estimate federal income tax and effective rate",
        category: "Personal Finance",
        categorySlug: "personal-finance-calculators",
        icon: Receipt,
      },
    ],
  },
];

export function getAllCalculators(): CalculatorInfo[] {
  return categories.flatMap((cat) => cat.calculators);
}

export function getCalculatorBySlug(slug: string): CalculatorInfo | undefined {
  return getAllCalculators().find((calc) => calc.slug === slug);
}

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return categories.find((cat) => cat.slug === slug);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPercent(value: number): string {
  return `${value.toFixed(2)}%`;
}
