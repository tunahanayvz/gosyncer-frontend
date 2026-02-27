import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { 
  ChevronLeft, 
  Settings, 
  ExternalLink, 
  Info, 
  CheckCircle2, 
  Loader2,
  ShieldCheck,
  Percent
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

const apiSettingsSchema = z.object({
  clientId: z.string().min(1, "Client ID is required"),
  apiKey: z.string().min(1, "API Key is required"),
});

const profitMarginSchema = z.object({
  lambalar: z.coerce.number().min(0),
  kulplar: z.coerce.number().min(0),
  mumlar: z.coerce.number().min(0),
});

type ApiSettingsValues = z.infer<typeof apiSettingsSchema>;
type ProfitMarginValues = z.infer<typeof profitMarginSchema>;

export default function ApiSettingsPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isTesting, setIsTesting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isSavingMargins, setIsSavingMargins] = useState(false);

  const form = useForm<ApiSettingsValues>({
    resolver: zodResolver(apiSettingsSchema),
    defaultValues: {
      clientId: "",
      apiKey: "",
    },
  });

  const marginForm = useForm<ProfitMarginValues>({
    resolver: zodResolver(profitMarginSchema),
    defaultValues: {
      lambalar: 100,
      kulplar: 100,
      mumlar: 100,
    },
  });

  useEffect(() => {
    const fetchMargins = async () => {
      try {
        const response = await fetch("https://98d1-176-88-137-188.ngrok-free.app/api/profit-margins");
        if (response.ok) {
          const data = await response.json();
          const margins: any = {};
          data.forEach((item: any) => {
            margins[item.category_name] = item.profit_margin;
          });
          marginForm.reset(margins);
        }
      } catch (error) {
        console.error("Failed to fetch margins", error);
      }
    };
    fetchMargins();
  }, []);

  const onTestConnection = async () => {
    const isValid = await form.trigger();
    if (!isValid) return;

    const values = form.getValues();
    setIsTesting(true);
    try {
      const response = await fetch("https://98d1-176-88-137-188.ngrok-free.app/api/ozon-credentials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ client_id: values.clientId, api_key: values.apiKey, test_only: true })
      });
      
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Connection failed");
      }

      toast({
        title: "Connection Successful",
        description: data.message || "Your Ozon API credentials are valid.",
      });
    } catch (error: any) {
      toast({
        title: "Connection Failed",
        description: error.message || "Could not connect to Ozon API.",
        variant: "destructive",
      });
    } finally {
      setIsTesting(false);
    }
  };

  const onSave = async (values: ApiSettingsValues) => {
    setIsSaving(true);
    try {
      const response = await fetch("https://98d1-176-88-137-188.ngrok-free.app/api/ozon-credentials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ client_id: values.clientId, api_key: values.apiKey })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save settings");
      }

      toast({
        title: "Settings Saved",
        description: data.message || "Your API credentials have been updated successfully.",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to save settings.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const onSaveMargins = async (values: ProfitMarginValues) => {
    setIsSavingMargins(true);
    try {
      const body = Object.entries(values).map(([name, margin]) => ({
        category_name: name,
        profit_margin: margin
      }));

      const response = await fetch("https://98d1-176-88-137-188.ngrok-free.app/api/profit-margins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });

      if (!response.ok) {
        throw new Error("Failed to save profit margins");
      }

      toast({
        title: "Başarılı",
        description: "Kar marjları güncellendi.",
      });
    } catch (error: any) {
      toast({
        title: "Hata",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsSavingMargins(false);
    }
  };

  return (
    <div className="py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Button 
          variant="ghost" 
          onClick={() => setLocation("/dashboard")}
          className="mb-8 text-slate-600 hover:text-blue-600"
          data-testid="button-back-dashboard"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-600/20">
            <Settings className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">API Connection</h1>
            <p className="text-slate-500">Connect your Ozon seller account to SyncMaster</p>
          </div>
        </div>

        <div className="grid gap-8">
          {/* Profit Margin Settings */}
          <Card className="border-2 border-slate-200 shadow-xl rounded-2xl overflow-hidden">
            <CardHeader className="bg-slate-50 border-b border-slate-200">
              <CardTitle className="text-lg flex items-center gap-2">
                <Percent className="w-5 h-5 text-blue-600" />
                Kar Marjı Ayarları
              </CardTitle>
              <CardDescription>
                Kategori bazlı kar marjı yüzdelerini buradan yönetebilirsiniz.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <Form {...marginForm}>
                <form onSubmit={marginForm.handleSubmit(onSaveMargins)} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <FormField
                      control={marginForm.control}
                      name="lambalar"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Lambalar (%)</FormLabel>
                          <FormControl>
                            <Input type="number" className="h-11 rounded-xl border-2" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={marginForm.control}
                      name="kulplar"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Kulplar (%)</FormLabel>
                          <FormControl>
                            <Input type="number" className="h-11 rounded-xl border-2" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={marginForm.control}
                      name="mumlar"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Mumlar (%)</FormLabel>
                          <FormControl>
                            <Input type="number" className="h-11 rounded-xl border-2" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={isSavingMargins}
                    className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-600/20"
                  >
                    {isSavingMargins ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Kaydet"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          <Card className="border-2 border-slate-200 shadow-xl rounded-2xl overflow-hidden" data-testid="card-api-settings">
            <CardHeader className="bg-slate-50 border-b border-slate-200">
              <CardTitle className="text-lg flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-600" />
                Ozon API Credentials
              </CardTitle>
              <CardDescription>
                Your credentials are encrypted and stored securely.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSave)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="clientId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Client ID</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="e.g. 123456" 
                            className="h-11 rounded-xl border-2 focus:ring-blue-600/20"
                            {...field} 
                            data-testid="input-client-id"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="apiKey"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>API Key</FormLabel>
                        <FormControl>
                          <Input 
                            type="password" 
                            placeholder="••••••••••••••••" 
                            className="h-11 rounded-xl border-2 focus:ring-blue-600/20"
                            {...field} 
                            data-testid="input-api-key"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={onTestConnection}
                      disabled={isTesting || isSaving}
                      className="flex-1 h-12 rounded-xl border-2 font-bold transition-all"
                      data-testid="button-test-connection"
                    >
                      {isTesting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Testing...
                        </>
                      ) : (
                        "Test Connection"
                      )}
                    </Button>
                    <Button
                      type="submit"
                      disabled={isTesting || isSaving}
                      className="flex-1 h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-600/20 transition-all"
                      data-testid="button-save-api"
                    >
                      {isSaving ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        "Save Credentials"
                      )}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>

          <Card className="border-2 border-blue-100 bg-blue-50/50 rounded-2xl shadow-sm" data-testid="card-help-guide">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2 text-blue-900">
                <Info className="w-5 h-5 text-blue-600" />
                How to get your Ozon API credentials
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-600 leading-relaxed">
              <ol className="list-decimal list-inside space-y-2 ml-1">
                <li>Log in to your <span className="font-bold">Ozon Seller Center</span> account.</li>
                <li>Go to <span className="font-bold">Settings</span> → <span className="font-bold">API Keys</span>.</li>
                <li>Select the <span className="font-bold">"Admin"</span> role for the key.</li>
                <li>Copy your <span className="font-bold">Client ID</span> and generate a new <span className="font-bold">API Key</span>.</li>
              </ol>
            </CardContent>
            <CardFooter className="border-t border-blue-100 mt-2 pt-4">
              <a 
                href="https://seller.ozon.ru/help/en/api/auth/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-600 font-bold flex items-center gap-2 hover:underline"
                data-testid="link-ozon-guide"
              >
                View Official Ozon Guide
                <ExternalLink className="w-4 h-4" />
              </a>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
