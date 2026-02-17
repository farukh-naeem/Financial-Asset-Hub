import { Link } from "wouter";
import { ChevronRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  HorizontalAd,
  InArticleAd,
  SidebarAdStack,
  NativeAd,
  NativeAdGrid,
  MultiplexAd,
  StickyFooterAd,
  InFeedAd,
  LargeRectangleAd,
  RelatedCalculatorsAd,
} from "@/components/adsense-ad";

interface FAQ {
  question: string;
  answer: string;
}

interface CalculatorLayoutProps {
  title: string;
  description: string;
  categoryName: string;
  categorySlug: string;
  slug?: string;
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
  slug = "",
  inputSection,
  resultSection,
  chartSection,
  tableSection,
  formulaExplanation,
  exampleCalculation,
  longFormContent,
  faqs,
}: CalculatorLayoutProps) {
  const longFormParagraphs = longFormContent.split("\n\n").filter(Boolean);
  const midPoint = Math.floor(longFormParagraphs.length / 2);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-10 w-full overflow-hidden">
      <nav className="flex items-center gap-1 text-sm text-muted-foreground mb-5 flex-wrap">
        <Link href="/">
          <span className="cursor-pointer hover:text-foreground transition-colors" data-testid="breadcrumb-home">Home</span>
        </Link>
        <ChevronRight className="h-3.5 w-3.5 flex-shrink-0" />
        <Link href={`/${categorySlug}`}>
          <span className="cursor-pointer hover:text-foreground transition-colors" data-testid="breadcrumb-category">{categoryName}</span>
        </Link>
        <ChevronRight className="h-3.5 w-3.5 flex-shrink-0" />
        <span className="text-foreground font-medium truncate">{title}</span>
      </nav>

      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2">{title}</h1>
        <p className="text-muted-foreground text-sm md:text-base max-w-2xl">{description}</p>
      </div>

      <HorizontalAd />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 mb-6">
        <div className="lg:col-span-8 min-w-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6">
            <div className="space-y-4 min-w-0">
              {inputSection}
            </div>
            <div className="space-y-4 min-w-0">
              {resultSection}
            </div>
          </div>

          <NativeAd variant="inline" />

          {chartSection && (
            <div className="mb-6 min-w-0 overflow-x-auto">
              {chartSection}
            </div>
          )}

          <InArticleAd />
        </div>

        <div className="lg:col-span-4 hidden lg:block">
          <SidebarAdStack currentSlug={slug} />
        </div>
      </div>

      <HorizontalAd />

      {tableSection && (
        <div className="mb-10 min-w-0">
          {tableSection}
          <InFeedAd />
        </div>
      )}

      <NativeAdGrid count={3} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 mb-10">
        <div className="lg:col-span-8 space-y-8 min-w-0">
          <section>
            <h2 className="text-lg sm:text-xl font-semibold mb-3">How It Works</h2>
            <div className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line break-words">
              {formulaExplanation}
            </div>
          </section>

          <InArticleAd />

          <section>
            <h2 className="text-lg sm:text-xl font-semibold mb-3">Example Calculation</h2>
            <div className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line break-words bg-card border border-card-border rounded-md p-3 sm:p-4 overflow-x-auto">
              {exampleCalculation}
            </div>
          </section>

          <NativeAd variant="sponsored" />

          <section>
            <h2 className="text-lg sm:text-xl font-semibold mb-3">Understanding {title.replace(" Calculator", "")}</h2>
            <div className="text-sm text-muted-foreground leading-relaxed space-y-4">
              {longFormParagraphs.slice(0, midPoint).map((p, i) => (
                <p key={i}>{p}</p>
              ))}

              <InArticleAd />

              {longFormParagraphs.slice(midPoint).map((p, i) => (
                <p key={i + midPoint}>{p}</p>
              ))}
            </div>
          </section>

          <MultiplexAd />

          <section>
            <h2 className="text-lg sm:text-xl font-semibold mb-3">Frequently Asked Questions</h2>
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

          <HorizontalAd />

          <RelatedCalculatorsAd currentSlug={slug} />

          <LargeRectangleAd />
        </div>

        <div className="lg:col-span-4 hidden lg:block">
          <div className="sticky top-20 space-y-4">
            <SidebarAdStack currentSlug={slug} />
            <NativeAd variant="recommendation" />
          </div>
        </div>
      </div>

      <div className="lg:hidden">
        <NativeAdGrid count={3} />
        <RelatedCalculatorsAd currentSlug={slug} />
      </div>

      <StickyFooterAd />
    </div>
  );
}
