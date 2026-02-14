import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Calculator, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { categories } from "@/lib/calculator-data";

export function Navigation() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto flex h-14 items-center justify-between gap-4 px-4 md:px-6">
        <Link href="/" data-testid="link-home">
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="flex items-center justify-center w-8 h-8 rounded-md bg-primary text-primary-foreground">
              <Calculator className="h-4 w-4" />
            </div>
            <span className="font-semibold text-base hidden sm:inline">FinCalc</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {categories.slice(0, 4).map((cat) => (
            <Link key={cat.slug} href={`/${cat.slug}`}>
              <Button
                variant="ghost"
                size="sm"
                className={location === `/${cat.slug}` ? "bg-accent" : ""}
                data-testid={`link-nav-${cat.id}`}
              >
                {cat.name}
              </Button>
            </Link>
          ))}
          <Link href={`/${categories[4].slug}`}>
            <Button
              variant="ghost"
              size="sm"
              className={location === `/${categories[4].slug}` ? "bg-accent" : ""}
              data-testid={`link-nav-${categories[4].id}`}
            >
              More
            </Button>
          </Link>
          <Link href="/blog">
            <Button
              variant="ghost"
              size="sm"
              className={location === "/blog" || location.startsWith("/blog/") ? "bg-accent" : ""}
              data-testid="link-nav-blog"
            >
              Blog
            </Button>
          </Link>
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Button
            size="icon"
            variant="ghost"
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="flex flex-col p-2 gap-1">
            {categories.map((cat) => (
              <Link key={cat.slug} href={`/${cat.slug}`}>
                <Button
                  variant="ghost"
                  className="w-full justify-start"
                  onClick={() => setMobileOpen(false)}
                  data-testid={`link-mobile-${cat.id}`}
                >
                  <cat.icon className="h-4 w-4 mr-2" />
                  {cat.name}
                </Button>
              </Link>
            ))}
            <Link href="/blog">
              <Button
                variant="ghost"
                className="w-full justify-start"
                onClick={() => setMobileOpen(false)}
                data-testid="link-mobile-blog"
              >
                Blog
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
