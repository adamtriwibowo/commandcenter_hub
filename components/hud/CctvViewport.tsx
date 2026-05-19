"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Maximize2, Settings2, Shield, Eye } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface DetectedObject {
  id: number;
  type: "person" | "vehicle";
  x: number;
  y: number;
  width: number;
  height: number;
  confidence: number;
  label: string;
}

export function CctvViewport() {
  const [objects, setObjects] = useState<DetectedObject[]>([]);
  const isScanning = true;

  // Simulate AI Object Detection
  useEffect(() => {
    const interval = setInterval(() => {
      const newObjects: DetectedObject[] = [
        {
          id: 1,
          type: "vehicle",
          x: 20 + Math.random() * 50,
          y: 40 + Math.random() * 10,
          width: 25,
          height: 35,
          confidence: 0.98,
          label: "TOYOTA AVANZA [B 1234 ABC]",
        },
        {
          id: 2,
          type: "person",
          x: 10 + Math.random() * 5,
          y: 60 + Math.random() * 5,
          width: 8,
          height: 20,
          confidence: 0.85,
          label: "UNIDENTIFIED SUBJECT",
        },
      ];
      setObjects(newObjects);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative group">
      {/* HUD Frame */}
      <div className="absolute -inset-[2px] bg-gradient-to-r from-primary/50 via-primary/10 to-primary/50 rounded-xl opacity-20 group-hover:opacity-40 transition-opacity" />
      
      <div className="relative aspect-video bg-slate-900 rounded-xl overflow-hidden border border-primary/20 hud-glass">
        {/* Mock Video Feed */}
        <div className="absolute inset-0 bg-[url('/assets/dashboard.jpeg')] bg-cover bg-center grayscale contrast-125 opacity-40 mix-blend-screen" />
        
        {/* Scanning Line */}
        {isScanning && <div className="scanning-line" />}

        {/* AI Overlays */}
        <AnimatePresence>
          {objects.map((obj) => (
            <motion.div
              key={obj.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                left: `${obj.x}%`, 
                top: `${obj.y}%`, 
                width: `${obj.width}%`, 
                height: `${obj.height}%` 
              }}
              exit={{ opacity: 0 }}
              className={cn(
                "absolute border-2 transition-all duration-1000",
                obj.type === "vehicle" ? "border-primary/60" : "border-yellow-500/60"
              )}
            >
              {/* Corner Brackets */}
              <div className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-inherit" />
              <div className="absolute -top-1 -right-1 w-2 h-2 border-t-2 border-r-2 border-inherit" />
              <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b-2 border-l-2 border-inherit" />
              <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-inherit" />

              {/* Tag */}
              <div className={cn(
                "absolute -top-6 left-0 px-2 py-0.5 text-[8px] font-mono whitespace-nowrap",
                obj.type === "vehicle" ? "bg-primary/20 text-primary" : "bg-yellow-500/20 text-yellow-500"
              )}>
                {obj.type.toUpperCase()} | {Math.round(obj.confidence * 100)}% | {obj.label}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Counting Line */}
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-emerald-500/30 border-t border-dashed border-emerald-500/50 flex items-center justify-center">
          <span className="text-[10px] font-mono text-emerald-500 bg-slate-950 px-2 -translate-y-1/2">DETECTION BOUNDARY: A-01</span>
        </div>

        {/* Viewport HUD UI */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <div className="flex items-center gap-2 bg-slate-950/80 px-3 py-1.5 rounded-sm border border-primary/30">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[10px] font-mono text-slate-200 tracking-tighter">REC: 00:45:12:08</span>
          </div>
          <div className="bg-slate-950/80 px-3 py-1.5 rounded-sm border border-primary/30">
            <span className="text-[10px] font-mono text-primary uppercase">CAM: POLDA_MAIN_ENTRANCE</span>
          </div>
        </div>

        <div className="absolute bottom-4 right-4 flex items-center gap-2">
          <button className="p-2 bg-slate-950/80 border border-primary/30 rounded-sm hover:bg-primary/20 transition-colors">
            <Maximize2 className="w-4 h-4 text-primary" />
          </button>
          <button className="p-2 bg-slate-950/80 border border-primary/30 rounded-sm hover:bg-primary/20 transition-colors">
            <Settings2 className="w-4 h-4 text-primary" />
          </button>
        </div>

        {/* Stats Overlay */}
        <div className="absolute bottom-4 left-4 grid grid-cols-2 gap-2">
          <div className="bg-slate-950/80 p-2 rounded-sm border border-primary/30 flex items-center gap-2">
            <Eye className="w-3 h-3 text-primary" />
            <span className="text-[10px] font-mono text-slate-300">DETECTED: 12</span>
          </div>
          <div className="bg-slate-950/80 p-2 rounded-sm border border-primary/30 flex items-center gap-2">
            <Shield className="w-3 h-3 text-emerald-500" />
            <span className="text-[10px] font-mono text-slate-300">SECURE</span>
          </div>
        </div>
      </div>
    </div>
  );
}
