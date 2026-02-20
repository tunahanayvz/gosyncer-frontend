import { 
  RefreshCcw, 
  BarChart3, 
  ShieldCheck, 
  Globe2, 
  Zap, 
  Layers 
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: RefreshCcw,
    title: "Real-time Sync",
    description: "Changes in your IKEA catalog reflect instantly on Ozon. Stock levels, prices, and descriptions update automatically."
  },
  {
    icon: BarChart3,
    title: "Smart Analytics",
    description: "Track performance across both platforms in one dashboard. See what sells best and optimize your listings."
  },
  {
    icon: ShieldCheck,
    title: "Inventory Protection",
    description: "Never oversell again. Our system automatically reserves stock and pauses listings when inventory runs low."
  },
  {
    icon: Globe2,
    title: "Multi-Region Support",
    description: "Manage different Ozon warehouses and IKEA store locations from a single unified interface."
  },
  {
    icon: Zap,
    title: "Bulk Operations",
    description: "Update thousands of SKUs in seconds. Bulk pricing rules, category mapping, and mass editing tools."
  },
  {
    icon: Layers,
    title: "Category Mapping",
    description: "AI-powered suggestions to map IKEA categories to Ozon's complex category tree automatically."
  }
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-3">Powerful Features</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">
            Everything you need to dominate the marketplace
          </h3>
          <p className="text-lg text-slate-600">
            Built specifically for high-volume furniture sellers. We handle the complexity of API limits and data mapping so you don't have to.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-none shadow-lg shadow-slate-200/50 hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 group">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors duration-300">
                  <feature.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <CardTitle className="text-xl font-bold text-slate-900">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
