import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ChevronLeft,
  Loader2,
  Send,
  Clock,
  MessageSquare,
  CheckCircle2,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const API_BASE_URL = "https://98d1-176-88-137-188.ngrok-free.app";

interface RawMessage {
  id: string;
  sender_id?: number;
  sender?: "user" | "admin";
  sender_type?: "user" | "admin";
  senderName?: string;
  sender_name?: string;
  content?: string;
  message?: string;
  createdAt?: string;
  created_at?: string;
}

interface Message {
  id: string;
  senderId: number | null;
  senderType: "user" | "admin";
  senderName: string;
  content: string;
  createdAt: string;
}

function normalizeMessage(raw: RawMessage): Message {
  return {
    id: raw.id,
    senderId: raw.sender_id ?? null,
    senderType: raw.sender_type || raw.sender || "user",
    senderName: raw.sender_name || raw.senderName || "",
    content: raw.content || raw.message || "",
    createdAt: raw.created_at || raw.createdAt || "",
  };
}

function isOwnMessage(msg: Message): boolean {
  const currentUserId = localStorage.getItem("userId");
  const currentRole = localStorage.getItem("userRole");

  if (msg.senderId != null && currentUserId) {
    return msg.senderId === Number(currentUserId);
  }

  if (currentRole === "admin") {
    return msg.senderType === "admin";
  }
  return msg.senderType === "user";
}

interface Ticket {
  id: string;
  ticketNumber: string;
  subject: string;
  priority: "Low" | "Medium" | "High";
  status: "Open" | "In Progress" | "Resolved" | "Closed";
  description: string;
  createdAt: string;
  updatedAt: string;
  userEmail?: string;
  messages: Message[];
}

const priorityColors: Record<string, string> = {
  Low: "bg-green-100 text-green-700",
  Medium: "bg-yellow-100 text-yellow-700",
  High: "bg-red-100 text-red-700",
};

const statusColors: Record<string, string> = {
  Open: "bg-blue-100 text-blue-700",
  "In Progress": "bg-orange-100 text-orange-700",
  Resolved: "bg-green-100 text-green-700",
  Closed: "bg-slate-100 text-slate-500",
};

interface SupportDetailPageProps {
  ticketId: string;
  isAdmin?: boolean;
}

