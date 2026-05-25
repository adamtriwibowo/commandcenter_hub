"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Video,
  Shield,
  Eye,
  WifiOff,
  LayoutGrid,
  Grid2x2,
  Grid3x3,
  Maximize2,
  RefreshCw,
  Filter,
  Activity,
} from "lucide-react";

interface Camera {
  id: number;
  name: string;
  location: string;
  zone: string;
  status: "active" | "offline";
  detected: number;
  img: string;
  latency: number;
}

const CAMERAS: Camera[] = [
  { id: 1,  name: "POLDA_MAIN_ENTRANCE",   location: "POLDA – Pintu Masuk Utama",       zone: "ZONE-01", status: "active",  detected: 12, img: "/assets/dashboard.jpeg",  latency: 18 },
  { id: 2,  name: "POLDA_PARKING_A",        location: "POLDA – Area Parkir A",            zone: "ZONE-02", status: "active",  detected: 7,  img: "/assets/dashboard1.jpeg", latency: 22 },
  { id: 3,  name: "POLDA_LOBBY",            location: "POLDA – Lobby Utama",              zone: "ZONE-03", status: "active",  detected: 3,  img: "/assets/dashboard.jpeg",  latency: 14 },
  { id: 4,  name: "POLDA_GATE_B",           location: "POLDA – Pintu Keluar B",           zone: "ZONE-04", status: "active",  detected: 9,  img: "/assets/dashboard1.jpeg", latency: 31 },
  { id: 5,  name: "POLSEK_01_FRONT",        location: "Polsek 01 – Depan",               zone: "ZONE-05", status: "active",  detected: 4,  img: "/assets/dashboard.jpeg",  latency: 25 },
  { id: 6,  name: "POLSEK_01_BACK",         location: "Polsek 01 – Belakang",            zone: "ZONE-06", status: "offline", detected: 0,  img: "/assets/dashboard1.jpeg", latency: 0  },
  { id: 7,  name: "POLSEK_02_ENTRANCE",     location: "Polsek 02 – Pintu Masuk",         zone: "ZONE-07", status: "active",  detected: 6,  img: "/assets/dashboard.jpeg",  latency: 19 },
  { id: 8,  name: "POLSEK_02_PARKING",      location: "Polsek 02 – Parkir",              zone: "ZONE-08", status: "active",  detected: 2,  img: "/assets/dashboard1.jpeg", latency: 27 },
  { id: 9,  name: "JL_MERDEKA_NODE_1",      location: "Jl. Merdeka – Node 1",            zone: "ZONE-09", status: "active",  detected: 18, img: "/assets/dashboard.jpeg",  latency: 16 },
  { id: 10, name: "JL_MERDEKA_NODE_2",      location: "Jl. Merdeka – Node 2",            zone: "ZONE-10", status: "active",  detected: 11, img: "/assets/dashboard1.jpeg", latency: 20 },
  { id: 11, name: "BUNDARAN_HI_CAM_1",      location: "Bundaran HI – Kamera 1",          zone: "ZONE-11", status: "active",  detected: 24, img: "/assets/dashboard.jpeg",  latency: 13 },
  { id: 12, name: "BUNDARAN_HI_CAM_2",      location: "Bundaran HI – Kamera 2",          zone: "ZONE-12", status: "offline", detected: 0,  img: "/assets/dashboard1.jpeg", latency: 0  },
  { id: 13, name: "TOL_SEMANGGI_IN",        location: "Pintu Tol Semanggi – Masuk",      zone: "ZONE-13", status: "active",  detected: 8,  img: "/assets/dashboard.jpeg",  latency: 29 },
  { id: 14, name: "TOL_SEMANGGI_OUT",       location: "Pintu Tol Semanggi – Keluar",     zone: "ZONE-14", status: "active",  detected: 5,  img: "/assets/dashboard1.jpeg", latency: 33 },
  { id: 15, name: "KANTOR_PUSAT_LT1",       location: "Kantor Pusat – Lantai 1",         zone: "ZONE-15", status: "active",  detected: 1,  img: "/assets/dashboard.jpeg",  latency: 11 },
  { id: 16, name: "KANTOR_PUSAT_LT2",       location: "Kantor Pusat – Lantai 2",         zone: "ZONE-16", status: "active",  detected: 0,  img: "/assets/dashboard1.jpeg", latency: 15 },
];

const VIEW_OPTIONS = [
  { count: 1,  label: "1",  icon: Maximize2,  cols: "grid-cols-1" },
  { count: 4,  label: "4",  icon: Grid2x2,    cols: "grid-cols-2" },
  { count: 9,  label: "9",  icon: Grid3x3,    cols: "grid-cols-3" },
  { count: 16, label: "16", icon: LayoutGrid, cols: "grid-cols-4" },
];

