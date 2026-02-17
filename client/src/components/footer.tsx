import { Link } from "wouter";
import { Calculator } from "lucide-react";
import { categories } from "@/lib/calculator-data";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="relative flex items-center justify-center w-7 h-7 rounded-md bg-primary text-primary-foreground">
                <span className="font-bold text-xs tracking-tight leading-none">CF</span>
                <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-sm bg-primary/80 flex items-center justify-center">
                  <Calculator className="h-1.5 w-1.5" />
                </div>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-bold text-sm tracking-tight">Calculate</span>
                <span className="text-[9px] text-muted-foreground font-medium tracking-widest uppercase">Finance</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Free online financial calculators for mortgages, loans, investments, retirement, and more.
            </p>
          </div>

          <div>
            <h3 className="font-medium text-sm mb-3">Calculators</h3>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/${cat.slug}`}>
                    <span className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors" data-testid={`link-footer-${cat.id}`}>
                      {cat.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-medium text-sm mb-3">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/blog">
                  <span className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors" data-testid="link-footer-blog">Blog</span>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <span className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors" data-testid="link-footer-about">About Us</span>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <span className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors" data-testid="link-footer-contact">Contact</span>
                </Link>
              </li>
              <li>
                <Link href="/privacy">
                  <span className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors" data-testid="link-footer-privacy">Privacy Policy</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium text-sm mb-3">Disclaimer</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              The calculators provided on this website are for informational and educational purposes only. Results are estimates and should not be considered financial advice. Please consult a qualified financial advisor for personalized guidance.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t">
          <p className="text-xs text-muted-foreground text-center">
            &copy; {new Date().getFullYear()} Calculate Finance. All rights reserved. For informational purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
}
