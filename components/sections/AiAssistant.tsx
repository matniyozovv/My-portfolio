"use client";

import React, { useRef, useState, useEffect } from "react";
import { Send, Terminal, RefreshCw, Sparkles, User, BadgeAlert, ArrowUpRight, Check } from "lucide-react";

interface Message {
  role: "user" | "model";
  text: string;
  timestamp: string;
}

export default function AiAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      text: "Greetings. I am the synthetic interface of Mansurbek Matniyozov's central portfolio core. I hold advanced telemetry relating to his **3+ years of Frontend Engineering, customized canvas game codes, modern Next.js integrations, and general contact frequencies**. How may I assist your query packet?",
      timestamp: "",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages([
      {
        role: "model",
        text: "Greetings. I am the synthetic interface of Mansurbek Matniyozov's central portfolio core. I hold advanced telemetry relating to his **3+ years of Frontend Engineering, customized canvas game codes, modern Next.js integrations, and general contact frequencies**. How may I assist your query packet?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputValue;
    if (!textToSend.trim() || isLoading) return;

    if (!customText) {
      setInputValue("");
    }

    const userMsg: Message = {
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: messages.map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error("Channel transmission error");
      }

      const data = await response.json();
      const modelMsg: Message = {
        role: "model",
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, modelMsg]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: `🚨 **SYSTEM LINK ERROR:** Critical channel congestion detected. We fallback to default terminal buffer info:\n\nMansurbek is an elite front-end builder possessing over 3 years of active development experience. He resides in Khorezm, Uzbekistan and specializes in Next.js 15, Framer Motion, and Tailwind CSS.\n\n*Direct Email Link:* matniyozovw,o10@gmail.com`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const PROMPTS = [
    "What is Mansurbek's stack?",
    "How many years of experience?",
    "How do I hire him?",
    "Tell me about Khorezm site"
  ];

  return (
    <div className="w-full bg-[#030611] rounded-2xl border border-cyber-border/70 overflow-hidden flex flex-col relative" id="cyber-artificial-chatbot">
      {/* Top terminal headers */}
      <div className="bg-slate-950 px-3.5 py-2.5 flex items-center justify-between border-b border-cyber-border/60">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-cyber-blue" />
          <span className="font-mono text-[11px] font-bold text-white tracking-widest uppercase">
            AI_SYNTH_CORE_M-010
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-500">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>GEMINI_ENABLED</span>
        </div>
      </div>

      {/* Message Output Container */}
      <div className="flex-1 p-3 sm:p-4 h-[350px] overflow-y-auto space-y-3 scrollbar-thin flex flex-col">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex flex-col max-w-[85%] ${
              m.role === "user" ? "self-end items-end" : "self-start items-start"
            }`}
          >
            {/* Meta tag */}
            <span className="text-[9px] font-mono text-slate-500 mb-1 flex items-center gap-1">
              {m.role === "user" ? (
                <>
                  <User className="w-2.5 h-2.5 text-cyber-pink" />
                  <span>VISITOR ({m.timestamp})</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-2.5 h-2.5 text-cyber-blue animate-spin" style={{ animationDuration: '6s' }} />
                  <span>SYNTH_AI ({m.timestamp})</span>
                </>
              )}
            </span>

            {/* Bubble */}
            <div
              className={`rounded-xl px-3 py-2.5 text-xs font-sans leading-relaxed transition-all ${
                m.role === "user"
                  ? "bg-gradient-to-r from-cyber-purple/20 to-cyber-pink/20 border border-cyber-pink/30 text-white rounded-tr-none"
                  : "bg-slate-900/80 border border-cyber-border text-slate-200 rounded-tl-none font-sans"
              }`}
            >
              {/* Render markdown lines safely */}
              {m.text.split("\n").map((line, lineIdx) => {
                let treatedLine = line;
                // bullet point handling
                if (line.trim().startsWith("-")) {
                  return (
                    <li key={lineIdx} className="ml-3 my-0.5 list-disc text-slate-300">
                      {treatedLine.replace("-", "").trim()}
                    </li>
                  );
                }
                return (
                  <p key={lineIdx} className="mb-1 text-slate-200">
                    {treatedLine}
                  </p>
                );
              })}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="self-start flex flex-col items-start max-w-[85%]">
            <span className="text-[9px] font-mono text-slate-500 mb-1 flex items-center gap-1">
              <RefreshCw className="w-2.5 h-2.5 text-cyber-blue animate-spin" />
              <span>ROUTING PACKET_STREAM...</span>
            </span>
            <div className="bg-slate-900/60 border border-cyber-border/40 rounded-xl rounded-tl-none px-4 py-2 text-xs text-slate-400">
              <span className="inline-block w-1.5 h-1.5 bg-cyber-blue rounded-full animate-bounce mr-1" />
              <span className="inline-block w-1.5 h-1.5 bg-cyber-blue rounded-full animate-bounce mr-1 delay-100" />
              <span className="inline-block w-1.5 h-1.5 bg-cyber-blue rounded-full animate-bounce delay-200" />
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Suggested prompts list */}
      <div className="px-3 py-2 border-t border-slate-900/80 flex flex-wrap gap-1.5 bg-slate-950/45">
        {PROMPTS.map((p, i) => (
          <button
            key={i}
            onClick={() => handleSendMessage(p)}
            className="cursor-pointer bg-[#0c1224] hover:bg-cyber-blue/10 border border-cyber-border rounded px-2 py-0.5 text-[10px] font-mono text-slate-300 transition flex items-center gap-1"
          >
            <span>{p}</span>
            <ArrowUpRight className="w-2.5 h-2.5 text-cyber-blue" />
          </button>
        ))}
      </div>

      {/* Control Input form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="border-t border-cyber-border/60 flex items-center bg-slate-950 p-2 gap-2"
      >
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Transmit inquiries through secure AI gateways..."
          className="flex-1 bg-[#090e1a] border border-cyber-border/90 rounded-lg px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyber-blue transition font-sans"
        />
        <button
          type="submit"
          className="cursor-pointer p-1.5 bg-gradient-to-r from-cyber-blue to-[#1e1bff] text-slate-950 hover:opacity-90 rounded-lg transition"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
