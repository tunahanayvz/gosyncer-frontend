import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ChevronLeft, 
  LayoutGrid, 
  ChevronRight, 
  Lock, 
  Info,
  CheckCircle2,
  AlertCircle,
  Loader2
} from "lucide-react";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface Product {
  id: string;
  name: string;
  image: string;
  ikeaPrice: number;
  ozonPrice: number;
  stock: string;
}

const BRANDS = [
  { id: "ikea", name: "IKEA", active: true },
  { id: "zara", name: "Zara Home", active: false, badge: "Coming Soon" }
];

const CATEGORIES = [
  { id: "lambalar", name: "Lambalar" },
  { id: "kulplar", name: "Kulplar" },
  { id: "mumlar", name: "Mumlar" }
];

export default function ProductsPage() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [selectedBrand, setSelectedBrand] = useState("ikea");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [profitMargin, setProfitMargin] = useState(100);
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const [totalCount, setTotalCount] = useState(0);

  const [categoryCounts, setCategoryCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    const fetchCounts = async () => {
      const counts: Record<string, number> = {};
      for (const cat of CATEGORIES) {
        try {
          const res = await fetch(`https://98d1-176-88-137-188.ngrok-free.app/products?category=${cat.id}`, {
            headers: { "Authorization": `Bearer ${localStorage.getItem("token")}`, "ngrok-skip-browser-warning": "true" },
          });
          const data = await res.json();
          counts[cat.id] = data.total || 0;
        } catch (e) {
          console.error(`Failed to fetch count for ${cat.id}`, e);
          counts[cat.id] = 0;
        }
      }
      setCategoryCounts(counts);
    };
    fetchCounts();
  }, []);

  const fetchProducts = async () => {
    if (!selectedCategory) return;
    setIsLoading(true);
    try {
      const response = await fetch(`https://98d1-176-88-137-188.ngrok-free.app/products?category=${selectedCategory}&profit_margin=${profitMargin}`, {
        headers: { "Authorization": `Bearer ${localStorage.getItem("token")}`, "ngrok-skip-browser-warning": "true" },
      });
      const data = await response.json();
      
      const total = data.total || 0;
      setTotalCount(total);
      
      const mappedProducts: Product[] = (data.products || []).slice(0, 5).map((p: any) => ({
        id: p.id || Math.random().toString(),
        name: p.name,
        image: p.thumbnail,
        ikeaPrice: p.price_try,
        ozonPrice: p.price_usd,
        stock: p.stock
      }));
      
      setProducts(mappedProducts);
      setStep(3);
    } catch (error) {
      console.error("Failed to fetch products", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Button 
          variant="ghost" 
          onClick={() => setLocation("/dashboard")}
          className="mb-8 text-slate-600 hover:text-blue-600"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="space-y-12">
          {/* Step 1: Select Brand */}
          <section className={`transition-all duration-500 ${step >= 1 ? 'opacity-100' : 'opacity-50'}`}>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">1</div>
              <h2 className="text-2xl font-bold text-slate-900">Select Brand</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {BRANDS.map((brand) => (
                <Card 
                  key={brand.id}
                  onClick={() => brand.active && setSelectedBrand(brand.id)}
                  className={`relative cursor-pointer transition-all border-2 ${
                    selectedBrand === brand.id 
                      ? "border-blue-600 ring-4 ring-blue-600/10" 
                      : "border-transparent hover:border-slate-200"
                  } ${!brand.active && 'opacity-60 cursor-not-allowed'}`}
                >
                  <CardContent className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg ${brand.active ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'}`}>
                        {brand.name[0]}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900">{brand.name}</h3>
                        {brand.badge && <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">{brand.badge}</span>}
                      </div>
                    </div>
                    {selectedBrand === brand.id && brand.active && <CheckCircle2 className="w-6 h-6 text-blue-600" />}
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Step 2: Select Category */}
          {selectedBrand && (
            <section className="relative z-50 transition-all duration-500 opacity-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">2</div>
                <h2 className="text-2xl font-bold text-slate-900">Select Category & Margin</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                <div className="space-y-2 relative z-50">
                  <label className="text-sm font-bold text-slate-700">Category</label>
                  <Select onValueChange={(val) => setSelectedCategory(val)} value={selectedCategory}>
                    <SelectTrigger className="h-12 text-lg border-2 rounded-xl focus:ring-blue-600/20 relative z-50">
                      <SelectValue placeholder="Choose a category" />
                    </SelectTrigger>
                    <SelectContent className="relative z-[100] bg-white">
                      {CATEGORIES.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          <div className="flex justify-between items-center w-full min-w-[300px]">
                            <span>{cat.name}</span>
                            <span className="text-xs text-slate-400 font-medium bg-slate-100 px-2 py-1 rounded-md">
                              {categoryCounts[cat.id] !== undefined ? categoryCounts[cat.id] : "..."} items
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2 relative">
                  <label className="text-sm font-bold text-slate-700">Kar Marjı (%)</label>
                  <div className="flex gap-4">
                    <div className="relative flex-grow">
                      <Input
                        type="number"
                        min="10"
                        value={profitMargin}
                        onChange={(e) => setProfitMargin(Number(e.target.value))}
                        className="h-12 text-lg border-2 rounded-xl focus:ring-blue-600/20 pl-4 pr-10"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">%</span>
                    </div>
                    <Button 
                      onClick={fetchProducts}
                      disabled={!selectedCategory || isLoading}
                      className="h-12 px-8 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20"
                    >
                      {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Ürünleri Bul"}
                    </Button>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Step 3: Product Preview */}
          {step === 3 && (
            <section className="relative z-0 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">3</div>
                <h2 className="text-2xl font-bold text-slate-900">Product Preview</h2>
              </div>

              <Card className="border-2 border-slate-200 shadow-xl rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Product</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">IKEA Price</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Ozon Price</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {products.map((product) => (
                        <tr key={product.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-4">
                              <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover border border-slate-200" />
                              <span className="font-bold text-slate-900">{product.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 font-medium text-slate-600">{product.ikeaPrice} TRY</td>
                          <td className="px-6 py-4">
                            <span className="font-bold text-blue-600">${product.ozonPrice}</span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              product.stock === 'In Stock' ? 'bg-green-100 text-green-700' : 
                              product.stock === 'Limited' ? 'bg-yellow-100 text-yellow-700' : 
                              'bg-red-100 text-red-700'
                            }`}>
                              {product.stock}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                {/* Blurred Overlay for Free Users */}
                <div className="relative py-12 px-6 bg-slate-50/80 backdrop-blur-sm flex flex-col items-center justify-center border-t border-slate-200">
                  <div className="flex items-center gap-3 text-slate-900 font-bold text-xl mb-4">
                    <Lock className="w-6 h-6 text-blue-600" />
                    <span>🔒 {Math.max(0, totalCount - 5)} more products. Upgrade to view all</span>
                  </div>
                  <p className="text-slate-500 mb-8 max-w-md text-center">
                    You've reached the preview limit for free accounts. Unlock your full potential by upgrading to a professional plan.
                  </p>
                  
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="inline-block">
                          <Button disabled className="h-14 px-10 text-lg bg-slate-300 text-slate-500 rounded-xl cursor-not-allowed">
                            Upload to Ozon
                          </Button>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent className="bg-slate-900 text-white border-none p-3 rounded-lg shadow-xl">
                        <div className="flex items-center gap-2">
                          <Info className="w-4 h-4" />
                          <span>Subscribe to unlock</span>
                        </div>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </Card>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
