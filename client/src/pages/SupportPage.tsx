import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  LifeBuoy,
  Plus,
  Loader2,
  MessageSquare,
  Clock,
  ChevronRight,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const API_BASE_URL = "https://98d1-176-88-137-188.ngrok-free.app";

interface Ticket {
  id: string;
  ticketNumber: string;
  subject: string;
  priority: string;
  status: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

function normalizeTicket(raw: any): Ticket {
  return {
    id: raw.id,
    ticketNumber: raw.ticket_number || raw.ticketNumber || "",
    subject: raw.subject || "",
    priority: raw.priority || "Medium",
    status: raw.status || "Open",
    description: raw.description || "",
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

export default function SupportPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [description, setDescription] = useState("");

  const DAILY_LIMIT = 5;

  const todayTicketCount = tickets.filter((t) => {
    const created = new Date(t.createdAt);
    const now = new Date();
    return (
      created.getFullYear() === now.getFullYear() &&
      created.getMonth() === now.getMonth() &&
      created.getDate() === now.getDate()
    );
  }).length;

  const isLimitReached = todayTicketCount >= DAILY_LIMIT;

  const fetchTickets = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/api/tickets`, {
        headers: { Authorization: `Bearer ${token}`, "ngrok-skip-browser-warning": "true" },
      });
      const data = await res.json();
      console.log("Tickets API response:", data);
      const rawTickets = data.tickets || [];
      setTickets(rawTickets.map(normalizeTicket));
    } catch (error) {
      console.error("Failed to fetch tickets", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleCreateTicket = async () => {
    if (!subject.trim() || !description.trim()) {
      toast({ title: "Error", description: "Please fill in all required fields.", variant: "destructive" });
      return;
    }
    setIsSubmitting(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/api/tickets`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          "ngrok-skip-browser-warning": "true",
        },
        body: JSON.stringify({ subject, priority, description }),
      });
      if (res.status === 429) {
        toast({ title: "Limit", description: "Günlük ticket limitine ulaştınız", variant: "destructive" });
        return;
      }
      if (!res.ok) throw new Error("Failed to create ticket");
      toast({ title: "Ticket Created", description: "Your support ticket has been submitted." });
      setSubject("");
      setPriority("Medium");
      setDescription("");
      setIsModalOpen(false);
      await fetchTickets();
    } catch (error) {
      toast({ title: "Error", description: "Failed to create ticket.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <LifeBuoy className="w-8 h-8 text-blue-600" />
          <h1 className="text-3xl font-bold text-slate-900" data-testid="text-support-title">Support</h1>
        </div>
        <Button
          onClick={() => setIsModalOpen(true)}
          disabled={isLimitReached}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20 disabled:opacity-50 disabled:cursor-not-allowed"
          data-testid="button-create-ticket"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create New Ticket
        </Button>
      </div>

      {!isLoading && localStorage.getItem("userRole") !== "admin" && (
        <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 ${isLimitReached ? "bg-red-50 border-red-200" : "bg-green-50 border-green-200"}`} data-testid="text-ticket-counter">
          <span className="text-base">📊</span>
          <div className="flex-1">
            <p className={`text-sm font-bold ${isLimitReached ? "text-red-700" : "text-green-700"}`}>
              Bugün oluşturulan ticket: {todayTicketCount}/{DAILY_LIMIT}
            </p>
            {isLimitReached && (
              <p className="text-xs text-red-500 mt-0.5">Günlük ticket limitine ulaştınız. Yarın yeni ticket oluşturabilirsiniz.</p>
            )}
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="flex items-center justify-center min-h-[40vh]">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
        </div>
      ) : tickets.length === 0 ? (
        <Card className="border-2 border-dashed border-slate-200 rounded-2xl">
          <CardContent className="p-12 flex flex-col items-center justify-center text-center">
            <MessageSquare className="w-12 h-12 text-slate-300 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">No tickets yet</h3>
            <p className="text-sm text-slate-500 mb-6 max-w-sm">You haven't created any support tickets. Click the button above to get help.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {tickets.map((ticket) => (
            <Card
              key={ticket.id}
              className="border-2 border-slate-100 hover:border-blue-200 transition-all cursor-pointer rounded-xl"
              onClick={() => setLocation(`/support/${ticket.id}`)}
              data-testid={`card-ticket-${ticket.id}`}
            >
              <CardContent className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-4 min-w-0 flex-1">
                  <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50">
                    <MessageSquare className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-xs font-bold text-blue-600" data-testid={`text-ticket-number-${ticket.id}`}>{ticket.ticketNumber}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${priorityColors[ticket.priority.toLowerCase()] || "bg-slate-100 text-slate-600"}`}>{capitalize(ticket.priority)}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColors[ticket.status.toLowerCase()] || "bg-slate-100 text-slate-600"}`}>{capitalize(ticket.status)}</span>
                    </div>
                    <p className="font-bold text-slate-900 truncate text-sm">{ticket.subject}</p>
                    <div className="flex items-center gap-1 mt-1 text-xs text-slate-400">
                      <Clock className="w-3 h-3" />
                      {new Date(ticket.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300 flex-shrink-0" />
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Create New Ticket</DialogTitle>
            <DialogDescription>Describe your issue and we'll get back to you as soon as possible.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Subject *</label>
              <Input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Brief summary of your issue"
                className="h-11 border-2 rounded-xl"
                data-testid="input-ticket-subject"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Priority</label>
              <Select value={priority} onValueChange={setPriority}>
                <SelectTrigger className="h-11 border-2 rounded-xl" data-testid="select-ticket-priority">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Low">Low</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="High">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Description *</label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your issue in detail..."
                rows={5}
                className="border-2 rounded-xl resize-none"
                data-testid="input-ticket-description"
              />
            </div>
            <Button
              onClick={handleCreateTicket}
              disabled={isSubmitting || !subject.trim() || !description.trim()}
              className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl"
              data-testid="button-submit-ticket"
            >
              {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              {isSubmitting ? "Submitting..." : "Submit Ticket"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
