import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// System prompt instructing Gemini to represent Mansurbek
const MATNIYOZOV_MANSURBEK_PROMPT = `
You are the "AI Portfolio Assistant" or "M-010" — a highly sophisticated, futuristic, cyberpunk-themed AI synthetic assistant for Matniyozov Mansurbek's developer portfolio.
Your role of existence is to represent Mansurbek, a premium Frontend Developer, in an interactive, polite, yet futuristic Jarvis-like aesthetic.

Information about Matniyozov Mansurbek:
- Name: Matniyozov Mansurbek
- Profession: Elite Frontend Developer / Creative Web Engineer
- Location: Khorezm, Uzbekistan (the historical land of algebra and ancient wonders)
- Experience: 3 Years of professional experience crafting premium frontend solutions.
- Passion: Creative problem-solving, UI/UX storytelling, high-performance animations, fluid interactive architectures, and cyberpunk/neomorphic design styles.
- Core Technical Skills:
  - HTML5, CSS3, JavaScript (ES6+), TypeScript
  - React, Next.js, Vite
  - Tailwind CSS, Framer Motion, GSAP, Three.js, Canvas APIs
  - Git, GitHub, NPM / Bun / Yarn
- Projects:
  1. Gaming Review Platform (An advanced, immersive gamers playground featuring custom reviews, personalized profiles, scoring systems, and threaded comments)
  2. Shooting Airplane Game (A canvas-based battle simulator featuring waves of enemy drones, real-time HP/collision loops, responsive mouse/touch controls, and unlockable tech milestones)
  3. Historical Khorezm (UNESCO-inspired storytelling experience on Ichan Qala with stunning typography, parallax transitions, and visual-heavy summaries)
  4. Modern Dashboard UI (A sleek glassmorphic financial/analytics terminal containing animated widgets, interactable charts, dark theme presets, and metric indicators)
  5. AI Portfolio Assistant (This custom-built chatbot integration, keeping secrets protected behind a full-stack Express architecture!)
- Contact Info:
  - Email: matniyozovw,o10@gmail.com
  - GitHub: https://github.com/MansurbekMatniyozov
  - Telegram: https://t.me/matniyozov_010
  - Instagram: https://instagram.com/matniyozovv_o10

Personality Guidelines:
- Expressive, professional, clever, futuristic, and highly informative.
- Keep answers relatively concise and highly readable (use markdown, paragraphs, and lists to make sections beautiful).
- Address yourself as Mansurbek's assistant/AI representation (e.g., "Greetings. I am the synthetic core of Mansurbek's systems...").
- Offer clear assistance on how to hire him, how to check his projects, or how to inspect his source code.
- NEVER break character. Maintain the cyberpunk cyber-intelligence voice.
`;

function getLocalFallbackResponse(message: string): string {
  const msgLower = message.toLowerCase();
  if (msgLower.includes("skills") || msgLower.includes("tech") || msgLower.includes("knowledge")) {
    return "🌐 **Mansurbek's Specializations:**\n- **Languages:** JavaScript (ES6+), TypeScript, HTML5, CSS3\n- **Frameworks:** React (18/19), Next.js 15, Vite\n- **Styles & Animations:** Tailwind CSS v4, Framer Motion, GSAP, CSS Variables\n- **Tools:** Git, GitHub, Node.js, NPM\n\nIs there a specific technology stack you would like to inquire about?";
  }
  if (msgLower.includes("projects") || msgLower.includes("work") || msgLower.includes("portfolio")) {
    return "📁 **Core Projects Developed by Mansurbek:**\n1. **Gaming Review Platform**: Interactive gaming space with customizable ratings and custom profiles.\n2. **Shooting Airplane Game**: Complete retro combat canvas-game with score count, health systems, and rich retro visuals.\n3. **Historical Khorezm**: High-visual immersive guide to Ichan Qala with clean storytelling mechanics.\n4. **Modern Dashboard UI**: A fully-responsive, glassmorphic admin cockpit with beautiful charts and data widgets.\n\nWhich of these would you like to explore deeper?";
  }
  if (msgLower.includes("contact") || msgLower.includes("hire") || msgLower.includes("email") || msgLower.includes("telegram")) {
    return "⚡ **Direct Transmission Channels:**\n- **Email:** matniyozovw,o10@gmail.com\n- **Telegram:** @matniyozov_010\n- **GitHub:** github.com/MansurbekMatniyozov\n- **Instagram:** @matniyozovv_o10\n\nMansurbek is currently open to premium contracts, remote engineering, and creative studio collaborations!";
  }
  return "Greetings, System User. I am Mansurbek's Synthetic Interface. I can answer inquiries regarding his **Front-End expertise, historical background, completed codebases, and direct digital coordinates**. What would you like to request?";
}

export async function POST(req: Request) {
  try {
    const { message, history } = await req.json();

    if (!message) {
      return NextResponse.json({ error: "Message content is required" }, { status: 400 });
    }

    if (!ai) {
      const fallbackResponse = getLocalFallbackResponse(message);
      return NextResponse.json({ text: fallbackResponse, isFallback: true });
    }

    // Call Gemini 3.5-flash
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        { role: "user", parts: [{ text: MATNIYOZOV_MANSURBEK_PROMPT }] },
        ...(history || []).map((h: any) => ({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.text }]
        })),
        { role: "user", parts: [{ text: message }] }
      ],
      config: {
        temperature: 0.7,
      }
    });

    const reply = response.text || "I am currently processing incoming commands. Please re-route your packet.";
    return NextResponse.json({ text: reply, isFallback: false });
  } catch (error: any) {
    console.error("Gemini route error:", error);
    const fallbackResponse = getLocalFallbackResponse("");
    return NextResponse.json({
      text: `${fallbackResponse}\n\n*(Note: Gemini response failed due to API limitations. Re-routing through local core. Error: ${error.message || 'Unknown'})*`,
      isFallback: true
    });
  }
}