export default function SupportDetailPage({ ticketId, isAdmin = false }: SupportDetailPageProps) {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [newMessage, setNewMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [statusUpdate, setStatusUpdate] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const fetchTicket = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/api/tickets/${ticketId}`, {
        headers: { Authorization: `Bearer ${token}`, "ngrok-skip-browser-warning": "true" },
      });
      if (!res.ok) throw new Error("Failed to fetch ticket");
      const data = await res.json();
      console.log("Raw ticket API response:", JSON.stringify(data, null, 2));
      const ticketData = data.ticket || data;
      const rawMessages: RawMessage[] = ticketData.messages || data.messages || [];
      const normalizedMessages = rawMessages.map(normalizeMessage);
      console.log("Normalized messages:", normalizedMessages);
      setTicket({ ...ticketData, messages: normalizedMessages });
      setStatusUpdate(ticketData.status);
    } catch (error) {
      console.error("Failed to fetch ticket", error);
      toast({ title: "Error", description: "Failed to load ticket details.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTicket();
  }, [ticketId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [ticket?.messages]);

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;
    setIsSending(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/api/tickets/${ticketId}/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          "ngrok-skip-browser-warning": "true",
        },
        body: JSON.stringify({ content: newMessage, sender_type: localStorage.getItem("userRole") === "admin" ? "admin" : "user" }),
      });
      if (!res.ok) throw new Error("Failed to send message");
      setNewMessage("");
      await fetchTicket();
    } catch (error) {
      toast({ title: "Error", description: "Failed to send message.", variant: "destructive" });
    } finally {
      setIsSending(false);
    }
  };

  const handleStatusChange = async (newStatus: string) => {
    try {
      const token = localStorage.getItem("token");
      await fetch(`${API_BASE_URL}/api/tickets/${ticketId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          "ngrok-skip-browser-warning": "true",
        },
        body: JSON.stringify({ status: newStatus }),
      });
      setStatusUpdate(newStatus);
      fetchTicket();
      toast({ title: "Status Updated", description: `Ticket status changed to ${newStatus}.` });
    } catch (error) {
      toast({ title: "Error", description: "Failed to update status.", variant: "destructive" });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className="p-8 text-center">
        <p className="text-slate-500">Ticket not found.</p>
      </div>
    );
  }

  const backPath = isAdmin ? "/admin" : "/support";

  return (
    <div className="p-8 space-y-6 max-w-4xl mx-auto">
      <Button
        variant="ghost"
        onClick={() => setLocation(backPath)}
        className="text-slate-600 hover:text-blue-600"
        data-testid="button-back"
      >
        <ChevronLeft className="w-4 h-4 mr-2" />
        Back to {isAdmin ? "Admin" : "Support"}
      </Button>

      <Card className="border-2 border-slate-100 rounded-2xl overflow-hidden">
        <div className="bg-slate-50 border-b border-slate-100 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="text-sm font-bold text-blue-600" data-testid="text-detail-ticket-number">{ticket.ticketNumber}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${priorityColors[ticket.priority]}`}>{ticket.priority}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColors[ticket.status]}`}>{ticket.status}</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900">{ticket.subject}</h2>
              {isAdmin && ticket.userEmail && (
                <p className="text-xs text-slate-500 mt-1">From: {ticket.userEmail}</p>
              )}
              <div className="flex items-center gap-1 mt-2 text-xs text-slate-400">
                <Clock className="w-3 h-3" />
                Created: {new Date(ticket.createdAt).toLocaleString()}
              </div>
            </div>
            {isAdmin && (
              <div className="flex items-center gap-2">
                <Select value={statusUpdate} onValueChange={handleStatusChange}>
                  <SelectTrigger className="h-9 w-[160px] border-2 rounded-lg text-xs font-bold" data-testid="select-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Open">Open</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Resolved">Resolved</SelectItem>
                    <SelectItem value="Closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  size="sm"
                  onClick={() => handleStatusChange("Resolved")}
                  className="bg-green-600 hover:bg-green-700 text-white text-xs font-bold rounded-lg h-9"
                  data-testid="button-resolve"
                >
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Resolve
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="p-6 space-y-4 min-h-[300px] max-h-[500px] overflow-y-auto bg-white">
          <div className="flex justify-start">
            <div className="max-w-[80%] bg-slate-100 rounded-2xl rounded-tl-sm px-4 py-3">
              <p className="text-sm text-slate-800">{ticket.description}</p>
              <p className="text-[10px] text-slate-400 mt-1">{new Date(ticket.createdAt).toLocaleString()}</p>
            </div>
          </div>

          {(ticket.messages || []).map((msg) => {
            const own = isOwnMessage(msg);
            return (
            <div
              key={msg.id}
              className={`flex ${own ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  own
                    ? "bg-blue-600 text-white rounded-tr-sm"
                    : "bg-slate-100 text-slate-800 rounded-tl-sm"
                }`}
              >
                <p className={`text-[10px] font-bold mb-1 ${own ? "text-blue-200" : "text-slate-500"}`}>
                  {own ? "You" : (msg.senderName || (msg.senderType === "admin" ? "Admin" : "User"))}
                </p>
                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                <p className={`text-[10px] mt-1 ${own ? "text-blue-200" : "text-slate-400"}`}>
                  {new Date(msg.createdAt).toLocaleString()}
                </p>
              </div>
            </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {ticket.status !== "Closed" && (
          <div className="border-t border-slate-100 p-4 bg-slate-50/50">
            <div className="flex gap-3">
              <Textarea
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your message..."
                rows={2}
                className="flex-1 border-2 rounded-xl resize-none text-sm"
                data-testid="input-message"
              />
              <Button
                onClick={handleSendMessage}
                disabled={isSending || !newMessage.trim()}
                className="h-auto bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-4"
                data-testid="button-send-message"
              >
                {isSending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
