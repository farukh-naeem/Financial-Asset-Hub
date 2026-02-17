import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Calculator, Menu, X, ChevronDown, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { categories } from "@/lib/calculator-data";

export function Navigation() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobileCategory, setExpandedMobileCategory] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto flex h-14 items-center justify-between gap-4 px-4 md:px-6">
        <Link href="/" data-testid="link-home">
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="relative flex items-center justify-center w-8 h-8 rounded-md bg-primary text-primary-foreground">
              <span className="font-bold text-sm tracking-tight leading-none">CF</span>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-sm bg-primary/80 flex items-center justify-center">
                <Calculator className="h-2 w-2" />
              </div>
            </div>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="font-bold text-sm tracking-tight">Calculate</span>
              <span className="text-[10px] text-muted-foreground font-medium tracking-widest uppercase">Finance</span>
            </div>
          </div>
        </Link>

        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList>
            {categories.map((cat) => (
              <NavigationMenuItem key={cat.id}>
                <NavigationMenuTrigger
                  className="text-sm h-9 px-3"
                  data-testid={`link-nav-${cat.id}`}
                >
                  <cat.icon className="h-3.5 w-3.5 mr-1.5" />
                  {cat.name}
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[400px] p-3">
                    <Link href={`/${cat.slug}`}>
                      <div
                        className="flex items-center gap-2 px-3 py-2 mb-1 rounded-md hover-elevate cursor-pointer"
                        data-testid={`link-nav-category-${cat.id}`}
                      >
                        <div className="flex items-center justify-center w-7 h-7 rounded-md bg-primary/10 dark:bg-primary/20 text-primary flex-shrink-0">
                          <cat.icon className="h-3.5 w-3.5" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold">{cat.name}</div>
                          <div className="text-xs text-muted-foreground line-clamp-1">{cat.description}</div>
                        </div>
                      </div>
                    </Link>
                    <div className="border-t my-1" />
                    <div className="grid gap-0.5">
                      {cat.calculators.map((calc) => (
                        <Link key={calc.slug} href={`/${calc.slug}`}>
                          <div
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-md hover-elevate cursor-pointer ${location === `/${calc.slug}` ? "bg-accent" : ""}`}
                            data-testid={`link-nav-calc-${calc.id}`}
                          >
                            <calc.icon className="h-3.5 w-3.5 text-primary flex-shrink-0" />
                            <div>
                              <div className="text-sm font-medium">{calc.name}</div>
                              <div className="text-xs text-muted-foreground">{calc.shortDescription}</div>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            ))}
            <NavigationMenuItem>
              <Link href="/blog">
                <div
                  className={`inline-flex h-9 items-center justify-center rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground cursor-pointer ${location === "/blog" || location.startsWith("/blog/") ? "bg-accent" : ""}`}
                  data-testid="link-nav-blog"
                >
                  <BookOpen className="h-3.5 w-3.5 mr-1.5" />
                  Blog
                </div>
              </Link>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Button
            size="icon"
            variant="ghost"
            className="lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t bg-background max-h-[80vh] overflow-y-auto">
          <nav className="flex flex-col p-2 gap-0.5">
            {categories.map((cat) => (
              <div key={cat.id}>
                <button
                  className="flex items-center justify-between w-full px-3 py-2.5 rounded-md text-sm font-medium hover-elevate"
                  onClick={() => setExpandedMobileCategory(expandedMobileCategory === cat.id ? null : cat.id)}
                  data-testid={`link-mobile-${cat.id}`}
                >
                  <div className="flex items-center gap-2">
                    <cat.icon className="h-4 w-4 text-primary" />
                    {cat.name}
                  </div>
                  <ChevronDown className={`h-3.5 w-3.5 text-muted-foreground transition-transform ${expandedMobileCategory === cat.id ? "rotate-180" : ""}`} />
                </button>
                {expandedMobileCategory === cat.id && (
                  <div className="ml-6 flex flex-col gap-0.5 pb-1">
                    <Link href={`/${cat.slug}`}>
                      <div
                        className="px-3 py-2 text-sm text-primary font-medium rounded-md hover-elevate cursor-pointer"
                        onClick={() => setMobileOpen(false)}
                      >
                        View All {cat.name}
                      </div>
                    </Link>
                    {cat.calculators.map((calc) => (
                      <Link key={calc.slug} href={`/${calc.slug}`}>
                        <div
                          className={`flex items-center gap-2 px-3 py-2 text-sm rounded-md hover-elevate cursor-pointer ${location === `/${calc.slug}` ? "bg-accent" : ""}`}
                          onClick={() => setMobileOpen(false)}
                          data-testid={`link-mobile-calc-${calc.id}`}
                        >
                          <calc.icon className="h-3.5 w-3.5 text-muted-foreground" />
                          {calc.name}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link href="/blog">
              <div
                className="flex items-center gap-2 px-3 py-2.5 text-sm font-medium rounded-md hover-elevate cursor-pointer"
                onClick={() => setMobileOpen(false)}
                data-testid="link-mobile-blog"
              >
                <BookOpen className="h-4 w-4 text-primary" />
                Blog
              </div>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
