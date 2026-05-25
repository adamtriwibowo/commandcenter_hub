"use client";

import React, { useRef, useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from "recharts";
import { cn } from "@/lib/utils";
import {
  Users, Car, TrendingUp, Download, Loader2,
  Activity, BarChart3, Camera, ShieldCheck,
  ArrowUp, ArrowDown, Minus,
} from "lucide-react";

// ─── Camera definitions ────────────────────────────────────────────────────

const CAMERAS = [
  { id: 1, name: "POLDA_MAIN_ENTRANCE", location: "POLDA – Pintu Masuk Utama",   zone: "ZONE-01", seed: 7  },
  { id: 2, name: "JL_MERDEKA_NODE_1",   location: "Jl. Merdeka – Node 1",         zone: "ZONE-09", seed: 13 },
  { id: 3, name: "BUNDARAN_HI_CAM_1",   location: "Bundaran HI – Kamera 1",       zone: "ZONE-11", seed: 19 },
  { id: 4, name: "TOL_SEMANGGI_IN",     location: "Pintu Tol Semanggi – Masuk",   zone: "ZONE-13", seed: 11 },
  { id: 5, name: "POLSEK_01_FRONT",     location: "Polsek 01 – Depan Kantor",     zone: "ZONE-05", seed: 17 },
  { id: 6, name: "KANTOR_PUSAT_LT1",   location: "Kantor Pusat – Lobby Lantai 1", zone: "ZONE-15", seed: 5  },
];

// ─── Deterministic pseudo-random ──────────────────────────────────────────

function sr(seed: number, i: number) {
  const x = Math.sin(seed * 9301 + i * 49297 + 233) * 10000;
  return x - Math.floor(x);
}

// ─── Generate 24-hour hourly data ─────────────────────────────────────────

function hourlyData(seed: number) {
  return Array.from({ length: 24 }, (_, h) => {
    const r1 = sr(seed, h);
    const r2 = sr(seed + 3, h);

    const pm = Math.max(
      h >= 7 && h <= 9  ? 0.65 + r1 * 0.35 : 0,
      h >= 11 && h <= 13 ? 0.40 + r1 * 0.20 : 0,
      h >= 16 && h <= 19 ? 0.75 + r1 * 0.25 : 0,
      h >= 6 && h <= 22  ? 0.08 + r1 * 0.18 : r1 * 0.04,
    );
    const vm = Math.max(
      h >= 6 && h <= 9  ? 0.75 + r2 * 0.25 : 0,
      h >= 16 && h <= 20 ? 0.85 + r2 * 0.15 : 0,
      h >= 5 && h <= 23  ? 0.12 + r2 * 0.22 : r2 * 0.03,
    );

    return {
      hour: `${String(h).padStart(2, "0")}:00`,
      people:   Math.round(pm * (45 + seed * 8)),
      vehicles: Math.round(vm * (70 + seed * 12)),
    };
  });
}

// ─── Derived camera stats ─────────────────────────────────────────────────

function cameraStats(cam: typeof CAMERAS[0]) {
  const data = hourlyData(cam.seed);
  const totalPeople   = data.reduce((s, d) => s + d.people, 0);
  const totalVehicles = data.reduce((s, d) => s + d.vehicles, 0);
  const peakPeopleH   = data.reduce((m, d) => d.people   > m.people   ? d : m);
  const peakVehicleH  = data.reduce((m, d) => d.vehicles > m.vehicles ? d : m);
  const avgPeople     = Math.round(totalPeople   / 24);
  const avgVehicles   = Math.round(totalVehicles / 24);
  return { data, totalPeople, totalVehicles, peakPeopleH, peakVehicleH, avgPeople, avgVehicles };
}

// ─── Recharts custom tooltip ───────────────────────────────────────────────

function HudTooltip({ active, payload, label }: {
  active?: boolean; payload?: {value: number; name: string; color: string}[]; label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-950/95 border border-primary/30 rounded-lg px-3 py-2 text-[11px] font-mono shadow-lg">
      <p className="text-primary/70 mb-1 tracking-widest">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name.toUpperCase()}: <span className="font-bold">{p.value.toLocaleString()}</span>
        </p>
      ))}
    </div>
  );
}

