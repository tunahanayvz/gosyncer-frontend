import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  UserCheck, 
  UserPlus, 
  TrendingUp, 
  Settings, 
  Globe, 
  List,
  Loader2,
  ShieldAlert
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const API_BASE_URL = "https://98d1-176-88-137-188.ngrok-free.app";

interface Stats {
  totalUsers: number;
  freeUsers: number;
  paidUsers: number;
}

interface User {
  id: string;
  email: string;
  name: string;
  plan: string;
  role: string;
  createdAt: string;
}

export default function AdminPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [stats, setStats] = useState<Stats | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const role = localStorage.getItem("userRole");
    if (role !== "admin") {
      toast({
        title: "Access Denied",
        description: "You do not have permission to view this page.",
        variant: "destructive",
      });
      setLocation("/dashboard");
      return;
    }

    const fetchData = async () => {
      try {
        const [statsRes, usersRes] = await Promise.all([
          fetch(`${API_BASE_URL}/admin/stats`),
          fetch(`${API_BASE_URL}/admin/users`)
        ]);

        if (!statsRes.ok || !usersRes.ok) throw new Error("Failed to fetch admin data");

        const statsData = await statsRes.json();
        const usersData = await usersRes.json();

        setStats(statsData);
        setUsers(usersData.users || []);
      } catch (error) {
        console.error("Admin data fetch error:", error);
        toast({
          title: "Error",
          description: "Failed to load admin dashboard data.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center gap-3">
        <ShieldAlert className="w-8 h-8 text-blue-600" />
        <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-2 border-blue-50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Total Users</CardTitle>
            <Users className="w-4 h-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats?.totalUsers || 0}</div>
            <p className="text-xs text-slate-400 mt-1">+12% from last month</p>
          </CardContent>
        </Card>
        <Card className="border-2 border-green-50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Paid Users</CardTitle>
            <UserCheck className="w-4 h-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats?.paidUsers || 0}</div>
            <p className="text-xs text-slate-400 mt-1">{Math.round((stats?.paidUsers || 0) / (stats?.totalUsers || 1) * 100)}% conversion rate</p>
          </CardContent>
        </Card>
        <Card className="border-2 border-slate-50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Free Users</CardTitle>
            <UserPlus className="w-4 h-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats?.freeUsers || 0}</div>
            <p className="text-xs text-slate-400 mt-1">Acquisition focused</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Users Table */}
        <Card className="lg:col-span-2 border-2 border-slate-100 shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b border-slate-100">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" />
              Manage Users
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50/50 text-xs font-bold text-slate-500 uppercase">
                  <tr>
                    <th className="px-6 py-4">User</th>
                    <th className="px-6 py-4">Plan</th>
                    <th className="px-6 py-4">Role</th>
                    <th className="px-6 py-4">Joined</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-bold text-slate-900">{user.name}</p>
                          <p className="text-xs text-slate-500">{user.email}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                          user.plan === 'Pro' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {user.plan}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">{user.role}</td>
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Button variant="ghost" size="sm" className="text-blue-600 font-bold">Details</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* System Settings */}
        <div className="space-y-6">
          <Card className="border-2 border-slate-100 shadow-sm rounded-2xl">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Settings className="w-5 h-5 text-blue-600" />
                System Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-600 flex items-center gap-2">
                    <Globe className="w-4 h-4" /> USD Exchange Rate
                  </span>
                  <span className="font-bold text-slate-900">34.12 TRY</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 w-[65%]" />
                </div>
              </div>

              <div className="space-y-4">
                <span className="text-sm font-medium text-slate-600 flex items-center gap-2">
                  <List className="w-4 h-4" /> Available Categories
                </span>
                <div className="flex flex-wrap gap-2">
                  {['Lambalar', 'Kulplar', 'Mumlar', 'Mutfak', 'Banyo'].map((cat) => (
                    <span key={cat} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold">
                      {cat}
                    </span>
                  ))}
                </div>
                <Button variant="outline" className="w-full border-2 text-xs font-bold h-10">
                  Manage Categories
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-blue-600 border-none shadow-lg shadow-blue-600/20 rounded-2xl text-white">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-6 h-6" />
                <h3 className="font-bold">System Health</h3>
              </div>
              <p className="text-blue-100 text-sm">All systems operational. IKEA and Ozon sync services are running normally.</p>
              <div className="flex items-center gap-2 text-xs font-bold bg-white/10 p-2 rounded-lg">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Last backup: 24m ago
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
