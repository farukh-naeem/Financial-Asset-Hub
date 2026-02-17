import { useState } from "react";
import { Link } from "wouter";
import { ChevronRight, Mail, MessageSquare, HelpCircle, Send } from "lucide-react";
import { usePageTitle } from "@/hooks/use-page-title";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Layout } from "@/components/layout";
import { HorizontalAd, NativeAd, NativeAdGrid, StickyFooterAd } from "@/components/adsense-ad";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  usePageTitle(
    "Contact Us | Calculate Finance",
    "Have questions or feedback about Calculate Finance? Get in touch with our team. We would love to hear from you."
  );

  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject || !message.trim()) {
      toast({ title: "Please fill in all fields", variant: "destructive" });
      return;
    }
    setSubmitted(true);
    toast({ title: "Message sent", description: "Thank you for reaching out. We will get back to you soon." });
  }

  const contactReasons = [
    {
      icon: HelpCircle,
      title: "Calculator Questions",
      description: "Need help understanding a calculator or its results? Check the FAQ section on each calculator page, or send us your question.",
    },
    {
      icon: MessageSquare,
      title: "Feedback & Suggestions",
      description: "Have ideas for new calculators or improvements? We value your feedback and use it to make Calculate Finance better for everyone.",
    },
    {
      icon: Mail,
      title: "General Inquiries",
      description: "For partnership opportunities, press inquiries, or other questions, feel free to reach out using the form below.",
    },
  ];

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 md:py-10">
        <nav className="flex items-center gap-1 text-sm text-muted-foreground mb-5 flex-wrap">
          <Link href="/">
            <span className="cursor-pointer hover:text-foreground transition-colors" data-testid="breadcrumb-home">Home</span>
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground font-medium">Contact Us</span>
        </nav>

        <h1 className="text-2xl md:text-3xl font-bold mb-3">Contact Us</h1>
        <p className="text-muted-foreground text-sm md:text-base max-w-2xl mb-8 leading-relaxed">
          Have a question, suggestion, or just want to say hello? We would love to hear from you. Fill out the form below and we will get back to you as soon as possible.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {contactReasons.map((reason) => (
            <Card key={reason.title} data-testid={`card-reason-${reason.title.toLowerCase().replace(/\s+/g, "-")}`}>
              <CardContent className="p-5">
                <div className="flex items-center justify-center w-9 h-9 rounded-md bg-primary/10 dark:bg-primary/20 text-primary mb-3">
                  <reason.icon className="h-4 w-4" />
                </div>
                <h3 className="font-semibold text-sm mb-1">{reason.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{reason.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <HorizontalAd className="my-6" />
        <NativeAd variant="recommendation" />

        <div className="max-w-2xl">
          <h2 className="text-xl font-semibold mb-4">Send Us a Message</h2>

          {submitted ? (
            <Card>
              <CardContent className="p-8 text-center">
                <div className="flex items-center justify-center w-12 h-12 rounded-md bg-green-100 dark:bg-green-950/30 text-green-600 dark:text-green-400 mx-auto mb-4">
                  <Send className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold mb-2" data-testid="text-success-heading">Message Sent</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Thank you for reaching out. We typically respond within 1-2 business days. In the meantime, feel free to explore our calculators and blog.
                </p>
                <div className="flex items-center justify-center gap-3 flex-wrap">
                  <Link href="/">
                    <Button variant="outline" data-testid="button-back-home">Back to Home</Button>
                  </Link>
                  <Button onClick={() => { setSubmitted(false); setName(""); setEmail(""); setSubject(""); setMessage(""); }} data-testid="button-send-another">
                    Send Another Message
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-5">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="contact-name" className="text-sm font-medium">Your Name</Label>
                      <Input
                        id="contact-name"
                        placeholder="John Smith"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        data-testid="input-contact-name"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="contact-email" className="text-sm font-medium">Email Address</Label>
                      <Input
                        id="contact-email"
                        type="email"
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        data-testid="input-contact-email"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-sm font-medium">Subject</Label>
                    <Select value={subject} onValueChange={setSubject}>
                      <SelectTrigger data-testid="select-contact-subject">
                        <SelectValue placeholder="Select a subject" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="calculator-question">Calculator Question</SelectItem>
                        <SelectItem value="feature-request">Feature Request</SelectItem>
                        <SelectItem value="bug-report">Bug Report</SelectItem>
                        <SelectItem value="feedback">General Feedback</SelectItem>
                        <SelectItem value="partnership">Partnership Inquiry</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="contact-message" className="text-sm font-medium">Message</Label>
                    <Textarea
                      id="contact-message"
                      placeholder="Tell us what is on your mind..."
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="resize-none"
                      data-testid="input-contact-message"
                    />
                  </div>

                  <Button type="submit" data-testid="button-submit-contact">
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </div>

        <section className="mt-10">
          <h2 className="text-xl font-semibold mb-2">Frequently Asked</h2>
          <div className="space-y-4 text-sm text-muted-foreground">
            <div>
              <p className="font-medium text-foreground mb-1">How quickly do you respond?</p>
              <p className="leading-relaxed">We aim to respond to all inquiries within 1-2 business days. For urgent calculator issues, check the FAQ section on the relevant calculator page first — your answer may already be there.</p>
            </div>
            <div>
              <p className="font-medium text-foreground mb-1">Can I request a new calculator?</p>
              <p className="leading-relaxed">Absolutely. We are always looking to expand our calculator collection. Select "Feature Request" as the subject and describe the calculator you would like to see. We prioritize new calculators based on user demand.</p>
            </div>
            <div>
              <p className="font-medium text-foreground mb-1">Is my data private?</p>
              <p className="leading-relaxed">Yes. All calculations run entirely in your browser. We do not collect, store, or transmit any financial data you enter into our calculators. For more details, see our <Link href="/privacy"><span className="text-primary cursor-pointer hover:underline">Privacy Policy</span></Link>.</p>
            </div>
          </div>
        </section>
        <NativeAdGrid count={3} />
        <StickyFooterAd />
      </div>
    </Layout>
  );
}
