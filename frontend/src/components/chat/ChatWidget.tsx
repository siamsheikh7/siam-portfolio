"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { Send, MessageCircle, X, Minimize2, User, Bot } from "lucide-react";
import { apiFetch } from "@/lib/utils/api";

interface ChatMessage {
  _id: string;
  senderId: string;
  senderType: "visitor" | "admin";
  senderName?: string;
  content: string;
  createdAt: string;
  read: boolean;
}

interface Conversation {
  conversationId: string;
  visitorId: string;
  status: string;
  messages: ChatMessage[];
  unreadCount: number;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [isInitializing, setIsInitializing] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const visitorIdRef = useRef<string | null>(null);
  const initializingRef = useRef(false);

  const getOrCreateVisitorId = useCallback(() => {
    if (visitorIdRef.current) return visitorIdRef.current;
    let vid = localStorage.getItem("visitor_id");
    if (!vid) {
      vid = `visitor_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      localStorage.setItem("visitor_id", vid);
    }
    visitorIdRef.current = vid;
    return vid;
  }, []);

  const initConversation = useCallback(async () => {
    if (initializingRef.current) return;
    initializingRef.current = true;
    setIsInitializing(true);
    setApiError(null);

    try {
      const visitorId = getOrCreateVisitorId();
      const chat = await apiFetch<Conversation>("/chat/conversations", {
        method: "POST",
        body: JSON.stringify({ visitorId }),
      });
      setConversationId(chat.conversationId);
      setMessages(chat.messages || []);
    } catch (err) {
      setApiError(err instanceof Error ? err.message : "Unable to start chat");
      console.error("Failed to init conversation:", err);
    } finally {
      initializingRef.current = false;
      setIsInitializing(false);
    }
  }, [getOrCreateVisitorId]);

  const fetchMessages = useCallback(async () => {
    if (!conversationId) return;
    try {
      const chat = await apiFetch<Conversation>(`/chat/conversations/${conversationId}`);
      setMessages(chat.messages || []);
      setApiError(null);
    } catch (err) {
      setApiError(err instanceof Error ? err.message : "Unable to refresh messages");
      console.error("Failed to fetch messages:", err);
    }
  }, [conversationId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!isOpen || !conversationId) return;
    const intervalId = window.setInterval(() => void fetchMessages(), 3000);
    return () => window.clearInterval(intervalId);
  }, [isOpen, conversationId, fetchMessages]);

  async function sendMessage() {
    if (!input.trim() || !conversationId || isSending) return;

    const content = input.trim();
    setInput("");
    setIsSending(true);

    try {
      const chat = await apiFetch<Conversation>(`/chat/conversations/${conversationId}/messages`, {
        method: "POST",
        body: JSON.stringify({
          content,
          senderId: getOrCreateVisitorId(),
          senderType: "visitor",
          senderName: "Visitor",
        }),
      });
      setMessages(chat.messages || []);
      setApiError(null);
    } catch (err) {
      setApiError(err instanceof Error ? err.message : "Unable to send message");
      console.error("Failed to send message:", err);
      setInput(content);
    } finally {
      setIsSending(false);
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  function openChat() {
    setIsOpen(true);
    if (!conversationId) void initConversation();
  }

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={openChat}
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#A52D50] to-[#4B071F] text-white shadow-[0_8px_30px_rgba(165,45,80,0.35)] transition-all hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(165,45,80,0.45)]"
          aria-label="Open chat"
        >
          <MessageCircle size={24} />
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-4 w-4 rounded-full bg-emerald-500" />
          </span>
        </button>
      )}

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 flex h-[520px] w-[calc(100vw-3rem)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-[#351525]/[0.09] bg-white shadow-[0_20px_60px_rgba(53,21,37,0.15)]">
          {/* Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-[#4B071F] to-[#A52D50] px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                <MessageCircle size={16} />
              </div>
              <div>
                <h3 className="text-sm font-bold">Chat with Siam</h3>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="text-[10px] text-white/70">
                    {apiError ? "Connection issue" : isInitializing ? "Connecting..." : "Online"}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-full p-1.5 transition-colors hover:bg-white/20"
                aria-label="Minimize chat"
              >
                <Minimize2 size={16} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-full p-1.5 transition-colors hover:bg-white/20"
                aria-label="Close chat"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#A52D50]/[0.08] text-[#A52D50]">
                  <Bot size={24} />
                </div>
                <p className="text-sm font-semibold text-[#351525]">Welcome!</p>
                <p className="mt-1 text-xs text-[#351525]/50">
                  Send a message to start a conversation.
                </p>
              </div>
            )}

            {isInitializing && (
              <p className="text-center text-xs text-[#351525]/50" role="status">
                Connecting to chat...
              </p>
            )}
            {apiError && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700" role="alert">
                {apiError}
              </p>
            )}

            {messages.map((msg) => (
              <div
                key={msg._id}
                className={`flex items-end gap-2 ${
                  msg.senderType === "visitor" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                    msg.senderType === "visitor"
                      ? "bg-[#A52D50] text-white"
                      : "bg-[#F5F5F5] text-[#A52D50]"
                  }`}
                >
                  {msg.senderType === "visitor" ? <User size={14} /> : <Bot size={14} />}
                </div>
                <div
                  className={`max-w-[75%] rounded-2xl px-3.5 py-2.5 text-sm ${
                    msg.senderType === "visitor"
                      ? "bg-[#A52D50] text-white rounded-br-md"
                      : "bg-[#F5F5F5] text-[#351525] rounded-bl-md"
                  }`}
                >
                  <p>{msg.content}</p>
                  <p
                    className={`mt-1 text-[9px] ${
                      msg.senderType === "visitor" ? "text-white/60" : "text-[#351525]/40"
                    }`}
                  >
                    {formatTime(msg.createdAt)}
                  </p>
                </div>
              </div>
            ))}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-[#351525]/[0.08] p-3">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a message..."
                className="flex-1 rounded-full border border-[#351525]/[0.12] bg-[#F5F5F5] px-4 py-2.5 text-sm outline-none transition-all focus:border-[#A52D50] focus:ring-2 focus:ring-[#A52D50]/10"
                disabled={isSending || !conversationId}
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim() || isSending || !conversationId}
                aria-label="Send message"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#A52D50] text-white transition-all hover:bg-[#8E2343] disabled:opacity-50"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
