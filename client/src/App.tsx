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
import AdminPage from "@/pages/AdminPage";
import SupportPage from "@/pages/SupportPage";
import SupportDetailPage from "@/pages/SupportDetailPage";
import TermsPage from "@/pages/TermsPage";
import PrivacyPage from "@/pages/PrivacyPage";
import { DashboardLayout } from "@/components/DashboardLayout";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/faq" component={FAQPage} />
      <Route path="/terms" component={TermsPage} />
      <Route path="/privacy" component={PrivacyPage} />
      
      {/* Dashboard Routes with Sidebar */}
      <Route path="/dashboard">
        <DashboardLayout>
          <Dashboard />
        </DashboardLayout>
      </Route>
      <Route path="/products">
        <DashboardLayout>
          <ProductsPage />
        </DashboardLayout>
      </Route>
      <Route path="/api-settings">
        <DashboardLayout>
          <ApiSettingsPage />
        </DashboardLayout>
      </Route>
      <Route path="/subscription">
        <DashboardLayout>
          <SubscriptionPage />
        </DashboardLayout>
      </Route>
      <Route path="/settings">
        <DashboardLayout>
          <SettingsPage />
        </DashboardLayout>
      </Route>
      <Route path="/admin">
        <DashboardLayout>
          <AdminPage />
        </DashboardLayout>
      </Route>
      <Route path="/admin/tickets/:id">
        {(params) => (
          <DashboardLayout>
            <SupportDetailPage ticketId={params.id} isAdmin={true} />
          </DashboardLayout>
        )}
      </Route>
      <Route path="/support">
        <DashboardLayout>
          <SupportPage />
        </DashboardLayout>
      </Route>
      <Route path="/support/:id">
        {(params) => (
          <DashboardLayout>
            <SupportDetailPage ticketId={params.id} />
          </DashboardLayout>
        )}
      </Route>
      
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