// ─── Trend badge ─────────────────────────────────────────────────────────

function Trend({ value }: { value: number }) {
  if (value > 5) return (
    <span className="flex items-center gap-0.5 text-emerald-400 text-[9px] font-mono">
      <ArrowUp className="w-2.5 h-2.5" />{value}%
    </span>
  );
  if (value < -5) return (
    <span className="flex items-center gap-0.5 text-red-400 text-[9px] font-mono">
      <ArrowDown className="w-2.5 h-2.5" />{Math.abs(value)}%
    </span>
  );
  return (
    <span className="flex items-center gap-0.5 text-slate-500 text-[9px] font-mono">
      <Minus className="w-2.5 h-2.5" />STABIL
    </span>
  );
}

// ─── Individual camera card ────────────────────────────────────────────────

function CameraCard({ cam, rank }: { cam: typeof CAMERAS[0]; rank: number }) {
  const stats = useMemo(() => cameraStats(cam), [cam]);
  const trend = useMemo(() => Math.round((sr(cam.seed, 99) - 0.5) * 30), [cam.seed]);

  return (
    <div className="hud-glass rounded-xl p-4 space-y-3">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-primary/15 border border-primary/30 flex items-center justify-center">
            <span className="text-[9px] font-mono font-bold text-primary">#{rank}</span>
          </div>
          <div>
            <p className="text-[9px] font-mono text-primary tracking-widest truncate max-w-[160px]">{cam.name}</p>
            <p className="text-[8px] text-slate-500 truncate max-w-[200px]">{cam.location}</p>
          </div>
        </div>
        <span className="text-[8px] font-mono text-primary/40 border border-primary/15 px-1.5 py-0.5 rounded">
          {cam.zone}
        </span>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-slate-900/60 rounded-lg p-2 text-center border border-amber-500/10">
          <p className="text-[8px] font-mono text-amber-400/60 uppercase">Orang</p>
          <p className="text-sm font-bold text-amber-400">{stats.totalPeople.toLocaleString()}</p>
          <Trend value={trend} />
        </div>
        <div className="bg-slate-900/60 rounded-lg p-2 text-center border border-primary/10">
          <p className="text-[8px] font-mono text-primary/60 uppercase">Kendaraan</p>
          <p className="text-sm font-bold text-primary">{stats.totalVehicles.toLocaleString()}</p>
          <Trend value={-trend} />
        </div>
        <div className="bg-slate-900/60 rounded-lg p-2 text-center border border-emerald-500/10">
          <p className="text-[8px] font-mono text-emerald-400/60 uppercase">Jam Puncak</p>
          <p className="text-sm font-bold text-emerald-400">{stats.peakVehicleH.hour}</p>
          <span className="text-[8px] font-mono text-slate-600">kend/jam</span>
        </div>
      </div>

      {/* 24h area chart */}
      <div className="h-[110px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={stats.data} margin={{ top: 4, right: 4, bottom: 0, left: -28 }}>
            <defs>
              <linearGradient id={`gPeople-${cam.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#f59e0b" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}   />
              </linearGradient>
              <linearGradient id={`gVehicle-${cam.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="#00f2ff" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#00f2ff" stopOpacity={0}   />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,242,255,0.05)" />
            <XAxis
              dataKey="hour"
              tick={{ fill: "#475569", fontSize: 7 }}
              tickLine={false}
              axisLine={false}
              ticks={["00:00","06:00","12:00","18:00","23:00"]}
            />
            <YAxis tick={{ fill: "#475569", fontSize: 7 }} tickLine={false} axisLine={false} />
            <Tooltip content={<HudTooltip />} />
            <Area type="monotone" dataKey="people"   name="orang"     stroke="#f59e0b" strokeWidth={1.5} fill={`url(#gPeople-${cam.id})`}  dot={false} />
            <Area type="monotone" dataKey="vehicles" name="kendaraan" stroke="#00f2ff" strokeWidth={1.5} fill={`url(#gVehicle-${cam.id})`} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 px-1">
        <span className="flex items-center gap-1 text-[8px] font-mono text-amber-400/70">
          <span className="w-3 h-0.5 bg-amber-500 rounded inline-block" /> People Counting
        </span>
        <span className="flex items-center gap-1 text-[8px] font-mono text-primary/70">
          <span className="w-3 h-0.5 bg-primary rounded inline-block" /> Vehicle Counting
        </span>
      </div>
    </div>
  );
}

// ─── Main page ─────────────────────────────────────────────────────────────

export default function AnalyticsPage() {
  const reportRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);

  const allStats = useMemo(() => CAMERAS.map(cameraStats), []);
  const grandPeople   = allStats.reduce((s, c) => s + c.totalPeople,   0);
  const grandVehicles = allStats.reduce((s, c) => s + c.totalVehicles, 0);

  const reportDate = "25 Mei 2026";
  const reportTime = "06:00 – 23:59 WIB";

  // Grouped-bar comparison data
  const comparisonData = CAMERAS.map((cam, i) => ({
    name: cam.name.replace(/_/g, " ").split(" ").slice(-2).join(" "),
    fullName: cam.name,
    orang:     allStats[i].totalPeople,
    kendaraan: allStats[i].totalVehicles,
  }));

  const downloadPDF = async () => {
    if (!reportRef.current || exporting) return;
    setExporting(true);
    try {
      const html2canvas = (await import("html2canvas")).default;
      const { jsPDF }   = await import("jspdf");

      const canvas = await html2canvas(reportRef.current, {
        backgroundColor: "#020817",
        scale: 2,
        useCORS: true,
        logging: false,
        windowWidth: reportRef.current.scrollWidth,
        windowHeight: reportRef.current.scrollHeight,
      });

      const imgData    = canvas.toDataURL("image/png");
      const pdf        = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const pageW      = pdf.internal.pageSize.getWidth();
      const pageH      = pdf.internal.pageSize.getHeight();
      const imgH       = (canvas.height * pageW) / canvas.width;
      let remaining    = imgH;
      let position     = 0;

      pdf.addImage(imgData, "PNG", 0, position, pageW, imgH);
      remaining -= pageH;

      while (remaining > 0) {
        position -= pageH;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, pageW, imgH);
        remaining -= pageH;
      }

      pdf.save(`Laporan-CCTV-Analitik-${reportDate.replace(/ /g, "-")}.pdf`);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* ── Page controls (outside PDF) ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <BarChart3 className="w-5 h-5 text-primary neon-text" />
          <div>
            <h1 className="text-primary font-bold tracking-[0.2em] text-sm">ANALYTICS — OBJECT DETECTION REPORT</h1>
            <p className="text-[10px] font-mono text-slate-500 mt-0.5">
              6 KAMERA AKTIF &nbsp;|&nbsp; {reportDate} &nbsp;|&nbsp; {reportTime}
            </p>
          </div>
        </div>

        <button
          onClick={downloadPDF}
          disabled={exporting}
          className={cn(
            "flex items-center gap-2 px-5 py-2.5 rounded-lg border font-mono text-[11px] font-bold tracking-widest transition-all duration-200",
            exporting
              ? "border-primary/20 text-primary/40 cursor-not-allowed"
              : "border-primary/40 text-primary bg-primary/10 hover:bg-primary/20 hud-glow cursor-pointer"
          )}
        >
          {exporting
            ? <><Loader2 className="w-4 h-4 animate-spin" /> EXPORTING...</>
            : <><Download className="w-4 h-4" /> UNDUH PDF</>}
        </button>
      </div>

      {/* ══════════════ PRINTABLE REPORT AREA ══════════════ */}
      <div ref={reportRef} className="space-y-6 bg-slate-950 rounded-xl p-2">

        {/* ── Report letterhead ── */}
        <div className="hud-glass rounded-xl px-6 py-5">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded bg-primary/10 border border-primary/40 flex items-center justify-center">
                  <Activity className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-primary font-bold tracking-[0.15em] text-xs">COMMAND CENTER HUB v2.0</p>
                  <p className="text-[9px] font-mono text-slate-500">BIDANG TIK POLDA ACEH</p>
                </div>
              </div>
              <h2 className="text-slate-100 font-bold text-base tracking-wide">
                LAPORAN ANALITIK OBJECT DETECTION CCTV
              </h2>
              <p className="text-[10px] font-mono text-slate-500">
                Periode: {reportDate} &nbsp;·&nbsp; {reportTime} &nbsp;·&nbsp; 6 Kamera Aktif
              </p>
            </div>
            <div className="text-right space-y-1">
              <p className="text-[9px] font-mono text-slate-600">NO. LAPORAN</p>
              <p className="text-xs font-mono font-bold text-primary">RPT-CCTV-2026-05-25</p>
              <p className="text-[9px] font-mono text-slate-600 mt-2">KLASIFIKASI</p>
              <span className="text-[9px] font-mono text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded">
                INTERNAL
              </span>
            </div>
          </div>
        </div>

        {/* ── Grand summary KPIs ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Orang Terdeteksi", value: grandPeople.toLocaleString(),   icon: Users,       color: "amber" },
            { label: "Total Kendaraan",         value: grandVehicles.toLocaleString(), icon: Car,         color: "cyan"  },
            { label: "Kamera Aktif",            value: "6 / 6",                        icon: Camera,      color: "emerald" },
            { label: "Avg Objek / Jam",         value: Math.round((grandPeople + grandVehicles) / 24).toLocaleString(), icon: TrendingUp, color: "purple" },
          ].map(({ label, value, icon: Icon, color }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "hud-glass rounded-xl p-4 border",
                color === "amber"   && "border-amber-500/20",
                color === "cyan"    && "border-primary/20",
                color === "emerald" && "border-emerald-500/20",
                color === "purple"  && "border-violet-500/20",
              )}
            >
              <div className="flex items-center gap-2 mb-2">
                <Icon className={cn(
                  "w-4 h-4",
                  color === "amber"   && "text-amber-400",
                  color === "cyan"    && "text-primary",
                  color === "emerald" && "text-emerald-400",
                  color === "purple"  && "text-violet-400",
                )} />
                <p className="text-[9px] font-mono text-slate-500 uppercase">{label}</p>
              </div>
              <p className={cn(
                "text-2xl font-bold tracking-tight",
                color === "amber"   && "text-amber-400",
                color === "cyan"    && "text-primary",
                color === "emerald" && "text-emerald-400",
                color === "purple"  && "text-violet-400",
              )}>{value}</p>
            </motion.div>
          ))}
        </div>

        {/* ── Comparison grouped-bar chart ── */}
        <div className="hud-glass rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-4 h-4 text-primary" />
            <h3 className="text-primary font-bold tracking-[0.15em] text-xs">PERBANDINGAN DETEKSI ANTAR KAMERA — TOTAL HARIAN</h3>
          </div>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} margin={{ top: 4, right: 8, bottom: 20, left: -10 }} barGap={3}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,242,255,0.06)" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: "#64748b", fontSize: 9, fontFamily: "monospace" }}
                  tickLine={false}
                  axisLine={false}
                  angle={-20}
                  textAnchor="end"
                  height={40}
                />
                <YAxis tick={{ fill: "#64748b", fontSize: 9 }} tickLine={false} axisLine={false} />
                <Tooltip content={<HudTooltip />} />
                <Legend
                  wrapperStyle={{ fontSize: 10, fontFamily: "monospace", color: "#94a3b8", paddingTop: 4 }}
                  formatter={(v) => v === "orang" ? "People" : "Vehicle"}
                />
                <Bar dataKey="orang"     name="orang"     fill="#f59e0b" radius={[3,3,0,0]} fillOpacity={0.85} />
                <Bar dataKey="kendaraan" name="kendaraan" fill="#00f2ff" radius={[3,3,0,0]} fillOpacity={0.85} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ── Data table ── */}
        <div className="hud-glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <h3 className="text-primary font-bold tracking-[0.15em] text-xs">TABEL RINGKASAN DATA DETEKSI HARIAN</h3>
            </div>
            <div className="flex items-center gap-4 text-[9px] font-mono">
              <span className="flex items-center gap-1.5 text-amber-400/70">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-500/60 inline-block" /> People Counting
              </span>
              <span className="flex items-center gap-1.5 text-primary/70">
                <span className="w-2.5 h-2.5 rounded-sm bg-primary/60 inline-block" /> Vehicle Counting
              </span>
            </div>
          </div>
          <div className="overflow-x-auto rounded-lg border border-primary/15">
            <table className="w-full text-[10px] font-mono border-collapse">
              <thead>
                {/* Group header row */}
                <tr className="bg-slate-900/60">
                  <th className="py-2 px-3 text-slate-600 font-bold text-center border-b border-primary/15 w-8" rowSpan={2}>#</th>
                  <th className="py-2 px-3 text-slate-500 font-bold text-left border-b border-primary/15 w-36" rowSpan={2}>KAMERA</th>
                  <th className="py-2 px-3 text-slate-500 font-bold text-left border-b border-primary/15" rowSpan={2}>LOKASI</th>
                  <th className="py-2 px-4 text-amber-400/70 font-bold text-center border-b border-r border-amber-500/20 border-primary/15 tracking-widest" colSpan={2}>
                    PEOPLE COUNTING
                  </th>
                  <th className="py-2 px-4 text-primary/70 font-bold text-center border-b border-r border-primary/20 border-primary/15 tracking-widest" colSpan={2}>
                    VEHICLE COUNTING
                  </th>
                  <th className="py-2 px-3 text-emerald-400/70 font-bold text-center border-b border-primary/15 tracking-widest" rowSpan={2}>
                    JAM PUNCAK
                  </th>
                </tr>
                {/* Sub-header row */}
                <tr className="bg-slate-900/40">
                  <th className="py-1.5 px-4 text-amber-500/50 font-semibold text-right border-b border-primary/15 whitespace-nowrap">Total</th>
                  <th className="py-1.5 px-4 text-amber-500/50 font-semibold text-right border-b border-r border-amber-500/20 border-primary/15 whitespace-nowrap">Avg / Jam</th>
                  <th className="py-1.5 px-4 text-primary/50 font-semibold text-right border-b border-primary/15 whitespace-nowrap">Total</th>
                  <th className="py-1.5 px-4 text-primary/50 font-semibold text-right border-b border-r border-primary/20 border-primary/15 whitespace-nowrap">Avg / Jam</th>
                </tr>
              </thead>
              <tbody>
                {(() => {
                  const maxP = Math.max(...allStats.map(s => s.totalPeople));
                  const maxV = Math.max(...allStats.map(s => s.totalVehicles));
                  return CAMERAS.map((cam, i) => {
                    const s = allStats[i];
                    const pct_p = Math.round((s.totalPeople   / maxP) * 100);
                    const pct_v = Math.round((s.totalVehicles / maxV) * 100);
                    return (
                      <tr
                        key={cam.id}
                        className={cn(
                          "border-b border-primary/10 transition-colors hover:bg-primary/5 group",
                          i % 2 === 0 ? "bg-slate-900/20" : "bg-transparent"
                        )}
                      >
                        {/* # */}
                        <td className="py-3 px-3 text-slate-600 font-bold text-center">
                          {i + 1}
                        </td>
                        {/* Camera name */}
                        <td className="py-3 px-3">
                          <span className="text-primary font-bold tracking-wide block truncate max-w-[140px]">{cam.name}</span>
                          <span className="text-[8px] text-primary/30 mt-0.5 block">{cam.zone}</span>
                        </td>
                        {/* Location */}
                        <td className="py-3 px-3 text-slate-400">{cam.location}</td>
                        {/* Total people */}
                        <td className="py-3 px-4 text-right">
                          <span className="text-amber-400 font-bold text-[11px]">{s.totalPeople.toLocaleString()}</span>
                          <div className="mt-1 h-1 rounded-full bg-slate-800 w-16 ml-auto">
                            <div className="h-full rounded-full bg-amber-500/60" style={{ width: `${pct_p}%` }} />
                          </div>
                        </td>
                        {/* Avg people */}
                        <td className="py-3 px-4 text-slate-400 text-right border-r border-amber-500/10">
                          {s.avgPeople.toLocaleString()}
                        </td>
                        {/* Total vehicles */}
                        <td className="py-3 px-4 text-right">
                          <span className="text-primary font-bold text-[11px]">{s.totalVehicles.toLocaleString()}</span>
                          <div className="mt-1 h-1 rounded-full bg-slate-800 w-16 ml-auto">
                            <div className="h-full rounded-full bg-primary/60" style={{ width: `${pct_v}%` }} />
                          </div>
                        </td>
                        {/* Avg vehicles */}
                        <td className="py-3 px-4 text-slate-400 text-right border-r border-primary/10">
                          {s.avgVehicles.toLocaleString()}
                        </td>
                        {/* Peak hour */}
                        <td className="py-3 px-3 text-center">
                          <span className="text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded text-[10px]">
                            {s.peakVehicleH.hour}
                          </span>
                        </td>
                      </tr>
                    );
                  });
                })()}
                {/* Totals row */}
                <tr className="border-t-2 border-primary/25 bg-primary/5">
                  <td className="py-3 px-3" />
                  <td className="py-3 px-3 text-primary/60 font-bold tracking-widest text-[9px]" colSpan={2}>
                    TOTAL KESELURUHAN
                  </td>
                  <td className="py-3 px-4 text-amber-400 font-bold text-right text-[11px]">{grandPeople.toLocaleString()}</td>
                  <td className="py-3 px-4 text-slate-400 text-right border-r border-amber-500/10">
                    {Math.round(allStats.reduce((s, c) => s + c.avgPeople, 0) / 6).toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-primary font-bold text-right text-[11px]">{grandVehicles.toLocaleString()}</td>
                  <td className="py-3 px-4 text-slate-400 text-right border-r border-primary/10">
                    {Math.round(allStats.reduce((s, c) => s + c.avgVehicles, 0) / 6).toLocaleString()}
                  </td>
                  <td />
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* ── Per-camera charts 3×2 grid ── */}
        <div>
          <div className="flex items-center gap-2 mb-4 px-1">
            <Camera className="w-4 h-4 text-primary" />
            <h3 className="text-primary font-bold tracking-[0.15em] text-xs">GRAFIK DETEKSI PER KAMERA — 24 JAM</h3>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {CAMERAS.map((cam, i) => (
              <motion.div
                key={cam.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <CameraCard cam={cam} rank={i + 1} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Official footer / signature ── */}
        <div className="hud-glass rounded-xl px-6 py-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-primary/10 border border-primary/30 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-primary font-bold tracking-[0.15em] text-xs">BIDANG TIK POLDA ACEH</p>
                <p className="text-[9px] font-mono text-slate-500">
                  Teknologi Informasi dan Komunikasi · Kepolisian Daerah Aceh
                </p>
              </div>
            </div>
            <div className="text-right text-[8px] font-mono text-slate-700 space-y-0.5">
              <p>Command Center Hub v2.0.42-STABLE</p>
              <p>UID: ADM-092-2026</p>
              <p>GENERATED: {reportDate} — AUTO</p>
            </div>
          </div>
        </div>

      </div>
      {/* ══════════════ END PRINTABLE AREA ══════════════ */}

    </div>
  );
}
