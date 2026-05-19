"use client";

import { CctvViewport } from "@/components/hud/CctvViewport";
import { CallLogDashboard } from "@/components/hud/CallLogDashboard";
import { AnalyticsHub } from "@/components/hud/AnalyticsHub";
import { motion } from "framer-motion";
import { Info, Activity, ShieldAlert } from "lucide-react";

export default function Home() {
  return (
    <div className="space-y-6">
      {/* Top Section: Live Feed and 110 Integration */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main CCTV Feed */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-8 space-y-4"
        >
          <div className="flex items-center justify-between px-1">
            <h2 className="text-primary font-bold tracking-[0.2em] text-sm flex items-center gap-3">
              <Activity className="w-4 h-4" />
              PRIMARY MONITORING: ZONE-01
            </h2>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                <span className="text-[10px] font-mono text-emerald-400">FEED: STABLE</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-primary/40" />
                <span className="text-[10px] font-mono text-slate-500 uppercase">Latency: 24ms</span>
              </div>
            </div>
          </div>
          
          <CctvViewport />

          {/* Camera Info Panel */}
          <div className="hud-glass rounded-xl p-4 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-1">
              <p className="text-[10px] text-slate-500 font-mono uppercase">Current Location</p>
              <p className="text-xs font-bold text-slate-200 uppercase">POLDA - PINTU MASUK Utama</p>
            </div>
            <div className="space-y-1 border-l border-primary/10 pl-4">
              <p className="text-[10px] text-slate-500 font-mono uppercase">Stream Protocol</p>
              <p className="text-xs font-bold text-primary truncate font-mono uppercase">RTSP://NODEFLUX:POLRI2026@10.2.200.52:554</p>
            </div>
            <div className="space-y-1 border-l border-primary/10 pl-4">
              <p className="text-[10px] text-slate-500 font-mono uppercase">Detection Engine</p>
              <p className="text-xs font-bold text-slate-200 uppercase">YOLO-v11 Advanced</p>
            </div>
            <div className="space-y-1 border-l border-primary/10 pl-4">
              <p className="text-[10px] text-slate-500 font-mono uppercase">Camera Status</p>
              <p className="text-xs font-bold text-emerald-400 uppercase">ACTIVE / SECURE</p>
            </div>
          </div>
        </motion.div>

        {/* 110 Call Log Dashboard */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-4 hud-glass rounded-xl p-5 border-l-primary/30"
        >
          <CallLogDashboard />
        </motion.div>
      </div>

      {/* Bottom Section: Analytics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="flex items-center gap-3 mb-4 px-1">
          <Info className="w-4 h-4 text-primary" />
          <h2 className="text-primary font-bold tracking-[0.2em] text-sm">REAL-TIME DATA ANALYTICS</h2>
        </div>
        <div className="min-h-[350px]">
          <AnalyticsHub />
        </div>
      </motion.div>

      {/* Footer Diagnostic Bar */}
      <div className="flex items-center justify-between pt-8 border-t border-primary/10 opacity-40">
        <div className="text-[8px] font-mono tracking-widest uppercase">
          Command Center Hub v2.0.42-STABLE | UID: ADM-092-2026
        </div>
        <div className="flex items-center gap-6">
          <span className="text-[8px] font-mono tracking-widest uppercase">DATABASE: SYNCED</span>
          <span className="text-[8px] font-mono tracking-widest uppercase">CPU-T: 42°C</span>
          <span className="text-[8px] font-mono tracking-widest uppercase">MEM: 12.4GB / 32GB</span>
        </div>
      </div>
    </div>
  );
}
