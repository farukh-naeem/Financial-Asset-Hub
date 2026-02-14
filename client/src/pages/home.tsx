import { useState, useMemo } from "react";
import { Link } from "wouter";
import { Search, ArrowRight, Calculator, TrendingUp } from "lucide-react";
import { usePageTitle } from "@/hooks/use-page-title";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Layout } from "@/components/layout";
import { HorizontalAd } from "@/components/adsense-ad";
import { categories, getAllCalculators } from "@/lib/calculator-data";

export default function Home() {
  usePageTitle("FinCalc - Free Financial Calculators", "Free online financial calculators for mortgages, loans, investments, retirement, and more. Get instant results with charts.");
  const [searchQuery, setSearchQuery] = useState("");
  const allCalculators = getAllCalculators();

  const filtered = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return allCalculators.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.shortDescription.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
    );
  }, [searchQuery, allCalculators]);

  return (
    <Layout>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/3 dark:from-primary/10 dark:to-primary/5" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-14 md:py-24 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-md bg-primary text-primary-foreground">
              <Calculator className="h-5 w-5" />
            </div>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mb-3 tracking-tight">
            Free Financial Calculators
          </h1>
          <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto mb-8">
            Plan your finances with confidence. Mortgage payments, investment growth,
            retirement savings, and more — all calculated instantly.
          </p>
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <Input
              type="search"
              placeholder="Search calculators..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
              data-testid="input-search-calculators"
            />
            {filtered.length > 0 && (
              <Card className="absolute top-full mt-1 w-full z-50">
                <CardContent className="p-2">
                  {filtered.map((calc) => (
                    <Link key={calc.slug} href={`/${calc.slug}`}>
                      <div
                        className="flex items-center gap-3 p-2.5 rounded-md hover-elevate cursor-pointer"
                        data-testid={`search-result-${calc.id}`}
                      >
                        <calc.icon className="h-4 w-4 text-primary flex-shrink-0" />
                        <div className="text-left min-w-0">
                          <div className="text-sm font-medium truncate">{calc.name}</div>
                          <div className="text-xs text-muted-foreground truncate">
                            {calc.shortDescription}
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </CardContent>
              </Card>
            )}
            {searchQuery.trim() && filtered.length === 0 && (
              <Card className="absolute top-full mt-1 w-full z-50">
                <CardContent className="p-4 text-center">
                  <p className="text-sm text-muted-foreground">No calculators found</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <HorizontalAd />
      </div>

      <section className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-16">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          <h2 className="text-xl md:text-2xl font-bold">Calculator Categories</h2>
        </div>
        <p className="text-muted-foreground text-sm mb-8 max-w-lg">
          Browse our collection of free financial calculators organized by category.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <Link key={cat.slug} href={`/${cat.slug}`}>
              <Card className="h-full hover-elevate cursor-pointer transition-all duration-200" data-testid={`card-category-${cat.id}`}>
                <CardContent className="p-5">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex items-center justify-center w-9 h-9 rounded-md bg-primary/10 dark:bg-primary/20 text-primary flex-shrink-0">
                      <cat.icon className="h-4.5 w-4.5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-sm mb-0.5">{cat.name}</h3>
                      <Badge variant="secondary" className="text-xs">
                        {cat.calculators.length} {cat.calculators.length === 1 ? "calculator" : "calculators"}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">
                    {cat.description}
                  </p>
                  <div className="flex items-center text-xs text-primary font-medium gap-1">
                    View calculators
                    <ArrowRight className="h-3 w-3" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <HorizontalAd />
      </div>

      <section className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-14">
        <h2 className="text-xl md:text-2xl font-bold mb-2">All Calculators</h2>
        <p className="text-muted-foreground text-sm mb-6 max-w-lg">
          Jump directly to any calculator for instant results.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {allCalculators.map((calc) => (
            <Link key={calc.slug} href={`/${calc.slug}`}>
              <Card className="hover-elevate cursor-pointer" data-testid={`card-calc-${calc.id}`}>
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-md bg-primary/10 dark:bg-primary/20 text-primary flex-shrink-0">
                    <calc.icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{calc.name}</div>
                    <div className="text-xs text-muted-foreground truncate">
                      {calc.shortDescription}
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground ml-auto flex-shrink-0" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
}
