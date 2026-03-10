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
  ShieldAlert,
  MessageSquare,
  Clock,
  ChevronRight,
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

interface Ticket {
  id: string;
  ticketNumber: string;
  userEmail: string;
  subject: string;
  priority: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

function normalizeAdminTicket(raw: any): Ticket {
  return {
    id: raw.id,
    ticketNumber: raw.ticket_number || raw.ticketNumber || "",
    userEmail: raw.users?.email || raw.userEmail || "",
    subject: raw.subject || "",
    priority: raw.priority || "medium",
    status: raw.status || "open",
    createdAt: raw.created_at || raw.createdAt || "",
    updatedAt: raw.updated_at || raw.updatedAt || "",
  };
}

const priorityColors: Record<string, string> = {
  low: "bg-green-100 text-green-700",
  medium: "bg-yellow-100 text-yellow-700",
  high: "bg-red-100 text-red-700",
};

const statusColors: Record<string, string> = {
  open: "bg-blue-100 text-blue-700",
  in_progress: "bg-orange-100 text-orange-700",
  "in progress": "bg-orange-100 text-orange-700",
  resolved: "bg-green-100 text-green-700",
  closed: "bg-slate-100 text-slate-500",
};

function capitalize(s: string): string {
  if (!s) return s;
  return s.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

type TabFilter = "All" | "open" | "in_progress" | "resolved" | "closed";

export default function AdminPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [stats, setStats] = useState<Stats | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"users" | "tickets">("users");
  const [ticketFilter, setTicketFilter] = useState<TabFilter>("All");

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
        const token = localStorage.getItem("token");
        const [statsRes, usersRes, ticketsRes] = await Promise.all([
          fetch(`${API_BASE_URL}/admin/stats`, {
            headers: { Authorization: `Bearer ${token}`, "ngrok-skip-browser-warning": "true" },
          }),
          fetch(`${API_BASE_URL}/admin/users`, {
            headers: { Authorization: `Bearer ${token}`, "ngrok-skip-browser-warning": "true" },
          }),
          fetch(`${API_BASE_URL}/api/tickets`, {
            headers: { Authorization: `Bearer ${token}`, "ngrok-skip-browser-warning": "true" },
          }),
        ]);

        if (statsRes.ok) {
          const statsData = await statsRes.json();
          setStats(statsData);
        }
        if (usersRes.ok) {
          const usersData = await usersRes.json();
          setUsers(usersData.users || []);
        }
        if (ticketsRes.ok) {
          const ticketsData = await ticketsRes.json();
          setTickets((ticketsData.tickets || []).map(normalizeAdminTicket));
        }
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

  const filteredTickets = ticketFilter === "All"
    ? tickets
    : tickets.filter((t) => t.status.toLowerCase() === ticketFilter.toLowerCase());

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

      <div className="flex gap-2 border-b border-slate-200">
        <button
          onClick={() => setActiveTab("users")}
          className={`px-4 py-3 font-bold text-sm border-b-2 transition-colors ${
            activeTab === "users" ? "border-blue-600 text-blue-600" : "border-transparent text-slate-500 hover:text-slate-700"
          }`}
          data-testid="tab-users"
        >
          <Users className="w-4 h-4 inline-block mr-2" />
          Users
        </button>
        <button
          onClick={() => setActiveTab("tickets")}
          className={`px-4 py-3 font-bold text-sm border-b-2 transition-colors ${
            activeTab === "tickets" ? "border-blue-600 text-blue-600" : "border-transparent text-slate-500 hover:text-slate-700"
          }`}
          data-testid="tab-tickets"
        >
          <MessageSquare className="w-4 h-4 inline-block mr-2" />
          Support Tickets
          {tickets.filter((t) => t.status.toLowerCase() === "open").length > 0 && (
            <span className="ml-2 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-700">
              {tickets.filter((t) => t.status.toLowerCase() === "open").length}
            </span>
          )}
        </button>
      </div>

      {activeTab === "users" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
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
                            user.plan === "Pro" ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-600"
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
                    {["Lambalar", "Kulplar", "Mumlar", "Mutfak", "Banyo"].map((cat) => (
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
      )}

      {activeTab === "tickets" && (
        <div className="space-y-4">
          <div className="flex gap-2 flex-wrap">
            {([
              { label: "All", value: "All" },
              { label: "Open", value: "open" },
              { label: "In Progress", value: "in_progress" },
              { label: "Resolved", value: "resolved" },
              { label: "Closed", value: "closed" },
            ] as { label: string; value: TabFilter }[]).map((filter) => (
              <Button
                key={filter.value}
                variant={ticketFilter === filter.value ? "default" : "outline"}
                size="sm"
                onClick={() => setTicketFilter(filter.value)}
                className={`rounded-lg text-xs font-bold ${
                  ticketFilter === filter.value ? "bg-blue-600 text-white" : "border-2"
                }`}
                data-testid={`filter-${filter.value.toLowerCase().replace("_", "-")}`}
              >
                {filter.label}
                {filter.value !== "All" && (
                  <span className="ml-1.5 opacity-70">
                    ({tickets.filter((t) => t.status.toLowerCase() === filter.value.toLowerCase()).length})
                  </span>
                )}
              </Button>
            ))}
          </div>

          <Card className="border-2 border-slate-100 shadow-sm rounded-2xl overflow-hidden">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50/50 text-xs font-bold text-slate-500 uppercase">
                    <tr>
                      <th className="px-6 py-4">Ticket</th>
                      <th className="px-6 py-4">User</th>
                      <th className="px-6 py-4">Priority</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Created</th>
                      <th className="px-6 py-4">Updated</th>
                      <th className="px-6 py-4"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredTickets.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="px-6 py-12 text-center text-sm text-slate-400">
                          No tickets found.
                        </td>
                      </tr>
                    ) : (
                      filteredTickets.map((ticket) => (
                        <tr
                          key={ticket.id}
                          className="hover:bg-slate-50/50 transition-colors cursor-pointer"
                          onClick={() => setLocation(`/admin/tickets/${ticket.id}`)}
                          data-testid={`row-ticket-${ticket.id}`}
                        >
                          <td className="px-6 py-4">
                            <div>
                              <p className="text-xs font-bold text-blue-600">{ticket.ticketNumber}</p>
                              <p className="font-bold text-slate-900 text-sm truncate max-w-[200px]">{ticket.subject}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-600">{ticket.userEmail}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${priorityColors[ticket.priority.toLowerCase()] || "bg-slate-100 text-slate-600"}`}>
                              {capitalize(ticket.priority)}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColors[ticket.status.toLowerCase()] || "bg-slate-100 text-slate-600"}`}>
                              {capitalize(ticket.status)}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-xs text-slate-500">
                            {new Date(ticket.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 text-xs text-slate-500">
                            {new Date(ticket.updatedAt).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4">
                            <ChevronRight className="w-4 h-4 text-slate-300" />
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
