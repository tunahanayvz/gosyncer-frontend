import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, Check, Sparkles } from "lucide-react";

const PLANS = [
  {
    name: "Starter",
    price: "$29",
    description: "Perfect for small retailers starting out.",
    features: [
      "100 products",
      "1 category",
      "Daily sync",
      "Basic analytics",
      "Email support"
    ],
    cta: "Select Plan",
    popular: false
  },
  {
    name: "Pro",
    price: "$79",
    description: "Best for growing businesses needing more power.",
    features: [
      "500 products",
      "5 categories",
      "Hourly sync",
      "Advanced analytics",
      "Priority support"
    ],
    cta: "Select Plan",
    popular: true
  },
  {
    name: "Enterprise",
    price: "$199",
    description: "Custom solutions for large scale operations.",
    features: [
      "Unlimited products",
      "Unlimited categories",
      "Real-time sync",
      "Custom integrations",
      "Dedicated account manager"
    ],
    cta: "Select Plan",
    popular: false
  }
];

export default function SubscriptionPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-slate-50/50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Button 
          variant="ghost" 
          onClick={() => setLocation("/dashboard")}
          className="mb-8 text-slate-600 hover:text-blue-600"
          data-testid="button-back-dashboard"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        {/* Free Trial Banner */}
        <div className="mb-12 relative overflow-hidden bg-blue-600 rounded-2xl p-6 text-white shadow-xl shadow-blue-600/20">
          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Start your journey today</h2>
                <p className="text-blue-100">Every plan includes a 7-day free trial. No credit card required to start.</p>
              </div>
            </div>
            <Button variant="secondary" className="bg-white text-blue-600 hover:bg-blue-50 whitespace-nowrap" data-testid="button-start-trial">
              Start Free Trial
            </Button>
          </div>
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Pricing Plans</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Choose the perfect plan to automate your IKEA to Ozon marketplace synchronization.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PLANS.map((plan) => (
            <Card 
              key={plan.name}
              className={`relative flex flex-col transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-2 ${
                plan.popular ? "border-blue-600 shadow-blue-600/10" : "border-transparent"
              }`}
              data-testid={`card-plan-${plan.name.toLowerCase()}`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                  <Badge className="bg-blue-600 text-white px-4 py-1 text-sm font-bold uppercase tracking-wider rounded-full shadow-lg">
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="pt-8 text-center">
                <CardTitle className="text-2xl font-bold text-slate-900">{plan.name}</CardTitle>
                <CardDescription className="text-slate-500 mt-2">{plan.description}</CardDescription>
                <div className="mt-6 flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-extrabold text-slate-900">{plan.price}</span>
                  <span className="text-slate-500 font-medium">/month</span>
                </div>
              </CardHeader>

              <CardContent className="flex-grow pt-6">
                <ul className="space-y-4">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="mt-1 bg-blue-100 rounded-full p-0.5">
                        <Check className="w-3.5 h-3.5 text-blue-600" />
                      </div>
                      <span className="text-slate-600 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="pb-8">
                <Button 
                  className={`w-full h-12 text-lg font-bold rounded-xl transition-all ${
                    plan.popular 
                      ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20" 
                      : "bg-slate-900 hover:bg-slate-800 text-white"
                  }`}
                  data-testid={`button-select-plan-${plan.name.toLowerCase()}`}
                >
                  {plan.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-slate-500 text-sm">
            Questions? Contact our sales team at <a href="mailto:sales@syncmaster.com" className="text-blue-600 font-medium hover:underline">sales@syncmaster.com</a>
          </p>
        </div>
      </div>
    </div>
  );
}
