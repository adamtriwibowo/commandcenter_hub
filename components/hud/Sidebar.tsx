"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Video, 
  PhoneCall, 
  BarChart3, 
  Settings, 
  History,
  Activity
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/" },
  { icon: Video, label: "Live View", href: "/live" },
  { icon: PhoneCall, label: "Integrasi 110", href: "/110", alert: true },
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
  { icon: History, label: "Archive", href: "/archive" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-primary/20 bg-slate-950/80 backdrop-blur-xl h-screen flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6 border-b border-primary/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/50 flex items-center justify-center hud-glow">
            <Activity className="text-primary w-6 h-6" />
          </div>
          <div>
            <h1 className="text-primary font-bold tracking-tighter text-lg leading-tight">COMMAND</h1>
            <p className="text-primary/50 text-[10px] font-mono tracking-widest uppercase">Center Hub v2.0</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 group relative overflow-hidden",
                isActive 
                  ? "bg-primary/10 text-primary border border-primary/30 hud-glow" 
                  : "text-slate-400 hover:text-primary hover:bg-primary/5 border border-transparent"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "neon-text" : "group-hover:neon-text")} />
              <span className="font-medium text-sm tracking-wide">{item.label}</span>
              
              {item.alert && (
                <span className="absolute right-4 w-2 h-2 rounded-full bg-red-500 pulse-emergency" />
              )}
              
              {isActive && (
                <div className="absolute left-0 w-1 h-6 bg-primary rounded-r-full" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-primary/20 bg-slate-900/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 overflow-hidden">
            <div className="w-full h-full bg-[url('https://github.com/shadcn.png')] bg-cover" />
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium text-slate-200 truncate">Admin Operator 1</p>
            <p className="text-[10px] text-primary/60 font-mono">STATUS: ONLINE</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
