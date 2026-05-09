"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Activity, ShieldAlert, Wifi, Zap } from "lucide-react";
import axios from "axios";
import Link from "next/link";
import ChatSidebar from "@/components/ChatSidebar";

export default function Dashboard() {
  const [stats, setStats] = useState({ total_threats: 0, critical_threats: 0, high_threats: 0, medium_threats: 0, low_threats: 0 });
  const [threats, setThreats] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const statRes = await axios.get("http://localhost:8000/api/dashboard-stats");
      setStats(statRes.data);
      const threatRes = await axios.get("http://localhost:8000/api/threats?limit=5");
      setThreats(threatRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  return (
    <div className="min-h-screen p-8 relative flex">
      <div className="flex-1 pr-8">
        <header className="flex justify-between items-center mb-10">
          <Link href="/">
            <h1 className="text-3xl font-bold text-primary glow-text flex items-center gap-2">
              <ShieldAlert /> CyberSentry SOC
            </h1>
          </Link>
          <div className="flex items-center gap-2 text-green-400 bg-green-400/10 px-4 py-2 rounded-full border border-green-400/30">
            <Wifi className="w-4 h-4 animate-pulse" />
            <span className="text-sm font-semibold">Systems Online</span>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          {[
            { label: "Total Threats", value: stats.total_threats, color: "text-primary", bg: "bg-primary/10", border: "border-primary/30" },
            { label: "Critical", value: stats.critical_threats, color: "text-critical", bg: "bg-critical/10", border: "border-critical/30" },
            { label: "High", value: stats.high_threats, color: "text-high", bg: "bg-high/10", border: "border-high/30" },
            { label: "Medium", value: stats.medium_threats, color: "text-medium", bg: "bg-medium/10", border: "border-medium/30" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className={`glass-panel p-6 rounded-xl border ${stat.border} ${stat.bg}`}
            >
              <p className="text-gray-400 text-sm font-medium mb-2">{stat.label}</p>
              <p className={`text-4xl font-bold ${stat.color} glow-text`}>{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Live Feed */}
        <div className="glass-panel rounded-xl border border-slate-700 overflow-hidden">
          <div className="p-4 border-b border-slate-700 bg-slate-800/50 flex justify-between items-center">
            <h2 className="text-xl font-semibold flex items-center gap-2"><Activity className="text-primary" /> Recent Threats Feed</h2>
            <button onClick={fetchData} className="text-sm bg-slate-700 px-3 py-1 rounded hover:bg-slate-600 transition-colors">Refresh</button>
          </div>
          <div className="p-0">
            {threats.length === 0 ? (
              <div className="p-8 text-center text-gray-400">No recent threats. Upload logs to begin analysis.</div>
            ) : (
              <table className="w-full text-left">
                <thead className="bg-slate-800/80 text-sm text-gray-400">
                  <tr>
                    <th className="p-4 font-medium">Timestamp</th>
                    <th className="p-4 font-medium">Severity</th>
                    <th className="p-4 font-medium">Type</th>
                    <th className="p-4 font-medium">Source IP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/50">
                  {threats.map((t: any) => (
                    <motion.tr key={t.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="hover:bg-slate-800/30 transition-colors cursor-pointer">
                      <td className="p-4 text-sm text-gray-400">{new Date(t.timestamp).toLocaleString()}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded text-xs font-semibold
                          ${t.severity === 'Critical' ? 'bg-critical/20 text-critical border border-critical/50' : ''}
                          ${t.severity === 'High' ? 'bg-high/20 text-high border border-high/50' : ''}
                          ${t.severity === 'Medium' ? 'bg-medium/20 text-medium border border-medium/50' : ''}
                          ${t.severity === 'Low' ? 'bg-low/20 text-low border border-low/50' : ''}
                        `}>
                          {t.severity}
                        </span>
                      </td>
                      <td className="p-4 font-medium">{t.threat_type}</td>
                      <td className="p-4 text-slate-300 font-mono text-sm">{t.source_ip}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
      
      {/* Sidebar Chat */}
      <ChatSidebar />
    </div>
  );
}