function RecordingTimer() {
  const [time, setTime] = useState("00:00:00:00");
  useEffect(() => {
    let seconds = 0;
    const t = setInterval(() => {
      seconds++;
      const hh = String(Math.floor(seconds / 3600)).padStart(2, "0");
      const mm = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
      const ss = String(seconds % 60).padStart(2, "0");
      const ff = String(Math.floor(Math.random() * 30)).padStart(2, "0");
      setTime(`${hh}:${mm}:${ss}:${ff}`);
    }, 1000);
    return () => clearInterval(t);
  }, []);
  return <>{time}</>;
}

function CctvTile({ camera, compact }: { camera: Camera; compact: boolean }) {
  const [detected, setDetected] = useState(camera.detected);

  useEffect(() => {
    if (camera.status === "offline") return;
    const t = setInterval(() => {
      setDetected(camera.detected + Math.floor(Math.random() * 3 - 1));
    }, 3000);
    return () => clearInterval(t);
  }, [camera]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative group"
    >
      {/* Outer glow frame */}
      <div className={cn(
        "absolute -inset-[1px] rounded-lg opacity-30 group-hover:opacity-60 transition-opacity",
        camera.status === "active"
          ? "bg-gradient-to-r from-primary/60 via-primary/10 to-primary/60"
          : "bg-gradient-to-r from-red-500/40 via-red-500/10 to-red-500/40"
      )} />

      <div className="relative aspect-video bg-slate-900 rounded-lg overflow-hidden border border-primary/20 hud-glass">
        {/* Video feed background */}
        {camera.status === "active" ? (
          <>
            <div
              className="absolute inset-0 bg-cover bg-center grayscale contrast-125 opacity-35 mix-blend-screen"
              style={{ backgroundImage: `url('${camera.img}')` }}
            />
            {/* Scanning line */}
            <div className="scanning-line" />
            {/* Detection boundary */}
            <div className="absolute top-1/2 left-0 w-full h-[1px] border-t border-dashed border-emerald-500/30 flex items-center justify-center">
              {!compact && (
                <span className="text-[8px] font-mono text-emerald-500/70 bg-slate-950/80 px-1">
                  BOUNDARY: {camera.zone}
                </span>
              )}
            </div>
          </>
        ) : (
          /* Offline state */
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-950/80">
            <WifiOff className={cn("text-red-500/60", compact ? "w-5 h-5" : "w-8 h-8")} />
            {!compact && (
              <span className="text-[10px] font-mono text-red-500/60 tracking-widest">SIGNAL LOST</span>
            )}
          </div>
        )}

        {/* Top-left: status badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {camera.status === "active" && (
            <div className={cn(
              "flex items-center gap-1 bg-slate-950/80 px-2 py-0.5 rounded-sm border border-primary/30",
              compact ? "py-0.5" : "py-1"
            )}>
              <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              {!compact && (
                <span className="text-[8px] font-mono text-slate-200">
                  REC: <RecordingTimer />
                </span>
              )}
            </div>
          )}
          <div className={cn(
            "bg-slate-950/80 px-2 rounded-sm border",
            compact ? "py-0.5" : "py-1",
            camera.status === "active" ? "border-primary/30" : "border-red-500/30"
          )}>
            <span className={cn(
              "font-mono uppercase truncate block",
              compact ? "text-[7px] max-w-[80px]" : "text-[8px] max-w-[140px]",
              camera.status === "active" ? "text-primary" : "text-red-500"
            )}>
              {camera.name}
            </span>
          </div>
        </div>

        {/* Bottom-left: detection stats */}
        {camera.status === "active" && (
          <div className="absolute bottom-2 left-2 flex items-center gap-1">
            <div className={cn(
              "bg-slate-950/80 rounded-sm border border-primary/30 flex items-center gap-1",
              compact ? "p-1" : "px-2 py-1"
            )}>
              <Eye className={cn("text-primary", compact ? "w-2.5 h-2.5" : "w-3 h-3")} />
              {!compact && (
                <span className="text-[8px] font-mono text-slate-300">DET: {detected}</span>
              )}
            </div>
            <div className={cn(
              "bg-slate-950/80 rounded-sm border border-emerald-500/30 flex items-center gap-1",
              compact ? "p-1" : "px-2 py-1"
            )}>
              <Shield className={cn("text-emerald-500", compact ? "w-2.5 h-2.5" : "w-3 h-3")} />
              {!compact && (
                <span className="text-[8px] font-mono text-slate-300">SECURE</span>
              )}
            </div>
          </div>
        )}

        {/* Bottom-right: latency */}
        {camera.status === "active" && !compact && (
          <div className="absolute bottom-2 right-2 bg-slate-950/80 px-2 py-1 rounded-sm border border-primary/20">
            <span className="text-[8px] font-mono text-slate-500">{camera.latency}ms</span>
          </div>
        )}

        {/* Zone tag – top right */}
        <div className="absolute top-2 right-2">
          <span className={cn(
            "font-mono bg-slate-950/80 rounded-sm border px-1.5",
            compact ? "text-[7px] py-0.5" : "text-[8px] py-1",
            camera.status === "active" ? "border-primary/20 text-primary/50" : "border-red-500/20 text-red-500/50"
          )}>
            {camera.zone}
          </span>
        </div>

        {/* Hover: location label */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-slate-950/90 px-3 py-2 border-t border-primary/20">
          <p className="text-[9px] font-mono text-slate-300 uppercase truncate">{camera.location}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function LiveViewPage() {
  const [viewCount, setViewCount] = useState(9);
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "offline">("all");

  const filtered = CAMERAS.filter((c) =>
    statusFilter === "all" ? true : c.status === statusFilter
  ).slice(0, viewCount);

  const currentView = VIEW_OPTIONS.find((v) => v.count === viewCount)!;
  const activeCount = CAMERAS.filter((c) => c.status === "active").length;
  const offlineCount = CAMERAS.filter((c) => c.status === "offline").length;
  const compact = viewCount >= 9;

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div className="flex items-center gap-3">
          <Video className="w-5 h-5 text-primary neon-text" />
          <div>
            <h1 className="text-primary font-bold tracking-[0.2em] text-sm">
              LIVE VIEW — MULTI-CAMERA SURVEILLANCE
            </h1>
            <p className="text-[10px] font-mono text-slate-500 mt-0.5">
              TOTAL: {CAMERAS.length} KAMERA &nbsp;|&nbsp;
              <span className="text-emerald-400">{activeCount} AKTIF</span>
              &nbsp;|&nbsp;
              <span className="text-red-400">{offlineCount} OFFLINE</span>
            </p>
          </div>
        </div>

        {/* Live pulse */}
        <div className="flex items-center gap-2 hud-glass rounded-lg px-4 py-2">
          <Activity className="w-3.5 h-3.5 text-primary animate-pulse" />
          <span className="text-[10px] font-mono text-primary tracking-widest">LIVE FEED AKTIF</span>
        </div>
      </motion.div>

      {/* Controls Bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="hud-glass rounded-xl px-5 py-3 flex flex-wrap items-center gap-4"
      >
        {/* View count selector */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Tampilan:</span>
          <div className="flex items-center gap-1">
            {VIEW_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const isActive = viewCount === opt.count;
              return (
                <button
                  key={opt.count}
                  onClick={() => setViewCount(opt.count)}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[10px] font-mono font-bold tracking-wider transition-all duration-200 border",
                    isActive
                      ? "bg-primary/15 text-primary border-primary/40 hud-glow"
                      : "text-slate-500 border-slate-700/50 hover:text-primary hover:border-primary/30 hover:bg-primary/5"
                  )}
                >
                  <Icon className="w-3 h-3" />
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="w-px h-5 bg-primary/15" />

        {/* Status filter */}
        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-slate-500" />
          <div className="flex items-center gap-1">
            {(["all", "active", "offline"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setStatusFilter(f)}
                className={cn(
                  "px-3 py-1.5 rounded-md text-[10px] font-mono tracking-wider transition-all duration-200 border",
                  statusFilter === f
                    ? f === "offline"
                      ? "bg-red-500/10 text-red-400 border-red-500/30"
                      : "bg-primary/15 text-primary border-primary/40"
                    : "text-slate-500 border-slate-700/50 hover:text-slate-300 hover:border-slate-600"
                )}
              >
                {f === "all" ? "SEMUA" : f === "active" ? "AKTIF" : "OFFLINE"}
              </button>
            ))}
          </div>
        </div>

        <div className="ml-auto flex items-center gap-2 text-[10px] font-mono text-slate-600">
          <RefreshCw className="w-3 h-3 animate-spin [animation-duration:4s]" />
          AUTO-REFRESH
        </div>
      </motion.div>

      {/* Camera Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${viewCount}-${statusFilter}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className={cn("grid gap-3", currentView.cols)}
        >
          {filtered.map((camera, i) => (
            <motion.div
              key={camera.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04 }}
            >
              <CctvTile camera={camera} compact={compact} />
            </motion.div>
          ))}

          {/* Empty placeholder slots */}
          {filtered.length < viewCount &&
            Array.from({ length: viewCount - filtered.length }).map((_, i) => (
              <div
                key={`empty-${i}`}
                className="aspect-video rounded-lg border border-primary/10 bg-slate-950/20 flex items-center justify-center"
              >
                <span className="text-[9px] font-mono text-slate-700 tracking-widest">NO SIGNAL</span>
              </div>
            ))}
        </motion.div>
      </AnimatePresence>

      {/* Footer diagnostics */}
      <div className="flex items-center justify-between pt-4 border-t border-primary/10 opacity-40">
        <span className="text-[8px] font-mono tracking-widest uppercase">
          Live View Module v2.0 | Menampilkan {filtered.length}/{CAMERAS.length} Kamera
        </span>
        <div className="flex items-center gap-6">
          <span className="text-[8px] font-mono tracking-widest uppercase">STREAM: RTSP/H.264</span>
          <span className="text-[8px] font-mono tracking-widest uppercase">ENC: AES-256</span>
          <span className="text-[8px] font-mono tracking-widest uppercase">BUFFER: 128MB</span>
        </div>
      </div>
    </div>
  );
}
