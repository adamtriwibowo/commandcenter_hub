"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Phone, MapPin, Clock, User, AlertCircle, CheckCircle2, Navigation } from "lucide-react";
import { motion } from "framer-motion";

const calls = [
  {
    id: "CALL-1029",
    caller: "Bpk. Ahmad",
    location: "Jl. Merdeka No. 45",
    time: "2 mins ago",
    status: "dispatched",
    type: "Emergency",
    priority: "high",
  },
  {
    id: "CALL-1030",
    caller: "Ibu Siti",
    location: "Bundaran HI",
    time: "5 mins ago",
    status: "pending",
    type: "Reporting",
    priority: "medium",
  },
  {
    id: "CALL-1031",
    caller: "John Doe",
    location: "Pintu Tol Semanggi",
    time: "12 mins ago",
    status: "resolved",
    type: "Traffic Alert",
    priority: "low",
  },
];

export function CallLogDashboard() {
  return (
    <div className="flex flex-col h-full gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-primary font-bold tracking-widest text-xs flex items-center gap-2">
          <Phone className="w-3.5 h-3.5" />
          INTEGRASI 110: LIVE FEED
        </h2>
        <span className="text-[10px] font-mono text-primary/40">TOTAL CALLS TODAY: 142</span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin scrollbar-thumb-primary/20">
        {calls.map((call, index) => (
          <motion.div
            key={call.id}
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className={cn(
              "p-4 rounded-lg border bg-slate-900/40 relative overflow-hidden group",
              call.priority === "high" ? "border-red-500/30" : "border-primary/20"
            )}
          >
            {/* Urgency Indicator */}
            <div className={cn(
              "absolute left-0 top-0 bottom-0 w-1",
              call.priority === "high" ? "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" : 
              call.priority === "medium" ? "bg-yellow-500" : "bg-primary"
            )} />

            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-mono text-slate-500">{call.id}</span>
                  <span className={cn(
                    "text-[8px] font-bold px-1.5 py-0.5 rounded uppercase tracking-tighter",
                    call.priority === "high" ? "bg-red-500/20 text-red-400" : "bg-primary/20 text-primary"
                  )}>
                    {call.type}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-primary/60" />
                  {call.caller}
                </h3>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-500">
                <Clock className="w-3 h-3" />
                {call.time}
              </div>
            </div>

            <div className="flex items-center gap-2 mb-4 text-xs text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-primary/60" />
              {call.location}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {call.status === "pending" && (
                  <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 text-[10px] font-bold uppercase">
                    <AlertCircle className="w-3 h-3" />
                    Pending
                  </div>
                )}
                {call.status === "dispatched" && (
                  <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px] font-bold uppercase">
                    <Navigation className="w-3 h-3" />
                    Dispatched
                  </div>
                )}
                {call.status === "resolved" && (
                  <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold uppercase">
                    <CheckCircle2 className="w-3 h-3" />
                    Resolved
                  </div>
                )}
              </div>

              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="px-3 py-1 bg-primary text-slate-950 text-[10px] font-bold rounded-sm hover:bg-white transition-colors">
                  DISPATCH
                </button>
                <button className="px-3 py-1 bg-slate-800 text-slate-300 text-[10px] font-bold rounded-sm hover:bg-slate-700 transition-colors">
                  IGNORE
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
