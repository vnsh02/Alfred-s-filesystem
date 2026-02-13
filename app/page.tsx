"use client";

import { Button } from "@/components/ui/Button";
import { Upload, Cpu } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-nexus-brand/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-nexus-highlight/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="z-10 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-16 h-16 bg-nexus-brand/20 rounded-2xl flex items-center justify-center mx-auto mb-8 border border-nexus-brand/30 ring-4 ring-nexus-brand/10"
        >
          <Cpu className="text-nexus-brand" size={32} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-nexus-brand font-black uppercase tracking-[0.4em] mb-4 text-xs sm:text-sm"
        >
          Project Nexus
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="text-6xl sm:text-8xl md:text-9xl font-black tracking-tighter mb-8 text-white leading-[0.9]"
        >
          SCALE <br /> <span className="text-glow">HIGHER.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 group"
        >
          <div className="max-w-md mx-auto relative">
            <div className="absolute -inset-4 bg-nexus-brand/10 blur-2xl rounded-[3rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative glass p-12 rounded-[2.5rem] border-dashed border-2 border-white/20 group-hover:border-nexus-brand/50 transition-colors cursor-pointer flex flex-col items-center justify-center gap-4">
              <div className="w-16 h-16 rounded-full bg-nexus-brand/10 flex items-center justify-center text-nexus-brand group-hover:scale-110 transition-transform">
                <Upload size={32} />
              </div>
              <div>
                <p className="text-xl font-bold text-white uppercase tracking-tight">Drop Resume Here</p>
                <p className="text-white/40 text-[10px] mt-1 uppercase tracking-[0.2em] font-black">AI will analyze instantly</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-16 flex justify-center gap-4"
        >
          <Link href="/dashboard">
            <Button size="lg" className="rounded-full px-12 uppercase tracking-widest text-xs font-black ring-8 ring-nexus-brand/5">
              Enter Dashboard
            </Button>
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
