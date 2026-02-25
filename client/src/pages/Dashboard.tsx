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
  Settings
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface User {
  name: string;
  email: string;
}

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLocation("/");
      return;
    }

    // In a real app, we'd fetch user profile from API using the token
    // For now, we'll assume the user is logged in if token exists
    // We could decode JWT if it's a standard one, but for simplicity:
    setUser({ name: "User", email: "" }); 
  }, [setLocation]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    toast({
      title: "Logged out",
      description: "You have been successfully logged out.",
    });
    setLocation("/");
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
            <span className="font-display font-bold text-lg text-slate-900">SyncMaster</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200">
              <UserIcon className="w-4 h-4 text-slate-500" />
              <span className="text-sm font-medium text-slate-700">{user.name}</span>
            </div>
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
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <LayoutDashboard className="w-6 h-6 text-blue-600" />
              Dashboard Overview
            </h1>
            <p className="text-slate-500 mt-1">Manage your IKEA to Ozon product synchronization.</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button 
              variant="outline"
              onClick={() => setLocation("/api-settings")}
              className="border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl h-11 px-6"
              data-testid="button-api-connection"
            >
              <Settings className="w-5 h-5 mr-2" />
              API Connection
            </Button>
            <Button 
              variant="outline"
              onClick={() => setLocation("/subscription")}
              className="border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl h-11 px-6"
              data-testid="button-manage-subscription"
            >
              <CreditCard className="w-5 h-5 mr-2" />
              Subscription
            </Button>
            <Button 
              onClick={() => setLocation("/products")}
              className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20 transition-all hover:scale-105 rounded-xl h-11 px-6"
              data-testid="button-add-products"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add Products from IKEA
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider">Total Products</CardTitle>
              <Package className="h-5 w-5 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">0</div>
              <p className="text-xs text-slate-400 mt-1">Synced from IKEA</p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider">Active Products</CardTitle>
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">0</div>
              <p className="text-xs text-slate-400 mt-1">Live on Ozon</p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider">Out of Stock</CardTitle>
              <AlertCircle className="h-5 w-5 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">0</div>
              <p className="text-xs text-slate-400 mt-1">Require attention</p>
            </CardContent>
          </Card>
        </div>

        {/* Empty State */}
        <Card className="border-dashed border-2 border-slate-200 bg-transparent py-16">
          <CardContent className="flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-6">
              <Package className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No products yet</h3>
            <p className="text-slate-500 max-w-sm mb-8">
              Start by adding products from IKEA catalog to sync them with your Ozon marketplace account.
            </p>
            <Button variant="outline" className="border-2 rounded-xl h-11 px-8 hover:bg-slate-50">
              Explore IKEA Catalog
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
