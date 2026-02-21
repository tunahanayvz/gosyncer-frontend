import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { AuthModal } from "./AuthModal";

export function Pricing() {
  const { t } = useTranslation();
  const [showAuth, setShowAuth] = useState(false);
  
  const scrollToContact = () => {
    setShowAuth(true);
  };

  const tiers = [
    {
      name: t('pricing.starter'),
      price: "$29",
      description: "Perfect for small sellers just getting started.",
      features: [
        "Up to 500 SKUs",
        "Hourly Sync",
        "Basic Analytics",
        "Email Support",
        "1 Store Connection"
      ],
      highlighted: false
    },
    {
      name: t('pricing.pro'),
      price: "$79",
      description: "For growing businesses with high volume.",
      features: [
        "Up to 5,000 SKUs",
        "Real-time Sync (5 min)",
        "Advanced Analytics",
        "Priority Support",
        "Up to 3 Store Connections",
        "Bulk Editing Tools"
      ],
      highlighted: true
    },
    {
      name: t('pricing.enterprise'),
      price: "Custom",
      description: "Custom solutions for large retailers.",
      features: [
        "Unlimited SKUs",
        "Instant Sync",
        "Custom API Access",
        "Dedicated Account Manager",
        "Unlimited Connections",
        "SLA Guarantee"
      ],
      highlighted: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-white relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-blue-50 rounded-full blur-3xl opacity-50 -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-3">{t('pricing.title')}</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">
            Choose the plan that fits your scale
          </h3>
          <p className="text-lg text-slate-600">
            Transparent pricing with no hidden fees. Upgrade or downgrade at any time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {tiers.map((tier, index) => (
            <Card 
              key={index} 
              className={`
                relative border-2 transition-all duration-300 hover:-translate-y-2
                ${tier.highlighted 
                  ? "border-blue-600 shadow-2xl shadow-blue-900/20 z-10 scale-105" 
                  : "border-slate-100 shadow-xl shadow-slate-200/50 hover:border-slate-300"
                }
              `}
            >
              {tier.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                  Most Popular
                </div>
              )}
              
              <CardHeader className="text-center pb-2">
                <h4 className="text-xl font-bold text-slate-900">{tier.name}</h4>
                <div className="mt-4 mb-2">
                  <span className="text-4xl font-display font-bold text-slate-900">{tier.price}</span>
                  {tier.price !== "Custom" && <span className="text-slate-500 font-medium">/month</span>}
                </div>
                <p className="text-sm text-slate-500 h-10">{tier.description}</p>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  {tier.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="mt-1 min-w-[18px]">
                        <Check className="w-4.5 h-4.5 text-blue-600" />
                      </div>
                      <span className="text-slate-600 text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
              
              <CardFooter className="pt-2 pb-8">
                <Button 
                  onClick={scrollToContact}
                  className={`w-full h-11 rounded-xl text-base font-semibold transition-all ${
                    tier.highlighted 
                      ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25" 
                      : "bg-slate-100 hover:bg-slate-200 text-slate-900"
                  }`}
                >
                  {tier.price === "Custom" ? "Contact Sales" : "Get Started"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
      <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} mode="register" />
    </section>
  );
}
