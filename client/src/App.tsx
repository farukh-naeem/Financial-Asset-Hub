import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import CategoryPage from "@/pages/category";
import MortgageCalculator from "@/pages/mortgage-calculator";
import LoanPaymentCalculator from "@/pages/loan-payment-calculator";
import LoanRepaymentCalculator from "@/pages/loan-repayment-calculator";
import CarLoanCalculator from "@/pages/car-loan-calculator";
import CompoundInterestCalculator from "@/pages/compound-interest-calculator";
import InvestmentReturnCalculator from "@/pages/investment-return-calculator";
import RetirementSavingsCalculator from "@/pages/retirement-savings-calculator";
import CollegeSavingsCalculator from "@/pages/college-savings-calculator";
import SimpleSavingsCalculator from "@/pages/simple-savings-calculator";
import SavingsGoalCalculator from "@/pages/savings-goal-calculator";
import DebtToIncomeCalculator from "@/pages/debt-to-income-calculator";
import CreditScoreCalculator from "@/pages/credit-score-calculator";
import TaxCalculator from "@/pages/tax-calculator";
import BlogList from "@/pages/blog";
import BlogPostPage from "@/pages/blog-post";
import AdminLogin from "@/pages/admin-login";
import AdminDashboard from "@/pages/admin-dashboard";
import About from "@/pages/about";
import Contact from "@/pages/contact";
import Privacy from "@/pages/privacy";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/mortgage-calculator" component={MortgageCalculator} />
      <Route path="/loan-payment-calculator" component={LoanPaymentCalculator} />
      <Route path="/loan-repayment-calculator" component={LoanRepaymentCalculator} />
      <Route path="/car-loan-calculator" component={CarLoanCalculator} />
      <Route path="/compound-interest-calculator" component={CompoundInterestCalculator} />
      <Route path="/investment-return-calculator" component={InvestmentReturnCalculator} />
      <Route path="/retirement-savings-calculator" component={RetirementSavingsCalculator} />
      <Route path="/college-savings-calculator" component={CollegeSavingsCalculator} />
      <Route path="/simple-savings-calculator" component={SimpleSavingsCalculator} />
      <Route path="/savings-goal-calculator" component={SavingsGoalCalculator} />
      <Route path="/debt-to-income-calculator" component={DebtToIncomeCalculator} />
      <Route path="/credit-score-calculator" component={CreditScoreCalculator} />
      <Route path="/tax-calculator" component={TaxCalculator} />
      <Route path="/mortgage-calculators" component={CategoryPage} />
      <Route path="/loan-calculators" component={CategoryPage} />
      <Route path="/investment-calculators" component={CategoryPage} />
      <Route path="/retirement-calculators" component={CategoryPage} />
      <Route path="/personal-finance-calculators" component={CategoryPage} />
      <Route path="/blog" component={BlogList} />
      <Route path="/blog/:slug" component={BlogPostPage} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin" component={AdminDashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
