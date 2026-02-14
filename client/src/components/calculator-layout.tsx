import { Link } from "wouter";
import { ChevronRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HorizontalAd, InArticleAd } from "@/components/adsense-ad";

interface FAQ {
  question: string;
  answer: string;
}

interface CalculatorLayoutProps {
  title: string;
  description: string;
  categoryName: string;
  categorySlug: string;
  inputSection: React.ReactNode;
  resultSection: React.ReactNode;
  chartSection?: React.ReactNode;
  tableSection?: React.ReactNode;
  formulaExplanation: string;
  exampleCalculation: string;
  longFormContent: string;
  faqs: FAQ[];
}

export function CalculatorLayout({
  title,
  description,
  categoryName,
  categorySlug,
  inputSection,
  resultSection,
  chartSection,
  tableSection,
  formulaExplanation,
  exampleCalculation,
  longFormContent,
  faqs,
}: CalculatorLayoutProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-10">
      <nav className="flex items-center gap-1 text-sm text-muted-foreground mb-5 flex-wrap">
        <Link href="/">
          <span className="cursor-pointer hover:text-foreground transition-colors" data-testid="breadcrumb-home">Home</span>
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href={`/${categorySlug}`}>
          <span className="cursor-pointer hover:text-foreground transition-colors" data-testid="breadcrumb-category">{categoryName}</span>
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-foreground font-medium">{title}</span>
      </nav>

      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">{title}</h1>
        <p className="text-muted-foreground text-sm md:text-base max-w-2xl">{description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-10">
        <div className="lg:col-span-2 space-y-4">
          {inputSection}
        </div>
        <div className="lg:col-span-3 space-y-4">
          {resultSection}
          {chartSection}
        </div>
      </div>

      <HorizontalAd />

      {tableSection && (
        <div className="mb-10">
          {tableSection}
        </div>
      )}

      <div className="max-w-3xl space-y-8 mb-10">
        <section>
          <h2 className="text-xl font-semibold mb-3">How It Works</h2>
          <div className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
            {formulaExplanation}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Example Calculation</h2>
          <div className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line bg-card border border-card-border rounded-md p-4">
            {exampleCalculation}
          </div>
        </section>

        <InArticleAd />

        <section>
          <h2 className="text-xl font-semibold mb-3">Understanding {title.replace(" Calculator", "")}</h2>
          <div className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
            {longFormContent}
          </div>
        </section>

        <InArticleAd />

        <section>
          <h2 className="text-xl font-semibold mb-3">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger className="text-sm text-left" data-testid={`faq-trigger-${i}`}>
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </div>
    </div>
  );
}
