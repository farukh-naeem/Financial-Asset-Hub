import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, ExternalLink, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getAllCalculators } from "@/lib/calculator-data";

interface AdSenseAdProps {
  adSlot: string;
  adFormat?: "auto" | "horizontal" | "vertical" | "rectangle" | "fluid";
  fullWidth?: boolean;
  className?: string;
  adLayout?: string;
  adLayoutKey?: string;
}

declare global {
  interface Window {
    adsbygoogle: Array<Record<string, unknown>>;
  }
}

export function AdSenseAd({
  adSlot,
  adFormat = "auto",
  fullWidth = true,
  className = "",
  adLayout,
  adLayoutKey,
}: AdSenseAdProps) {
  const adRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (pushed.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
    }
  }, []);

  return (
    <div className={`ad-container my-4 overflow-hidden max-w-full ${className}`} data-testid="ad-unit">
      <div className="text-center">
        <span className="text-[10px] text-muted-foreground/50 uppercase tracking-wider">
          Advertisement
        </span>
      </div>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{
          display: "block",
          textAlign: "center",
          maxWidth: "100%",
          overflow: "hidden",
        }}
        data-ad-client="ca-pub-0000000000000000"
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive={fullWidth ? "true" : "false"}
        {...(adLayout ? { "data-ad-layout": adLayout } : {})}
        {...(adLayoutKey ? { "data-ad-layout-key": adLayoutKey } : {})}
      />
    </div>
  );
}

export function HorizontalAd({ className = "" }: { className?: string }) {
  return (
    <AdSenseAd
      adSlot="1234567890"
      adFormat="horizontal"
      className={className}
    />
  );
}

export function InArticleAd({ className = "" }: { className?: string }) {
  return (
    <AdSenseAd adSlot="2345678901" adFormat="auto" className={className} />
  );
}

export function SidebarAd({ className = "" }: { className?: string }) {
  return (
    <AdSenseAd
      adSlot="3456789012"
      adFormat="rectangle"
      className={className}
    />
  );
}

export function MultiplexAd({ className = "" }: { className?: string }) {
  return (
    <AdSenseAd
      adSlot="4567890123"
      adFormat="auto"
      adLayout="in-article"
      adLayoutKey="-fb+5w+4e-db+86"
      className={className}
    />
  );
}

export function InFeedAd({ className = "" }: { className?: string }) {
  return (
    <AdSenseAd
      adSlot="5678901234"
      adFormat="fluid"
      adLayout="in-article"
      adLayoutKey="-6t+ed+2i-1n-4w"
      className={className}
    />
  );
}

export function LargeRectangleAd({ className = "" }: { className?: string }) {
  return (
    <AdSenseAd
      adSlot="6789012345"
      adFormat="rectangle"
      className={className}
    />
  );
}

export function AnchorAd({ className = "" }: { className?: string }) {
  return (
    <AdSenseAd
      adSlot="7890123456"
      adFormat="auto"
      className={className}
    />
  );
}

interface NativeAdProps {
  variant?: "recommendation" | "sponsored" | "related" | "inline";
  className?: string;
}

