"use client";

import React, { useState, useEffect } from "react";
import { Bell, Wifi, Cpu, ShieldCheck, Search } from "lucide-react";

export function Header() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-16 border-b border-primary/20 bg-slate-950/40 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between px-8 ml-64">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2 border border-primary/20 bg-primary/5 px-3 py-1.5 rounded-full">
          <Search className="w-4 h-4 text-primary/60" />
          <input 
            type="text" 
            placeholder="Search diagnostics..." 
            className="bg-transparent border-none outline-none text-xs text-slate-300 placeholder:text-slate-600 w-48"
          />
        </div>

        <nav className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-primary/80">
            <Cpu className="w-3.5 h-3.5" />
            <span>SYSTEM LOAD: 24%</span>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>FIREWALL: ACTIVE</span>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-primary/80">
            <Wifi className="w-3.5 h-3.5" />
            <span>UPLINK: 450 MBPS</span>
          </div>
        </nav>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex flex-col items-end">
          <p className="text-xl font-bold font-mono text-primary leading-none tracking-tighter">
            {time.toLocaleTimeString([], { hour12: false })}
          </p>
          <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            {time.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' })}
          </p>
        </div>

        <button className="relative w-10 h-10 flex items-center justify-center rounded-lg border border-primary/20 hover:bg-primary/10 transition-colors">
          <Bell className="w-5 h-5 text-primary/80" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500" />
        </button>
      </div>
    </header>
  );
}
