"use client";

import React, { useState, useEffect } from "react";
import { 
  TrendingUp, Activity, Cpu, Server, Users, 
  DollarSign, RefreshCw, Layers, ShieldCheck, CheckCircle 
} from "lucide-react";

export default function ModernDashboard() {
  const [cpuLoad, setCpuLoad] = useState(24);
  const [networkSpeed, setNetworkSpeed] = useState(480);
  const [isLive, setIsLive] = useState(true);
  const [selectedTab, setSelectedTab] = useState<"metrics" | "logs">("metrics");
  const [logs, setLogs] = useState<string[]>([]);
  const [dashboardTheme, setDashboardTheme] = useState<"cyan" | "pink">("cyan");

  // Push random logs periodic
  useEffect(() => {
    const defaultLogs = [
      "SYSTEM: Core virtualization online.",
      "SECURE: Socket handshake approved by Mansur-010 Core.",
      "ANALYTICS: Re-building local user routing metrics.",
    ];
    setLogs(defaultLogs);

    if (!isLive) return;

    const interval = setInterval(() => {
      setCpuLoad(Math.floor(Math.random() * 32 + 18));
      setNetworkSpeed(Math.floor(Math.random() * 80 + 420));
      
      const actions = [
        "PACKET: Incoming request handled over TLS 1.3.",
        "DB: Cleaned transient cached records successfully.",
        "MONITOR: API health checks verified 100%.",
        "SYNC: Refreshed cloud visual matrix states."
      ];
      const newLog = `${new Date().toLocaleTimeString()} - ${actions[Math.floor(Math.random() * actions.length)]}`;
      setLogs(prev => [newLog, ...prev.slice(0, 4)]);
    }, 3000);

    return () => clearInterval(interval);
  }, [isLive]);

  return (
    <div className="w-full bg-[#080d1a] border border-cyber-border rounded-2xl p-4 sm:p-5 text-slate-200">
      {/* Header telemetry area */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-cyber-border/70 pb-4 mb-4 gap-3">
        <div>
          <h4 className="font-display text-base font-bold text-white flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-cyber-blue" />
            Mansur-Core Terminal Cockpit
          </h4>
          <p className="text-[11px] text-slate-400 font-mono">NODE_ENV: production | PID_CODE: 3000</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsLive(!isLive)}
            className={`cursor-pointer px-2.5 py-1 rounded text-[10px] font-mono font-bold flex items-center gap-1.5 transition ${
              isLive 
                ? "bg-cyber-blue/15 border border-cyber-blue/40 text-cyber-blue" 
                : "bg-slate-800/40 border border-slate-700 text-slate-400"
            }`}
          >
            <div className={`w-1.5 h-1.5 rounded-full ${isLive ? "bg-cyber-blue animate-ping" : "bg-slate-400"}`} />
            {isLive ? "LIVE STREAM" : "PAUSED"}
          </button>

          <button
            onClick={() => setDashboardTheme(prev => prev === "cyan" ? "pink" : "cyan")}
            className="cursor-pointer px-2 py-1 rounded text-[10px] font-mono bg-slate-900 border border-cyber-border hover:bg-slate-800"
          >
            THEME: <span className={dashboardTheme === "cyan" ? "text-cyber-blue" : "text-cyber-pink"}>{dashboardTheme.toUpperCase()}</span>
          </button>
        </div>
      </div>

      {/* Grid Bento Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        {/* Metric 1 */}
        <div className="bg-cyber-card/60 p-3 rounded-xl border border-cyber-border/70 flex flex-col gap-2 relative overflow-hidden group">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[11px] font-mono">CPU WORKLOAD</span>
            <Cpu className={`w-3.5 h-3.5 ${dashboardTheme === 'cyan' ? 'text-cyber-blue' : 'text-cyber-pink'}`} />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-xl sm:text-2xl font-bold text-white">{cpuLoad}%</span>
            <span className="text-[9px] text-[#00f0ff] font-mono">SYSTEM</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-300 ${dashboardTheme === 'cyan' ? 'bg-cyber-blue' : 'bg-cyber-pink'}`} 
              style={{ width: `${cpuLoad}%` }} 
            />
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-cyber-card/60 p-3 rounded-xl border border-cyber-border/70 flex flex-col gap-2 relative overflow-hidden">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[11px] font-mono">BANDSTREAM</span>
            <Server className={`w-3.5 h-3.5 ${dashboardTheme === 'cyan' ? 'text-cyber-blue' : 'text-cyber-pink'}`} />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-xl sm:text-2xl font-bold text-white">{networkSpeed} ms</span>
            <span className="text-[9px] text-green-400 font-mono">-12ms</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div 
              className="h-full bg-green-400 transition-all duration-300" 
              style={{ width: `${(networkSpeed / 600) * 100}%` }} 
            />
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-cyber-card/60 p-3 rounded-xl border border-cyber-border/70 flex flex-col gap-2 relative overflow-hidden">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[11px] font-mono">CLOUD VISITS</span>
            <Users className={`w-3.5 h-3.5 ${dashboardTheme === 'cyan' ? 'text-cyber-blue' : 'text-cyber-pink'}`} />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-xl sm:text-2xl font-bold text-white">4,812</span>
            <span className="text-[9px] text-cyber-blue font-mono">+18%</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div 
              className="h-full bg-cyan-400" 
              style={{ width: "75%" }} 
            />
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-cyber-card/60 p-3 rounded-xl border border-cyber-border/70 flex flex-col gap-2 relative overflow-hidden">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[11px] font-mono">GAS COST</span>
            <DollarSign className={`w-3.5 h-3.5 ${dashboardTheme === 'cyan' ? 'text-cyber-blue' : 'text-cyber-pink'}`} />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-xl sm:text-2xl font-bold text-white">$0.0042</span>
            <span className="text-[9px] text-purple-400 font-mono">ECO</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div 
              className="h-full bg-purple-500" 
              style={{ width: "20%" }} 
            />
          </div>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex border-b border-cyber-border/60 mb-3 text-xs font-mono">
        <button
          onClick={() => setSelectedTab("metrics")}
          className={`cursor-pointer pb-2 px-3 transition-all ${
            selectedTab === "metrics" 
              ? "border-b-2 text-white font-bold" 
              : "text-slate-400 hover:text-white"
          }`}
          style={{ borderBottomColor: selectedTab === "metrics" ? (dashboardTheme === 'cyan' ? '#00f0ff' : '#ff007f') : 'transparent' }}
        >
          ANALYTIC WIDGET
        </button>
        <button
          onClick={() => setSelectedTab("logs")}
          className={`cursor-pointer pb-2 px-3 transition-all ${
            selectedTab === "logs" 
              ? "border-b-2 text-white font-bold" 
              : "text-slate-400 hover:text-white"
          }`}
          style={{ borderBottomColor: selectedTab === "logs" ? (dashboardTheme === 'cyan' ? '#00f0ff' : '#ff007f') : 'transparent' }}
        >
          LOG TELEMETRY
        </button>
      </div>

      {/* Tab Contents */}
      {selectedTab === "metrics" ? (
        <div className="space-y-3">
          {/* Custom vector line chart showing mock trends programmatically using direct SVGs */}
          <div className="h-32 bg-slate-950/90 rounded-xl p-2.5 relative flex flex-col justify-between border border-cyber-border/40 overflow-hidden">
            <span className="absolute top-2 left-3 text-[10px] text-slate-400 font-mono tracking-wider">
              REAL-TIME SVG FREQUENCY STREAM
            </span>

            {/* Glowing background grid lines */}
            <div className="absolute inset-0 grid grid-cols-6 pointer-events-none opacity-20">
              <div className="border-r border-slate-700 h-full"></div>
              <div className="border-r border-slate-700 h-full"></div>
              <div className="border-r border-slate-700 h-full"></div>
              <div className="border-r border-slate-700 h-full"></div>
              <div className="border-r border-slate-700 h-full"></div>
            </div>

            {/* The SVG Line render */}
            <svg className="w-full h-full pt-6" viewBox="0 0 400 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={dashboardTheme === 'cyan' ? '#00f0ff' : '#ff007f'} stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#000" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <path
                d={`M 0 80 Q 80 ${50 + Math.sin(Date.now() / 1500) * 15} 160 ${40 + Math.cos(Date.now() / 1000) * 10} T 320 ${60 + (cpuLoad / 4)} T 400 ${30 + Math.sin(Date.now() / 2000) * 12}`}
                fill="none"
                stroke={dashboardTheme === 'cyan' ? '#00f0ff' : '#ff007f'}
                strokeWidth="2.5"
              />
              <path
                d={`M 0 80 Q 80 ${50 + Math.sin(Date.now() / 1500) * 15} 160 ${40 + Math.cos(Date.now() / 1000) * 10} T 320 ${60 + (cpuLoad / 4)} T 400 ${30 + Math.sin(Date.now() / 2000) * 12} L 400 100 L 0 100 Z`}
                fill="url(#chart-grad)"
              />
            </svg>

            {/* Simulated axis values */}
            <div className="flex justify-between text-[8px] font-mono text-slate-500">
              <span>08:00</span>
              <span>10:00</span>
              <span>12:00</span>
              <span>14:00</span>
              <span>16:00</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 p-2 bg-cyber-blue/5 border border-cyber-blue/15 rounded-lg text-slate-300 text-xs font-sans">
            <CheckCircle className="w-3.5 h-3.5 text-cyber-blue flex-shrink-0" />
            <span>Responsive dashboards are highly structured to preserve critical details across extreme resolutions.</span>
          </div>
        </div>
      ) : (
        <div className="bg-slate-950 text-[11px] font-mono p-3 rounded-xl h-32 overflow-y-auto space-y-1.5 border border-cyber-border/40 scrollbar-thin">
          {logs.map((log, i) => (
            <div key={i} className="flex gap-2 text-slate-300">
              <span className={`text-[9px] ${dashboardTheme === 'cyan' ? 'text-cyber-blue' : 'text-cyber-pink'}`}>&gt;</span>
              <span>{log}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