const nativeAdContent = [
  {
    title: "Compare Today's Best Mortgage Rates",
    description: "See current mortgage rates from top lenders. Compare fixed and adjustable rates side by side. Rates updated daily.",
    cta: "Compare Rates",
    link: "/mortgage-calculator",
    tag: "Sponsored",
  },
  {
    title: "How Much House Can You Afford?",
    description: "Use our mortgage calculator to find out your monthly payment, total interest, and get a full amortization schedule.",
    cta: "Calculate Now",
    link: "/mortgage-calculator",
    tag: "Featured Tool",
  },
  {
    title: "Are You Saving Enough for Retirement?",
    description: "The average American needs $1.46M to retire comfortably. Find out if you're on track with our free retirement calculator.",
    cta: "Check Your Plan",
    link: "/retirement-savings-calculator",
    tag: "Recommended",
  },
  {
    title: "Lower Your Car Payment Today",
    description: "See how different down payments and loan terms affect your monthly auto payment. Find the sweet spot for your budget.",
    cta: "Calculate Payment",
    link: "/car-loan-calculator",
    tag: "Popular",
  },
  {
    title: "What's Your Credit Score Costing You?",
    description: "A 50-point increase could save you thousands on your next loan. Estimate your score and get improvement tips.",
    cta: "Estimate Score",
    link: "/credit-score-calculator",
    tag: "Trending",
  },
  {
    title: "Pay Off Your Loans Years Faster",
    description: "Just $100 extra per month could save you thousands in interest. See the impact of accelerated payments.",
    cta: "See Savings",
    link: "/loan-repayment-calculator",
    tag: "Smart Move",
  },
  {
    title: "Compound Interest: Your Money's Best Friend",
    description: "See how compound interest grows your savings exponentially. The earlier you start, the more you earn.",
    cta: "Start Growing",
    link: "/compound-interest-calculator",
    tag: "Must Read",
  },
  {
    title: "Is Your Debt-to-Income Ratio Too High?",
    description: "Lenders use your DTI ratio to determine if you qualify for a mortgage. Find out where you stand.",
    cta: "Check DTI",
    link: "/debt-to-income-calculator",
    tag: "Important",
  },
];

