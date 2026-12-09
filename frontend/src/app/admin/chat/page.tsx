"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MessageCircle, Search, CheckCheck, Archive, Send, User, Bot } from "lucide-react";
import { apiFetch } from "@/lib/utils/api";

interface ChatConversation {
  _id: string;
  conversationId: string;
  visitorName?: string;
  visitorEmail?: string;
  visitorId?: string;
  status: "open" | "closed" | "archived";
  unreadCount: number;
  lastMessageAt: string;
  messages: {
    _id: string;
    senderId: string;
    senderType: "visitor" | "admin";
    senderName?: string;
    content: string;
    createdAt: string;
    read: boolean;
  }[];
}

export default function AdminChatPage() {
  const [conversations, setConversations] = useState<ChatConversation[]>([]);
  const [selected, setSelected] = useState<ChatConversation | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const selectedConversationIdRef = useRef<string | null>(null);

  const loadConversations = useCallback(async () => {
    try {
      const data = await apiFetch<{ chats: ChatConversation[]; total: number }>("/chat/conversations");
      setConversations(data.chats || []);
      setError(null);
      if (selectedConversationIdRef.current) {
        const updated = (data.chats || []).find((c) => c.conversationId === selectedConversationIdRef.current);
        if (updated) setSelected(updated);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load conversations");
      console.error("Failed to load conversations:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const initialLoad = window.setTimeout(() => void loadConversations(), 0);
    const interval = window.setInterval(() => void loadConversations(), 5000);
    return () => {
      window.clearTimeout(initialLoad);
      window.clearInterval(interval);
    };
  }, [loadConversations]);

  async function sendReply() {
    if (!reply.trim() || !selected) return;
    const content = reply.trim();
    setReply("");
    try {
      await apiFetch(`/chat/conversations/${selected.conversationId}/messages`, {
        method: "POST",
        body: JSON.stringify({
          content,
          senderId: "admin",
          senderType: "admin",
          senderName: "Siam",
        }),
      });
      await loadConversations();
    } catch (err) {
      console.error("Failed to send reply:", err);
      setReply(content);
    }
  }

  async function markRead(conv: ChatConversation) {
    try {
      await apiFetch(`/chat/conversations/${conv.conversationId}/read`, { method: "PATCH" });
      loadConversations();
    } catch (err) {
      console.error("Failed to mark read:", err);
    }
  }

  async function archiveConversation(conv: ChatConversation) {
    try {
      await apiFetch(`/chat/conversations/${conv.conversationId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: "archived" }),
      });
      loadConversations();
      if (selected?.conversationId === conv.conversationId) {
        selectedConversationIdRef.current = null;
        setSelected(null);
      }
    } catch (err) {
      console.error("Failed to archive:", err);
    }
  }

  const filtered = conversations.filter((c) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        c.visitorName?.toLowerCase().includes(q) ||
        c.visitorEmail?.toLowerCase().includes(q) ||
        c.messages.some((m) => m.content.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    if (diff < 60000) return "Just now";
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    return date.toLocaleDateString();
  };

  return (
    <div className="flex h-screen bg-[#F5F5F5]">
      {/* Sidebar - Conversation List */}
      <div className="w-80 border-r border-[#351525]/[0.08] bg-white flex flex-col">
        <div className="p-4 border-b border-[#351525]/[0.08]">
          <h1 className="text-lg font-bold text-[#351525] mb-3">Chat Inbox</h1>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#351525]/40" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-[#351525]/[0.12] bg-[#F5F5F5] py-2 pl-9 pr-3 text-sm outline-none focus:border-[#A52D50]"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="p-4 space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-16 rounded-xl bg-[#F5F5F5] animate-pulse" />
              ))}
            </div>
          ) : error ? (
            <div className="p-4 text-sm text-red-600" role="alert">
              {error}
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#351525]/50">
              No conversations found
            </div>
          ) : (
            filtered.map((conv) => (
              <button
                key={conv.conversationId}
                onClick={() => {
                  selectedConversationIdRef.current = conv.conversationId;
                  setSelected(conv);
                  markRead(conv);
                }}
                className={`w-full text-left p-4 border-b border-[#351525]/[0.05] transition-colors hover:bg-[#F5F5F5] ${
                  selected?.conversationId === conv.conversationId ? "bg-[#A52D50]/[0.06]" : ""
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-semibold text-[#351525]">
                    {conv.visitorName || "Visitor"}
                  </span>
                  <span className="text-[10px] text-[#351525]/40">
                    {formatTime(conv.lastMessageAt)}
                  </span>
                </div>
                <p className="text-xs text-[#351525]/60 line-clamp-1">
                  {conv.messages[conv.messages.length - 1]?.content || "No messages"}
                </p>
                {conv.unreadCount > 0 && (
                  <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#A52D50] text-[10px] font-bold text-white">
                    {conv.unreadCount}
                  </span>
                )}
              </button>
            ))
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selected ? (
          <>
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#351525]/[0.08] bg-white px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-[#351525]">
                  {selected.visitorName || "Visitor"}
                </h2>
                <p className="text-xs text-[#351525]/50">
                  {selected.visitorEmail || selected.visitorId || "No email"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => markRead(selected)}
                  className="rounded-full p-2 text-[#351525]/50 hover:bg-[#F5F5F5] hover:text-[#A52D50]"
                  title="Mark as read"
                >
                  <CheckCheck size={18} />
                </button>
                <button
                  onClick={() => archiveConversation(selected)}
                  className="rounded-full p-2 text-[#351525]/50 hover:bg-[#F5F5F5] hover:text-[#A52D50]"
                  title="Archive"
                >
                  <Archive size={18} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {selected.messages.map((msg) => (
                <div
                  key={msg._id}
                  className={`flex items-end gap-2 ${
                    msg.senderType === "admin" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      msg.senderType === "admin"
                        ? "bg-[#A52D50] text-white"
                        : "bg-[#F5F5F5] text-[#A52D50]"
                    }`}
                  >
                    {msg.senderType === "admin" ? <Bot size={16} /> : <User size={16} />}
                  </div>
                  <div
                    className={`max-w-[70%] rounded-2xl px-4 py-3 text-sm ${
                      msg.senderType === "admin"
                        ? "bg-[#A52D50] text-white rounded-br-md"
                        : "bg-white border border-[#351525]/[0.09] text-[#351525] rounded-bl-md"
                    }`}
                  >
                    <p>{msg.content}</p>
                    <p
                      className={`mt-1 text-[9px] ${
                        msg.senderType === "admin" ? "text-white/60" : "text-[#351525]/40"
                      }`}
                    >
                      {formatTime(msg.createdAt)}
                      {msg.read && msg.senderType === "admin" && " · Read"}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Reply Input */}
            <div className="border-t border-[#351525]/[0.08] bg-white p-4">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      sendReply();
                    }
                  }}
                  placeholder="Type your reply..."
                  className="flex-1 rounded-full border border-[#351525]/[0.12] bg-[#F5F5F5] px-4 py-2.5 text-sm outline-none focus:border-[#A52D50]"
                />
                <button
                  onClick={sendReply}
                  disabled={!reply.trim()}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#A52D50] text-white transition-all hover:bg-[#8E2343] disabled:opacity-50"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center text-center">
            <div>
              <MessageCircle size={48} className="mx-auto mb-4 text-[#A52D50]/30" />
              <p className="text-lg font-semibold text-[#351525]/50">
                Select a conversation
              </p>
              <p className="mt-1 text-sm text-[#351525]/40">
                Choose a conversation from the sidebar to view messages
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
