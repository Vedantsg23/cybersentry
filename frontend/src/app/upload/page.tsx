"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud, CheckCircle, AlertTriangle, ArrowLeft } from "lucide-react";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function UploadPage() {
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const router = useRouter();

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setUploading(true);
    setStatus("idle");
    const formData = new FormData();
    formData.append("file", file);

    try {
      await axios.post("http://localhost:8000/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setStatus("success");
      setTimeout(() => {
        router.push("/dashboard");
      }, 2000);
    } catch (err) {
      console.error(err);
      setStatus("error");
    } finally {
      setUploading(false);
    }
  }, [router]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop, 
    accept: { 
      'text/plain': ['.txt', '.log'], 
      'text/csv': ['.csv'],
      'application/octet-stream': ['.log']
    }, 
    maxFiles: 1 
  });

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 relative">
      <Link href="/" className="absolute top-8 left-8 text-gray-400 hover:text-white flex items-center gap-2">
        <ArrowLeft className="w-5 h-5" /> Back to Home
      </Link>

      <div className="max-w-2xl w-full">
        <h1 className="text-4xl font-bold mb-2 text-center">Analyze Logs</h1>
        <p className="text-gray-400 text-center mb-10">Upload server logs to let CyberSentry AI automatically detect threats.</p>

        <motion.div 
          {...getRootProps()} 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`glass-panel border-2 border-dashed p-16 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-colors
            ${isDragActive ? "border-primary bg-primary/10" : "border-slate-600 hover:border-primary/50"}
          `}
        >
          <input {...getInputProps()} />
          <UploadCloud className={`w-20 h-20 mb-6 ${isDragActive ? "text-primary" : "text-gray-500"}`} />
          {uploading ? (
            <div className="text-center">
              <p className="text-xl font-semibold animate-pulse text-primary glow-text">Analyzing with AI Engine...</p>
              <p className="text-sm text-gray-400 mt-2">Parsing heuristics and running NLP models.</p>
            </div>
          ) : (
            <div className="text-center">
              <p className="text-xl font-semibold mb-2">Drag & drop your logs here</p>
              <p className="text-sm text-gray-500">Supports .log, .txt, .csv up to 50MB</p>
            </div>
          )}
        </motion.div>

        {status === "success" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8 p-4 bg-green-500/20 border border-green-500/50 rounded-lg flex items-center justify-center gap-2 text-green-400 font-semibold">
            <CheckCircle className="w-5 h-5" /> Analysis Complete! Redirecting to SOC...
          </motion.div>
        )}

        {status === "error" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8 p-4 bg-red-500/20 border border-red-500/50 rounded-lg flex items-center justify-center gap-2 text-red-400 font-semibold">
            <AlertTriangle className="w-5 h-5" /> Failed to analyze logs. Is the backend running?
          </motion.div>
        )}
      </div>
    </div>
  );
}
