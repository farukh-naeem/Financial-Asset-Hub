import { Link, useLocation, Redirect } from "wouter";
import { ArrowRight, ChevronRight } from "lucide-react";
import { usePageTitle } from "@/hooks/use-page-title";
import { Card, CardContent } from "@/components/ui/card";
import { Layout } from "@/components/layout";
import { HorizontalAd } from "@/components/adsense-ad";
import { getCategoryBySlug } from "@/lib/calculator-data";

export default function CategoryPage() {
  const [location] = useLocation();
  const slug = location.replace("/", "");
  const category = getCategoryBySlug(slug);

  usePageTitle(
    category ? `${category.name} | FinCalc` : "FinCalc",
    category?.description
  );

  if (!category) {
    return <Redirect to="/" />;
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-10">
        <nav className="flex items-center gap-1 text-sm text-muted-foreground mb-5 flex-wrap">
          <Link href="/">
            <span className="cursor-pointer hover:text-foreground transition-colors" data-testid="breadcrumb-home">Home</span>
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground font-medium">{category.name}</span>
        </nav>

        <div className="flex items-start gap-3 mb-8">
          <div className="flex items-center justify-center w-10 h-10 rounded-md bg-primary/10 dark:bg-primary/20 text-primary flex-shrink-0">
            <category.icon className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-1">{category.name}</h1>
            <p className="text-muted-foreground text-sm md:text-base max-w-xl">{category.description}</p>
          </div>
        </div>

        <HorizontalAd className="my-4" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {category.calculators.map((calc) => (
            <Link key={calc.slug} href={`/${calc.slug}`}>
              <Card className="h-full hover-elevate cursor-pointer transition-all duration-200" data-testid={`card-calc-${calc.id}`}>
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-md bg-primary/10 dark:bg-primary/20 text-primary flex-shrink-0">
                      <calc.icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-semibold text-sm">{calc.name}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                    {calc.description}
                  </p>
                  <div className="flex items-center text-xs text-primary font-medium gap-1">
                    Open calculator
                    <ArrowRight className="h-3 w-3" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}
