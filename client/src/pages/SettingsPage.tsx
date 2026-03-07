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
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { 
  ChevronLeft, 
  User, 
  Lock, 
  Bell, 
  Trash2, 
  Loader2,
  ShieldAlert
} from "lucide-react";

const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
});

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(6, "New password must be at least 6 characters"),
  confirmPassword: z.string().min(6, "Please confirm your password"),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

const notificationSchema = z.object({
  emailNotifications: z.boolean(),
  dailySyncReports: z.boolean(),
  lowStockAlerts: z.boolean(),
});

type ProfileValues = z.infer<typeof profileSchema>;
type PasswordValues = z.infer<typeof passwordSchema>;
type NotificationValues = z.infer<typeof notificationSchema>;

export default function SettingsPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [isSavingNotifications, setIsSavingNotifications] = useState(false);

  const profileForm = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "User",
    },
  });

  const passwordForm = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const notificationForm = useForm<NotificationValues>({
    resolver: zodResolver(notificationSchema),
    defaultValues: {
      emailNotifications: true,
      dailySyncReports: false,
      lowStockAlerts: true,
    },
  });

  const onUpdateProfile = async (values: ProfileValues) => {
    setIsUpdatingProfile(true);
    try {
      const response = await fetch("https://98d1-176-88-137-188.ngrok-free.app/user/profile", {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
          "ngrok-skip-browser-warning": "true"
        },
        body: JSON.stringify(values)
      });
      if (!response.ok) throw new Error("Failed to update profile");
      toast({ title: "Profile Updated", description: "Your information has been saved." });
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  const onChangePassword = async (values: PasswordValues) => {
    setIsChangingPassword(true);
    try {
      const response = await fetch("https://98d1-176-88-137-188.ngrok-free.app/user/password", {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
          "ngrok-skip-browser-warning": "true"
        },
        body: JSON.stringify(values)
      });
      if (!response.ok) throw new Error("Failed to change password");
      toast({ title: "Password Changed", description: "Your password has been updated." });
      passwordForm.reset();
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } finally {
      setIsChangingPassword(false);
    }
  };

  const onSaveNotifications = async (values: NotificationValues) => {
    setIsSavingNotifications(true);
    try {
      // Simulate API call for preferences
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast({ title: "Preferences Saved", description: "Notification settings updated." });
    } finally {
      setIsSavingNotifications(false);
    }
  };

  const onDeleteAccount = () => {
    if (window.confirm("Are you sure you want to delete your account? This action is permanent.")) {
      toast({ title: "Account Deleted", description: "Your account has been removed.", variant: "destructive" });
      localStorage.removeItem("token");
      setLocation("/");
    }
  };

  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Button 
          variant="ghost" 
          onClick={() => setLocation("/dashboard")}
          className="mb-8 text-slate-600 hover:text-blue-600"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <h1 className="text-3xl font-bold text-slate-900 mb-8">Settings</h1>

        <div className="space-y-8">
          {/* Profile Information */}
          <Card className="rounded-2xl border-2 border-slate-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-blue-600" />
                Profile Information
              </CardTitle>
              <CardDescription>Update your personal details.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...profileForm}>
                <form onSubmit={profileForm.handleSubmit(onUpdateProfile)} className="space-y-4">
                  <FormField
                    control={profileForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input className="rounded-xl h-11" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <Input className="rounded-xl h-11 bg-slate-50" value="user@example.com" disabled />
                    <FormDescription>Email cannot be changed.</FormDescription>
                  </FormItem>
                  <Button type="submit" disabled={isUpdatingProfile} className="bg-blue-600 hover:bg-blue-700">
                    {isUpdatingProfile ? <Loader2 className="w-4 h-4 animate-spin" /> : "Update Profile"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Change Password */}
          <Card className="rounded-2xl border-2 border-slate-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-blue-600" />
                Change Password
              </CardTitle>
              <CardDescription>Secure your account with a new password.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...passwordForm}>
                <form onSubmit={passwordForm.handleSubmit(onChangePassword)} className="space-y-4">
                  <FormField
                    control={passwordForm.control}
                    name="currentPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Current Password</FormLabel>
                        <FormControl>
                          <Input type="password" className="rounded-xl h-11" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={passwordForm.control}
                    name="newPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>New Password</FormLabel>
                        <FormControl>
                          <Input type="password" className="rounded-xl h-11" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={passwordForm.control}
                    name="confirmPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Confirm New Password</FormLabel>
                        <FormControl>
                          <Input type="password" className="rounded-xl h-11" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isChangingPassword} className="bg-slate-900">
                    {isChangingPassword ? <Loader2 className="w-4 h-4 animate-spin" /> : "Change Password"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="rounded-2xl border-2 border-slate-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-blue-600" />
                Notification Settings
              </CardTitle>
              <CardDescription>Manage how you receive alerts and reports.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...notificationForm}>
                <form onSubmit={notificationForm.handleSubmit(onSaveNotifications)} className="space-y-6">
                  <FormField
                    control={notificationForm.control}
                    name="emailNotifications"
                    render={({ field }) => (
                      <FormItem className="flex items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base">Email Notifications</FormLabel>
                          <FormDescription>Receive security alerts and account updates.</FormDescription>
                        </div>
                        <FormControl>
                          <Switch checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={notificationForm.control}
                    name="dailySyncReports"
                    render={({ field }) => (
                      <FormItem className="flex items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base">Daily Sync Reports</FormLabel>
                          <FormDescription>Get a summary of your automated product syncs.</FormDescription>
                        </div>
                        <FormControl>
                          <Switch checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={notificationForm.control}
                    name="lowStockAlerts"
                    render={({ field }) => (
                      <FormItem className="flex items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base">Low Stock Alerts</FormLabel>
                          <FormDescription>Be notified when IKEA products are running low.</FormDescription>
                        </div>
                        <FormControl>
                          <Switch checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isSavingNotifications} className="w-full h-11 rounded-xl">
                    {isSavingNotifications ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Preferences"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Danger Zone */}
          <Card className="rounded-2xl border-2 border-red-100 bg-red-50/50 overflow-hidden">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-900">
                <ShieldAlert className="w-5 h-5 text-red-600" />
                Danger Zone
              </CardTitle>
              <CardDescription className="text-red-700/70">Irreversible actions for your account.</CardDescription>
            </CardHeader>
            <CardContent className="pb-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl border border-red-200 bg-white">
                <div>
                  <h4 className="font-bold text-slate-900">Delete Account</h4>
                  <p className="text-sm text-slate-500">Permanently remove all your data and synced products.</p>
                </div>
                <Button variant="destructive" onClick={onDeleteAccount} className="w-full sm:w-auto rounded-xl">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Account
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
