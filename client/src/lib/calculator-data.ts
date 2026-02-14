import { Home, Landmark, TrendingUp, PiggyBank, Receipt, Wallet, Calculator, Percent, DollarSign, BarChart3 } from "lucide-react";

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
    ],
  },
  {
    id: "retirement",
    name: "Retirement Calculators",
    slug: "retirement-calculators",
    description: "Plan for a comfortable retirement by projecting savings growth, estimating income needs, and setting achievable goals.",
    icon: PiggyBank,
    calculators: [
      {
        id: "retirement-savings",
        name: "Retirement Savings Calculator",
        slug: "retirement-savings-calculator",
        description: "Estimate how much you need to save for retirement. Project your savings growth and determine if you're on track to meet your retirement goals.",
        shortDescription: "Plan and project your retirement savings growth",
        category: "Retirement Calculators",
        categorySlug: "retirement-calculators",
        icon: PiggyBank,
      },
    ],
  },
  {
    id: "personal-finance",
    name: "Personal Finance",
    slug: "personal-finance-calculators",
    description: "Manage your personal finances with tools for savings goals, budgeting, and financial planning.",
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
