"use client";

import { useEffect, useState } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar } from "recharts";
import { 
  Shield, Bell, Users, Activity, Clock, ShieldAlert, ArrowLeft,
  Settings, CheckCircle2, TrendingUp, AlertTriangle, ArrowRight
} from "lucide-react";
import Link from "next/link";

const checkInData = [
  { name: "Mon", checkins: 8, alerts: 0 },
  { name: "Tue", checkins: 12, alerts: 1 },
  { name: "Wed", checkins: 10, alerts: 0 },
  { name: "Thu", checkins: 14, alerts: 0 },
  { name: "Fri", checkins: 15, alerts: 2 },
  { name: "Sat", checkins: 6, alerts: 0 },
  { name: "Sun", checkins: 4, alerts: 0 },
];

const latencyData = [
  { name: "1", ms: 120 },
  { name: "2", ms: 90 },
  { name: "3", ms: 140 },
  { name: "4", ms: 110 },
  { name: "5", ms: 85 },
  { name: "6", ms: 130 },
  { name: "7", ms: 95 },
];

export default function AdminDashboard() {
  const [mounted, setMounted] = useState(false);
  const [activeAlerts, setActiveAlerts] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center font-sans">
        <div className="flex items-center space-x-2 text-sage text-sm font-semibold animate-pulse">
          <Shield className="w-5 h-5" />
          <span>Synchronizing Security Database...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream flex flex-col font-sans">
      
      {/* Top Header */}
      <header className="bg-white border-b border-sage-light/20 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/" className="p-1 hover:bg-cream-dark/50 rounded-lg text-sage transition-all">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div className="flex items-center space-x-2">
              <div className="w-7 h-7 rounded-lg bg-sage flex items-center justify-center text-white shadow-2xs">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <span className="font-display font-bold text-sm text-sage-dark tracking-tight">Trust Buddy</span>
            </div>
            <span className="text-[10px] font-bold tracking-widest text-sage bg-sage-light px-2.5 py-0.5 rounded-full uppercase">Parent Portal</span>
          </div>

          <div className="flex items-center space-x-3 text-xs font-semibold text-sage-dark/80">
            <span className="hidden md:inline">Sarah's Workspace</span>
            <div className="w-8 h-8 rounded-full bg-cream-dark flex items-center justify-center font-bold text-sage">👩</div>
          </div>
        </div>
      </header>

      {/* Main Grid Dashboard */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8 space-y-6">
        
        {/* Metric Cards Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1 */}
          <div className="bg-white border border-sage-light/20 p-4 rounded-2xl shadow-2xs flex justify-between items-center">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-sage-dark/50 uppercase block">Active Circles</span>
              <span className="text-xl md:text-2xl font-display font-bold text-sage-dark block">1 family</span>
              <span className="text-3xs text-sage block font-medium">Leo & Sarah</span>
            </div>
            <div className="p-2.5 bg-sage-light text-sage rounded-xl"><Users className="w-5 h-5" /></div>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-sage-light/20 p-4 rounded-2xl shadow-2xs flex justify-between items-center">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-sage-dark/50 uppercase block">Weekly Check-Ins</span>
              <span className="text-xl md:text-2xl font-display font-bold text-sage-dark block">69 events</span>
              <span className="text-3xs text-sage block font-medium flex items-center"><TrendingUp className="w-3.5 h-3.5 mr-0.5" /> +12% vs last week</span>
            </div>
            <div className="p-2.5 bg-sage-light text-sage rounded-xl"><Activity className="w-5 h-5" /></div>
          </div>

          {/* Card 3 */}
          <div className="bg-white border border-sage-light/20 p-4 rounded-2xl shadow-2xs flex justify-between items-center">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-sage-dark/50 uppercase block">Emergency Alerts</span>
              <span className="text-xl md:text-2xl font-display font-bold text-coral block">{activeAlerts} unresolved</span>
              <span className="text-3xs text-sage-dark/60 block font-medium">Auto-resolve in 7d</span>
            </div>
            <div className="p-2.5 bg-coral-light text-coral rounded-xl"><ShieldAlert className="w-5 h-5" /></div>
          </div>

          {/* Card 4 */}
          <div className="bg-white border border-sage-light/20 p-4 rounded-2xl shadow-2xs flex justify-between items-center">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-sage-dark/50 uppercase block">GPS Push Latency</span>
              <span className="text-xl md:text-2xl font-display font-bold text-sky block">1.2 seconds</span>
              <span className="text-3xs text-sky block font-medium">99.9% push guarantee</span>
            </div>
            <div className="p-2.5 bg-sky-light text-sky rounded-xl"><Clock className="w-5 h-5" /></div>
          </div>

        </div>

        {/* Charts & Analytical Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Area Chart: Weekly Check-ins vs Alerts */}
          <div className="bg-white border border-sage-light/20 p-5 rounded-2xl shadow-2xs lg:col-span-2 space-y-4">
            <div>
              <h3 className="font-display font-bold text-sm text-sage-dark">Weekly Event Timeline</h3>
              <p className="text-3xs text-sage-dark/60 mt-0.5">Monitoring verified check-ins and triggered alerts over 7 days.</p>
            </div>
            <div className="h-60 w-full text-2xs">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={checkInData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCheck" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-sage)" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="var(--color-sage)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: "#FAF9F6", borderRadius: "8px", border: "1px solid #E2E8F0" }} />
                  <Area type="monotone" dataKey="checkins" stroke="var(--color-sage)" strokeWidth={2} fillOpacity={1} fill="url(#colorCheck)" name="Check-ins" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Push Latency Graph */}
          <div className="bg-white border border-sage-light/20 p-5 rounded-2xl shadow-2xs space-y-4">
            <div>
              <h3 className="font-display font-bold text-sm text-sage-dark">Transit Ping Latency (ms)</h3>
              <p className="text-3xs text-sage-dark/60 mt-0.5">Latency metrics from device sockets to cloud gateways.</p>
            </div>
            <div className="h-60 w-full text-2xs">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={latencyData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <XAxis dataKey="name" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: "#FAF9F6", borderRadius: "8px", border: "1px solid #E2E8F0" }} />
                  <Bar dataKey="ms" fill="var(--color-sky)" radius={[4, 4, 0, 0]} name="Ping Latency" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* Lower Grid: Logs Activity Feed & Responders status */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Live activity feed logs */}
          <div className="bg-white border border-sage-light/20 p-5 rounded-2xl shadow-2xs lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center border-b border-cream-dark pb-3">
              <div>
                <h3 className="font-display font-bold text-sm text-sage-dark">Live GPS Transit Logs</h3>
                <p className="text-3xs text-sage-dark/60 mt-0.5">Real-time status updates tracked from active child devices.</p>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            </div>

            <div className="space-y-3.5 text-xs font-medium">
              {[
                { time: "3:52 PM", event: "Leo reached Central Park Crossing (Safe Zone)", type: "success" },
                { time: "3:41 PM", event: "Leo shared location 'Oakridge Elementary gates'", type: "info" },
                { time: "3:30 PM", event: "School check-in validated", type: "success" },
                { time: "Yesterday", event: "Parent Consent PIN approved via sarah.parent@example.com", type: "consent" },
              ].map((log, i) => (
                <div key={i} className="flex justify-between items-center gap-4 py-1.5 border-b border-cream-dark/50 last:border-0">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xs font-semibold text-sage-dark/50 w-16">{log.time}</span>
                    <span className="text-sage-dark/80">{log.event}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-md text-4xs font-bold uppercase ${
                    log.type === "success" 
                      ? "bg-emerald-50 text-emerald-600" 
                      : log.type === "info" 
                      ? "bg-sky-light text-sky-dark" 
                      : "bg-sage-light text-sage-dark"
                  }`}>
                    {log.type}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Family circles config summary */}
          <div className="bg-white border border-sage-light/20 p-5 rounded-2xl shadow-2xs space-y-4">
            <div>
              <h3 className="font-display font-bold text-sm text-sage-dark">Active Circle Members</h3>
              <p className="text-3xs text-sage-dark/60 mt-0.5">Verifiable contacts synced with active child portals.</p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-3 bg-cream-dark/30 rounded-xl">
                <div className="flex items-center space-x-2">
                  <span className="text-sm">👩</span>
                  <span className="font-semibold text-sage-dark">Sarah (Mother)</span>
                </div>
                <span className="text-[10px] font-bold text-sage">Primary</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-cream-dark/30 rounded-xl">
                <div className="flex items-center space-x-2">
                  <span className="text-sm">👨</span>
                  <span className="font-semibold text-sage-dark">Uncle Dave (Adult)</span>
                </div>
                <span className="text-[10px] font-bold text-sky">Secondary</span>
              </div>
              <button 
                onClick={() => alert("Mock Event: Add guardian requested.")}
                className="w-full py-2 border border-dashed border-sage-light hover:border-sage hover:bg-sage-light/10 rounded-xl text-center text-3xs font-semibold text-sage cursor-pointer transition-all"
              >
                + Invite Backup Contact
              </button>
            </div>
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-sage-light/20 py-5 text-center text-3xs text-sage-dark/60 mt-12">
        <span>© {new Date().getFullYear()} Trust Buddy Parent Monitoring Engine.</span>
      </footer>

    </div>
  );
}
