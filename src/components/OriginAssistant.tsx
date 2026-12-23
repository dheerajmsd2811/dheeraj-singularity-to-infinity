"use client";

import { useState, useRef, useEffect, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X, ArrowUp, Loader2 } from "lucide-react";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  mode?: "ai" | "guided";
}

const SUGGESTED_PROMPTS = [
  "Who is Dheeraj?",
  "What projects has he built?",
  "Which technologies & platforms?",
  "Work experience summary",
  "Is he available for freelance?",
  "How to contact Dheeraj?",
];

export function OriginAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [modeLabel, setModeLabel] = useState<"ai" | "guided">("guided");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Welcome. I'm ORIGIN — your guide to this universe. Ask about Dheeraj's verified background, 12 live projects, Shopify & WordPress capabilities, career journey, education, FAQs, or how to start a conversation.",
      mode: "guided",
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const ask = async (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/origin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });
      const data = await res.json();
      const mode: "ai" | "guided" = data?.mode === "ai" ? "ai" : "guided";
      setModeLabel(mode);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text:
            data?.answer ||
            "I could not reach the guide index just now. You can contact Dheeraj directly at dheerajmsd2404@gmail.com.",
          mode,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: "Connection interrupted. You can browse the Cosmic Index or email dheerajmsd2404@gmail.com directly.",
          mode: "guided",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void ask(input);
  };

  return (
    <>
      {/* Minimal persistent floating guide trigger */}
      <div className="fixed bottom-4 left-4 z-40 sm:bottom-5 sm:left-6">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Open ORIGIN guide assistant"
          className="group flex items-center gap-2.5 rounded-full border border-[#B8C2D4]/22 bg-[#020308]/78 px-3.5 py-2 text-[#F4F6FF] backdrop-blur-xl transition hover:border-[#63D9E8]/60 hover:bg-[#070B16]/90"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#63D9E8]/60 blur-[2px]" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F4F6FF]" />
          </span>
          <span className="font-scientific text-[11px] tracking-[0.2em] uppercase">
            Origin
          </span>
          <Sparkles className="h-3 w-3 text-[#63D9E8] transition group-hover:rotate-12" />
        </button>
      </div>

      {/* Assistant Drawer */}
      <AnimatePresence>
        {open && (
          <motion.aside
            role="dialog"
            aria-label="ORIGIN — Your guide to this universe"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="cosmic-panel fixed bottom-16 left-4 z-50 flex h-[min(540px,74vh)] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl shadow-2xl sm:bottom-20 sm:left-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-[#CBD4E4]/18 px-5 py-4">
              <div>
                <p className="font-scientific text-[11px] tracking-[0.24em] text-[#63D9E8] uppercase">
                  Origin — Guide
                </p>
                <p className="mt-1 font-scientific text-[11px] tracking-[0.12em] text-[#9AA8BF] uppercase">
                  {modeLabel === "ai"
                    ? "Live LLM · Grounded in verified data"
                    : "Guided Knowledge Mode · Verified FAQ lookup"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close ORIGIN guide"
                className="rounded-full p-1 text-[#B8C2D4] hover:text-[#F4F6FF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Transcript */}
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed whitespace-pre-line ${
                      m.role === "user"
                        ? "bg-[#63D9E8]/18 text-[#F4F6FF] border border-[#63D9E8]/35"
                        : "bg-[#0B1224]/85 text-[#B8C2D4] border border-[#CBD4E4]/22"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex items-center gap-2 px-2 text-xs text-[#9AA8BF]">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#63D9E8]" />
                  <span>Querying verified archive...</span>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Quick prompts */}
            <div className="flex gap-1.5 overflow-x-auto border-t border-[#CBD4E4]/16 px-4 py-2.5">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => void ask(prompt)}
                  className="shrink-0 rounded-full border border-[#CBD4E4]/26 bg-[#070B16]/75 px-3 py-1 font-scientific text-[11px] tracking-[0.06em] text-[#B8C2D4] transition hover:border-[#63D9E8]/50 hover:text-[#F4F6FF]"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[#CBD4E4]/18 px-3 py-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, or contact..."
                aria-label="Ask ORIGIN a question"
                className="flex-1 rounded-full border border-[#CBD4E4]/24 bg-[#020308]/80 px-4 py-2 text-xs text-[#F4F6FF] placeholder:text-[#9AA8BF] focus:border-[#63D9E8]/60 focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send question"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F6FF] text-[#020308] transition hover:bg-[#63D9E8] disabled:opacity-40"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
