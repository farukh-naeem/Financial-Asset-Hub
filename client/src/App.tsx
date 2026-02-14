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
import CompoundInterestCalculator from "@/pages/compound-interest-calculator";
import RetirementSavingsCalculator from "@/pages/retirement-savings-calculator";
import SimpleSavingsCalculator from "@/pages/simple-savings-calculator";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/mortgage-calculator" component={MortgageCalculator} />
      <Route path="/loan-payment-calculator" component={LoanPaymentCalculator} />
      <Route path="/compound-interest-calculator" component={CompoundInterestCalculator} />
      <Route path="/retirement-savings-calculator" component={RetirementSavingsCalculator} />
      <Route path="/simple-savings-calculator" component={SimpleSavingsCalculator} />
      <Route path="/mortgage-calculators" component={CategoryPage} />
      <Route path="/loan-calculators" component={CategoryPage} />
      <Route path="/investment-calculators" component={CategoryPage} />
      <Route path="/retirement-calculators" component={CategoryPage} />
      <Route path="/personal-finance-calculators" component={CategoryPage} />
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
