"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Upload, Cpu, FileText } from "lucide-react";

export default function ProcessPage() {
    const steps = [
        {
            num: "01",
            title: "Ingest",
            desc: "Upload your PDF. Our system extracts semantic data points, ignoring formatting noise to build a pure structured profile.",
            icon: <Upload size={24} />,
        },
        {
            num: "02",
            title: "Simulate",
            desc: "Sharkky runs millions of simulations against live job market data to identify high-probability openings.",
            icon: <Cpu size={24} />,
        },
        {
            num: "03",
            title: "Execute",
            desc: "The agent generates tailored application materials and submits them via API or headless browser automation.",
            icon: <FileText size={24} />,
        }
    ];

    return (
        <div className="min-h-screen bg-nexus-dark text-white flex flex-col font-sans">
            <Header />

            <main className="flex-1 flex flex-col items-center justify-center px-6 py-24 relative overflow-hidden">

                <div className="max-w-6xl w-full z-10">
                    <div className="text-center mb-24 space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-nexus-brand/5 border border-nexus-brand/10 text-nexus-brand text-[10px] font-mono uppercase tracking-widest">
                            Architecture Overview
                        </div>
                        <h1 className="text-5xl md:text-8xl font-black uppercase italic tracking-tighter text-white">
                            The <span className="text-nexus-brand">Protocol</span>
                        </h1>
                        <p className="text-white/40 uppercase tracking-widest text-sm font-bold max-w-xl mx-auto">
                            Three stages to total career dominance.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {steps.map((step, i) => (
                            <motion.div
                                key={step.num}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.2 }}
                                className="relative p-8 rounded-3xl border border-white/5 bg-nexus-dark/50 flex flex-col items-start text-left group hover:border-nexus-brand/30 transition-all duration-500 hover:shadow-[0_0_30px_rgba(97,161,152,0.1)] overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />

                                <div className="flex items-center justify-between w-full mb-10 z-10">
                                    <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-white/50 border border-white/5 group-hover:scale-110 group-hover:text-nexus-brand group-hover:bg-nexus-brand/10 transition-all duration-500">
                                        {step.icon}
                                    </div>
                                    <span className="text-5xl font-black text-white/[0.05] group-hover:text-nexus-brand/10 transition-colors select-none font-mono">
                                        {step.num}
                                    </span>
                                </div>

                                <div className="z-10">
                                    <h3 className="text-xl font-bold uppercase tracking-wide text-white mb-3 group-hover:text-nexus-brand transition-colors">{step.title}</h3>
                                    <p className="text-white/40 text-sm font-medium leading-relaxed">{step.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                </div>

                {/* Decor */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-nexus-brand/5 blur-[120px] rounded-full pointer-events-none" />
            </main>

            <Footer />
        </div>
    );
}
