import { useEffect, useRef } from "react";

interface AdSenseAdProps {
  adSlot: string;
  adFormat?: "auto" | "horizontal" | "vertical" | "rectangle";
  fullWidth?: boolean;
  className?: string;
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
}: AdSenseAdProps) {
  const adRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (pushed.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      // adsbygoogle not loaded yet
    }
  }, []);

  return (
    <div className={`ad-container my-6 ${className}`} data-testid="ad-unit">
      <div className="text-center">
        <span className="text-[10px] text-muted-foreground/60 uppercase tracking-wider">Advertisement</span>
      </div>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{
          display: "block",
          textAlign: "center",
        }}
        data-ad-client="ca-pub-0000000000000000"
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive={fullWidth ? "true" : "false"}
      />
    </div>
  );
}

export function HorizontalAd({ className = "" }: { className?: string }) {
  return <AdSenseAd adSlot="1234567890" adFormat="horizontal" className={className} />;
}

export function InArticleAd({ className = "" }: { className?: string }) {
  return <AdSenseAd adSlot="2345678901" adFormat="auto" className={className} />;
}

export function SidebarAd({ className = "" }: { className?: string }) {
  return <AdSenseAd adSlot="3456789012" adFormat="rectangle" className={className} />;
}
