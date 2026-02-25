import { useLocation } from "wouter";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { HelpCircle } from "lucide-react";

const LANDING_FAQS = [
  {
    q: "How do I get my Ozon API credentials?",
    a: "Log in to your Ozon Seller Center, go to Settings → API Keys, and create an 'Admin' role key. You'll find your Client ID there as well."
  },
  {
    q: "Is there a free trial?",
    a: "We currently focus on providing immediate access to our professional tools upon plan selection to get your business automated as quickly as possible."
  },
  {
    q: "Which product categories are supported?",
    a: "Currently we support Lambalar (Lamps) and Kulplar (Handles), with more categories like Çerçeveler and Sepetler coming soon."
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes, you can cancel your subscription at any time from the 'Subscription' page. Your access will continue until the end of your current billing period."
  },
  {
    q: "How do I get support?",
    a: "You can reach our support team via the 'Help' button in your dashboard or by emailing support@syncmaster.com."
  }
];

export function LandingFAQ() {
  const [, setLocation] = useLocation();

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-display font-bold text-slate-900 flex items-center justify-center gap-3">
            <HelpCircle className="w-8 h-8 text-blue-600" />
            Frequently Asked Questions
          </h2>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {LANDING_FAQS.map((faq, idx) => (
            <AccordionItem 
              key={idx} 
              value={`item-${idx}`}
              className="border-2 border-slate-200 bg-white rounded-xl px-4 overflow-hidden shadow-sm hover:border-blue-200 transition-colors"
            >
              <AccordionTrigger className="text-left font-bold text-slate-900 hover:no-underline py-4">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 leading-relaxed pb-4">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-12 text-center">
          <Button 
            onClick={() => setLocation("/faq")}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold h-12 px-8 rounded-xl shadow-lg shadow-blue-600/20"
          >
            View All FAQ
          </Button>
        </div>
      </div>
    </section>
  );
}
