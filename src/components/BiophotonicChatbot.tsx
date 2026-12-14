"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { MessageSquare, Send, Sparkles, X } from "lucide-react";

interface ChatMessage {
  id: number;
  sender: "bot" | "user";
  text: string;
  link?: { label: string; href: string };
}

const QUICK_PROMPTS = [
  "A-Grant vs T-Grant?",
  "Optical Labs & Equipment",
  "Upcoming Events",
  "Location & Contact",
];

function getBotReply(query: string): Omit<ChatMessage, "id" | "sender"> {
  const q = query.toLowerCase();

  if (q.includes("grant") || q.includes("trl") || q.includes("a-grant") || q.includes("t-grant")) {
    return {
      text: "Our A-Grant supports TRL 4–6 optical bench prototypes (up to $125k), while the T-Grant funds TRL 5–7 clinical pilots & OEM manufacturing (up to $350k).",
      link: { label: "Explore Grant Schemes →", href: "/grants" },
    };
  }
  if (q.includes("lab") || q.includes("equip") || q.includes("oct") || q.includes("raman") || q.includes("confocal")) {
    return {
      text: "We operate 4 core optical suites: Ultrafast MINFLUX Nanoscopy (12 nm), Swept-Source OCT (1060/1310 nm), Plasmonic Biosensor Cleanroom, and Quantum NIR-II Photoacoustic Vault.",
      link: { label: "View Focus Areas →", href: "/focus-areas" },
    };
  }
  if (q.includes("event") || q.includes("symposium") || q.includes("workshop") || q.includes("date")) {
    return {
      text: "Our next flagship event is the Biophotonics Symposium on 18 FEB 2027 (Super-Resolution, OCT & Raman Diagnostics), followed by Grant Review on 15 MAR 2027.",
      link: { label: "View Upcoming Events →", href: "/events" },
    };
  }
  if (q.includes("location") || q.includes("map") || q.includes("contact") || q.includes("iit") || q.includes("address")) {
    return {
      text: "We are located at IIT Delhi, Hauz Khas, New Delhi (110016). You can also submit a proposal or lab access request directly on our Contact page.",
      link: { label: "Open Contact Page →", href: "/contact" },
    };
  }
  if (q.includes("team") || q.includes("pi") || q.includes("faculty")) {
    return {
      text: "Our leadership includes Principal Investigators across Multiphoton Microscopy, Swept-Source OCT, Raman Spectroscopy, and Nanophotonic Biosensors.",
      link: { label: "Meet the Team →", href: "/team" },
    };
  }

  return {
    text: "I can help with A-Grant & T-Grant funding, optical imaging labs (OCT, Raman, MINFLUX), upcoming 2027 events, or scheduling a technical consultation.",
    link: { label: "Submit an Inquiry →", href: "/contact" },
  };
}

export function BiophotonicChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: "bot",
      text: "Hello! Welcome to Vanderbilt • BioPhotonics. How may I help you today?",
    },
  ]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = getBotReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: "user", text: trimmed },
      { id: Date.now() + 1, sender: "bot", ...reply },
    ]);
    setInput("");
  };

  return (
    <>
      {/* Floating Chatbot Launcher ("How May I Help You?" on hover, opens on click) */}
      <div className="fixed bottom-[5.25rem] right-5 z-50">
        <motion.button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close Chatbot" : "How May I Help You?"}
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.95 }}
          style={{
            background: "linear-gradient(135deg, var(--accent), var(--accent-strong))",
            boxShadow: "0 12px 28px -6px rgba(var(--accent-rgb), 0.48)",
          }}
          className="group relative flex items-center justify-center w-12 h-12 sm:w-13 sm:h-13 rounded-full text-white transition-all cursor-pointer"
        >
          {!open && (
            <span className="pointer-events-none hidden sm:inline-flex items-center gap-1.5 absolute right-16 whitespace-nowrap rounded-full bg-white text-[#431407] border border-orange-200 px-3.5 py-1.5 text-xs font-semibold shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: "var(--accent)" }}
              />
              <span>How May I Help You?</span>
            </span>
          )}
          {open ? <X className="h-5 w-5" /> : <MessageSquare className="h-5 w-5" />}
        </motion.button>
      </div>

      {/* Responsive Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed bottom-[9.25rem] right-4 sm:right-5 z-50 w-[calc(100vw-2rem)] sm:w-96 max-h-[68vh] flex flex-col rounded-3xl border border-orange-200 bg-white shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#F97316] text-white px-4 py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold truncate">BioPhotonics Assistant</div>
                  <div className="text-[11px] text-white/90 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                    <span>Online • Instant Guidance</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Chatbot"
                className="p-1.5 rounded-full hover:bg-white/20 transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FFFBF5]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-[#F97316] text-white rounded-br-sm"
                        : "bg-white border border-orange-200 text-[#431407] rounded-bl-sm shadow-sm"
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.link && (
                      <Link
                        href={msg.link.href}
                        onClick={() => setOpen(false)}
                        className="mt-2 inline-block font-semibold text-[#EA580C] hover:underline"
                      >
                        {msg.link.label}
                      </Link>
                    )}
                  </div>
                </div>
              ))}

              {/* Quick Suggestions */}
              <div className="pt-1 flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="px-2.5 py-1 rounded-full border border-orange-200 bg-white text-[11px] font-medium text-[#EA580C] hover:bg-orange-50 transition cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="p-3 border-t border-orange-200 bg-white flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about grants, labs, events..."
                className="flex-1 rounded-xl border border-orange-200 bg-[#FFFBF5] px-3 py-2 text-xs text-[#431407] placeholder:text-orange-900/50 focus:outline-none focus:border-[#EA580C]"
              />
              <button
                type="submit"
                aria-label="Send Message"
                className="p-2.5 rounded-xl bg-[#F97316] text-white hover:bg-[#EA580C] transition cursor-pointer shrink-0"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
