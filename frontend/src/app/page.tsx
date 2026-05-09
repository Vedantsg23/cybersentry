"use client";

import { motion } from "framer-motion";
import { ShieldAlert, Terminal, Activity, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px] -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10 max-w-4xl px-4"
      >
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-panel border border-primary/30 rounded-full animate-glow">
            <ShieldAlert className="w-16 h-16 text-primary" />
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          Welcome to <span className="text-primary glow-text">CyberSentry</span> AI
        </h1>
        
        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
          Your autonomous SOC intern that never sleeps. Instantly analyze logs, detect anomalies, 
          and generate actionable threat intelligence.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/dashboard">
            <button className="px-8 py-4 bg-primary text-black font-semibold rounded-lg flex items-center gap-2 hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(0,240,255,0.6)]">
              Enter SOC Dashboard <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
          <Link href="/upload">
            <button className="px-8 py-4 glass-panel text-white font-semibold rounded-lg flex items-center gap-2 hover:bg-slate-800/50 transition-all">
              <Terminal className="w-5 h-5" /> Analyze Logs
            </button>
          </Link>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 text-left">
          <div className="glass-panel p-6 rounded-xl border border-slate-700">
            <Activity className="text-primary mb-4 w-8 h-8" />
            <h3 className="text-xl font-semibold mb-2">Real-time Analysis</h3>
            <p className="text-gray-400 text-sm">Instantly parse server logs to detect brute-force, SQLi, and port scanning attempts.</p>
          </div>
          <div className="glass-panel p-6 rounded-xl border border-slate-700">
            <ShieldAlert className="text-critical mb-4 w-8 h-8" />
            <h3 className="text-xl font-semibold mb-2">Autonomous Investigation</h3>
            <p className="text-gray-400 text-sm">Our AI engine investigates threats, cross-references CVEs, and generates professional incident reports.</p>
          </div>
          <div className="glass-panel p-6 rounded-xl border border-slate-700">
            <Terminal className="text-secondary mb-4 w-8 h-8" />
            <h3 className="text-xl font-semibold mb-2">Plain English Insights</h3>
            <p className="text-gray-400 text-sm">Chat with CyberSentry AI to understand complex attacks without digging through raw logs.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
