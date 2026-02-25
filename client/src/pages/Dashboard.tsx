import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  LayoutDashboard, 
  Package, 
  CheckCircle2, 
  AlertCircle, 
  Plus, 
  LogOut,
  User as UserIcon,
  ShoppingBag,
  CreditCard,
  Settings,
  RefreshCcw,
  Clock,
  ExternalLink,
  ShieldCheck,
  ShieldAlert,
  Settings2,
  HelpCircle
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

interface User {
  name: string;
  email: string;
}

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [user, setUser] = useState<User | null>(null);
  const [apiConnected, setApiConnected] = useState(false);
  const [recentActivity, setRecentActivity] = useState<{id: string, action: string, time: string}[]>([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLocation("/");
      return;
    }

    setUser({ name: "User", email: "" }); 
    
    // Mock recent activity
    setRecentActivity([
      { id: "1", action: "Connected Ozon API", time: "2 hours ago" },
      { id: "2", action: "Updated Lambalar category", time: "5 hours ago" },
      { id: "3", action: "Synced 196 products", time: "Yesterday" },
      { id: "4", action: "User registration", time: "2 days ago" },
    ]);
  }, [setLocation]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    toast({
      title: "Logged out",
      description: "You have been successfully logged out.",
    });
    setLocation("/");
  };

  const handleManualSync = () => {
    toast({
      title: "Sync Started",
      description: "Manual synchronization process has been initiated.",
    });
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50/50">
      {/* Dashboard Header */}
      <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 bg-blue-600 rounded shadow-md shadow-blue-600/20">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-lg text-slate-900 cursor-pointer" onClick={() => setLocation("/dashboard")}>SyncMaster</span>
          </div>

          <div className="flex items-center gap-4">
            <div 
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 cursor-pointer hover:bg-slate-200 transition-colors"
              onClick={() => setLocation("/settings")}
            >
              <UserIcon className="w-4 h-4 text-slate-500" />
              <span className="text-sm font-medium text-slate-700">{user.name}</span>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setLocation("/faq")}
              className="text-slate-600 hover:text-blue-600"
            >
              <HelpCircle className="w-4 h-4 mr-2" />
              FAQ
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setLocation("/settings")}
              className="text-slate-600 hover:text-blue-600"
            >
              <Settings2 className="w-4 h-4 mr-2" />
              Settings
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleLogout}
              className="text-slate-600 hover:text-red-600 hover:bg-red-50"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                <LayoutDashboard className="w-8 h-8 text-blue-600" />
                Dashboard
              </h1>
              {apiConnected ? (
                <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-green-200 flex items-center gap-1.5 py-1 px-3">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Ozon API Connected
                </Badge>
              ) : (
                <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 flex items-center gap-1.5 py-1 px-3">
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
                  Connect your Ozon API
                </Badge>
              )}
            </div>
            <p className="text-slate-500 text-lg">Manage your IKEA to Ozon product synchronization.</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <Button 
              onClick={() => setLocation("/products")}
              className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20 transition-all hover:scale-105 rounded-xl h-12 px-6 font-bold"
              data-testid="button-add-products"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add Products
            </Button>
            <Button 
              variant="outline"
              onClick={handleManualSync}
              className="border-slate-200 bg-white text-slate-700 hover:bg-slate-50 rounded-xl h-12 px-6 font-bold shadow-sm"
              data-testid="button-sync-now"
            >
              <RefreshCcw className="w-5 h-5 mr-2" />
              Sync Now
            </Button>
            <Button 
              variant="outline"
              onClick={() => setLocation("/api-settings")}
              className="border-slate-200 bg-white text-slate-700 hover:bg-slate-50 rounded-xl h-12 px-6 font-bold shadow-sm"
              data-testid="button-api-connection"
            >
              <Settings className="w-5 h-5 mr-2" />
              API Settings
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow bg-white rounded-2xl overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-widest">Total Products</CardTitle>
                  <Package className="h-5 w-5 text-blue-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-black text-slate-900">0</div>
                  <p className="text-xs text-slate-400 mt-2 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Synced from IKEA
                  </p>
                </CardContent>
              </Card>

              <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow bg-white rounded-2xl overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-widest">Active Products</CardTitle>
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-black text-slate-900">0</div>
                  <p className="text-xs text-slate-400 mt-2 flex items-center gap-1">
                    <ExternalLink className="w-3 h-3" /> Live on Ozon
                  </p>
                </CardContent>
              </Card>

              <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow bg-white rounded-2xl overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-widest">Issues</CardTitle>
                  <AlertCircle className="h-5 w-5 text-red-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-black text-slate-900">0</div>
                  <p className="text-xs text-slate-400 mt-2 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> Require attention
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card className="border-slate-200 shadow-sm bg-white rounded-2xl overflow-hidden">
              <CardHeader className="border-b border-slate-50 pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-blue-600" />
                    Recent Activity
                  </CardTitle>
                  <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 font-bold">
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                {recentActivity.length > 0 ? (
                  <div className="divide-y divide-slate-50">
                    {recentActivity.map((activity) => (
                      <div key={activity.id} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50/50 transition-colors cursor-pointer">
                        <div className="flex items-center gap-4">
                          <div className="w-2 h-2 rounded-full bg-blue-500" />
                          <span className="font-medium text-slate-700">{activity.action}</span>
                        </div>
                        <span className="text-sm text-slate-400">{activity.time}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-12 flex flex-col items-center justify-center text-slate-400">
                    <Package className="w-12 h-12 mb-3 opacity-20" />
                    <p>No activity yet</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            {/* Quick Stats/Info Card */}
            <Card className="bg-slate-900 border-none rounded-2xl p-6 text-white overflow-hidden relative">
              <div className="relative z-10">
                <h3 className="font-bold text-lg mb-2">Upgrade to Pro</h3>
                <p className="text-slate-400 text-sm mb-6">Unlock hourly sync, 500 products, and priority support.</p>
                <Button 
                  onClick={() => setLocation("/subscription")}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold h-11 rounded-xl shadow-lg shadow-blue-600/20"
                >
                  View Plans
                </Button>
              </div>
              <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-48 h-48 bg-blue-600/20 rounded-full blur-3xl"></div>
            </Card>

            {/* Getting Started Guide */}
            <Card className="border-slate-200 bg-white rounded-2xl overflow-hidden p-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Package className="w-6 h-6 text-slate-400" />
                </div>
                <h4 className="font-bold text-slate-900 mb-1">Getting Started</h4>
                <p className="text-sm text-slate-500 mb-4">Connect Ozon and sync your first IKEA products.</p>
                <Button variant="outline" className="w-full h-10 rounded-xl" onClick={() => setLocation("/products")}>
                  Guide
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
