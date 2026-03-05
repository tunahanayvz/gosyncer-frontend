import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Package, 
  Settings, 
  CreditCard, 
  Settings2, 
  HelpCircle,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Box,
  ShoppingBag,
  User as UserIcon,
  Key,
  ShieldAlert,
  LifeBuoy
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface SidebarProps {
  children: React.ReactNode;
}

const MENU_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { id: "admin", label: "Admin Panel", icon: ShieldAlert, path: "/admin", adminOnly: true },
  { id: "products", label: "Products", icon: Package, path: "/products" },
  { id: "api-settings", label: "API Connection", icon: Key, path: "/api-settings" },
  { id: "subscription", label: "Subscription", icon: CreditCard, path: "/subscription" },
  { id: "support", label: "Support", icon: LifeBuoy, path: "/support" },
  { id: "settings", label: "Settings", icon: Settings2, path: "/settings" },
  { id: "faq", label: "FAQ", icon: HelpCircle, path: "/faq" },
];

export function DashboardLayout({ children }: SidebarProps) {
  const [location, setLocation] = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { toast } = useToast();
  
  // Simulated user data - in real app would come from context/auth hook
  const token = localStorage.getItem("token");
  const storedRole = localStorage.getItem("userRole");
  
  const user = { 
    name: "User", 
    email: "user@example.com", 
    role: storedRole || "user" 
  };

  if (storedRole === "admin") {
    console.log("Admin role detected in DashboardLayout, sidebar should show Admin Panel");
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    toast({
      title: "Logged out",
      description: "You have been successfully logged out.",
    });
    setLocation("/");
  };

  const NavItem = ({ item }: { item: typeof MENU_ITEMS[0] }) => {
    if (item.adminOnly && user.role !== "admin") return null;
    
    const isActive = location === item.path;
    return (
      <Link href={item.path}>
        <a
          onClick={() => setIsMobileOpen(false)}
          className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group mb-1",
            isActive 
              ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
              : "text-slate-600 hover:bg-slate-100 hover:text-blue-600"
          )}
        >
          <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-slate-400 group-hover:text-blue-600")} />
          <span className="font-bold">{item.label}</span>
          {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
        </a>
      </Link>
    );
  };

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-72 bg-white border-r border-slate-200 sticky top-0 h-screen">
        <div className="p-6 border-b border-slate-50">
          <Link href="/dashboard">
            <a className="flex items-center gap-3">
              <div className="relative flex items-center justify-center w-10 h-10 bg-blue-600 rounded-lg shadow-lg shadow-blue-600/20">
                <Box className="w-6 h-6 text-white absolute" />
                <ShoppingBag className="w-3 h-3 text-yellow-300 absolute -bottom-1 -right-1" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-slate-900">
                Sync<span className="text-blue-600">Master</span>
              </span>
            </a>
          </Link>
        </div>

        <nav className="flex-grow p-4 mt-4">
          {MENU_ITEMS.map((item) => (
            <NavItem key={item.id} item={item} />
          ))}
        </nav>

        <div className="p-4 border-t border-slate-50 space-y-4">
          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-slate-50 border border-slate-100">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
              <UserIcon className="w-5 h-5 text-blue-600" />
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-slate-900 truncate">{user.name}</p>
              <p className="text-xs text-slate-500 truncate">{user.email}</p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-3 text-slate-600 hover:text-red-600 hover:bg-red-50 h-12 rounded-xl"
            onClick={handleLogout}
          >
            <LogOut className="w-5 h-5" />
            <span className="font-bold">Logout</span>
          </Button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 z-40 px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <Box className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-slate-900">SyncMaster</span>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setIsMobileOpen(true)}>
          <Menu className="w-6 h-6" />
        </Button>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        >
          <aside 
            className="w-72 h-full bg-white flex flex-col shadow-2xl animate-in slide-in-from-left duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 flex items-center justify-between border-b border-slate-50">
              <span className="font-bold text-xl text-slate-900">Menu</span>
              <Button variant="ghost" size="icon" onClick={() => setIsMobileOpen(false)}>
                <X className="w-6 h-6" />
              </Button>
            </div>
            <nav className="flex-grow p-4">
              {MENU_ITEMS.map((item) => (
                <NavItem key={item.id} item={item} />
              ))}
            </nav>
            <div className="p-4 border-t border-slate-50">
              <Button 
                variant="ghost" 
                className="w-full justify-start gap-3 text-slate-600 hover:text-red-600 h-12"
                onClick={handleLogout}
              >
                <LogOut className="w-5 h-5" />
                <span className="font-bold">Logout</span>
              </Button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-grow pt-16 lg:pt-0">
        <div className="h-full">
          {children}
        </div>
      </main>
    </div>
  );
}
