"use client";

import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { TrendingUp, Users, Car, AlertTriangle } from "lucide-react";

const vehicleData = [
  { name: "00:00", count: 120 },
  { name: "04:00", count: 80 },
  { name: "08:00", count: 450 },
  { name: "12:00", count: 600 },
  { name: "16:00", count: 850 },
  { name: "20:00", count: 520 },
];

const classificationData = [
  { name: "CAR", count: 420, fill: "#00f2ff" },
  { name: "BIKE", count: 280, fill: "#00f2ffcc" },
  { name: "TRUCK", count: 150, fill: "#00f2ff99" },
  { name: "BUS", count: 90, fill: "#00f2ff66" },
];

export function AnalyticsHub() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
      {/* Real-time Traffic Density */}
      <div className="hud-glass rounded-xl p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-primary" />
            <h3 className="text-[10px] font-bold tracking-widest text-primary uppercase">Traffic Density: 24h</h3>
          </div>
          <span className="text-[10px] font-mono text-primary/60">PEAK: 16:42 PM</span>
        </div>
        
        <div className="flex-1 min-h-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={vehicleData}>
              <defs>
                <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00f2ff" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#00f2ff" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis 
                dataKey="name" 
                stroke="#475569" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
              />
              <YAxis 
                stroke="#475569" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#020617', border: '1px solid rgba(0,242,255,0.2)', borderRadius: '8px' }}
                itemStyle={{ color: '#00f2ff', fontSize: '10px', fontFamily: 'monospace' }}
              />
              <Area 
                type="monotone" 
                dataKey="count" 
                stroke="#00f2ff" 
                fillOpacity={1} 
                fill="url(#colorCount)" 
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Vehicle Classification */}
      <div className="hud-glass rounded-xl p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Car className="w-4 h-4 text-primary" />
            <h3 className="text-[10px] font-bold tracking-widest text-primary uppercase">Classification Breakdown</h3>
          </div>
        </div>

        <div className="flex-1 min-h-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={classificationData} layout="vertical">
              <XAxis type="number" hide />
              <YAxis 
                dataKey="name" 
                type="category" 
                stroke="#475569" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
                width={40}
              />
              <Tooltip 
                cursor={{ fill: 'rgba(0,242,255,0.05)' }}
                contentStyle={{ backgroundColor: '#020617', border: '1px solid rgba(0,242,255,0.2)' }}
              />
              <Bar 
                dataKey="count" 
                radius={[0, 4, 4, 0]} 
                barSize={20}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Quick Summary */}
        <div className="grid grid-cols-2 gap-3 mt-2">
          <div className="bg-slate-900/50 p-3 rounded-lg border border-primary/10">
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-3 h-3 text-slate-500" />
              <span className="text-[8px] font-mono text-slate-500 uppercase">Total People</span>
            </div>
            <p className="text-xl font-bold font-mono text-primary">1,429</p>
          </div>
          <div className="bg-slate-900/50 p-3 rounded-lg border border-primary/10">
            <div className="flex items-center gap-2 mb-1">
              <AlertTriangle className="w-3 h-3 text-yellow-500" />
              <span className="text-[8px] font-mono text-slate-500 uppercase">Violations</span>
            </div>
            <p className="text-xl font-bold font-mono text-yellow-500">12</p>
          </div>
        </div>
      </div>
    </div>
  );
}
