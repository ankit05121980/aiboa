"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUp,
  Paperclip,
  Plus,
  Search,
  Sparkles,
  MessagesSquare,
  TrendingUp,
  AlertTriangle,
  BarChart3,
  FileDown,
} from "lucide-react";
import { ChatMessage, TypingIndicator } from "@/components/chat/chat-message";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  conversations as seedConversations,
  suggestedPrompts,
} from "@/services/mock-data";
import { generateAnswer } from "@/services/ai-engine";
import type { ChatMessage as ChatMessageType, Conversation } from "@/types";
import { cn, timeAgo } from "@/lib/utils";

const promptIcons = [
  TrendingUp,
  AlertTriangle,
  BarChart3,
  FileDown,
  Sparkles,
  MessagesSquare,
];

export default function ChatPage() {
  const [conversations, setConversations] = useState<Conversation[]>(seedConversations);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, typing]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || typing) return;

    const userMessage: ChatMessageType = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmed,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setTyping(true);

    // Ensure there is an active conversation thread.
    if (!activeId) {
      const id = crypto.randomUUID();
      setActiveId(id);
      setConversations((prev) => [
        {
          id,
          title: trimmed.length > 40 ? `${trimmed.slice(0, 40)}…` : trimmed,
          preview: trimmed,
          updatedAt: new Date().toISOString(),
          messages: [],
        },
        ...prev,
      ]);
    }

    setTimeout(() => {
      const answer = generateAnswer(trimmed);
      const assistantMessage: ChatMessageType = {
        id: crypto.randomUUID(),
        role: "assistant",
        createdAt: new Date().toISOString(),
        ...answer,
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setTyping(false);
    }, 1300);
  };

  const startNewChat = () => {
    setActiveId(null);
    setMessages([]);
    textareaRef.current?.focus();
  };

  const openConversation = (conversation: Conversation) => {
    setActiveId(conversation.id);
    setMessages(conversation.messages);
  };

  const hasMessages = messages.length > 0;

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-4">
      {/* Conversation list */}
      <aside className="border-border bg-card hidden w-72 shrink-0 flex-col rounded-2xl border lg:flex">
        <div className="p-3">
          <Button className="w-full" onClick={startNewChat}>
            <Plus className="size-4" /> New chat
          </Button>
        </div>
        <div className="px-3">
          <div className="relative">
            <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
            <input
              placeholder="Search chats…"
              className="border-border bg-background focus:border-primary h-9 w-full rounded-lg border pr-3 pl-9 text-sm outline-none"
            />
          </div>
        </div>
        <div className="mt-3 flex-1 space-y-1 overflow-y-auto px-3 pb-3">
          <p className="text-muted-foreground px-2 pb-1 text-[11px] font-semibold tracking-wider uppercase">
            Recent
          </p>
          {conversations.map((c) => (
            <button
              key={c.id}
              onClick={() => openConversation(c)}
              className={cn(
                "flex w-full flex-col gap-0.5 rounded-xl px-3 py-2.5 text-left transition-colors",
                activeId === c.id ? "bg-primary/10" : "hover:bg-muted"
              )}
            >
              <span className="flex items-center justify-between gap-2">
                <span className="truncate text-sm font-medium">{c.title}</span>
                <span className="text-muted-foreground shrink-0 text-[10px]">
                  {timeAgo(c.updatedAt)}
                </span>
              </span>
              <span className="text-muted-foreground truncate text-xs">
                {c.preview}
              </span>
            </button>
          ))}
        </div>
      </aside>

      {/* Chat thread */}
      <div className="border-border bg-card flex min-w-0 flex-1 flex-col rounded-2xl border">
        <div className="border-border flex items-center justify-between border-b px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="gradient-brand grid size-8 place-items-center rounded-lg text-white">
              <Sparkles className="size-4" />
            </span>
            <div>
              <p className="text-sm font-semibold">InsightOS Assistant</p>
              <p className="text-success text-xs">● Online · analysing 8 documents</p>
            </div>
          </div>
          <Badge variant="accent">GPT-class engine</Badge>
        </div>

        <div ref={scrollRef} className="flex-1 space-y-5 overflow-y-auto p-5">
          {!hasMessages && !typing ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="gradient-brand shadow-glow relative grid size-16 place-items-center rounded-2xl text-white"
              >
                <Sparkles className="size-7" />
              </motion.div>
              <h2 className="mt-5 text-xl font-bold">Ask your business anything</h2>
              <p className="text-muted-foreground mt-1.5 max-w-md text-sm">
                I&apos;ve analysed your documents. Ask about sales, suppliers, invoices,
                trends or generate a report.
              </p>
              <div className="mt-7 grid w-full max-w-2xl gap-2.5 sm:grid-cols-2">
                {suggestedPrompts.map((prompt, i) => {
                  const Icon = promptIcons[i % promptIcons.length];
                  return (
                    <motion.button
                      key={prompt}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.06 }}
                      onClick={() => send(prompt)}
                      className="group border-border bg-background hover:border-primary/40 hover:shadow-soft flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all hover:-translate-y-0.5"
                    >
                      <span className="bg-primary/10 text-primary grid size-9 shrink-0 place-items-center rounded-lg">
                        <Icon className="size-4" />
                      </span>
                      <span className="text-sm font-medium">{prompt}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          ) : (
            <>
              {messages.map((m) => (
                <ChatMessage key={m.id} message={m} />
              ))}
              {typing && <TypingIndicator />}
            </>
          )}
        </div>

        {/* Composer */}
        <div className="border-border border-t p-3 sm:p-4">
          <div className="border-border bg-background focus-within:border-primary focus-within:ring-primary/20 flex items-end gap-2 rounded-2xl border p-2 transition-colors focus-within:ring-2">
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0"
              aria-label="Attach"
            >
              <Paperclip className="size-4" />
            </Button>
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              rows={1}
              placeholder="Ask about your data… (e.g. which invoices are overdue?)"
              className="placeholder:text-muted-foreground max-h-32 flex-1 resize-none bg-transparent py-2 text-sm outline-none"
            />
            <Button
              size="icon"
              className="shrink-0"
              disabled={!input.trim() || typing}
              onClick={() => send(input)}
              aria-label="Send"
            >
              <ArrowUp className="size-4" />
            </Button>
          </div>
          <p className="text-muted-foreground mt-2 text-center text-[11px]">
            InsightOS can make mistakes. Verify important figures against source
            documents.
          </p>
        </div>
      </div>
    </div>
  );
}
