import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Dashboard from "@/pages/Dashboard";
import ProductsPage from "@/pages/ProductsPage";
import SubscriptionPage from "@/pages/SubscriptionPage";
import ApiSettingsPage from "@/pages/ApiSettingsPage";
import SettingsPage from "@/pages/SettingsPage";
import FAQPage from "@/pages/FAQPage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/products" component={ProductsPage} />
      <Route path="/subscription" component={SubscriptionPage} />
      <Route path="/api-settings" component={ApiSettingsPage} />
      <Route path="/settings" component={SettingsPage} />
      <Route path="/faq" component={FAQPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
