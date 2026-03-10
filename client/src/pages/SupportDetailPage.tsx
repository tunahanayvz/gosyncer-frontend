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
  StickyNote,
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

export default function SupportDetailPage({ ticketId, isAdmin: isAdminProp = false }: SupportDetailPageProps) {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const isAdmin = isAdminProp || localStorage.getItem("userRole") === "admin";
  const [newMessage, setNewMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [statusUpdate, setStatusUpdate] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [activeDetailTab, setActiveDetailTab] = useState<"chat" | "notes">("chat");
  const [internalNotes, setInternalNotes] = useState<{ id: string; admin_name?: string; note: string; created_at?: string; createdAt?: string }[]>([]);
  const [newNote, setNewNote] = useState("");
  const [isSendingNote, setIsSendingNote] = useState(false);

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

  const fetchInternalNotes = async () => {
    if (!isAdmin) return;
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/api/tickets/${ticketId}/internal-notes`, {
        headers: { Authorization: `Bearer ${token}`, "ngrok-skip-browser-warning": "true" },
      });
      if (res.ok) {
        const data = await res.json();
        setInternalNotes(data.notes || data || []);
      }
    } catch (error) {
      console.error("Failed to fetch internal notes", error);
    }
  };

  const handleAddNote = async () => {
    if (!newNote.trim()) return;
    setIsSendingNote(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/api/tickets/${ticketId}/internal-notes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          "ngrok-skip-browser-warning": "true",
        },
        body: JSON.stringify({ note: newNote }),
      });
      if (!res.ok) throw new Error("Failed to add note");
      setNewNote("");
      await fetchInternalNotes();
      toast({ title: "Note Added", description: "Internal note has been saved." });
    } catch (error) {
      toast({ title: "Error", description: "Failed to add internal note.", variant: "destructive" });
    } finally {
      setIsSendingNote(false);
    }
  };

  useEffect(() => {
    fetchTicket();
    fetchInternalNotes();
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
        body: JSON.stringify({ status: newStatus.toLowerCase() }),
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
        <div className="bg-slate-50 border-b border-slate-100 p-5">
          <div className="flex items-center gap-3 flex-wrap mb-3">
            <span className="text-sm font-bold text-blue-600" data-testid="text-detail-ticket-number">{ticket.ticketNumber}</span>
            <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${priorityColors[ticket.priority]}`}>{ticket.priority}</span>
            {isAdmin ? (
              <Select value={statusUpdate} onValueChange={handleStatusChange}>
                <SelectTrigger className="h-8 w-[150px] border-2 rounded-lg text-xs font-bold" data-testid="select-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent position="popper" sideOffset={4} className="z-[200] bg-white shadow-lg border rounded-lg">
                  <SelectItem value="Open">Open</SelectItem>
                  <SelectItem value="In Progress">In Progress</SelectItem>
                  <SelectItem value="Resolved">Resolved</SelectItem>
                  <SelectItem value="Closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            ) : (
              <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${statusColors[ticket.status]}`}>{ticket.status}</span>
            )}
            {isAdmin && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleStatusChange("Resolved")}
                className="h-8 text-xs font-bold rounded-lg border-green-200 text-green-700 hover:bg-green-50"
                data-testid="button-resolve"
              >
                <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                Resolve
              </Button>
            )}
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
          <div className="flex border-b border-slate-100">
            <button
              onClick={() => setActiveDetailTab("chat")}
              className={`flex-1 px-4 py-3 text-sm font-bold flex items-center justify-center gap-2 border-b-2 transition-colors ${
                activeDetailTab === "chat" ? "border-blue-600 text-blue-600" : "border-transparent text-slate-500 hover:text-slate-700"
              }`}
              data-testid="tab-chat"
            >
              <MessageSquare className="w-4 h-4" />
              Chat
            </button>
            <button
              onClick={() => setActiveDetailTab("notes")}
              className={`flex-1 px-4 py-3 text-sm font-bold flex items-center justify-center gap-2 border-b-2 transition-colors ${
                activeDetailTab === "notes" ? "border-blue-600 text-blue-600" : "border-transparent text-slate-500 hover:text-slate-700"
              }`}
              data-testid="tab-notes"
            >
              <StickyNote className="w-4 h-4" />
              Internal Notes
              {internalNotes.length > 0 && (
                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-700">
                  {internalNotes.length}
                </span>
              )}
            </button>
          </div>
        )}

        {activeDetailTab === "chat" && (
          <>
            <div className="p-6 space-y-4 min-h-[300px] max-h-[500px] overflow-y-auto bg-white">
              {(ticket.messages || []).map((msg) => {
                const isSystem = msg.senderType === "system";
                const own = !isSystem && isOwnMessage(msg);
                return (
                <div
                  key={msg.id}
                  className={`flex ${isSystem ? "justify-center" : own ? "justify-end" : "justify-start"}`}
                >
                  {isSystem ? (
                    <div className="max-w-[85%] bg-gray-100 rounded-xl px-4 py-3 text-center border border-gray-200">
                      <p className="text-[10px] font-bold text-gray-400 mb-1">ℹ️ System</p>
                      <p className="text-xs text-gray-500 whitespace-pre-wrap">{msg.content}</p>
                      <p className="text-[10px] text-gray-400 mt-1">{new Date(msg.createdAt).toLocaleString()}</p>
                    </div>
                  ) : (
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
                  )}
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
          </>
        )}

        {activeDetailTab === "notes" && isAdmin && (
          <>
            <div className="p-6 space-y-4 min-h-[300px] max-h-[500px] overflow-y-auto bg-white">
              {internalNotes.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <StickyNote className="w-10 h-10 text-slate-300 mb-3" />
                  <p className="text-sm text-slate-400">No internal notes yet.</p>
                </div>
              ) : (
                internalNotes.map((note) => (
                  <div key={note.id} className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-amber-800">{note.admin_name || "Admin"}</span>
                      <span className="text-[10px] text-amber-600">{new Date(note.created_at || note.createdAt || "").toLocaleString()}</span>
                    </div>
                    <p className="text-sm text-slate-800 whitespace-pre-wrap">{note.note}</p>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-slate-100 p-4 bg-slate-50/50">
              <div className="flex gap-3">
                <Textarea
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Add an internal note..."
                  rows={2}
                  className="flex-1 border-2 rounded-xl resize-none text-sm"
                  data-testid="input-internal-note"
                />
                <Button
                  onClick={handleAddNote}
                  disabled={isSendingNote || !newNote.trim()}
                  className="h-auto bg-amber-600 hover:bg-amber-700 text-white rounded-xl px-4"
                  data-testid="button-add-note"
                >
                  {isSendingNote ? <Loader2 className="w-4 h-4 animate-spin" /> : <StickyNote className="w-4 h-4" />}
                </Button>
              </div>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}
