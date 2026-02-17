import { Link } from "wouter";
import { ChevronRight } from "lucide-react";
import { usePageTitle } from "@/hooks/use-page-title";
import { Layout } from "@/components/layout";
import { HorizontalAd, NativeAd, NativeAdGrid, InArticleAd, StickyFooterAd } from "@/components/adsense-ad";

export default function Privacy() {
  usePageTitle(
    "Privacy Policy | Calculate Finance",
    "Read our privacy policy to understand how Calculate Finance handles your data and protects your privacy."
  );

  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-6 md:py-10">
        <nav className="flex items-center gap-1 text-sm text-muted-foreground mb-5 flex-wrap">
          <Link href="/">
            <span className="cursor-pointer hover:text-foreground transition-colors" data-testid="breadcrumb-home">Home</span>
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground font-medium">Privacy Policy</span>
        </nav>

        <h1 className="text-2xl md:text-3xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground mb-8">Last updated: February 2026</p>

        <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">Introduction</h2>
            <p>
              Calculate Finance ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard information when you use our website and financial calculator tools. By using Calculate Finance, you agree to the practices described in this policy.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">Information We Do Not Collect</h2>
            <p className="mb-3">
              Calculate Finance is designed with your privacy as a priority. Our financial calculators operate entirely within your web browser. This means:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>We do not collect, store, or transmit any financial data you enter into our calculators. All calculations happen locally on your device.</li>
              <li>We do not require you to create an account or provide any personal information to use our calculators.</li>
              <li>We do not track the specific numbers or inputs you enter into any calculator.</li>
              <li>Your calculator results are never sent to our servers or any third party.</li>
            </ul>
          </section>

          <HorizontalAd className="my-4" />
          <NativeAd variant="inline" />

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">Information We May Collect</h2>
            <p className="mb-3">While we do not collect personal financial data, we may collect limited information to improve our service:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong className="text-foreground">Usage Analytics:</strong> We may use analytics services to understand how visitors use our site, including pages visited, time spent, and general navigation patterns. This data is aggregated and anonymized.</li>
              <li><strong className="text-foreground">Device Information:</strong> We may collect basic device and browser information (such as browser type, operating system, and screen resolution) to optimize our site for different devices.</li>
              <li><strong className="text-foreground">Cookies:</strong> We use essential cookies to maintain site functionality (such as your dark mode preference). Third-party advertising partners may also set cookies as described below.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">Third-Party Advertising</h2>
            <p className="mb-3">
              Calculate Finance uses Google AdSense to display advertisements. Google and its advertising partners may use cookies and similar technologies to serve ads based on your prior visits to our site or other websites. Specifically:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Google uses cookies (such as the DART cookie) to serve ads based on your browsing history.</li>
              <li>You can opt out of personalized advertising by visiting <span className="text-primary">Google Ads Settings</span> or by visiting <span className="text-primary">www.aboutads.info</span>.</li>
              <li>Third-party vendors and ad networks may use cookies, web beacons, and similar technologies to collect information for ad targeting.</li>
            </ul>
            <p className="mt-3">
              We do not have control over the cookies or tracking technologies used by third-party advertisers. We encourage you to review their respective privacy policies for more information.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">Cookies and Local Storage</h2>
            <p className="mb-3">Our site uses the following types of storage:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong className="text-foreground">Essential Cookies:</strong> Used for basic site functionality, such as remembering your theme preference (light or dark mode). These do not track personal information.</li>
              <li><strong className="text-foreground">Advertising Cookies:</strong> Set by Google AdSense and its partners to deliver relevant advertisements. You can manage these through your browser settings or Google's ad personalization controls.</li>
              <li><strong className="text-foreground">Analytics Cookies:</strong> Used to understand site usage patterns in aggregate. No personally identifiable information is collected through these cookies.</li>
            </ul>
            <p className="mt-3">
              You can configure your browser to reject cookies or alert you when cookies are being sent. Please note that disabling cookies may affect some features of the site.
            </p>
          </section>

          <HorizontalAd className="my-4" />
          <InArticleAd />

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect the limited data we do collect. However, no method of electronic transmission or storage is 100% secure. While we strive to use commercially acceptable means to protect your information, we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">Children's Privacy</h2>
            <p>
              Calculate Finance is not directed at children under the age of 13. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us and we will take steps to delete such information.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">Links to Other Sites</h2>
            <p>
              Our website may contain links to external sites. We are not responsible for the privacy practices or content of those sites. We encourage you to review the privacy policies of any third-party sites you visit.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. Any changes will be posted on this page with an updated effective date. We encourage you to review this policy periodically.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">Contact Us</h2>
            <p>
              If you have questions or concerns about this Privacy Policy or our data practices, please visit our{" "}
              <Link href="/contact">
                <span className="text-primary cursor-pointer hover:underline">Contact page</span>
              </Link>{" "}
              to get in touch with us.
            </p>
          </section>
          <NativeAdGrid count={3} />
        </div>
      </div>
      <StickyFooterAd />
    </Layout>
  );
}