function getRandomAds(count: number, exclude: number[] = []): typeof nativeAdContent {
  const available = nativeAdContent.filter((_, i) => !exclude.includes(i));
  const shuffled = [...available].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function NativeAd({ variant = "recommendation", className = "" }: NativeAdProps) {
  const [ad] = useState(() => getRandomAds(1)[0]);

  if (variant === "inline") {
    return (
      <div className={`my-4 ${className}`} data-testid="native-ad-inline">
        <div className="border border-border rounded-md p-4 bg-card">
          <div className="flex items-start gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="secondary" className="text-[10px]">
                  {ad.tag}
                </Badge>
              </div>
              <h4 className="text-sm font-semibold mb-1">{ad.title}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed mb-2">
                {ad.description}
              </p>
              <Link href={ad.link}>
                <span className="text-xs text-primary font-medium cursor-pointer inline-flex items-center gap-1">
                  {ad.cta}
                  <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            </div>
          </div>
          <div className="text-right mt-1">
            <span className="text-[9px] text-muted-foreground/40 uppercase">
              Ad
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "sponsored") {
    return (
      <div className={`my-6 ${className}`} data-testid="native-ad-sponsored">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <Badge variant="secondary" className="text-[10px]">
                {ad.tag}
              </Badge>
              <span className="text-[9px] text-muted-foreground/40 uppercase">
                Sponsored
              </span>
            </div>
            <h3 className="font-semibold text-base mb-2">{ad.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              {ad.description}
            </p>
            <Link href={ad.link}>
              <Button size="sm" variant="default" data-testid="button-native-ad-cta">
                {ad.cta}
                <ExternalLink className="h-3.5 w-3.5 ml-1" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className={`my-4 ${className}`} data-testid="native-ad-recommendation">
      <div className="text-center mb-2">
        <span className="text-[10px] text-muted-foreground/50 uppercase tracking-wider">
          Recommended for You
        </span>
      </div>
      <Link href={ad.link}>
        <Card className="hover-elevate cursor-pointer">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-md bg-primary/10 dark:bg-primary/20 text-primary flex-shrink-0">
              <ExternalLink className="h-5 w-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium">{ad.title}</div>
              <div className="text-xs text-muted-foreground truncate">
                {ad.description}
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
          </CardContent>
        </Card>
      </Link>
    </div>
  );
}

export function NativeAdGrid({ count = 3, className = "" }: { count?: number; className?: string }) {
  const [ads] = useState(() => getRandomAds(count));

  return (
    <div className={`my-6 ${className}`} data-testid="native-ad-grid">
      <div className="text-center mb-3">
        <span className="text-[10px] text-muted-foreground/50 uppercase tracking-wider">
          Recommended Tools
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {ads.map((ad) => (
          <Link key={ad.title} href={ad.link}>
            <Card className="hover-elevate cursor-pointer h-full" data-testid="native-grid-item">
              <CardContent className="p-4">
                <Badge variant="secondary" className="text-[10px] mb-2">
                  {ad.tag}
                </Badge>
                <h4 className="text-sm font-semibold mb-1">{ad.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-2 line-clamp-2">
                  {ad.description}
                </p>
                <span className="text-xs text-primary font-medium inline-flex items-center gap-1">
                  {ad.cta}
                  <ArrowRight className="h-3 w-3" />
                </span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function RelatedCalculatorsAd({ currentSlug = "", className = "" }: { currentSlug?: string; className?: string }) {
  const allCalcs = getAllCalculators();
  const otherCalcs = allCalcs.filter(c => c.slug !== currentSlug);
  const [selected] = useState(() => {
    const shuffled = [...otherCalcs].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 4);
  });

  return (
    <div className={`my-6 ${className}`} data-testid="related-calculators-ad">
      <div className="border border-border rounded-md bg-card p-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h4 className="text-sm font-semibold">You Might Also Like</h4>
          <span className="text-[9px] text-muted-foreground/40 uppercase">
            Sponsored
          </span>
        </div>
        <div className="space-y-2">
          {selected.map((calc) => (
            <Link key={calc.slug} href={`/${calc.slug}`}>
              <div className="flex items-center gap-3 p-2 rounded-md hover-elevate cursor-pointer" data-testid={`related-ad-${calc.id}`}>
                <calc.icon className="h-4 w-4 text-primary flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{calc.name}</div>
                  <div className="text-xs text-muted-foreground truncate">
                    {calc.shortDescription}
                  </div>
                </div>
                <ArrowRight className="h-3 w-3 text-muted-foreground flex-shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function StickyFooterAd() {
  const [dismissed, setDismissed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (dismissed || !visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 border-t bg-card shadow-lg"
      data-testid="sticky-footer-ad"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2 flex items-center gap-2 sm:gap-3">
        <div className="flex-1 min-w-0 overflow-hidden">
          <AdSenseAd
            adSlot="8901234567"
            adFormat="horizontal"
            className="my-0"
          />
        </div>
        <Button
          size="icon"
          variant="ghost"
          onClick={() => setDismissed(true)}
          data-testid="button-dismiss-sticky-ad"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

export function InterstitialAd() {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    const handleScroll = () => {
      const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      if (scrollPercent > 50 && !dismissed) {
        setShow(true);
        window.removeEventListener("scroll", handleScroll);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [dismissed]);

  if (!show || dismissed) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm"
      data-testid="interstitial-ad"
    >
      <div className="bg-background border border-border rounded-md shadow-xl max-w-lg w-full mx-4 p-6 relative">
        <Button
          size="icon"
          variant="ghost"
          onClick={() => { setDismissed(true); setShow(false); }}
          className="absolute top-2 right-2"
          data-testid="button-close-interstitial"
        >
          <X className="h-4 w-4" />
        </Button>
        <div className="text-center mb-4">
          <span className="text-[10px] text-muted-foreground/50 uppercase tracking-wider">
            Sponsored Content
          </span>
        </div>
        <AdSenseAd adSlot="9012345678" adFormat="rectangle" className="my-0" />
        <div className="mt-4">
          <NativeAd variant="sponsored" />
        </div>
      </div>
    </div>
  );
}

export function SidebarAdStack({ currentSlug = "", className = "" }: { currentSlug?: string; className?: string }) {
  return (
    <div className={`space-y-4 ${className}`} data-testid="sidebar-ad-stack">
      <SidebarAd />
      <NativeAd variant="inline" />
      <RelatedCalculatorsAd currentSlug={currentSlug} />
      <SidebarAd className="mt-4" />
    </div>
  );
}
