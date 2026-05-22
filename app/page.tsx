"use client";

import React, { useState, useEffect } from "react";
import { 
  Github, Instagram, Mail, 
  Terminal, Shield, Award, Sparkles, Layers,
  ChevronRight, ArrowUpRight, Cpu, CheckCircle2,
  Code2, ExternalLink, Calendar, MessageSquare, Star, Send, BookOpen, RefreshCw
} from "lucide-react";

import { PROJECTS, SKILLS, EXPERIENCES, TESTIMONIALS } from "../lib/data";
import ParticleBackground from "../components/sections/ParticleBackground";
import ShootingGame from "../components/sections/ShootingGame";
import ModernDashboard from "../components/sections/ModernDashboard";
import HistoricalKhorezm from "../components/sections/HistoricalKhorezm";
import AiAssistant from "../components/sections/AiAssistant";

export default function Home() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  
  // Custom interactive typing simulation
  const [typingText, setTypingText] = useState("");
  const headings = ["Frontend Developer", "Creative UI/UX Engineer", "Web Game Architect", "Next.js Specialist"];
  const [headingIdx, setHeadingIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Mouse coordinate follower glow
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [navbarVisible, setNavbarVisible] = useState(true);
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [scrollPercent, setScrollPercent] = useState(0);

  // Contact form submission custom simulation
  const [contactFormName, setContactFormName] = useState("");
  const [contactFormEmail, setContactFormEmail] = useState("");
  const [contactFormMsg, setContactFormMsg] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Sync scroll metrics
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = totalHeight > 0 ? (currentScrollPos / totalHeight) * 100 : 0;
      setScrollPercent(percent);

      setNavbarVisible(prevScrollPos > currentScrollPos || currentScrollPos < 80);
      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollPos]);

  // Typing Effect Loop
  useEffect(() => {
    const currentWord = headings[headingIdx];
    let speed = isDeleting ? 40 : 100;

    if (!isDeleting && charIdx === currentWord.length) {
      speed = 2200; // pause at peak
      setIsDeleting(true);
    } else if (isDeleting && charIdx === 0) {
      setIsDeleting(false);
      setHeadingIdx((prev) => (prev + 1) % headings.length);
    }

    const timeout = setTimeout(() => {
      setTypingText(
        isDeleting 
          ? currentWord.substring(0, charIdx - 1) 
          : currentWord.substring(0, charIdx + 1)
      );
      setCharIdx((prev) => (isDeleting ? prev - 1 : prev + 1));
    }, speed);

    return () => clearTimeout(timeout);
  }, [charIdx, isDeleting, headingIdx]);

  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactFormName || !contactFormEmail || !contactFormMsg) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setFormSubmitted(true);
    }, 1200);
  };

  const handleResetForm = () => {
    setContactFormName("");
    setContactFormEmail("");
    setContactFormMsg("");
    setFormSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-cyber-bg text-slate-200 relative selection:bg-cyber-blue selection:text-slate-950">
      
      {/* Decorative ambient neon background glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] aspect-square bg-[#00f0ff]/10 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] aspect-square bg-[#ff007f]/10 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Cyber Grid pattern */}
      <div className="fixed inset-0 cyber-grid pointer-events-none z-0 opacity-40" />

      {/* Real-time canvas interactive particles */}
      <ParticleBackground />

      {/* Custom Mouse Follower Glow (Desktop only) */}
      <div 
        className="fixed w-[280px] h-[280px] bg-gradient-to-r from-cyber-blue/15 to-cyber-purple/10 rounded-full blur-[80px] pointer-events-none z-30 transition-transform duration-100 ease-out -translate-x-1/2 -translate-y-1/2 hidden md:block"
        style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}
      />

      {/* Top scroll progress controller */}
      <div className="fixed top-0 inset-x-0 h-1 bg-slate-950 z-50">
        <div 
          className="h-full bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink transition-all duration-75"
          style={{ width: `${scrollPercent}%` }}
        />
      </div>

      {/* Header Navigation Bar */}
      <nav 
        className={`fixed top-1 left-0 right-0 z-40 transition-all duration-300 px-4 md:px-8 py-3 ${
          navbarVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        }`}
      >
        <div className="max-w-7xl mx-auto glassmorphism rounded-2xl px-5 py-3 flex items-center justify-between border border-white/5 backdrop-blur-md shadow-2xl">
          <a href="#hero-top" className="flex items-center gap-2 cursor-pointer group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyber-blue to-[#1e1bff] flex items-center justify-center font-mono font-bold text-slate-950 group-hover:rotate-12 transition">
              M010
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xs uppercase tracking-wider text-white">M. Mansurbek</span>
              <span className="font-mono text-[9px] text-[#00f0ff] opacity-80">SYS_OPERATIONAL</span>
            </div>
          </a>

          {/* Nav links on center */}
          <div className="hidden md:flex items-center gap-6 font-mono text-xs">
            <a href="#about" className="text-slate-300 hover:text-cyber-blue tracking-wide transition">_about</a>
            <a href="#skills" className="text-slate-300 hover:text-cyber-blue tracking-wide transition">_skills</a>
            <a href="#projects" className="text-slate-300 hover:text-cyber-blue tracking-wide transition">_projects</a>
            <a href="#timeline" className="text-slate-300 hover:text-cyber-blue tracking-wide transition">_experience</a>
            <a href="#assistant" className="text-slate-300 hover:text-cyber-blue tracking-wide transition px-2.5 py-1 rounded bg-[#00f0ff]/10 text-cyber-blue font-bold hover:bg-[#00f0ff]/20">_ai_assistant</a>
          </div>

          {/* Social icons CTA right */}
          <div className="flex items-center gap-3">
            <a 
              href="https://github.com/MansurbekMatniyozov" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-400 hover:text-white transition"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a 
              href="https://t.me/matniyozov_010" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-400 hover:text-cyber-blue transition"
              title="Telegram Transmit"
            >
              <Send className="w-4 h-4" />
            </a>
            <a 
              href="#contact" 
              className="cursor-pointer bg-gradient-to-r from-[#00f0ff] to-[#1e1bff] hover:opacity-90 text-slate-950 px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition flex items-center gap-1 shrink-0"
            >
              <span>SYS_CONNECT</span>
            </a>
          </div>
        </div>
      </nav>

      {/* 1. Hero Section */}
      <section id="hero-top" className="min-h-screen flex flex-col justify-center relative pt-24 px-4 md:px-8 max-w-7xl mx-auto z-10 overflow-hidden">
        
        {/* Top visual tech flag */}
        <div className="flex items-center gap-2 mb-4 bg-slate-900/60 border border-cyber-border rounded-full py-1.5 px-3.5 w-fit font-mono text-[10px] sm:text-xs">
          <div className="w-1.5 h-1.5 rounded-full bg-cyber-blue animate-pulse" />
          <span className="text-slate-300 tracking-wider">AVAILABLE FOR PREMIUM OFFERS ON NEXT.JS & CREATIVE UI</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Main heading and introduction */}
          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono text-[#ff007f] text-sm tracking-widest font-bold uppercase">
              // DESIGNED TO EXCEL ALL PARAMETERS //
            </p>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-tight">
              Matniyozov <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-[#00f0ff] via-indigo-400 to-[#ff007f] bg-clip-text text-transparent">
                Mansurbek
              </span>
            </h1>

            {/* Simulated interactive dynamic typing simulator */}
            <div className="h-10 text-lg sm:text-2xl font-mono text-slate-300 flex items-center">
              <span className="text-cyber-blue font-bold">&gt;&nbsp;</span>
              <span>{typingText}</span>
              <span className="w-2 h-6 bg-cyber-pink inline-block ml-1 animate-pulse" />
            </div>

            <p className="text-sm sm:text-base text-slate-400 max-w-lg leading-relaxed font-sans">
              Crafting state-of-the-art interactive user interfaces with 3+ years of professional front-end engineering. Specialists in glassmorphism, responsive frameworks, custom canvas simulations, and gorgeous visual storytelling layout systems.
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-wrap gap-3.5 pt-2">
              <a 
                href="#projects" 
                className="cursor-pointer px-6 py-3 bg-gradient-to-r from-cyber-blue to-[#1e1bff] hover:opacity-90 text-slate-950 font-bold font-mono text-xs rounded-xl flex items-center gap-2 transition hover:scale-[1.03] shadow-md box-glow-blue"
              >
                <span>EXPLORE_BUILDS</span>
                <ChevronRight className="w-4 h-4" />
              </a>

              <a 
                href="#assistant" 
                className="cursor-pointer px-6 py-3 bg-slate-950/90 hover:bg-[#00f0ff]/5 text-slate-300 hover:text-white border border-cyber-border font-bold font-mono text-xs rounded-xl flex items-center gap-2 transition"
              >
                <span>ENGAGE_CHATBOT</span>
                <Terminal className="w-4 h-4 text-cyber-blue" />
              </a>
            </div>

            {/* Bottom social specs */}
            <div className="flex items-center gap-5 pt-4">
              <span className="text-[11px] font-mono text-slate-500 tracking-wider">SECURE DIGITAL PATHS //</span>
              <div className="flex items-center gap-3">
                <a href="https://github.com/MansurbekMatniyozov" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-[#00f0ff] text-xs font-mono transition flex items-center gap-1">
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a href="https://t.me/matniyozov_010" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-[#00f0ff] text-xs font-mono transition flex items-center gap-1">
                  <Send className="w-3.5 h-3.5" />
                  <span>Telegram</span>
                </a>
                <a href="https://instagram.com/matniyozovv_o10" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-[#00f0ff] text-xs font-mono transition flex items-center gap-1">
                  <Instagram className="w-3.5 h-3.5" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>

          {/* Cybernetic telemetry display component */}
          <div className="lg:col-span-5 relative animate-fade-in">
            <div className="glassmorphism p-5 rounded-2xl border border-white/5 bg-slate-950/70 p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 bg-cyber-blue/10 px-2 py-1 text-[8px] font-mono text-cyber-blue">
                S_O_P: ACT-010
              </div>
              
              <div className="space-y-4 font-mono text-xs">
                {/* Simulated bios block */}
                <div className="pb-3 border-b border-cyber-border flex justify-between items-center">
                  <span className="text-slate-400">NODE_OPERATOR:</span>
                  <span className="text-white hover:text-cyber-blue transition font-bold">MANSURBEK_</span>
                </div>
                
                <div className="pb-3 border-b border-[#1e293b] flex justify-between items-center text-[11px]">
                  <span className="text-slate-400">ACTIVE_ORIGIN:</span>
                  <span className="text-slate-300">Khorezm, Uzbekistan 🇺🇿</span>
                </div>

                <div className="pb-3 border-b border-[#1e293b] flex justify-between items-center text-[11px]">
                  <span className="text-slate-400">CORE_EXPERIENCE:</span>
                  <span className="text-[#00f0ff] font-bold">3.00 YEARS_STATIONED</span>
                </div>

                <div className="pb-3 border-b border-[#1e293b] flex justify-between items-center text-[11px]">
                  <span className="text-slate-400">SPEED_INDEX:</span>
                  <span className="text-green-400">99 / 100 LIGHTHOUSE</span>
                </div>

                {/* Simulated binary codes */}
                <div className="space-y-1.5 pt-2">
                  <div className="text-[10px] text-slate-500">SYS_LOADSTREAM_ACTIVE //</div>
                  <div className="w-full bg-slate-900 h-2 rounded overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-cyber-blue to-cyber-pink w-[84%] animate-pulse" />
                  </div>
                  <div className="flex justify-between text-[9px] text-slate-500">
                    <span>SECTOR_80</span>
                    <span>PORT_3000 ONLINE</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Glowing orb decorative background */}
            <div className="absolute -inset-1 bg-gradient-to-r from-cyber-blue/10 to-cyber-pink/10 rounded-2xl blur-lg opacity-40 group-hover:opacity-100 transition duration-1000 -z-10" />
          </div>
        </div>
      </section>

      {/* 2. About Section */}
      <section id="about" className="py-20 px-4 md:px-8 max-w-7xl mx-auto z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Side title */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-3">
            <div className="flex items-center gap-2">
              <span className="h-0.5 w-6 bg-[#00f0ff]" />
              <span className="font-mono text-xs text-[#00f0ff] tracking-widest uppercase">01_BIOGRAPHY</span>
            </div>
            <h2 className="font-display font-bold text-3xl text-white">
              Behind the <br className="hidden lg:inline" /> Code Screen
            </h2>
            <div className="pt-2">
              <div className="p-3 bg-[#0d1527] border border-cyber-border rounded-xl flex items-center gap-3">
                <Award className="w-5 h-5 text-[#ff007f]" />
                <span className="text-xs text-slate-300 font-sans">Specialized in responsive interactive design & Awwwards style UX.</span>
              </div>
            </div>
          </div>

          {/* Description blocks */}
          <div className="lg:col-span-8 space-y-6">
            <div className="p-6 sm:p-8 bg-cyber-card/60 backdrop-blur-md rounded-2xl border border-cyber-border relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-cyber-blue/10 to-transparent pointer-events-none" />
              
              <h3 className="font-display font-bold text-lg text-white mb-4">
                Creating high-fidelity front-end experiences since 2022
              </h3>
              
              <div className="space-y-4 text-sm text-slate-300 leading-relaxed font-sans">
                <p>
                  As a seasoned frontend developer located in the historical land of <strong className="text-orange-400">Khorezm, Uzbekistan</strong>, I approach standard markup and screen layout as a sensory experience grid. To me, code must be responsive, interactive, visually robust, and built to withstand lightning performance requirements.
                </p>
                <p>
                  Over the past <strong className="text-[#00f0ff]">3 years</strong>, I have collaborated with design agencies, cultural institutions, and SaaS startup boards to transition complex visual patterns into elegant, accessible react structures.
                </p>
                <p>
                  I prioritize strict separation of concerns, lightweight dependencies (such as custom browser Canvas loops instead of excessively heavy dependencies), beautiful theme control, and server-side safety layers.
                </p>
              </div>

              {/* Bento Grid Highlights inside About */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 mt-6 border-t border-[#1e293b]">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded bg-cyber-blue/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-cyber-blue" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-white">Creative Problem Solving</h4>
                    <p className="text-xs text-slate-400">Engineering unique mathematical patterns to streamline visual layout grids smoothly.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded bg-cyber-pink/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-cyber-pink" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-white">Clean UI/UX Mastery</h4>
                    <p className="text-xs text-slate-400">Ensuring high contrast, fluid interactive transitions, and responsive grid density.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Skills Section */}
      <section id="skills" className="py-20 px-4 md:px-8 max-w-7xl mx-auto z-10 relative">
        <div className="text-center space-y-3 mb-12">
          <div className="flex items-center justify-center gap-2">
            <span className="h-px w-6 bg-[#00f0ff]" />
            <span className="font-mono text-xs text-[#00f0ff] tracking-widest uppercase">02_SKILLS_VALUATOR</span>
            <span className="h-px w-6 bg-[#00f0ff]" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Specialized Technology Core
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
            Interactive breakdown of core frontend modules, animation frameworks, and standard design assets.
          </p>
        </div>

        {/* Dynamic Skill Categorization */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Category column 1 */}
          <div className="space-y-4 bg-slate-950/70 p-5 rounded-2xl border border-cyber-border/70 relative">
            <div className="flex items-center gap-2 pb-2 border-b border-cyber-border">
              <Code2 className="w-4 h-4 text-[#00f0ff]" />
              <h3 className="font-display font-medium text-sm text-white uppercase tracking-widest">Frontend Engineering</h3>
            </div>
            
            <div className="space-y-4 pt-2">
              {SKILLS.filter(s => s.category === "Frontend").map((skill, index) => (
                <div key={index} className="space-y-1 group">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-300 font-sans group-hover:text-cyber-blue transition">{skill.name}</span>
                    <span className="font-mono text-xs text-[#00f0ff]">{skill.percent}%</span>
                  </div>
                  <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-cyber-blue to-indigo-500 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Category column 2 */}
          <div className="space-y-4 bg-slate-950/70 p-5 rounded-2xl border border-cyber-border/70">
            <div className="flex items-center gap-2 pb-2 border-b border-cyber-border">
              <Layers className="w-4 h-4 text-[#ff007f]" />
              <h3 className="font-display font-medium text-sm text-white uppercase tracking-widest">Styles & Animations</h3>
            </div>
            
            <div className="space-y-4 pt-2">
              {SKILLS.filter(s => s.category === "Styles & Animations").map((skill, index) => (
                <div key={index} className="space-y-1 group">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-300 font-sans group-hover:text-cyber-pink transition">{skill.name}</span>
                    <span className="font-mono text-xs text-cyber-pink">{skill.percent}%</span>
                  </div>
                  <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-cyber-pink to-purple-600 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Category column 3 */}
          <div className="space-y-4 bg-slate-950/70 p-5 rounded-2xl border border-cyber-border/70">
            <div className="flex items-center gap-2 pb-2 border-b border-cyber-border">
              <Cpu className="w-4 h-4 text-[#9d4edd]" />
              <h3 className="font-display font-medium text-sm text-white uppercase tracking-widest">Workflow & Core Tools</h3>
            </div>
            
            <div className="space-y-4 pt-2">
              {SKILLS.filter(s => s.category === "Core Tools").map((skill, index) => (
                <div key={index} className="space-y-1 group">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-300 font-sans group-hover:text-cyber-purple transition">{skill.name}</span>
                    <span className="font-mono text-xs text-cyber-purple">{skill.percent}%</span>
                  </div>
                  <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-cyber-purple to-indigo-600 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 4. Projects Section */}
      <section id="projects" className="py-20 px-4 md:px-8 max-w-7xl mx-auto z-10 relative">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 mb-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-0.5 w-6 bg-[#00f0ff]" />
              <span className="font-mono text-xs text-[#00f0ff] tracking-widest uppercase">03_PROJECTS</span>
            </div>
            <h2 className="font-display font-bold text-3xl text-white">
              Selected Creations
            </h2>
          </div>

          {/* Tabs Filter */}
          <div className="flex space-x-2 bg-slate-950 p-1 rounded-xl border border-cyber-border/70 font-mono text-xs">
            {["all", "functional", "creative"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`cursor-pointer px-3 py-1.5 rounded-lg uppercase tracking-wide transition ${
                  activeTab === tab
                    ? "bg-cyber-blue/15 border border-cyber-blue/30 text-cyber-blue"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Direct Layout of beautiful interactive custom components per project card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.filter(p => {
            if (activeTab === "all") return true;
            if (activeTab === "functional") return p.isDashboardDemo || p.id === "ai-assistant";
            return p.isPlayable || p.isStoryDemo || p.id === "game-review";
          }).map((project) => {
            const isExpanded = expandedProject === project.id;

            return (
              <div 
                key={project.id}
                className={`flex flex-col bg-[#060a16] border rounded-2xl overflow-hidden transition-all duration-300 relative group flex-1 ${
                  isExpanded ? "border-cyber-blue box-glow-blue md:col-span-2" : "border-cyber-border hover:border-[#1e293b]"
                }`}
              >
                {/* Visual accent top line */}
                <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-[#00f0ff] to-transparent opacity-0 group-hover:opacity-100 transition" />

                {/* Simulated Project Thumbnail or Demo Arena directly embedded! */}
                <div className="aspect-[16/6] bg-slate-950/80 border-b border-cyber-border/60 p-4 flex items-center justify-between relative overflow-hidden backdrop-blur-md">
                   <div className="space-y-1">
                     <span className="inline-block px-2 py-0.5 bg-slate-900 border border-cyber-border/80 rounded text-[10px] font-mono text-slate-400">
                      ID: {project.id.toUpperCase()}
                     </span>
                     <h3 className="font-display font-bold text-sm text-white group-hover:text-cyber-blue transition">
                      {project.title}
                     </h3>
                   </div>

                   <div className="flex gap-2 font-mono">
                    {project.isPlayable && (
                      <span className="text-[9px] px-2 py-0.5 bg-amber-500/15 text-amber-400 border border-amber-500/30 rounded font-bold animate-pulse">
                        PLAYABLE DEMO
                      </span>
                    )}

                    {project.isDashboardDemo && (
                      <span className="text-[9px] px-2 py-0.5 bg-cyber-blue/15 text-cyber-blue border border-cyber-blue/30 rounded font-bold">
                        INTERACTIVE PRESET
                      </span>
                    )}

                    {project.isStoryDemo && (
                      <span className="text-[9px] px-2 py-0.5 bg-[#ff007f]/15 text-[#ff007f] border border-[#ff007f]/30 rounded font-bold">
                        UNESCO TOUR STORY
                      </span>
                    )}
                   </div>
                </div>

                {/* Project Brief Info Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tags.map((t, idx) => (
                        <span 
                          key={idx} 
                          className="bg-slate-900 border border-cyber-border/90 px-2 py-0.5 rounded text-[10px] font-mono text-slate-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Play/Interactive Area nested directly when expanded! */}
                  {isExpanded && (
                    <div className="pt-4 border-t border-[#1e293b] space-y-4 animate-fade-in">
                      <div className="p-4 bg-slate-950/40 border border-slate-900 rounded-xl space-y-2">
                        <span className="text-[10px] font-mono text-slate-500 block uppercase">
                          Extended Telemetry:
                        </span>
                        <p className="text-xs text-slate-300 leading-relaxed font-sans">
                          {project.longDescription}
                        </p>
                      </div>

                      {/* Interactive engine render */}
                      {project.isPlayable && (
                        <div className="mt-4">
                          <span className="text-xs font-mono text-yellow-500 mb-2 block">
                            [ INTERNAL RENDER CORE_ENG: RETRO FLIGHT ARCADE SIM ]
                          </span>
                          <ShootingGame />
                        </div>
                      )}

                      {project.isDashboardDemo && (
                        <div className="mt-4">
                          <span className="text-xs font-mono text-cyber-blue mb-2 block">
                            [ INTERNAL RENDER CORE_ENG: GLASSMORPHIC COCKPIT SIM ]
                          </span>
                          <ModernDashboard />
                        </div>
                      )}

                      {project.isStoryDemo && (
                        <div className="mt-4">
                          <span className="text-xs font-mono text-orange-400 mb-2 block">
                            [ INTERNAL RENDER CORE_ENG: Ancient Khorezm Storytour ]
                          </span>
                          <HistoricalKhorezm />
                        </div>
                      )}
                    </div>
                  )}

                  {/* Actions Row */}
                  <div className="flex items-center justify-between border-t border-slate-900 pt-4 mt-2">
                    <button
                      onClick={() => setExpandedProject(isExpanded ? null : project.id)}
                      className={`cursor-pointer px-3.5 py-1.5 rounded-lg text-xs font-mono border transition ${
                        isExpanded 
                          ? "bg-slate-900 border-slate-700 text-white" 
                          : "bg-cyber-blue/5 border-cyber-blue/20 text-cyber-blue hover:bg-cyber-blue/15"
                      }`}
                    >
                      {isExpanded ? "Collapse Interactive Simulator" : "Activate Interactive Simulator"}
                    </button>

                    <div className="flex gap-2">
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="p-1 px-2.5 rounded bg-slate-950/90 border border-cyber-border text-slate-400 hover:text-white transition text-xs font-mono flex items-center gap-1.5"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Source</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Experience Timeline Section */}
      <section id="timeline" className="py-20 px-4 md:px-8 max-w-7xl mx-auto z-10 relative">
        <div className="text-center space-y-3 mb-12">
          <div className="flex items-center justify-center gap-2">
            <span className="h-0.5 w-6 bg-[#ff007f]" />
            <span className="font-mono text-xs text-[#ff007f] tracking-widest uppercase">04_TIMELINE</span>
            <span className="h-0.5 w-6 bg-[#ff007f]" />
          </div>
          <h2 className="font-display font-bold text-3xl text-white">
            Professional Trajectory
          </h2>
          <p className="text-xs text-slate-400 max-w-xs mx-auto">
            3 Years dedicated purely to elite front-end engineering frameworks.
          </p>
        </div>

        {/* Glowing vertical timeline */}
        <div className="max-w-3xl mx-auto relative pl-4 sm:pl-8 border-l border-cyber-border/70 py-4 space-y-8">
          
          {EXPERIENCES.map((exp, idx) => (
            <div key={idx} className="relative group">
              
              {/* Glowing anchor node */}
              <div className="absolute -left-[21px] sm:-left-[37px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-cyber-blue group-hover:border-[#ff007f] transition flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-cyber-blue group-hover:bg-[#ff007f] transition animate-pulse" />
              </div>

              {/* Box info */}
              <div className="glassmorphism p-5 rounded-2xl border border-cyber-border hover:border-slate-800 transition relative overflow-hidden bg-slate-950/40">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-2 pb-2 mb-2 border-b border-[#1e293b]">
                  <div>
                    <h3 className="font-display font-bold text-white text-base group-hover:text-cyber-blue transition">{exp.title}</h3>
                    <p className="text-xs text-slate-400 font-sans">{exp.company}</p>
                  </div>
                  <span className="font-mono text-xs bg-cyber-blue/10 text-cyber-blue px-2.5 py-0.5 border border-cyber-blue/20 rounded-full shrink-0">
                    {exp.year}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans mb-3">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {exp.tags.map((t, tIdx) => (
                    <span 
                      key={tIdx} 
                      className="bg-[#0b0e17] border border-cyan-900/40 px-2 py-0.5 rounded text-[10px] font-mono text-slate-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}

        </div>
      </section>

      {/* 6. Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 md:px-8 max-w-7xl mx-auto z-10 relative">
        <div className="text-center space-y-2 mb-10">
          <span className="font-mono text-xs text-cyber-blue tracking-wider uppercase">// TRUST TELEMETRY</span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">Client Handshakes</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <div 
              key={idx} 
              className="glassmorphism p-5 rounded-2xl border border-cyber-border bg-[#050913]/60 relative flex flex-col justify-between gap-4 group"
            >
              <div className="space-y-3">
                {/* Rating icons */}
                <div className="flex items-center gap-1">
                  {[...Array(t.rating)].map((_, rIdx) => (
                    <Star key={rIdx} className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans italic">
                  "{t.text}"
                </p>
              </div>

              <div className="border-t border-[#1e293b]/70 pt-3 flex items-center justify-between">
                <div>
                  <h4 className="font-display font-bold text-xs text-white uppercase tracking-wide">{t.name}</h4>
                  <p className="text-[10px] text-slate-500 font-mono">{t.role} ({t.company})</p>
                </div>
                <div className="w-6 h-6 rounded-full bg-cyber-blue/10 border border-cyber-blue/20 flex items-center justify-center font-mono text-[9px] text-cyber-blue">
                  C0{idx+1}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Chatbot Assistant Core Section */}
      <section id="assistant" className="py-16 px-4 md:px-8 max-w-4xl mx-auto z-10 relative">
        <div className="space-y-3 text-center mb-6">
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-cyber-blue animate-spin" style={{ animationDuration: '6s' }} />
            <h3 className="font-mono text-xs text-cyber-blue tracking-widest uppercase">System AI Core Assistant</h3>
          </div>
          <h2 className="font-display font-bold text-2xl text-white">Virtual Representative Channel</h2>
          <p className="text-xs text-slate-400 font-sans max-w-sm mx-auto">
            Interact with the secure full-stack intelligence proxying calls directly to Gemini 3.5-flash.
          </p>
        </div>

        <AiAssistant />
      </section>

      {/* 8. Contact Section */}
      <section id="contact" className="py-20 px-4 md:px-8 max-w-4xl mx-auto z-10 relative">
        <div className="glassmorphism p-6 sm:p-8 rounded-3xl border border-cyber-border overflow-hidden relative bg-[#040815]/80">
          <div className="absolute top-[-5%] right-[-5%] w-[40px] h-[40px] bg-cyber-blue/30 rounded-full blur-xl pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-4 font-sans">
              <span className="font-mono text-xs text-cyber-pink tracking-wider uppercase block">// DIGITAL COORDINATES</span>
              
              <h3 className="font-display font-bold text-2xl text-white">Initiate Direct Signal</h3>
              
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                Transmit your project specs, remote pipeline inquiries, or consultancy requests. The central processing frequency monitors daily.
              </p>

              <div className="space-y-3 pt-2 text-xs font-mono">
                <a href="mailto:matniyozovw,o10@gmail.com" className="flex items-center gap-2.5 text-slate-300 hover:text-cyber-blue transition">
                  <Mail className="w-4 h-4 text-cyber-pink" />
                  <span>matniyozovw,o10@gmail.com</span>
                </a>

                <a href="https://t.me/matniyozov_010" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-slate-300 hover:text-cyber-blue transition">
                  <Send className="w-4 h-4 text-cyber-blue" />
                  <span>@matniyozov_010</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-7">
              {formSubmitted ? (
                <div className="bg-[#0b172a]/80 border border-cyber-blue/30 p-6 rounded-2xl flex flex-col items-center text-center space-y-3 animate-fade-in font-sans">
                  <div className="w-12 h-12 rounded-full bg-cyber-blue/10 border border-cyber-blue flex items-center justify-center text-cyber-blue mb-1">
                    <CheckCircle2 className="w-6 h-6 animate-pulse" />
                  </div>
                  <h4 className="font-display font-bold text-base text-white">Transmission Successful</h4>
                  <p className="text-xs text-slate-400">
                    Your pipeline packet was encapsulated and routed to Mansurbek's mail terminal buffer. Expected reply window is 12 cycles.
                  </p>
                  <button
                    onClick={handleResetForm}
                    className="cursor-pointer font-mono text-[11px] text-cyber-blue bg-cyber-blue/5 hover:bg-cyber-blue/10 border border-cyber-blue/20 rounded px-4 py-2 transition"
                  >
                    SEND_NEW_PACKET
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitContact} className="space-y-4 font-mono text-xs">
                  <div className="space-y-1.5 flex flex-col">
                    <label className="text-slate-400 text-[10px]">VISITOR_TAGNAME</label>
                    <input
                      type="text"
                      required
                      value={contactFormName}
                      onChange={(e) => setContactFormName(e.target.value)}
                      placeholder="e.g. Director Alice"
                      className="bg-[#030611] border border-cyber-border rounded-lg p-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-[#ff007f] transition font-sans text-xs"
                    />
                  </div>

                  <div className="space-y-1.5 flex flex-col">
                    <label className="text-slate-400 text-[10px]">VISITOR_ELECTRONIC_MAIL</label>
                    <input
                      type="email"
                      required
                      value={contactFormEmail}
                      onChange={(e) => setContactFormEmail(e.target.value)}
                      placeholder="e.g. contact@vektor.io"
                      className="bg-[#030611] border border-cyber-border rounded-lg p-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-[#ff007f] transition font-sans text-xs"
                    />
                  </div>

                  <div className="space-y-1.5 flex flex-col">
                    <label className="text-slate-400 text-[10px]">BULLETIN_TRANSMISSION_BODY</label>
                    <textarea
                      required
                      rows={3}
                      value={contactFormMsg}
                      onChange={(e) => setContactFormMsg(e.target.value)}
                      placeholder="Input pipeline details..."
                      className="bg-[#030611] border border-cyber-border rounded-lg p-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-[#ff007f] transition font-sans text-xs resize-none"
                    />
                  </div>

                  <button
                    id="submit-contact-pipeline"
                    type="submit"
                    disabled={submitting}
                    className="cursor-pointer w-full py-3 rounded-lg bg-gradient-to-r from-[#ff007f] to-purple-600 hover:opacity-95 text-white font-bold tracking-wider transition uppercase flex items-center justify-center gap-2 shadow-md box-glow-pink"
                  >
                    {submitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>PACKAGING...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>ROUT_TRANSMISSION_SIGNAL</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Cybernetic Footer */}
      <footer className="border-t border-cyber-border py-10 px-4 md:px-8 bg-slate-950/90 z-10 relative">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-[#00f0ff]">&lt;M-010 /&gt;</span>
            <span className="text-slate-500">Built with 100% reactive client engines | 2026</span>
          </div>

          <div className="flex gap-4 text-xs font-mono text-slate-500 text-center md:text-right">
            <span>LOCATION: KHOREZM, Uzbekistan</span>
            <span className="text-cyber-pink">STABILITY: 100%</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
