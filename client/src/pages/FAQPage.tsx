import React, { useState } from "react";
import { useLocation } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ChevronLeft, Search, HelpCircle, Book, Zap, CreditCard, MessageCircle } from "lucide-react";

const FAQ_DATA = [
  {
    section: "Getting Started",
    icon: <Book className="w-5 h-5 text-blue-600" />,
    questions: [
      {
        q: "How do I connect my Ozon account?",
        a: "Navigate to the 'API Connection' page from your dashboard and enter your Ozon Client ID and API Key. You can test the connection before saving to ensure everything is set up correctly."
      },
      {
        q: "Where do I get my Ozon API credentials?",
        a: "Log in to your Ozon Seller Center, go to Settings → API Keys, and create an 'Admin' role key. You'll find your Client ID there as well."
      },
      {
        q: "Is there a setup fee?",
        a: "No, there are no setup fees. You only pay the monthly subscription for the plan you choose."
      },
      {
        q: "Do I need a special Ozon account?",
        a: "You need an active Ozon Seller account with access to the Seller Center to generate API keys."
      },
      {
        q: "Can I use SyncMaster on my mobile phone?",
        a: "Yes, SyncMaster is fully responsive and works on mobile devices, although product management is easiest on a desktop."
      }
    ]
  },
  {
    section: "Product Sync",
    icon: <Zap className="w-5 h-5 text-blue-600" />,
    questions: [
      {
        q: "How long does it take to sync products?",
        a: "Initial synchronization depends on the number of products. Daily syncs for Starter plans happen every 24 hours, while Pro plans enjoy hourly updates."
      },
      {
        q: "Can I sync products to multiple Ozon accounts?",
        a: "Currently, each SyncMaster account connects to one Ozon seller account. For multiple accounts, please contact our Enterprise support."
      },
      {
        q: "What happens if an IKEA product goes out of stock?",
        a: "SyncMaster monitors IKEA stock levels and automatically updates your Ozon listing status to prevent overselling."
      },
      {
        q: "Which product categories are supported?",
        a: "Currently we support Lambalar (Lamps) and Kulplar (Handles), with more categories like Çerçeveler and Sepetler coming soon."
      },
      {
        q: "Does SyncMaster translate product descriptions?",
        a: "Yes, we provide automated optimization for product names and descriptions to fit Ozon marketplace standards."
      }
    ]
  },
  {
    section: "Pricing & Billing",
    icon: <CreditCard className="w-5 h-5 text-blue-600" />,
    questions: [
      {
        q: "Can I cancel my subscription anytime?",
        a: "Yes, you can cancel your subscription at any time from the 'Subscription' page. Your access will continue until the end of your current billing period."
      },
      {
        q: "Is there a free trial?",
        a: "We currently focus on providing immediate access to our professional tools upon plan selection to get your business automated as quickly as possible."
      },
      {
        q: "What payment methods do you accept?",
        a: "We accept all major credit cards and secure online payment methods through our billing partner."
      },
      {
        q: "Will I get an invoice for my payment?",
        a: "Yes, a digital invoice is automatically generated and sent to your email after every successful payment."
      },
      {
        q: "Can I change my plan later?",
        a: "Absolutely. You can upgrade or downgrade your plan at any time. Pricing will be prorated for the remaining period."
      }
    ]
  },
  {
    section: "Technical Support",
    icon: <MessageCircle className="w-5 h-5 text-blue-600" />,
    questions: [
      {
        q: "How do I contact support?",
        a: "You can reach our support team via the 'Help' button in your dashboard or by emailing support@syncmaster.com."
      },
      {
        q: "What is the response time for support?",
        a: "Starter users typically receive a response within 24-48 hours. Pro and Enterprise users enjoy priority support with faster response times."
      },
      {
        q: "Do you provide custom integrations?",
        a: "Yes, custom integrations are available for our Enterprise plan customers. Contact our sales team for more details."
      },
      {
        q: "Is my data secure?",
        a: "We use bank-level encryption (AES-256) to protect your API keys and personal data. Your credentials never leave our secure environment."
      },
      {
        q: "What happens if the Ozon API is down?",
        a: "SyncMaster will automatically retry the synchronization once the Ozon services are back online."
      }
    ]
  }
];

export default function FAQPage() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const handleBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      setLocation("/");
    }
  };

  const filteredFaqs = FAQ_DATA.map(section => ({
    ...section,
    questions: section.questions.filter(
      fq => fq.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
            fq.a.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(section => section.questions.length > 0);

  return (
    <div className="min-h-screen bg-slate-50/50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <Button 
          variant="ghost" 
          onClick={handleBack}
          className="mb-8 text-slate-600 hover:text-blue-600"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4 flex items-center justify-center gap-3">
            <HelpCircle className="w-10 h-10 text-blue-600" />
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-slate-600 mb-8">
            Find answers to common questions about SyncMaster and Ozon integration.
          </p>

          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search questions..."
              className="pl-12 h-14 rounded-2xl border-2 border-slate-200 focus:ring-blue-600/20 text-lg shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-12">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((section, sIdx) => (
              <div key={sIdx} className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
                  {section.icon}
                  <h2 className="text-xl font-bold text-slate-800">{section.section}</h2>
                </div>
                <Accordion type="single" collapsible className="w-full space-y-3">
                  {section.questions.map((faq, qIdx) => (
                    <AccordionItem 
                      key={qIdx} 
                      value={`item-${sIdx}-${qIdx}`}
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
              </div>
            ))
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl border-2 border-dashed border-slate-200">
              <p className="text-slate-400 text-lg">No questions found matching your search.</p>
              <Button 
                variant="link" 
                className="text-blue-600 font-bold mt-2"
                onClick={() => setSearchQuery("")}
              >
                Clear search
              </Button>
            </div>
          )}
        </div>

        <div className="mt-16 p-8 bg-blue-600 rounded-2xl text-white text-center shadow-xl shadow-blue-600/20">
          <h3 className="text-2xl font-bold mb-2">Still have questions?</h3>
          <p className="text-blue-100 mb-6">Our support team is always here to help you grow your business.</p>
          <Button variant="secondary" className="bg-white text-blue-600 hover:bg-blue-50 font-bold h-12 px-8 rounded-xl">
            Contact Support
          </Button>
        </div>
      </div>
      <Footer />
    </div>
  );
}
